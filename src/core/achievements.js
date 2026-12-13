import { currentStreak, dayKey, levelInfo } from './progress.js';
import { masteredCount } from './srs.js';
import { TOPICS } from '../data/topics/index.js';
import { TENSES, LEVELS } from './tenses.js';
import { masteryPct, levelMastery } from './mastery.js';

const sum = group => Object.values(group || {}).reduce((a, s) => a + s.total, 0);

// Cifras de las que dependen los trofeos
export function context(state, now = Date.now()) {
  const topics = state.topics || {};
  return {
    answers: sum(state.tenses) + sum(topics),
    grammar: sum(topics),
    streak: currentStreak(state.streak, dayKey(new Date(now))),
    rank: levelInfo(state.xp).level,
    topicsMastered: TOPICS.filter(t => masteryPct(topics[t.id]) >= 80).length,
    tensesMastered: TENSES.filter(t => masteryPct(state.tenses[t.id]) >= 80).length,
    levelsMastered: LEVELS.filter(l => levelMastery(state, l).items && levelMastery(state, l).pct >= 80).length,
    cards: masteredCount(state.cards),
    hangman: state.hangman.won,
    timed: state.timedBest,
  };
}

// value / goal: el trofeo se gana cuando value >= goal
export const ACHIEVEMENTS = [
  { id: 'first', icon: 'Rocket', es: 'Primer paso', en: 'First step', des: 'Responde tu primer ejercicio.', den: 'Answer your first exercise.', value: c => c.answers, goal: 1 },
  { id: 'hundred', icon: 'Target', es: 'Cien respuestas', en: 'One hundred answers', des: 'Responde 100 ejercicios.', den: 'Answer 100 exercises.', value: c => c.answers, goal: 100 },
  { id: 'five_hundred', icon: 'Medal', es: 'Constancia', en: 'Persistence', des: 'Responde 500 ejercicios.', den: 'Answer 500 exercises.', value: c => c.answers, goal: 500 },
  { id: 'streak3', icon: 'Flame', es: 'En racha', en: 'On a roll', des: 'Practica 3 días seguidos.', den: 'Practise 3 days in a row.', value: c => c.streak, goal: 3 },
  { id: 'streak7', icon: 'Flame', es: 'Una semana', en: 'One week', des: 'Practica 7 días seguidos.', den: 'Practise 7 days in a row.', value: c => c.streak, goal: 7 },
  { id: 'streak30', icon: 'Crown', es: 'Un mes', en: 'One month', des: 'Practica 30 días seguidos.', den: 'Practise 30 days in a row.', value: c => c.streak, goal: 30 },
  { id: 'grammar10', icon: 'ListChecks', es: 'Gramático', en: 'Grammarian', des: 'Resuelve 10 ejercicios de gramática.', den: 'Solve 10 grammar exercises.', value: c => c.grammar, goal: 10 },
  { id: 'topic1', icon: 'BadgeCheck', es: 'Tema dominado', en: 'Topic mastered', des: 'Domina un tema gramatical (80 %).', den: 'Master a grammar topic (80%).', value: c => c.topicsMastered, goal: 1 },
  { id: 'topic3', icon: 'Award', es: 'Triple dominio', en: 'Triple mastery', des: 'Domina 3 temas gramaticales.', den: 'Master 3 grammar topics.', value: c => c.topicsMastered, goal: 3 },
  { id: 'tense3', icon: 'Brain', es: 'Maestro de tiempos', en: 'Tense master', des: 'Domina 3 tiempos verbales.', den: 'Master 3 verb tenses.', value: c => c.tensesMastered, goal: 3 },
  { id: 'level1', icon: 'Star', es: 'Nivel completo', en: 'Level complete', des: 'Domina todo el contenido de un nivel MCER.', den: 'Master all content of a CEFR level.', value: c => c.levelsMastered, goal: 1 },
  { id: 'rank5', icon: 'Zap', es: 'Rango 5', en: 'Rank 5', des: 'Llega al rango 5.', den: 'Reach rank 5.', value: c => c.rank, goal: 5 },
  { id: 'cards20', icon: 'Layers', es: 'Memoria de hierro', en: 'Iron memory', des: 'Domina 20 tarjetas.', den: 'Master 20 flashcards.', value: c => c.cards, goal: 20 },
  { id: 'timed15', icon: 'Timer', es: 'Contra el reloj', en: 'Against the clock', des: '15 aciertos en Contrarreloj.', den: '15 correct in Time attack.', value: c => c.timed, goal: 15 },
];

export const ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENTS.map(a => [a.id, a]));

// Trofeos cumplidos que aún no se han registrado
export function newlyEarned(state, now = Date.now()) {
  const c = context(state, now);
  return ACHIEVEMENTS.filter(a => !(state.trophies || {})[a.id] && a.value(c) >= a.goal);
}

export function progressOf(a, c) {
  return { value: Math.min(a.value(c), a.goal), goal: a.goal, done: a.value(c) >= a.goal };
}
