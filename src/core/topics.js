import { TOPICS, TOPIC_BY_ID } from '../data/topics/index.js';
import { normalizeAnswer } from './answers.js';
import { withinLevel } from './tenses.js';

export const EXERCISE_TYPES = ['fill', 'choose', 'fix', 'order', 'transform'];

// Como normalizeAnswer, pero también expande I'm / 're / 've / 'll y "can't" para aceptar contracciones
export function loose(text) {
  return normalizeAnswer(
    text.replace(/[’`]/g, "'").replace(/\bcan['’]t\b|\bcannot\b/gi, 'can not'),
  )
    .replace(/\bi'm\b/g, 'i am')
    .replace(/'re\b/g, ' are')
    .replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will')
    .replace(/\s+/g, ' ')
    .trim();
}

export const matchesAny = (input, answers) => {
  const got = loose(input);
  return got !== '' && answers.some(a => loose(a) === got);
};

// Para ejercicios de ordenar: palabras sueltas; la primera va en minúscula salvo "I" y sus contracciones
export function orderTokens(sentence) {
  const words = sentence.replace(/[.?!]$/, '').split(' ');
  if (!/^I($|')/.test(words[0])) words[0] = words[0].toLowerCase();
  return words;
}

export const topicKey = (topicId, index) => `top|${topicId}|${index}`;

// Convierte una clave "top|tema|n" en el ejercicio concreto (o null si ya no existe)
export function exerciseFromKey(key) {
  const [mode, topicId, index] = key.split('|');
  const topic = TOPIC_BY_ID[topicId];
  const ex = topic && topic.exercises[Number(index)];
  return mode === 'top' && ex ? { key, topic, ex, index: Number(index) } : null;
}

// Ejercicios disponibles según nivel, tema y tipos elegidos
export function exercisePool({ level = 'B2', topicId = 'all', types = EXERCISE_TYPES } = {}) {
  return TOPICS
    .filter(t => withinLevel(t, level) && (topicId === 'all' || t.id === topicId))
    .flatMap(topic => topic.exercises
      .map((ex, index) => ({ key: topicKey(topic.id, index), topic, ex, index }))
      .filter(item => types.includes(item.ex.type)));
}

// Respuestas válidas de un ejercicio de escribir (fill / transform / fix)
export const acceptedAnswers = ex => [ex.answer ?? ex.fixed, ...(ex.accept || [])].filter(Boolean);
