import { state } from '../core/store.js';
import { pickKey } from '../core/srs.js';
import { XP } from '../core/progress.js';
import { VOCAB, VOCAB_BY_ID } from '../data/vocab.js';
import { tr, loc } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { speakButton } from '../ui/speech.js';
import { backLink, viewHead } from '../ui/components.js';
import { levelBadge, level } from '../ui/level.js';
import { withinLevel } from '../core/tenses.js';
import { recordAnswer } from '../ui/practice.js';
import { esc } from '../core/util.js';

export default function vocab(el, param) {
  return VOCAB_BY_ID[param] ? category(el, VOCAB_BY_ID[param]) : index(el);
}

function index(el) {
  el.innerHTML = `
    ${backLink('#/learn', tr('nav_learn'))}
    ${viewHead(tr('nav_vocab'), tr('vocab_help'))}
    <section class="modes">
      ${VOCAB.filter(c => withinLevel(c, level)).map(c => `
        <a class="card mode" href="#/vocab/${c.id}">
          <span class="mode-icon">${icon(c.icon, 22)}</span>
          <span class="mode-text">
            <b>${loc(c.title)}</b>
            <span class="muted small">${tr('n_words', { n: c.words.length })}</span>
          </span>
          ${levelBadge(c.level)}
          <span class="mode-arrow">${icon('ArrowRight', 18)}</span>
        </a>`).join('')}
    </section>`;
}

function category(el, cat) {
  let mode = 'list';
  let current = null;
  let flipped = false;
  let busy = false;
  let timer = null;
  const keyOf = w => `voc|${cat.id}|${w[0]}`;
  const byKey = Object.fromEntries(cat.words.map(w => [keyOf(w), w]));

  el.innerHTML = `
    ${backLink('#/vocab', tr('nav_vocab'))}
    <header class="view-head">
      <h1 class="row">${loc(cat.title)} ${levelBadge(cat.level)}</h1>
      <p class="muted">${tr('n_words', { n: cat.words.length })}</p>
    </header>
    <div class="chips" id="modes"></div>
    <div id="stage"></div>`;

  const modes = el.querySelector('#modes');
  const stage = el.querySelector('#stage');

  const drawModes = () => {
    modes.innerHTML = [['list', tr('word_list')], ['cards', tr('study_cards')]]
      .map(([id, label]) => `<button type="button" class="chip-btn ${id === mode ? 'active' : ''}" data-mode="${id}">${label}</button>`).join('');
  };

  modes.onclick = e => {
    const b = e.target.closest('[data-mode]');
    if (!b) return;
    mode = b.dataset.mode;
    drawModes();
    draw();
  };

  function draw() {
    clearTimeout(timer);
    busy = false;
    if (mode === 'list') {
      stage.innerHTML = `
        <section class="card list vocab-list">
          ${cat.words.map(([en, es, ex]) => `
            <div class="vocab-row">
              <div>
                <b>${esc(en)}</b> ${speakButton(en)}
                <span class="muted"> — ${esc(es)}</span>
                <p class="example small">${esc(ex)} ${speakButton(ex)}</p>
              </div>
            </div>`).join('')}
        </section>`;
    } else {
      nextCard();
    }
  }

  function nextCard() {
    const key = pickKey(cat.words.map(keyOf), state.cards, Date.now(), Math.random, current);
    current = key;
    const [en, es, ex] = byKey[key];
    flipped = false;
    stage.innerHTML = `
      <div class="fc-stage">
        <button type="button" class="flashcard" id="fc" aria-label="${tr('flip')}">
          <span class="fc-inner">
            <span class="fc-face fc-front">
              <b class="fc-word">${esc(en)}</b>
              <span class="fc-hint muted small">${icon('RotateCcw', 14)} ${tr('tap_flip')}</span>
            </span>
            <span class="fc-face fc-back">
              <b class="fc-meaning">${esc(es)}</b>
              <span class="muted example-line">${esc(ex)}</span>
            </span>
          </span>
        </button>
        <div class="fc-actions" id="actions" hidden>
          ${speakButton(`${en}. ${ex}`)}
          <button type="button" class="btn bad-btn" id="no"><kbd>1</kbd>${tr('didnt')}</button>
          <button type="button" class="btn ok-btn" id="yes"><kbd>2</kbd>${tr('knew')}</button>
        </div>
      </div>`;
    stage.querySelector('#fc').onclick = flip;
    stage.querySelector('#no').onclick = () => grade(false);
    stage.querySelector('#yes').onclick = () => grade(true);
  }

  function flip() {
    if (flipped || busy) return;
    flipped = true;
    stage.querySelector('#fc').classList.add('flipped');
    stage.querySelector('#actions').hidden = false;
  }

  function grade(ok) {
    if (!flipped || busy) return;
    busy = true;
    recordAnswer({ ok, key: current, card: stage.querySelector('#fc'), xp: XP.flashcard });
    timer = setTimeout(() => { busy = false; nextCard(); }, 250);
  }

  const onKey = e => {
    if (mode !== 'cards' || e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input')) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
    else if (e.key === '1') grade(false);
    else if (e.key === '2') grade(true);
  };
  document.addEventListener('keydown', onKey);

  drawModes();
  draw();
  return () => {
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
  };
}
