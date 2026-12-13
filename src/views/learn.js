import { state } from '../core/store.js';
import { TENSES, formula } from '../core/tenses.js';
import { masteryPct, masteryStatus } from '../core/mastery.js';
import { VERBS } from '../data/verbs.js';
import { TOPICS, TOPIC_GROUPS } from '../data/topics/index.js';
import { tr, tenseName, lang, loc } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { viewHead, linkCard } from '../ui/components.js';
import { levelBadge } from '../ui/level.js';

const GROUPS = ['pres', 'past', 'fut'];

export default function learn(el) {
  const topicGroups = TOPIC_GROUPS.map(g => ({ ...g, topics: TOPICS.filter(t => t.group === g.id) })).filter(g => g.topics.length);

  el.innerHTML = `
    ${viewHead(tr('nav_learn'), tr('learn_help2'))}

    <section class="modes">
      ${linkCard({ href: '#/search', icon: 'Search', title: tr('nav_search'), desc: tr('search_hint') })}
      ${linkCard({ href: '#/verbs', icon: 'BookOpen', title: tr('nav_verbs'), desc: tr('mode_verbs_desc', { n: VERBS.length }) })}
      ${linkCard({ href: '#/vocab', icon: 'Library', title: tr('nav_vocab'), desc: tr('mode_vocab_desc') })}
      ${linkCard({ href: '#/phrases', icon: 'MessageSquareQuote', title: tr('nav_phrases'), desc: tr('mode_phrases_desc') })}
      ${linkCard({ href: '#/flashcards', icon: 'Layers', title: tr('nav_flashcards'), desc: tr('mode_flashcards_desc') })}
    </section>

    <h2 class="section-title">${tr('learn_grammar')}</h2>
    ${topicGroups.map(g => `
      <h3 class="group-title">${g[lang]}</h3>
      <section class="tense-grid">
        ${g.topics.map(t => {
          const pct = masteryPct((state.topics || {})[t.id]);
          return `
          <a class="tense-card topic-card" href="#/topic/${t.id}">
            <span class="tense-card-top"><span class="topic-ico">${icon(t.icon, 18)}</span>${levelBadge(t.level)}</span>
            <b>${loc(t.title)}</b>
            <span class="muted small">${loc(t.summary)}</span>
            <span class="mini-status st-${masteryStatus(pct)}">${tr(`st_${masteryStatus(pct)}`)}${pct ? ` · ${pct}%` : ''}</span>
          </a>`;
        }).join('')}
      </section>`).join('')}

    <h2 class="section-title">${tr('nav_theory')}</h2>
    ${GROUPS.map(group => `
      <h3 class="group-title">${tr(`group_${group}`)}</h3>
      <section class="tense-grid">
        ${TENSES.filter(t => t.time === group).map(t => `
          <a class="tense-card" href="#/theory/${t.id}">
            <span class="tense-card-top"><b>${tenseName(t)}</b>${levelBadge(t.level)}</span>
            <span class="muted small">${formula(t, 'aff', lang)}</span>
          </a>`).join('')}
      </section>`).join('')}`;
}
