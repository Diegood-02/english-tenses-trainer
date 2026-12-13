// used to: hábitos y estados del pasado que ya no ocurren
export default {
  id: 'used_to',
  level: 'A2',
  group: 'past',
  icon: 'Repeat',
  title: { es: 'used to: hábitos del pasado', en: 'used to: past habits' },
  summary: {
    es: 'Cosas que pasaban o eran ciertas antes y ya no. Cuidado con "didn\'t use to".',
    en: 'Things that happened or were true before and no longer are. Watch out for "didn\'t use to".',
  },
  rules: [
    {
      title: { es: 'Afirmativa: used to + base', en: 'Affirmative: used to + base form' },
      formula: 'sujeto + used to + verbo base',
      text: {
        es: 'Sirve para hábitos y para estados del pasado (vivir, tener, gustar) que ya no son verdad. Solo existe en pasado.',
        en: 'It is for past habits and past states (live, have, like) that are no longer true. It only exists in the past.',
      },
      examples: ['I used to play football every Sunday.', 'She used to live in Lima.', 'We used to have a dog.'],
    },
    {
      title: { es: 'Negativa y pregunta: use to (sin -d)', en: 'Negative and question: use to (no -d)' },
      formula: "didn't use to / Did + sujeto + use to",
      text: {
        es: 'Con "did / didn\'t" el verbo ya lleva el pasado, así que "used" vuelve a "use".',
        en: 'With "did / didn\'t" the past is already marked, so "used" goes back to "use".',
      },
      examples: ["I didn't use to like coffee.", 'Did you use to walk to school?', 'What did you use to do after class?'],
    },
    {
      title: { es: 'Cuándo NO usarlo', en: 'When NOT to use it' },
      formula: 'used to ≠ acción única o con cifra exacta',
      text: {
        es: 'No uses "used to" para hechos únicos ni cuando das cuántas veces o cuánto duró. Ahí va pasado simple. Tampoco lo confundas con "be used to + -ing" (estar acostumbrado).',
        en: 'Do not use "used to" for one-time events or when you say how many times or how long. Use the past simple. Do not mix it up with "be used to + -ing" (be accustomed to).',
      },
      examples: ['I visited Rome three times.', "I'm used to getting up early. (I'm accustomed to it.)"],
    },
  ],
  accuracy: [
    {
      wrong: "I didn't used to like tomatoes.",
      right: "I didn't use to like tomatoes.",
      note: { es: 'Después de did / didn\'t va "use to".', en: 'After did / didn\'t it is "use to".' },
    },
    {
      wrong: 'Did you used to play the piano?',
      right: 'Did you use to play the piano?',
      note: { es: 'Igual en preguntas.', en: 'Same in questions.' },
    },
    {
      wrong: 'We used to going to the beach.',
      right: 'We used to go to the beach.',
      note: { es: 'Used to + verbo base, no -ing.', en: 'Used to + base verb, not -ing.' },
    },
    {
      wrong: 'I used to visit Paris three times.',
      right: 'I visited Paris three times.',
      note: { es: 'Con número de veces: pasado simple.', en: 'With a number of times: past simple.' },
    },
  ],
  register: [
    {
      informal: 'We used to hang out all the time.',
      formal: 'In my youth, we would meet frequently.',
      note: { es: 'Al escribir formalmente "would" también expresa hábitos pasados, pero solo con acciones, no con estados.', en: 'In formal writing "would" also expresses past habits, but only for actions, not states.' },
    },
    {
      informal: "I didn't use to be so tired.",
      formal: 'I was not previously so tired.',
      note: { es: '"Previously / formerly" sustituyen a "used to" en textos formales.', en: '"Previously / formerly" can replace "used to" in formal texts.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'When I was a child, I ___ (play) outside every afternoon.', answer: 'used to play', accept: [], hint: { es: 'Hábito pasado', en: 'Past habit' } },
    { type: 'fill', prompt: 'She ___ (not / eat) meat, but now she does.', answer: "didn't use to eat", accept: ['did not use to eat'], hint: { es: 'Negativa: sin -d', en: 'Negative: no -d' } },
    { type: 'fill', prompt: 'We ___ (have) a big garden, but we moved to a flat.', answer: 'used to have', accept: [], hint: { es: 'Estado pasado', en: 'Past state' } },
    { type: 'choose', prompt: 'Did you ___ to wear a uniform at school?', options: ['use', 'used', 'using', 'be used'], answer: 'use', why: { es: 'Después de "Did you" va "use".', en: 'After "Did you" it is "use".' } },
    { type: 'choose', prompt: 'I ___ the Louvre twice last year.', options: ['visited', 'used to visit', 'use to visit', 'was visiting'], answer: 'visited', why: { es: 'Dos veces = pasado simple.', en: 'Twice = past simple.' } },
    { type: 'choose', prompt: 'My grandfather ___ a farm, but he sold it.', options: ['used to have', 'is used to having', 'uses to have', 'did used to have'], answer: 'used to have', why: { es: 'Estado pasado que ya no es verdad.', en: 'A past state that is no longer true.' } },
    { type: 'fix', text: "I didn't used to wake up early.", ok: false, fixed: "I didn't use to wake up early.", why: { es: 'didn\'t + use to.', en: "didn't + use to." } },
    { type: 'fix', text: 'They used to live in Cusco.', ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'fix', text: 'Did she used to play tennis?', ok: false, fixed: 'Did she use to play tennis?', why: { es: 'Did + use to.', en: 'Did + use to.' } },
    { type: 'fix', text: 'He used to working at night.', ok: false, fixed: 'He used to work at night.', why: { es: 'Used to + base.', en: 'Used to + base form.' } },
    { type: 'order', answer: 'We used to go camping every summer.' },
    { type: 'order', answer: 'Did you use to read comics?' },
    { type: 'order', answer: "I didn't use to like spicy food." },
    { type: 'transform', instruction: { es: 'Di que antes lo hacía y ya no, con "used to".', en: 'Say you did it before but not anymore, with "used to".' }, from: 'I played the guitar when I was a teenager.', answer: 'I used to play the guitar when I was a teenager.', accept: [] },
    { type: 'transform', instruction: { es: 'Conviértela en pregunta.', en: 'Make it a question.' }, from: 'You used to have long hair.', answer: 'Did you use to have long hair?', accept: [] },
  ],
};
