import ppTime from './pp-time.js';
import ppAlreadyYet from './pp-already-yet.js';
import usedTo from './used-to.js';
import condReal from './cond-real.js';
import condUnreal from './cond-unreal.js';
import advice from './advice-modals.js';
import asAs from './as-as.js';
import indefinite from './indefinite-pronouns.js';
import phrasal from './phrasal-verbs.js';
import ppVsPpc from './pp-vs-continuous.js';
import futureForms from './future-forms.js';
import reported from './reported-speech.js';
import indirect from './indirect-questions.js';
import articles from './articles.js';

// Para agregar un tema: crea su archivo en esta carpeta (misma forma que los demás) y añádelo aquí.
export const TOPICS = [
  ppTime, ppAlreadyYet, ppVsPpc, usedTo, condReal, condUnreal, futureForms, reported, indirect,
  articles, advice, asAs, indefinite, phrasal,
];

export const TOPIC_BY_ID = Object.fromEntries(TOPICS.map(t => [t.id, t]));

// Agrupaciones para mostrar en "Aprender"
export const TOPIC_GROUPS = [
  { id: 'perfect', es: 'Present perfect', en: 'Present perfect' },
  { id: 'past', es: 'Pasado', en: 'Past' },
  { id: 'conditionals', es: 'Condicionales', en: 'Conditionals' },
  { id: 'future', es: 'Futuro y predicciones', en: 'Future and predictions' },
  { id: 'reporting', es: 'Reported speech', en: 'Reported speech' },
  { id: 'nouns', es: 'Artículos y pronombres', en: 'Articles and pronouns' },
  { id: 'modals', es: 'Modales', en: 'Modals' },
  { id: 'comparison', es: 'Comparaciones', en: 'Comparisons' },
  { id: 'verbs', es: 'Phrasal verbs', en: 'Phrasal verbs' },
];
