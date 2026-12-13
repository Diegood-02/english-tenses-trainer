import { describe, it, expect } from 'vitest';
import { TOPICS } from '../src/data/topics/index.js';
import { VOCAB } from '../src/data/vocab.js';
import { PHRASE_GROUPS } from '../src/data/phrases.js';
import {
  loose, matchesAny, orderTokens, exercisePool, exerciseFromKey, acceptedAnswers, EXERCISE_TYPES,
} from '../src/core/topics.js';
import { LEVELS } from '../src/core/tenses.js';

const bilingual = o => o && typeof o.es === 'string' && typeof o.en === 'string' && o.es && o.en;

describe('datos de los temas', () => {
  it('ids únicos y niveles válidos', () => {
    expect(new Set(TOPICS.map(t => t.id)).size).toBe(TOPICS.length);
    TOPICS.forEach(t => expect(LEVELS).toContain(t.level));
  });

  it.each(TOPICS.map(t => [t.id, t]))('%s tiene reglas, accuracy, register y ejercicios', (_, t) => {
    expect(bilingual(t.title) && bilingual(t.summary)).toBeTruthy();
    expect(t.rules.length).toBeGreaterThanOrEqual(3);
    t.rules.forEach(r => {
      expect(bilingual(r.title) && bilingual(r.text)).toBeTruthy();
      expect(r.examples.length).toBeGreaterThan(0);
    });
    expect(t.accuracy.length).toBeGreaterThanOrEqual(3);
    t.accuracy.forEach(a => {
      expect(a.wrong && a.right).toBeTruthy();
      expect(bilingual(a.note)).toBeTruthy();
    });
    expect(t.register.length).toBeGreaterThanOrEqual(2);
    t.register.forEach(r => expect(r.informal && r.formal && bilingual(r.note)).toBeTruthy());
    expect(t.exercises.length).toBeGreaterThanOrEqual(12);
    EXERCISE_TYPES.forEach(type => expect(t.exercises.some(e => e.type === type)).toBe(true));
  });

  it('cada ejercicio es coherente', () => {
    for (const t of TOPICS) {
      for (const ex of t.exercises) {
        const where = `${t.id}: ${ex.prompt || ex.text || ex.answer}`;
        expect(EXERCISE_TYPES, where).toContain(ex.type);
        if (ex.type === 'fill') {
          expect(ex.prompt, where).toContain('___');
          expect(ex.prompt.split('___').length, where).toBe(2);
          expect(ex.answer, where).toBeTruthy();
        }
        if (ex.type === 'choose') {
          expect(ex.prompt, where).toContain('___');
          expect(ex.options, where).toContain(ex.answer);
          expect(new Set(ex.options).size, where).toBe(ex.options.length);
          expect(bilingual(ex.why), where).toBeTruthy();
        }
        if (ex.type === 'fix') {
          expect(typeof ex.ok, where).toBe('boolean');
          if (!ex.ok) expect(ex.fixed, where).toBeTruthy();
          expect(bilingual(ex.why), where).toBeTruthy();
        }
        if (ex.type === 'order') {
          expect(orderTokens(ex.answer).length, where).toBeGreaterThan(2);
          // Las alternativas deben usar exactamente las mismas palabras
          const base = orderTokens(ex.answer).map(w => loose(w)).sort().join('|');
          (ex.accept || []).forEach(a => expect(orderTokens(a).map(w => loose(w)).sort().join('|'), where).toBe(base));
        }
        if (ex.type === 'transform') {
          expect(bilingual(ex.instruction), where).toBeTruthy();
          expect(ex.from && ex.answer, where).toBeTruthy();
          expect(matchesAny(ex.from, acceptedAnswers(ex)), where).toBe(false);
        }
      }
    }
  });

  it('vocabulario y frases están completos', () => {
    VOCAB.forEach(c => {
      expect(bilingual(c.title)).toBeTruthy();
      expect(c.words.length).toBeGreaterThanOrEqual(8);
      c.words.forEach(w => expect(w).toHaveLength(3));
    });
    PHRASE_GROUPS.forEach(g => g.phrases.forEach(p => expect(p.en && p.es && p.ex && bilingual(p.use)).toBeTruthy()));
  });
});

describe('comprobación de respuestas', () => {
  it('acepta contracciones y mayúsculas', () => {
    expect(matchesAny("I've never been", ['I have never been'])).toBe(true);
    expect(matchesAny("'ve lived", ['have lived'])).toBe(true);
    expect(matchesAny("They haven't arrived yet.", ['They have not arrived yet'])).toBe(true);
    expect(matchesAny("I'll stay home if it rains", ['I will stay home if it rains.'])).toBe(true);
    expect(matchesAny("I can't", ['I cannot'])).toBe(true);
  });

  it('rechaza vacío y formas incorrectas', () => {
    expect(matchesAny('', ['have lived'])).toBe(false);
    expect(matchesAny('has lived', ['have lived'])).toBe(false);
  });

  it('separa las palabras para ordenar', () => {
    expect(orderTokens('Do you know where he is?')).toEqual(['do', 'you', 'know', 'where', 'he', 'is']);
    expect(orderTokens("I've never seen it.")[0]).toBe("I've");
  });
});

describe('selección de ejercicios', () => {
  it('filtra por nivel, tema y tipo', () => {
    const a2 = exercisePool({ level: 'A2' });
    expect(a2.every(i => ['A1', 'A2'].includes(i.topic.level))).toBe(true);
    expect(a2.length).toBeLessThan(exercisePool({ level: 'B2' }).length);
    const only = exercisePool({ level: 'B2', topicId: 'used_to', types: ['fix'] });
    expect(only.length).toBeGreaterThan(0);
    expect(only.every(i => i.topic.id === 'used_to' && i.ex.type === 'fix')).toBe(true);
  });

  it('la clave devuelve el mismo ejercicio', () => {
    const [item] = exercisePool({});
    expect(exerciseFromKey(item.key).ex).toBe(item.ex);
    expect(exerciseFromKey('top|nope|0')).toBeNull();
    expect(exerciseFromKey('conj|go|pres_simple')).toBeNull();
  });
});
