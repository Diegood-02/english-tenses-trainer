import { TOPICS } from '../data/topics/index.js';
import { TENSES, LEVELS } from './tenses.js';

// Dominio de 0 a 100: precisión ponderada por cuántas veces practicaste (5 respuestas = confianza completa)
export const CONFIDENCE_AT = 5;

export function masteryPct(stat) {
  if (!stat || !stat.total) return 0;
  return Math.round((stat.ok / stat.total) * 100 * Math.min(1, stat.total / CONFIDENCE_AT));
}

export const masteryStatus = pct => (pct >= 80 ? 'mastered' : pct >= 50 ? 'solid' : pct > 0 ? 'learning' : 'new');

// Tiempos y temas gramaticales de un nivel con su dominio
export function levelItems(state, level) {
  return [
    ...TENSES.filter(t => t.level === level).map(t => ({ kind: 'tense', id: t.id, pct: masteryPct(state.tenses[t.id]) })),
    ...TOPICS.filter(t => t.level === level).map(t => ({ kind: 'topic', id: t.id, pct: masteryPct((state.topics || {})[t.id]) })),
  ];
}

export function levelMastery(state, level) {
  const items = levelItems(state, level);
  const pct = items.length ? Math.round(items.reduce((a, i) => a + i.pct, 0) / items.length) : 0;
  return { level, pct, items: items.length, mastered: items.filter(i => i.pct >= 80).length };
}

export const allLevelMastery = state => LEVELS.map(l => levelMastery(state, l));
