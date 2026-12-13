import { state } from '../core/store.js';
import { masteryPct, masteryStatus } from '../core/mastery.js';
import { TOPICS, TOPIC_BY_ID } from '../data/topics/index.js';
import { tr, loc } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { speakButton } from '../ui/speech.js';
import { backLink } from '../ui/components.js';
import { levelBadge } from '../ui/level.js';
import { esc } from '../core/util.js';
import { fillBars } from '../ui/effects.js';

const accuracyBox = list => `
  <aside class="callout accuracy">
    <header><span class="callout-tag">${icon('TriangleAlert', 16)} ${tr('accuracy_check')}</span><small>${tr('accuracy_help')}</small></header>
    ${list.map(a => `
      <div class="check-row">
        <p class="x"><span class="mark-x">✗</span> <s>${esc(a.wrong)}</s></p>
        <p class="v"><span class="mark-v">✓</span> ${esc(a.right)} ${speakButton(a.right.split(' / ')[0])}</p>
        <p class="muted small">${esc(loc(a.note))}</p>
      </div>`).join('')}
  </aside>`;

const registerBox = list => `
  <aside class="callout register">
    <header><span class="callout-tag">${icon('Languages', 16)} ${tr('register_check')}</span><small>${tr('register_help')}</small></header>
    ${list.map(r => `
      <div class="check-row">
        <p><span class="reg-tag informal">${tr('reg_informal')}</span> ${esc(r.informal)} ${speakButton(r.informal)}</p>
        <p><span class="reg-tag formal">${tr('reg_formal')}</span> ${esc(r.formal)} ${speakButton(r.formal)}</p>
        <p class="muted small">${esc(loc(r.note))}</p>
      </div>`).join('')}
  </aside>`;

export default function topic(el, param) {
  const t = TOPIC_BY_ID[param] || TOPICS[0];
  const i = TOPICS.indexOf(t);
  const prev = TOPICS[i - 1];
  const next = TOPICS[i + 1];
  const pct = masteryPct((state.topics || {})[t.id]);
  const status = masteryStatus(pct);

  el.innerHTML = `
    ${backLink('#/learn', tr('nav_learn'))}
    <header class="view-head topic-head">
      <p class="eyebrow">${icon(t.icon, 16)} ${levelBadge(t.level)}</p>
      <h1>${loc(t.title)}</h1>
      <p class="muted">${loc(t.summary)}</p>
      <div class="topic-mastery">
        <span class="bar"><span data-width="${pct}"></span></span>
        <span class="status st-${status}">${tr(`st_${status}`)} · ${pct}%</span>
      </div>
    </header>

    <h2 class="section-title">${tr('topic_rules')}</h2>
    <div class="rule-list">
      ${t.rules.map((r, n) => `
        <section class="card rule">
          <span class="rule-n">${n + 1}</span>
          <div>
            <h3>${loc(r.title)}</h3>
            <p class="formula">${esc(r.formula)}</p>
            <p>${loc(r.text)}</p>
            <ul class="examples">
              ${r.examples.map(ex => `<li>${esc(ex)} ${speakButton(ex)}</li>`).join('')}
            </ul>
          </div>
        </section>`).join('')}
    </div>

    ${accuracyBox(t.accuracy)}
    ${registerBox(t.register)}

    <a class="btn primary wide" href="#/grammar/${t.id}">${tr('practice_topic')} · ${tr('n_exercises', { n: t.exercises.length })} ${icon('ArrowRight', 18)}</a>

    <nav class="pager">
      ${prev ? `<a href="#/topic/${prev.id}">${icon('ArrowLeft', 16)} ${loc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a href="#/topic/${next.id}">${loc(next.title)} ${icon('ArrowRight', 16)}</a>` : '<span></span>'}
    </nav>`;

  fillBars(el);
}
