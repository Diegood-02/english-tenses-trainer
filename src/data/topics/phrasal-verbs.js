// Phrasal verbs separables e inseparables, y adverbios de manera
export default {
  id: 'phrasal_verbs',
  level: 'B1',
  group: 'verbs',
  icon: 'Puzzle',
  title: { es: 'Phrasal verbs: separables, inseparables y adverbios', en: 'Phrasal verbs: separable, inseparable and adverbs' },
  summary: {
    es: 'Dónde poner el objeto (sobre todo un pronombre) y dónde colocar un adverbio de manera.',
    en: 'Where to put the object (especially a pronoun) and where to place a manner adverb.',
  },
  rules: [
    {
      title: { es: 'Separables: el pronombre va en medio', en: 'Separable: the pronoun goes in the middle' },
      formula: 'verbo + sustantivo + partícula · verbo + pronombre + partícula',
      text: {
        es: 'Con un sustantivo puedes poner el objeto antes o después de la partícula. Con un pronombre (it, them, me...) debe ir siempre en medio.',
        en: 'With a noun you can put the object before or after the particle. With a pronoun (it, them, me...) it must always go in the middle.',
      },
      examples: ['She turned off the light. / She turned the light off.', 'She turned it off.', 'I need to figure this out. / I need to figure it out.'],
    },
    {
      title: { es: 'Inseparables: el objeto va después', en: 'Inseparable: the object comes after' },
      formula: 'verbo + partícula + objeto (sustantivo o pronombre)',
      text: {
        es: 'En algunos phrasal verbs nada puede separar el verbo de la partícula, ni siquiera un pronombre. Ejemplos: look after, get on with, run into, come across.',
        en: 'In some phrasal verbs nothing can separate the verb from the particle, not even a pronoun. Examples: look after, get on with, run into, come across.',
      },
      examples: ['I look after my cousins.', 'I look after them.', 'We ran into an old friend.'],
    },
    {
      title: { es: 'Phrasal verbs de tres partes', en: 'Three-part phrasal verbs' },
      formula: 'verbo + adverbio + preposición + objeto',
      text: {
        es: 'Son inseparables. Como la última palabra es una preposición, después va un sustantivo o un verbo en -ing, nunca el infinitivo.',
        en: 'They are inseparable. Because the last word is a preposition, a noun or an -ing verb follows, never the infinitive.',
      },
      examples: ["I can't put up with this noise.", "We're looking forward to seeing you.", 'She came up with a great idea.'],
    },
    {
      title: { es: 'Adverbios de manera', en: 'Manner adverbs' },
      formula: 'verbo + objeto + adverbio · adverbio + verbo',
      text: {
        es: 'Un adverbio como carefully o quickly va al final de la oración o antes del verbo principal. Nunca se coloca entre el verbo y su objeto, ni entre las dos partes de un phrasal verb inseparable.',
        en: 'An adverb like carefully or quickly goes at the end of the sentence or before the main verb. It never goes between the verb and its object, or inside an inseparable phrasal verb.',
      },
      examples: ['She set up the system carefully.', 'He quickly picked up the phone.', 'Please put them away carefully.'],
    },
  ],
  accuracy: [
    {
      wrong: 'Please turn off it.',
      right: 'Please turn it off.',
      note: { es: 'Con pronombre, el objeto va entre el verbo y la partícula.', en: 'With a pronoun, the object goes between the verb and the particle.' },
    },
    {
      wrong: 'She looks them after.',
      right: 'She looks after them.',
      note: { es: '"Look after" es inseparable.', en: '"Look after" is inseparable.' },
    },
    {
      wrong: "I'm looking forward to see you.",
      right: "I'm looking forward to seeing you.",
      note: { es: 'En "look forward to", "to" es preposición: usa -ing.', en: 'In "look forward to", "to" is a preposition: use -ing.' },
    },
    {
      wrong: 'He picked quickly up the box.',
      right: 'He quickly picked up the box. / He picked up the box quickly.',
      note: { es: 'No separes el phrasal verb con el adverbio.', en: 'Do not split the phrasal verb with the adverb.' },
    },
  ],
  register: [
    {
      informal: "Don't worry, we'll figure it out.",
      formal: 'We will determine a solution.',
      note: { es: 'Los phrasal verbs son muy comunes al hablar; en textos formales suele preferirse un verbo de una sola palabra.', en: 'Phrasal verbs are very common in speech; formal texts often prefer a single-word verb.' },
    },
    {
      informal: "I can't put up with the noise any more.",
      formal: 'I cannot tolerate the noise any longer.',
      note: { es: '"Put up with" = "tolerate" en un registro más formal.', en: '"Put up with" = "tolerate" in a more formal register.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'The music is too loud. Please turn ___ (off / it).', answer: 'it off', accept: [], hint: { es: 'Pronombre en medio', en: 'Pronoun in the middle' } },
    { type: 'fill', prompt: "I can't solve this puzzle. I can't figure ___ (it / out).", answer: 'it out', accept: [], hint: { es: 'Phrasal separable + pronombre', en: 'Separable phrasal verb + pronoun' } },
    { type: 'fill', prompt: "My sister is ill, so I'm looking ___ (after / her).", answer: 'after her', accept: [], hint: { es: 'Inseparable', en: 'Inseparable' } },
    { type: 'fill', prompt: "We're looking forward ___ (to / meet) you.", answer: 'to meeting', accept: [], hint: { es: 'to es preposición', en: 'to is a preposition' } },
    { type: 'choose', prompt: "I've lost my keys. Can you help me look ___ them?", options: ['for', 'forward', 'up', 'out'], answer: 'for', why: { es: 'Look for = buscar.', en: 'Look for = search for.' } },
    { type: 'choose', prompt: 'I bought a new router and set ___ yesterday.', options: ['it up', 'up it', 'up', 'it'], answer: 'it up', why: { es: 'Con pronombre: verbo + it + partícula.', en: 'With a pronoun: verb + it + particle.' } },
    { type: 'choose', prompt: 'He explained the problem ___ .', options: ['clearly', 'clear', 'cleary', 'clearness'], answer: 'clearly', why: { es: 'Un adverbio de manera termina en -ly.', en: 'A manner adverb ends in -ly.' } },
    { type: 'choose', prompt: "I can't put ___ the noise any longer.", options: ['up with', 'up', 'on with', 'out'], answer: 'up with', why: { es: 'Put up with = soportar.', en: 'Put up with = tolerate.' } },
    { type: 'fix', text: 'Please turn off it.', ok: false, fixed: 'Please turn it off.', why: { es: 'El pronombre va en medio.', en: 'The pronoun goes in the middle.' } },
    { type: 'fix', text: 'She looks after her grandmother.', ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'fix', text: 'He picked quickly up the phone.', ok: false, fixed: 'He quickly picked up the phone.', accept: ['He picked up the phone quickly.', 'He picked the phone up quickly.'], why: { es: 'El adverbio no separa el verbo y la partícula.', en: 'The adverb does not split the verb and particle.' } },
    { type: 'fix', text: "I'm looking forward to see you.", ok: false, fixed: "I'm looking forward to seeing you.", why: { es: 'Después de "to" (preposición): -ing.', en: 'After "to" (a preposition): -ing.' } },
    { type: 'order', answer: 'She set it up very carefully.' },
    { type: 'order', answer: "I can't put up with this noise." },
    { type: 'order', answer: 'We came up with a great idea.' },
    { type: 'transform', instruction: { es: 'Sustituye el sustantivo por un pronombre.', en: 'Replace the noun with a pronoun.' }, from: 'She switched off the light.', answer: 'She switched it off.', accept: [] },
    { type: 'transform', instruction: { es: 'Sustituye el sustantivo por un pronombre.', en: 'Replace the noun with a pronoun.' }, from: 'I look after my cousins.', answer: 'I look after them.', accept: [] },
  ],
};
