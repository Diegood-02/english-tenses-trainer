import { PHRASE_GROUPS } from '../data/phrases.js';
import { tr, loc } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { speakButton } from '../ui/speech.js';
import { backLink, viewHead, chipRow } from '../ui/components.js';
import { levelBadge } from '../ui/level.js';
import { esc } from '../core/util.js';

export default function phrases(el) {
  let group = 'all';

  el.innerHTML = `
    ${backLink('#/learn', tr('nav_learn'))}
    ${viewHead(tr('nav_phrases'), tr('phrases_help'))}
    <div class="chips" id="chips"></div>
    <div id="list"></div>`;

  const chips = el.querySelector('#chips');
  const list = el.querySelector('#list');

  function draw() {
    chips.innerHTML = chipRow([['all', tr('all')], ...PHRASE_GROUPS.map(g => [g.id, loc(g.title)])], group, 'group');
    list.innerHTML = PHRASE_GROUPS.filter(g => group === 'all' || g.id === group).map(g => `
      <section class="phrase-group">
        <h2 class="section-title row">${icon(g.icon, 20)} ${loc(g.title)} ${levelBadge(g.level)}</h2>
        <div class="phrase-grid">
          ${g.phrases.map(p => `
            <article class="card phrase">
              <p class="phrase-en">${esc(p.en)} ${speakButton(p.en)}</p>
              <p class="muted">${esc(p.es)}</p>
              <p class="example small">${esc(p.ex)} ${speakButton(p.ex)}</p>
              <p class="phrase-use"><b>${tr('use_when')}:</b> ${esc(loc(p.use))}</p>
            </article>`).join('')}
        </div>
      </section>`).join('');
  }

  chips.onclick = e => {
    const b = e.target.closest('[data-group]');
    if (!b) return;
    group = b.dataset.group;
    draw();
  };
  draw();
}
