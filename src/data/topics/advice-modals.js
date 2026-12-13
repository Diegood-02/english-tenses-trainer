// Modales para consejo y sugerencias: should, ought to, could, had better, why don't you...
export default {
  id: 'advice_modals',
  level: 'A2',
  group: 'modals',
  icon: 'Lightbulb',
  title: { es: 'Consejos y sugerencias: should, could, had better', en: 'Advice and suggestions: should, could, had better' },
  summary: {
    es: 'Cómo dar consejos y proponer ideas, de lo más suave a lo más fuerte.',
    en: 'How to give advice and make suggestions, from gentle to strong.',
  },
  rules: [
    {
      title: { es: 'should y shouldn\'t', en: 'should and shouldn\'t' },
      formula: 'sujeto + should (not) + verbo base',
      text: {
        es: 'Es la forma más común de dar un consejo. Siempre va con el verbo base: sin "to" y sin -s en he / she / it. La pregunta invierte el orden: "Should I ...?".',
        en: 'This is the most common way to give advice. It always takes the base verb: no "to" and no -s with he / she / it. Questions invert the order: "Should I ...?".',
      },
      examples: ['You should see a doctor.', "He shouldn't eat so much sugar.", 'Should I call her tonight?'],
    },
    {
      title: { es: 'Otras formas: ought to, could, had better', en: 'Other forms: ought to, could, had better' },
      formula: 'ought to + base · could + base · had better + base',
      text: {
        es: '"Ought to" significa casi lo mismo que "should". "Could" propone una opción, no una obligación. "Had better" suena a advertencia: si no lo haces, habrá un problema.',
        en: '"Ought to" means almost the same as "should". "Could" offers an option, not an obligation. "Had better" sounds like a warning: if you do not do it, there will be a problem.',
      },
      examples: ['You ought to apologise.', 'You could ask your teacher for help.', "You'd better leave now, or you'll miss the train."],
    },
    {
      title: { es: 'Sugerencias: Why don\'t you...? y How about...?', en: 'Suggestions: Why don\'t you...? and How about...?' },
      formula: "Why don't you / we + base · How about + -ing",
      text: {
        es: '"Why don\'t you ...?" lleva el verbo base. "How about ...?" lleva un sustantivo o un verbo en -ing. Con "we" proponemos hacer algo juntos.',
        en: '"Why don\'t you ...?" takes the base verb. "How about ...?" takes a noun or an -ing verb. With "we" we suggest doing something together.',
      },
      examples: ["Why don't you try the soup?", "Why don't we go to the beach?", 'How about taking a short walk?'],
    },
    {
      title: { es: 'If I were you, I would...', en: 'If I were you, I would...' },
      formula: 'If I were you, I would (I\'d) + base',
      text: {
        es: 'Una forma amable de aconsejar: te imaginas en el lugar de la otra persona. Aquí se usa "were" para todas las personas. Para recomendar algo también se usa "would" o "wouldn\'t".',
        en: 'A polite way to advise: you imagine yourself in the other person\'s place. "Were" is used for all persons here. "Would" or "wouldn\'t" are also used to recommend something.',
      },
      examples: ["If I were you, I'd talk to her.", "I wouldn't buy that phone. It's too expensive."],
    },
  ],
  accuracy: [
    {
      wrong: 'He should to study more.',
      right: 'He should study more.',
      note: { es: 'Los modales no llevan "to" (excepto "ought to").', en: 'Modals do not take "to" (except "ought to").' },
    },
    {
      wrong: 'She shoulds call her mother.',
      right: 'She should call her mother.',
      note: { es: 'Los modales no cambian con he / she / it: no hay -s.', en: 'Modals do not change with he / she / it: there is no -s.' },
    },
    {
      wrong: 'Do I should wear a jacket?',
      right: 'Should I wear a jacket?',
      note: { es: 'No uses "do" con should: invierte el orden.', en: 'Do not use "do" with should: invert the order.' },
    },
    {
      wrong: 'You had better to leave now.',
      right: "You had better leave now. / You'd better leave now.",
      note: { es: '"Had better" va con verbo base, sin "to".', en: '"Had better" takes the base verb, without "to".' },
    },
    {
      wrong: "Why you don't ask her?",
      right: "Why don't you ask her?",
      note: { es: 'El auxiliar va antes del sujeto.', en: 'The auxiliary goes before the subject.' },
    },
  ],
  register: [
    {
      informal: "You'd better get going.",
      formal: 'I would recommend that you leave now.',
      note: { es: '"Had better" es muy directo y hablado; por escrito se prefieren verbos como "recommend" o "advise".', en: '"Had better" is direct and spoken; in writing, verbs like "recommend" or "advise" are preferred.' },
    },
    {
      informal: "Why don't you give it a try?",
      formal: 'You might consider giving it a try.',
      note: { es: '"You might consider + -ing" suena más cortés y distante en correos o reuniones.', en: '"You might consider + -ing" sounds more polite and distant in emails or meetings.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'You ___ (should / see) a doctor about that cough.', answer: 'should see', accept: ['ought to see'], hint: { es: 'Consejo con should + base', en: 'Advice with should + base form' } },
    { type: 'fill', prompt: 'You ___ (should / not / eat) so much sugar.', answer: "shouldn't eat", accept: ['should not eat', 'ought not to eat'], hint: { es: 'Consejo negativo', en: 'Negative advice' } },
    { type: 'fill', prompt: 'It looks like rain. You ___ (had better / take) an umbrella.', answer: 'had better take', accept: ["'d better take"], hint: { es: 'Advertencia suave', en: 'Mild warning' } },
    { type: 'choose', prompt: 'If I ___ you, I would wear the blue dress.', options: ['were', 'am', 'will be', 'would be'], answer: 'were', why: { es: 'En "If I were you" se usa were.', en: 'In "If I were you" we use were.' } },
    { type: 'choose', prompt: "Why ___ you ask your teacher for help?", options: ["don't", 'not', 'to', 'are'], answer: "don't", why: { es: 'Sugerencia: Why don\'t you + base.', en: "Suggestion: Why don't you + base form." } },
    { type: 'choose', prompt: 'How about ___ a walk after dinner?', options: ['taking', 'take', 'to take', 'took'], answer: 'taking', why: { es: 'How about + -ing.', en: 'How about + -ing.' } },
    { type: 'fix', text: 'He should to study more.', ok: false, fixed: 'He should study more.', why: { es: 'Should no lleva "to".', en: 'Should does not take "to".' } },
    { type: 'fix', text: 'She shoulds call her mother.', ok: false, fixed: 'She should call her mother.', why: { es: 'Los modales no llevan -s.', en: 'Modals do not take -s.' } },
    { type: 'fix', text: 'You had better to leave now.', ok: false, fixed: 'You had better leave now.', accept: ["You'd better leave now."], why: { es: 'Had better + verbo base.', en: 'Had better + base form.' } },
    { type: 'fix', text: 'You should see a dentist.', ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'order', answer: 'You should drink more water.' },
    { type: 'order', answer: "Why don't we go to the beach?" },
    { type: 'order', answer: 'If I were you, I would apologise.' },
    { type: 'transform', instruction: { es: 'Di lo mismo como consejo con "should".', en: 'Say the same as advice with "should".' }, from: "Why don't you take a break?", answer: 'You should take a break.', accept: [] },
    { type: 'transform', instruction: { es: 'Conviértela en una sugerencia suave con "could".', en: 'Turn it into a gentle suggestion with "could".' }, from: 'Go to the market.', answer: 'You could go to the market.', accept: [] },
  ],
};
