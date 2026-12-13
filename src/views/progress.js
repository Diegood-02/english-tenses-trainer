import { state, resetState } from '../core/store.js';
import { levelInfo } from '../core/progress.js';
import { masteredCount } from '../core/srs.js';
import { masteryPct, masteryStatus } from '../core/mastery.js';
import { ACHIEVEMENTS, context } from '../core/achievements.js';
import { TENSES } from '../core/tenses.js';
import { TOPICS } from '../data/topics/index.js';
import { tr, tenseName, loc } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { fillBars } from '../ui/effects.js';
import { levelBadge } from '../ui/level.js';
import { levelCards, trophyGrid } from '../ui/mastery.js';

const sumStats = group => Object.values(group || {}).reduce((a, s) => ({ ok: a.ok + s.ok, total: a.total + s.total }), { ok: 0, total: 0 });

export default function progress(el) {
  function row(name, href, stat, level) {
    const s = stat || { ok: 0, total: 0 };
    const pct = masteryPct(s);
    const st = masteryStatus(pct);
    return `
      <tr>
        <td><a href="${href}">${name}</a> ${level ? levelBadge(level) : ''}</td>
        <td class="num">${s.ok}/${s.total}</td>
        <td><span class="status st-${st}">${tr(`st_${st}`)}</span></td>
        <td class="bar-cell"><span class="bar"><span data-width="${pct}"></span></span></td>
      </tr>`;
  }

  function draw() {
    const a = sumStats(state.tenses);
    const b = sumStats(state.topics);
    const total = a.total + b.total;
    const accuracy = total ? Math.round(((a.ok + b.ok) / total) * 100) : 0;
    const lv = levelInfo(state.xp);
    const c = context(state);
    const earned = ACHIEVEMENTS.filter(t => (state.trophies || {})[t.id] || t.value(c) >= t.goal).length;

    el.innerHTML = `
      <header class="view-head">
        <h1>${tr('nav_progress')}</h1>
        <p class="muted">${tr('progress_help')}</p>
      </header>

      <section class="tiles four">
        <div class="tile"><b>${total}</b><span class="muted small">${tr('answers')}</span></div>
        <div class="tile"><b>${accuracy}%</b><span class="muted small">${tr('accuracy')}</span></div>
        <div class="tile"><b>${tr('rank')} ${lv.level}</b><span class="muted small">${state.xp} XP</span></div>
        <div class="tile"><b>${state.timedBest}</b><span class="muted small">${tr('nav_timed')}</span></div>
      </section>

      <h2 class="section-title">${tr('mastery_levels')}</h2>
      ${levelCards(state)}

      <h2 class="section-title">${tr('grammar_topics')}</h2>
      <section class="card table-card">
        <table class="progress-table">
          <thead><tr><th>${tr('nav_grammar')}</th><th>${tr('hits')}</th><th></th><th></th></tr></thead>
          <tbody>${TOPICS.map(t => row(loc(t.title), `#/topic/${t.id}`, (state.topics || {})[t.id], t.level)).join('')}</tbody>
        </table>
      </section>

      <h2 class="section-title">${tr('nav_theory')}</h2>
      <section class="card table-card">
        <table class="progress-table">
          <thead><tr><th>${tr('col_tense')}</th><th>${tr('hits')}</th><th></th><th></th></tr></thead>
          <tbody>${TENSES.map(t => row(tenseName(t), `#/theory/${t.id}`, state.tenses[t.id], t.level)).join('')}</tbody>
        </table>
      </section>

      <div class="section-row">
        <h2 class="section-title">${tr('trophies')} <span class="muted small">· ${tr('trophies_count', { a: earned, b: ACHIEVEMENTS.length })}</span></h2>
      </div>
      ${trophyGrid(state)}

      <section class="card row-between">
        <span class="row">${icon('Trophy')} ${masteredCount(state.cards)} ${tr('mastered')}</span>
        <span class="row">${icon('Puzzle')}
          ${tr('hangman_won')}: <b>${state.hangman.won}</b> · ${tr('hangman_lost')}: <b>${state.hangman.lost}</b></span>
      </section>

      <button class="btn ghost" id="reset">${icon('RotateCcw', 16)} ${tr('reset')}</button>`;

    fillBars(el);
    el.querySelector('#reset').onclick = () => {
      if (confirm(tr('reset_confirm'))) {
        resetState();
        draw();
      }
    };
  }

  draw();
}
