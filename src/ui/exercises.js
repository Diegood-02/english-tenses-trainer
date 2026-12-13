import { acceptedAnswers, matchesAny, orderTokens } from '../core/topics.js';
import { esc, shuffle } from '../core/util.js';
import { tr, loc } from '../i18n.js';
import { icon } from './icons.js';
import { speakButton } from './speech.js';
import { recordAnswer, comboBadge, refreshCombo } from './practice.js';

const TYPE_ICON = { fill: 'PenLine', choose: 'ListChecks', fix: 'SpellCheck', order: 'Shuffle', transform: 'Replace' };
export const typeIcon = type => TYPE_ICON[type] || 'PenLine';

const verdict = ok =>
  `<p class="${ok ? 'ok' : 'bad'} verdict">${icon(ok ? 'Check' : 'X', 18)} ${ok ? tr('correct') : tr('wrong')}</p>`;

// "I ___ (live) here." + "have lived" → "I have lived here."
const fillSentence = (prompt, answer) =>
  prompt.replace('___', answer).replace(/\s*\([^)]*\)/, '');

// Dibuja un ejercicio de gramática en `card`. item = { key, topic, ex }
export function topicQuestion(card, item, { onNext }) {
  const { topic, ex, key } = item;
  let answered = false;

  const head = `
    <div class="quiz-top">
      <span class="pills">
        <span class="pill">${icon(typeIcon(ex.type), 14)} ${tr(`type_${ex.type}`)}</span>
        <a class="pill ghost" href="#/topic/${topic.id}">${loc(topic.title)}</a>
      </span>
      ${comboBadge()}
    </div>
    <p class="muted task-help">${tr(`help_${ex.type}`)}</p>`;

  const body = {
    fill: () => `
      <p class="prompt sentence">${esc(ex.prompt).replace('___', '<span class="blank" aria-label="___"></span>')}</p>
      ${ex.hint ? `<p class="muted meaning"><button type="button" class="link" id="hint">${icon('Lightbulb', 16)} ${tr('hint')}</button></p>
        <p class="hint-text" id="hint-text" hidden>${esc(loc(ex.hint))}</p>` : ''}
      ${typeForm(tr('fill_blank'))}`,
    choose: () => `
      <p class="prompt sentence">${esc(ex.prompt).replace('___', '<span class="blank" aria-label="___"></span>')}</p>
      <div class="options" id="opts">${shuffle(ex.options).map((o, i) =>
        `<button type="button" class="option" data-v="${esc(o)}"><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`,
    fix: () => `
      <p class="prompt sentence quote">${esc(ex.text)}</p>
      <div class="options" id="opts">
        <button type="button" class="option" data-v="ok"><kbd>1</kbd>${icon('Check', 18)}&nbsp;${tr('fix_ok')}</button>
        <button type="button" class="option" data-v="bad"><kbd>2</kbd>${icon('X', 18)}&nbsp;${tr('fix_error')}</button>
      </div>
      <div id="correct-box"></div>`,
    order: () => '<div id="order-box"></div>',
    transform: () => `
      <p class="muted">${esc(loc(ex.instruction))}</p>
      <p class="prompt sentence quote">${esc(ex.from)}</p>
      ${typeForm(tr('transform_type'))}`,
  }[ex.type]();

  card.dataset.key = key;
  card.innerHTML = `${head}${body}<div class="feedback" id="fb" aria-live="polite"></div>`;
  const fb = card.querySelector('#fb');

  function typeForm(placeholder) {
    return `
      <form class="answer" id="form" autocomplete="off">
        <input id="ans" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${placeholder}" aria-label="${placeholder}">
        <button class="btn primary" id="btn">${tr('check')}</button>
      </form>`;
  }

  // Registra el resultado y muestra la respuesta, la explicación y el enlace a la regla
  function finish(ok, { full, why, extra = '' }) {
    answered = true;
    fb.innerHTML = `
      ${verdict(ok)}
      ${full ? `<p class="full">${esc(full)} ${speakButton(full)}</p>` : ''}
      ${extra}
      ${why ? `<p class="why">${icon('Lightbulb', 16)} ${esc(loc(why))}</p>` : ''}
      <p class="muted small"><a class="inline-link" href="#/topic/${topic.id}">${tr('topic_rules')}: ${esc(loc(topic.title))}</a></p>`;
    recordAnswer({ ok, topicId: topic.id, key, card });
    refreshCombo(card);
  }

  const toNext = btn => {
    btn.textContent = tr('next');
    btn.focus();
  };

  // ----- Escribir (fill / transform) -----
  if (ex.type === 'fill' || ex.type === 'transform') {
    const input = card.querySelector('#ans');
    const hint = card.querySelector('#hint');
    if (hint) {
      hint.onclick = () => {
        card.querySelector('#hint-text').hidden = false;
        hint.hidden = true;
      };
    }
    card.querySelector('#form').onsubmit = e => {
      e.preventDefault();
      if (answered) return onNext();
      if (!input.value.trim()) return input.focus();
      const ok = matchesAny(input.value, acceptedAnswers(ex));
      input.readOnly = true;
      input.classList.add(ok ? 'is-ok' : 'is-bad');
      const shown = ex.type === 'fill' ? fillSentence(ex.prompt, ex.answer) : ex.answer;
      finish(ok, { full: shown, why: ex.why });
      toNext(card.querySelector('#btn'));
    };
    input.focus();
  }

  // ----- Elegir -----
  if (ex.type === 'choose') {
    card.querySelector('#opts').onclick = e => {
      const b = e.target.closest('[data-v]');
      if (!b || answered) return;
      const ok = b.dataset.v === ex.answer;
      card.querySelectorAll('.option').forEach(o => {
        o.disabled = true;
        if (o.dataset.v === ex.answer) o.classList.add('is-ok');
      });
      if (!ok) b.classList.add('is-bad');
      finish(ok, { full: fillSentence(ex.prompt, ex.answer), why: ex.why });
      addNext();
    };
  }

  // ----- Corregir -----
  if (ex.type === 'fix') {
    const box = card.querySelector('#correct-box');
    card.querySelector('#opts').onclick = e => {
      const b = e.target.closest('[data-v]');
      if (!b || answered) return;
      const says = b.dataset.v;
      card.querySelectorAll('.option').forEach(o => { o.disabled = true; });
      b.classList.add(says === (ex.ok ? 'ok' : 'bad') ? 'is-ok' : 'is-bad');

      if (ex.ok) {
        const ok = says === 'ok';
        finish(ok, { full: ex.text, why: ex.why, extra: ok ? '' : `<p class="muted small">${tr('fix_was_ok')}</p>` });
        return addNext();
      }
      if (says === 'ok') {
        card.querySelector('[data-v="bad"]').classList.add('is-ok');
        finish(false, { full: ex.fixed, why: ex.why, extra: `<p class="muted small">${tr('fix_wrong_choice')}</p>` });
        return addNext();
      }
      // Dijo que tenía error: ahora debe escribirla bien
      box.innerHTML = typeForm(tr('fix_type'));
      const input = box.querySelector('#ans');
      box.querySelector('#form').onsubmit = ev => {
        ev.preventDefault();
        if (answered) return onNext();
        if (!input.value.trim()) return input.focus();
        const ok = matchesAny(input.value, acceptedAnswers(ex));
        input.readOnly = true;
        input.classList.add(ok ? 'is-ok' : 'is-bad');
        finish(ok, { full: ex.fixed, why: ex.why });
        toNext(box.querySelector('#btn'));
      };
      input.focus();
    };
  }

  // ----- Ordenar -----
  if (ex.type === 'order') orderUI(card.querySelector('#order-box'));

  function orderUI(box) {
    const target = orderTokens(ex.answer);
    let tiles = shuffle(target.map((w, i) => ({ w, i })));
    if (tiles.every((t, i) => t.w === target[i]) && tiles.length > 1) tiles = [...tiles.slice(1), tiles[0]];
    const picked = [];
    box.innerHTML = `
      <div class="built" id="built" aria-live="polite"></div>
      <div class="tiles-pool" id="pool">${tiles.map(t => `<button type="button" class="tile-word" data-i="${t.i}">${esc(t.w)}</button>`).join('')}</div>
      <div class="row-actions">
        <button type="button" class="btn" id="clear">${icon('Eraser', 16)} ${tr('clear')}</button>
        <button type="button" class="btn primary" id="btn">${tr('check')}</button>
      </div>`;
    const built = box.querySelector('#built');
    const pool = box.querySelector('#pool');
    const btn = box.querySelector('#btn');
    const draw = () => {
      built.innerHTML = picked.map((i, n) => `<button type="button" class="tile-word placed" data-n="${n}">${esc(target[i])}</button>`).join('');
    };
    pool.onclick = e => {
      const b = e.target.closest('[data-i]');
      if (!b || answered) return;
      picked.push(Number(b.dataset.i));
      b.disabled = true;
      draw();
    };
    built.onclick = e => {
      const b = e.target.closest('[data-n]');
      if (!b || answered) return;
      const [i] = picked.splice(Number(b.dataset.n), 1);
      pool.querySelector(`[data-i="${i}"]`).disabled = false;
      draw();
    };
    box.querySelector('#clear').onclick = () => {
      if (answered) return;
      picked.length = 0;
      pool.querySelectorAll('[data-i]').forEach(b => { b.disabled = false; });
      draw();
    };
    btn.onclick = () => {
      if (answered) return onNext();
      if (!picked.length) return;
      const ok = matchesAny(picked.map(i => target[i]).join(' '), acceptedAnswers(ex));
      built.classList.add(ok ? 'is-ok' : 'is-bad');
      finish(ok, { full: ex.answer, why: ex.why });
      toNext(btn);
    };
  }

  function addNext() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn primary';
    btn.innerHTML = `${tr('next')} ${icon('ArrowRight', 18)}`;
    btn.onclick = onNext;
    fb.after(btn);
    btn.focus();
  }
}
