import { VERBS } from '../data/verbs.js';
import { TOPICS } from '../data/topics/index.js';
import { VOCAB } from '../data/vocab.js';
import { PHRASE_GROUPS } from '../data/phrases.js';
import { TENSES } from './tenses.js';

// Quita acentos y pasa a minúsculas para que "pasado" encuentre "Pasado" y "participio" a "participio"
export const fold = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Índice plano: cada entrada lleva el texto donde se busca (hay) y adónde lleva (href)
let index = null;

export function buildIndex() {
  const entries = [];
  // text: [título, subtítulo] o { es: [...], en: [...] } cuando cambia con el idioma
  const add = (kind, text, href, haystack, level) => {
    const t = Array.isArray(text) ? { es: text, en: text } : text;
    entries.push({ kind, text: t, title: t.es[0], href, level, hay: fold(haystack.join(' ')) });
  };

  for (const v of VERBS) {
    add('verb', [v.base, `${v.pastLabel} · ${v.pp} — ${v.es}`], `#/verbs/${v.base}`, [v.base, v.past, v.pp, v.ing, v.es], v.level);
  }
  for (const t of TENSES) {
    add('tense', { es: [t.es, t.en], en: [t.en, t.es] }, `#/theory/${t.id}`, [t.es, t.en, ...t.markers], t.level);
  }
  for (const t of TOPICS) {
    const text = [
      t.title.es, t.title.en, t.summary.es, t.summary.en,
      ...t.rules.flatMap(r => [r.title.es, r.title.en, r.formula, r.text.es, r.text.en, ...r.examples]),
      ...t.accuracy.flatMap(a => [a.wrong, a.right]),
    ];
    add('topic', { es: [t.title.es, t.summary.es], en: [t.title.en, t.summary.en] }, `#/topic/${t.id}`, text, t.level);
  }
  for (const c of VOCAB) {
    for (const [en, es, ex] of c.words) add('vocab', { es: [en, `${es} — ${c.title.es}`], en: [en, `${es} — ${c.title.en}`] }, `#/vocab/${c.id}`, [en, es, ex], c.level);
  }
  for (const g of PHRASE_GROUPS) {
    for (const p of g.phrases) add('phrase', { es: [p.en, `${p.es} — ${g.title.es}`], en: [p.en, `${p.es} — ${g.title.en}`] }, '#/phrases', [p.en, p.es, p.ex, g.title.es, g.title.en], g.level);
  }
  return entries;
}

const KIND_ORDER = ['topic', 'tense', 'verb', 'vocab', 'phrase'];

// Todas las palabras de la consulta deben aparecer; los títulos que empiezan igual van primero
export function search(query, limit = 40) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  index = index || buildIndex();
  const scored = [];
  for (const e of index) {
    if (!words.every(w => e.hay.includes(w))) continue;
    const title = fold(e.title);
    const score = (title === words.join(' ') ? 0 : title.startsWith(words[0]) ? 1 : title.includes(words[0]) ? 2 : 3)
      + KIND_ORDER.indexOf(e.kind) * 0.1;
    scored.push({ ...e, score });
  }
  return scored.sort((a, b) => a.score - b.score).slice(0, limit);
}
