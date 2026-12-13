// Present perfect con already, yet, just y still
export default {
  id: 'pp_already_yet',
  level: 'A2',
  group: 'perfect',
  icon: 'CircleCheck',
  title: { es: 'Present perfect: already y yet', en: 'Present perfect: already and yet' },
  summary: {
    es: 'Dónde poner already, yet, just y still, y en qué tipo de oración va cada uno.',
    en: 'Where to put already, yet, just and still, and which kind of sentence each one needs.',
  },
  rules: [
    {
      title: { es: 'already: ya (afirmativas)', en: 'already: (affirmative)' },
      formula: 'have / has + already + participio',
      text: {
        es: 'Va entre el auxiliar y el participio. También puede ir al final para dar énfasis. En preguntas expresa sorpresa.',
        en: 'It goes between the auxiliary and the participle. It can also go at the end for emphasis. In questions it shows surprise.',
      },
      examples: ["I've already eaten.", "She's finished already.", 'Have you finished already?'],
    },
    {
      title: { es: 'yet: todavía / ya (negativas y preguntas)', en: 'yet: (negatives and questions)' },
      formula: 'have / has + sujeto + participio + yet',
      text: {
        es: '"Yet" va casi siempre al final de la oración y solo en negativas y preguntas.',
        en: '"Yet" almost always goes at the end of the sentence and only in negatives and questions.',
      },
      examples: ["I haven't finished yet.", 'Have you called him yet?', "They haven't arrived yet."],
    },
    {
      title: { es: 'just y still', en: 'just and still' },
      formula: 'have + just + participio / still + haven\'t',
      text: {
        es: '"Just" = hace un momento y va entre auxiliar y participio. "Still" refuerza que algo no ha pasado y va ANTES de "haven\'t / hasn\'t".',
        en: '"Just" = a moment ago and goes between the auxiliary and the participle. "Still" stresses that something has not happened and goes BEFORE "haven\'t / hasn\'t".',
      },
      examples: ["He's just left.", "I still haven't received the email.", "She still hasn't answered."],
    },
  ],
  accuracy: [
    {
      wrong: "I haven't called him already.",
      right: "I haven't called him yet.",
      note: { es: 'Already no se usa en negativas: usa yet.', en: 'Already is not used in negatives: use yet.' },
    },
    {
      wrong: 'She has eaten yet.',
      right: 'She has already eaten.',
      note: { es: 'Yet no va en afirmativas: usa already.', en: 'Yet does not go in affirmatives: use already.' },
    },
    {
      wrong: 'I yet haven\'t seen the film.',
      right: "I haven't seen the film yet.",
      note: { es: 'Yet va al final.', en: 'Yet goes at the end.' },
    },
    {
      wrong: "I haven't still finished.",
      right: "I still haven't finished.",
      note: { es: 'Still va antes de haven\'t.', en: "Still goes before haven't." },
    },
  ],
  register: [
    {
      informal: 'Did you eat yet?',
      formal: 'Have you eaten yet?',
      note: { es: 'En inglés americano hablado es común usar pasado simple; en escritos formales conviene el present perfect.', en: 'In spoken American English the past simple is common; in formal writing prefer the present perfect.' },
    },
    {
      informal: "I still haven't heard back from them.",
      formal: 'We have not yet received a reply.',
      note: { es: '"Not yet" suena más neutro y formal que "still haven\'t".', en: '"Not yet" sounds more neutral and formal than "still haven\'t".' },
    },
  ],
  exercises: [
    { type: 'choose', prompt: "I've ___ finished my homework, so I'm free.", options: ['already', 'yet', 'ever', 'since'], answer: 'already', why: { es: 'Afirmativa → already.', en: 'Affirmative → already.' } },
    { type: 'choose', prompt: "Have you read the report ___ ?", options: ['yet', 'already', 'still', 'just'], answer: 'yet', why: { es: 'Pregunta neutral → yet al final.', en: 'Neutral question → yet at the end.' } },
    { type: 'choose', prompt: "We ___ haven't found a hotel. It's getting late!", options: ['still', 'already', 'yet', 'ever'], answer: 'still', why: { es: 'Still antes de haven\'t.', en: "Still goes before haven't." } },
    { type: 'fill', prompt: 'She ___ (just / leave). You missed her.', answer: 'has just left', accept: ["'s just left"], hint: { es: 'just entre auxiliar y participio', en: 'just between the auxiliary and the participle' } },
    { type: 'fill', prompt: 'They ___ (not / arrive / yet).', answer: "haven't arrived yet", accept: ['have not arrived yet'], hint: { es: 'Negativa + yet', en: 'Negative + yet' } },
    { type: 'fill', prompt: 'I ___ (already / see) that film twice.', answer: 'have already seen', accept: ["'ve already seen"], hint: { es: 'Participio de see', en: 'Participle of see' } },
    { type: 'fix', text: "I haven't paid the bill already.", ok: false, fixed: "I haven't paid the bill yet.", why: { es: 'Negativa: yet.', en: 'Negative: yet.' } },
    { type: 'fix', text: "He has already booked the tickets.", ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'fix', text: "Have you yet cleaned your room?", ok: false, fixed: 'Have you cleaned your room yet?', why: { es: 'Yet va al final.', en: 'Yet goes at the end.' } },
    { type: 'fix', text: "She hasn't still replied.", ok: false, fixed: "She still hasn't replied.", why: { es: 'Still antes de hasn\'t.', en: "Still before hasn't." } },
    { type: 'order', answer: "I haven't spoken to her yet." },
    { type: 'order', answer: "We've already booked the flights." },
    { type: 'order', answer: 'Has the train arrived yet?' },
    { type: 'order', answer: "He still hasn't called me back." },
    { type: 'transform', instruction: { es: 'Conviértela en negativa con "yet".', en: 'Make it negative with "yet".' }, from: "I've already finished.", answer: "I haven't finished yet.", accept: ['I have not finished yet.'] },
  ],
};
