// Artículos: a / an / the / sin artículo
export default {
  id: 'articles',
  level: 'A2',
  group: 'nouns',
  icon: 'BookMarked',
  title: { es: 'Artículos: a, an, the y sin artículo', en: 'Articles: a, an, the and no article' },
  summary: {
    es: 'Cuándo usar a / an, cuándo the y cuándo no poner nada, con las excepciones más comunes.',
    en: 'When to use a / an, when to use the and when to use nothing, with the most common exceptions.',
  },
  rules: [
    {
      title: { es: 'a / an: algo nuevo, cualquiera, profesiones', en: 'a / an: something new, any, jobs' },
      formula: 'a + sonido consonante · an + sonido vocal',
      text: {
        es: 'Se usan con sustantivos singulares contables cuando mencionas algo por primera vez o hablas de uno cualquiera. También con profesiones. Importa el sonido, no la letra: an hour, a university.',
        en: 'Use them with singular countable nouns when you mention something for the first time or mean any one. Also with jobs. The sound matters, not the letter: an hour, a university.',
      },
      examples: ['I saw a dog in the park.', 'She is an engineer.', 'He wants to be a university professor.'],
    },
    {
      title: { es: 'the: algo conocido o único', en: 'the: something known or unique' },
      formula: 'the + sustantivo conocido / único / superlativo / ordinal',
      text: {
        es: 'Úsalo cuando quien escucha sabe de cuál hablas: ya se mencionó, es único (the sun) o se entiende por el contexto. También con superlativos y ordinales.',
        en: 'Use it when the listener knows which one you mean: it was already mentioned, it is unique (the sun) or it is clear from context. Also with superlatives and ordinals.',
      },
      examples: ['I bought a jacket. The jacket is warm.', 'Everest is the highest mountain in the world.', 'This is the first time I have been here.'],
    },
    {
      title: { es: 'Sin artículo', en: 'No article' },
      formula: 'plurales y no contables en general · nombres propios · idiomas · deportes',
      text: {
        es: 'No pongas artículo al hablar en general de plurales o no contables (I love music), con nombres propios, la mayoría de países y ciudades, idiomas, comidas, deportes y días.',
        en: 'Use no article when speaking in general about plurals or uncountables (I love music), with proper names, most countries and cities, languages, meals, sports and days.',
      },
      examples: ['Life is beautiful.', 'She speaks Italian and plays tennis.', 'We had lunch in Peru.'],
    },
    {
      title: { es: 'Excepciones frecuentes', en: 'Common exceptions' },
      formula: 'the USA, the Alps, the Nile · go to school / bed / work / home',
      text: {
        es: 'Con the: países en plural o con "Republic / States / Kingdom" (the USA, the UK), cordilleras, océanos y ríos. Sin the: school, bed, work, home y church cuando hablas de su uso habitual.',
        en: 'With the: plural countries or those with "Republic / States / Kingdom" (the USA, the UK), mountain ranges, oceans and rivers. Without the: school, bed, work, home and church when you mean their usual purpose.',
      },
      examples: ['The Nile is the longest river in Africa.', 'My parents go to bed early.', 'I go to work by bus.'],
    },
  ],
  accuracy: [
    {
      wrong: 'She is teacher.',
      right: 'She is a teacher.',
      note: { es: 'Las profesiones llevan a / an.', en: 'Jobs take a / an.' },
    },
    {
      wrong: 'I have an university degree.',
      right: 'I have a university degree.',
      note: { es: 'University empieza con sonido /j/ (consonante): a.', en: 'University starts with a /j/ sound (consonant): a.' },
    },
    {
      wrong: 'The life is beautiful.',
      right: 'Life is beautiful.',
      note: { es: 'En general, sin artículo.', en: 'In general, no article.' },
    },
    {
      wrong: 'He goes to the school by bus.',
      right: 'He goes to school by bus.',
      note: { es: 'Uso habitual como estudiante: sin the.', en: 'Usual use as a student: no the.' },
    },
  ],
  register: [
    {
      informal: 'Got a minute?',
      formal: 'Do you have a minute?',
      note: { es: 'Al hablar se omiten palabras; por escrito, la frase completa.', en: 'In speech words are dropped; in writing use the full sentence.' },
    },
    {
      informal: 'Man arrested after robbery',
      formal: 'A man has been arrested after a robbery.',
      note: { es: 'Los titulares omiten artículos; los textos normales no.', en: 'Headlines drop articles; normal texts do not.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'I saw ___ elephant at the zoo. (a / an)', answer: 'an', accept: [], hint: { es: 'Sonido vocal', en: 'Vowel sound' } },
    { type: 'fill', prompt: 'Yesterday I bought a jacket. ___ jacket is really warm. (a / the)', answer: 'the', accept: [], hint: { es: 'Segunda mención', en: 'Second mention' } },
    { type: 'fill', prompt: 'My sister is ___ engineer. (a / an)', answer: 'an', accept: [], hint: { es: 'Profesión', en: 'Job' } },
    { type: 'fill', prompt: 'Mount Everest is ___ highest mountain in the world. (a / the)', answer: 'the', accept: [], hint: { es: 'Superlativo', en: 'Superlative' } },
    { type: 'choose', prompt: 'I usually go to ___ by bus.', options: ['work', 'the work', 'a work', 'an work'], answer: 'work', why: { es: 'Go to work: sin artículo.', en: 'Go to work: no article.' } },
    { type: 'choose', prompt: '___ Nile is the longest river in Africa.', options: ['The', 'A', 'An', 'Some'], answer: 'The', why: { es: 'Los ríos llevan the.', en: 'Rivers take the.' } },
    { type: 'choose', prompt: 'He wants to be ___ university professor.', options: ['a', 'an', 'the', 'some'], answer: 'a', why: { es: 'University suena /ju/: a.', en: 'University sounds /ju/: a.' } },
    { type: 'choose', prompt: 'She waited for ___ hour.', options: ['an', 'a', 'the', 'some'], answer: 'an', why: { es: 'La h de hour es muda: sonido vocal.', en: 'The h in hour is silent: vowel sound.' } },
    { type: 'fix', text: 'My brother is doctor.', ok: false, fixed: 'My brother is a doctor.', why: { es: 'Las profesiones llevan a / an.', en: 'Jobs take a / an.' } },
    { type: 'fix', text: 'I have an university degree.', ok: false, fixed: 'I have a university degree.', why: { es: 'Sonido /j/: a.', en: '/j/ sound: a.' } },
    { type: 'fix', text: 'The sun rises in the east.', ok: true, why: { es: 'Correcta: sustantivos únicos.', en: 'Correct: unique nouns.' } },
    { type: 'fix', text: 'She plays the tennis every Sunday.', ok: false, fixed: 'She plays tennis every Sunday.', why: { es: 'Los deportes no llevan artículo.', en: 'Sports take no article.' } },
    { type: 'order', answer: 'We stayed in a hotel near the beach.' },
    { type: 'order', answer: 'The moon looks very bright tonight.' },
    { type: 'order', answer: 'My parents go to bed early.' },
    { type: 'transform', instruction: { es: 'Usa el artículo correcto en la segunda oración (mención conocida).', en: 'Use the correct article in the second sentence (known mention).' }, from: 'I met a woman at the party. A woman was very friendly.', answer: 'I met a woman at the party. The woman was very friendly.', accept: [] },
    { type: 'transform', instruction: { es: 'Usa el superlativo de "expensive".', en: 'Use the superlative of "expensive".' }, from: 'This is an expensive hotel in the city.', answer: 'This is the most expensive hotel in the city.', accept: [] },
  ],
};
