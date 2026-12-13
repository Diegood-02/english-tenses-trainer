import { describe, it, expect } from 'vitest';
import { search, fold } from '../src/core/search.js';
import { masteryPct, masteryStatus, levelMastery } from '../src/core/mastery.js';
import { ACHIEVEMENTS, context, newlyEarned } from '../src/core/achievements.js';
import { applyAnswer, defaultState } from '../src/core/progress.js';

describe('buscador', () => {
  it('ignora acentos y mayúsculas', () => {
    expect(fold('Participio')).toBe('participio');
    expect(fold('Cuándo')).toBe('cuando');
  });

  it('encuentra temas, verbos, vocabulario y frases', () => {
    expect(search('already yet').some(r => r.href === '#/topic/pp_already_yet')).toBe(true);
    expect(search('go').some(r => r.kind === 'verb' && r.title === 'go')).toBe(true);
    expect(search('boiling').some(r => r.kind === 'vocab')).toBe(true);
    expect(search('second thought').some(r => r.kind === 'phrase')).toBe(true);
  });

  it('busca en español y exige todas las palabras', () => {
    expect(search('condicionales').length).toBeGreaterThan(0);
    expect(search('zzzz qqqq')).toEqual([]);
    expect(search('   ')).toEqual([]);
  });

  it('pone primero la coincidencia exacta del título', () => {
    expect(search('used to')[0].href).toBe('#/topic/used_to');
  });
});

describe('dominio', () => {
  it('pondera la precisión por la cantidad de práctica', () => {
    expect(masteryPct(undefined)).toBe(0);
    expect(masteryPct({ ok: 5, total: 5 })).toBe(100);
    expect(masteryPct({ ok: 1, total: 1 })).toBe(20);
    expect(masteryPct({ ok: 4, total: 5 })).toBe(80);
  });

  it('clasifica el estado', () => {
    expect(['new', 'learning', 'solid', 'mastered'].map((_, i) => masteryStatus([0, 10, 60, 90][i])))
      .toEqual(['new', 'learning', 'solid', 'mastered']);
  });

  it('promedia los tiempos y temas del nivel', () => {
    const s = { ...defaultState(), topics: { pp_time: { ok: 5, total: 5 }, pp_already_yet: { ok: 5, total: 5 }, used_to: { ok: 5, total: 5 } } };
    const m = levelMastery(s, 'A2');
    expect(m.mastered).toBeGreaterThanOrEqual(3);
    expect(m.pct).toBeGreaterThan(0);
    expect(levelMastery(defaultState(), 'B2').pct).toBe(0);
  });
});

describe('trofeos y temas en el progreso', () => {
  it('applyAnswer cuenta por tema', () => {
    const s = applyAnswer(defaultState(), { topicId: 'used_to', key: 'top|used_to|0', ok: true, now: Date.now() });
    expect(s.topics.used_to).toEqual({ ok: 1, total: 1 });
    expect(Object.keys(s.tenses)).toHaveLength(0);
  });

  it('otorga "Primer paso" tras la primera respuesta', () => {
    expect(newlyEarned(defaultState())).toEqual([]);
    const s = applyAnswer(defaultState(), { topicId: 'used_to', key: 'top|used_to|0', ok: false, now: Date.now() });
    expect(newlyEarned(s).map(a => a.id)).toContain('first');
    expect(newlyEarned({ ...s, trophies: { first: 1 } }).map(a => a.id)).not.toContain('first');
  });

  it('los trofeos tienen ids únicos y metas positivas', () => {
    expect(new Set(ACHIEVEMENTS.map(a => a.id)).size).toBe(ACHIEVEMENTS.length);
    const c = context(defaultState());
    ACHIEVEMENTS.forEach(a => {
      expect(a.goal).toBeGreaterThan(0);
      expect(a.value(c)).toBeLessThan(a.goal);
    });
  });
});
