import { allLevelMastery } from '../core/mastery.js';
import { ACHIEVEMENTS, context, progressOf } from '../core/achievements.js';
import { tr, loc } from '../i18n.js';
import { icon } from './icons.js';

// Cuatro tarjetas A1–B2: dominio promedio de los tiempos y temas de cada nivel
export const levelCards = state => `
  <section class="level-cards">
    ${allLevelMastery(state).map(m => `
      <a class="card level-mastery lvl-${m.level}" href="#/learn" title="${tr('mastery_of', { a: m.mastered, b: m.items })}">
        <span class="lm-top"><b>${m.level}</b><span class="num">${m.pct}%</span></span>
        <span class="bar"><span data-width="${m.pct}"></span></span>
        <span class="muted small">${tr('mastery_of', { a: m.mastered, b: m.items })}</span>
      </a>`).join('')}
  </section>`;

export const trophyTile = (a, c) => {
  const p = progressOf(a, c);
  return `
    <div class="trophy ${p.done ? 'earned' : 'locked'}" title="${loc({ es: a.des, en: a.den })}">
      <span class="trophy-ico">${icon(p.done ? a.icon : 'Lock', 22)}</span>
      <b>${loc(a)}</b>
      <span class="muted small">${loc({ es: a.des, en: a.den })}</span>
      ${p.done ? '' : `<span class="bar thin"><span data-width="${Math.round((p.value / p.goal) * 100)}"></span></span><span class="muted tiny num">${p.value}/${p.goal}</span>`}
    </div>`;
};

export const trophyGrid = (state, list = ACHIEVEMENTS) => {
  const c = context(state);
  return `<section class="trophies">${list.map(a => trophyTile(a, c)).join('')}</section>`;
};

// El trofeo pendiente más cercano a lograrse
export function nextTrophy(state) {
  const c = context(state);
  return ACHIEVEMENTS
    .filter(a => !progressOf(a, c).done)
    .sort((a, b) => progressOf(b, c).value / b.goal - progressOf(a, c).value / a.goal)[0] || null;
}
