import { search } from '../core/search.js';
import { tr, lang } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { viewHead } from '../ui/components.js';
import { levelBadge } from '../ui/level.js';
import { esc } from '../core/util.js';

const KIND_ICON = { topic: 'SpellCheck', tense: 'Hourglass', verb: 'BookOpen', vocab: 'Library', phrase: 'MessageSquareQuote' };

// Buscador global: reglas, tiempos, verbos, vocabulario y frases
export default function searchView(el, param) {
  el.innerHTML = `
    ${viewHead(tr('nav_search'), tr('search_hint'))}
    <label class="search big">
      ${icon('Search', 20)}
      <input id="q" type="search" placeholder="${tr('search_all')}" aria-label="${tr('search_all')}" autocomplete="off" value="${esc(param || '')}">
    </label>
    <div id="results" class="results" aria-live="polite"></div>`;

  const input = el.querySelector('#q');
  const out = el.querySelector('#results');

  function draw() {
    const q = input.value.trim();
    if (!q) {
      out.innerHTML = '';
      return;
    }
    const found = search(q);
    out.innerHTML = found.length
      ? found.map(r => {
        const [title, sub] = r.text[lang];
        return `
          <a class="card result" href="${r.href}">
            <span class="mode-icon">${icon(KIND_ICON[r.kind], 20)}</span>
            <span class="mode-text">
              <b>${esc(title)}</b>
              <span class="muted small">${esc(sub)}</span>
            </span>
            <span class="kind">${tr(`kind_${r.kind}`)}</span>
            ${levelBadge(r.level)}
          </a>`;
      }).join('')
      : `<p class="muted empty">${tr('search_none', { q: esc(q) })}</p>`;
  }

  input.oninput = draw;
  input.onkeydown = e => {
    if (e.key === 'Enter') {
      const first = out.querySelector('a.result');
      if (first) location.hash = first.getAttribute('href');
    }
  };
  draw();
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}
