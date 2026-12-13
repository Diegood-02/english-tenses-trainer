// Present perfect con ever / never y for / since
export default {
  id: 'pp_time',
  level: 'A2',
  group: 'perfect',
  icon: 'Hourglass',
  title: { es: 'Present perfect: ever, never, for, since', en: 'Present perfect: ever, never, for, since' },
  summary: {
    es: 'Experiencias de vida (ever / never) y cuánto tiempo dura algo (for / since).',
    en: 'Life experiences (ever / never) and how long something has lasted (for / since).',
  },
  rules: [
    {
      title: { es: 'Experiencias: ever y never', en: 'Experiences: ever and never' },
      formula: 'have / has + participio',
      text: {
        es: 'Hablamos de experiencias sin decir cuándo pasaron. "Ever" va en preguntas y superlativos; "never" ya es negativo, así que el verbo va en afirmativo.',
        en: 'We talk about experiences without saying when they happened. "Ever" goes in questions and superlatives; "never" is already negative, so the verb stays affirmative.',
      },
      examples: ['Have you ever tried sushi?', "I've never been to Japan.", "It's the best film I've ever seen."],
    },
    {
      title: { es: 'for + duración', en: 'for + duration' },
      formula: 'for + periodo de tiempo',
      text: {
        es: '"For" responde a "¿cuánto tiempo?": una cantidad de tiempo.',
        en: '"For" answers "how long?": an amount of time.',
      },
      examples: ["I've lived here for three years.", "She hasn't called for a week."],
    },
    {
      title: { es: 'since + punto de inicio', en: 'since + starting point' },
      formula: 'since + momento en que empezó',
      text: {
        es: '"Since" indica cuándo empezó la situación: una fecha, un día, un evento o una cláusula en pasado simple.',
        en: '"Since" says when the situation started: a date, a day, an event or a past simple clause.',
      },
      examples: ["I've worked here since 2022.", "We've been friends since we were kids."],
    },
    {
      title: { es: 'How long...? y been vs. gone', en: 'How long...? and been vs. gone' },
      formula: 'How long + have / has + sujeto + participio',
      text: {
        es: 'La pregunta de duración usa present perfect, no presente. "Been to" = fue y ya volvió; "gone to" = sigue allá.',
        en: 'Duration questions use the present perfect, not the present. "Been to" = went and came back; "gone to" = is still there.',
      },
      examples: ['How long have you known her?', "She's been to Spain. (She's back.)", "He's gone to Spain. (He's still there.)"],
    },
  ],
  accuracy: [
    {
      wrong: "I've lived here since three years.",
      right: "I've lived here for three years.",
      note: { es: 'Cantidad de tiempo = for. Punto de inicio = since.', en: 'Amount of time = for. Starting point = since.' },
    },
    {
      wrong: "I haven't never seen it.",
      right: "I've never seen it. / I haven't ever seen it.",
      note: { es: 'No uses doble negación en inglés.', en: "Don't use a double negative in English." },
    },
    {
      wrong: 'How long do you live here?',
      right: 'How long have you lived here?',
      note: { es: 'Si sigue pasando, la pregunta de duración va en present perfect.', en: 'If it is still true, the duration question needs the present perfect.' },
    },
    {
      wrong: 'I have seen her yesterday.',
      right: 'I saw her yesterday.',
      note: { es: 'Con un momento concreto del pasado (yesterday, in 2019) se usa pasado simple.', en: 'With a specific past time (yesterday, in 2019) use the past simple.' },
    },
  ],
  register: [
    {
      informal: "Haven't seen him in ages.",
      formal: "I haven't seen him for a long time.",
      note: { es: 'Hablado: se omite el sujeto y se usa "in ages". Escrito: oración completa.', en: 'Spoken: the subject is dropped and "in ages" is common. Written: full sentence.' },
    },
    {
      informal: 'Ever tried sushi?',
      formal: 'Have you ever tried sushi?',
      note: { es: 'En conversación se quita el auxiliar; en un texto o entrevista, no.', en: 'In conversation the auxiliary disappears; in a text or interview it does not.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'I ___ (live) in this city for ten years.', answer: 'have lived', accept: ["'ve lived"], hint: { es: 'for + duración → present perfect', en: 'for + duration → present perfect' } },
    { type: 'fill', prompt: 'She ___ (never / eat) octopus.', answer: 'has never eaten', accept: ["'s never eaten"], hint: { es: 'Participio de eat', en: 'Participle of eat' } },
    { type: 'fill', prompt: 'How long ___ (you / know) Marco?', answer: 'have you known', accept: [], hint: { es: 'Pregunta de duración', en: 'Duration question' } },
    { type: 'choose', prompt: "We've been friends ___ 2018.", options: ['since', 'for', 'ever', 'during'], answer: 'since', why: { es: '2018 es un punto de inicio.', en: '2018 is a starting point.' } },
    { type: 'choose', prompt: "He's lived abroad ___ six months.", options: ['for', 'since', 'never', 'ago'], answer: 'for', why: { es: 'Six months es una duración.', en: 'Six months is an amount of time.' } },
    { type: 'choose', prompt: 'Have you ___ been to a concert?', options: ['ever', 'yet', 'since', 'already'], answer: 'ever', why: { es: '"Ever" en preguntas sobre experiencias.', en: '"Ever" in questions about experiences.' } },
    { type: 'fix', text: "I've known him since five years.", ok: false, fixed: "I've known him for five years.", why: { es: 'Five years es duración: for.', en: 'Five years is a duration: for.' } },
    { type: 'fix', text: "I've never flown in a helicopter.", ok: true, why: { es: 'Correcta: never + afirmativo.', en: 'Correct: never + affirmative verb.' } },
    { type: 'fix', text: "She hasn't never visited London.", ok: false, fixed: "She has never visited London.", accept: ["She hasn't ever visited London."], why: { es: 'Doble negación.', en: 'Double negative.' } },
    { type: 'fix', text: 'How long are you working here?', ok: false, fixed: 'How long have you worked here?', accept: ['How long have you been working here?'], why: { es: 'Duración hasta ahora: present perfect.', en: 'Duration up to now: present perfect.' } },
    { type: 'order', answer: "I've never seen a snowstorm like this." },
    { type: 'order', answer: 'How long have you studied English?' },
    { type: 'order', answer: "She's lived here since she was a child." },
    { type: 'transform', instruction: { es: 'Reescribe con "never".', en: 'Rewrite with "never".' }, from: "I haven't ever ridden a horse.", answer: "I've never ridden a horse.", accept: ['I have never ridden a horse.'] },
    { type: 'transform', instruction: { es: 'Usa "since" y el año 2016 en lugar de "for".', en: 'Use "since" and the year 2016 instead of "for".' }, from: "They've been married for ten years.", answer: "They've been married since 2016.", accept: ['They have been married since 2016.'] },
  ],
};
