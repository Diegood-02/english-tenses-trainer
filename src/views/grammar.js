import { state } from '../core/store.js';
import { pickKey } from '../core/srs.js';
import { exercisePool, exerciseFromKey, EXERCISE_TYPES } from '../core/topics.js';
import { TOPIC_BY_ID } from '../data/topics/index.js';
import { tr, loc } from '../i18n.js';
import { icon } from '../ui/icons.js';
import { backLink, viewHead, chipRow, optionShortcuts } from '../ui/components.js';
import { topicQuestion } from '../ui/exercises.js';
import { level } from '../ui/level.js';

// Práctica de gramática: elige tema y tipo de ejercicio
export default function grammar(el, param) {
  let topicId = TOPIC_BY_ID[param] ? param : 'all';
  let type = 'all';
  let lastKey = null;

  el.innerHTML = `
    ${backLink('#/practice', tr('nav_practice'))}
    ${viewHead(tr('nav_grammar'), tr('grammar_help'))}
    <div class="chips" id="types"></div>
    <div class="chips" id="topics"></div>
    <div class="card quiz" id="card"></div>`;

  const typesEl = el.querySelector('#types');
  const topicsEl = el.querySelector('#topics');
  const card = el.querySelector('#card');

  const topicList = () => {
    const ids = [...new Set(exercisePool({ level: 'B2' }).map(i => i.topic.id))];
    return ids.map(id => [id, loc(TOPIC_BY_ID[id].title)]);
  };

  function drawChips() {
    typesEl.innerHTML = chipRow([['all', tr('all_types')], ...EXERCISE_TYPES.map(t => [t, tr(`type_${t}`)])], type, 'type');
    topicsEl.innerHTML = chipRow([['all', tr('all_topics')], ...topicList()], topicId, 'topic');
  }

  typesEl.onclick = e => {
    const b = e.target.closest('[data-type]');
    if (!b) return;
    type = b.dataset.type;
    drawChips();
    next();
  };
  topicsEl.onclick = e => {
    const b = e.target.closest('[data-topic]');
    if (!b) return;
    topicId = b.dataset.topic;
    drawChips();
    next();
  };

  function next() {
    // Si llegas desde un tema de un nivel superior al tuyo, igualmente se practica
    const lv = topicId !== 'all' ? 'B2' : level;
    const pool = exercisePool({ level: lv, topicId, types: type === 'all' ? EXERCISE_TYPES : [type] });
    if (!pool.length) {
      card.innerHTML = `<div class="center-card"><span class="big-icon">${icon('Search', 36)}</span><p>${tr('no_exercises')}</p></div>`;
      return;
    }
    const key = pickKey(pool.map(i => i.key), state.cards, Date.now(), Math.random, lastKey);
    lastKey = key;
    topicQuestion(card, exerciseFromKey(key), { onNext: next });
  }

  drawChips();
  next();
  return optionShortcuts(card);
}
