// Comparaciones de igualdad: (not) as ... as, twice as ... as, the same as
export default {
  id: 'as_as',
  level: 'B1',
  group: 'comparison',
  icon: 'Equal',
  title: { es: 'Comparaciones: (not) as ... as', en: 'Comparisons: (not) as ... as' },
  summary: {
    es: 'Decir que dos cosas son iguales, o que una no llega al nivel de la otra.',
    en: 'Saying that two things are equal, or that one does not reach the level of the other.',
  },
  rules: [
    {
      title: { es: 'as + adjetivo / adverbio + as', en: 'as + adjective / adverb + as' },
      formula: 'as + adjetivo / adverbio + as',
      text: {
        es: 'Para decir que dos cosas son iguales. El adjetivo o adverbio va en su forma normal, sin -er ni "more". Después de "as" puede ir un pronombre o una cláusula corta.',
        en: 'To say that two things are equal. The adjective or adverb stays in its basic form, with no -er or "more". After "as" you can use a pronoun or a short clause.',
      },
      examples: ['She is as tall as her brother.', 'He runs as fast as I do.', 'Speak as clearly as you can.'],
    },
    {
      title: { es: 'not as ... as y less ... than', en: 'not as ... as and less ... than' },
      formula: "not as + adjetivo + as  =  less + adjetivo + than",
      text: {
        es: '"Not as ... as" dice que el primero tiene menos de esa cualidad. Significa casi lo mismo que "less ... than", pero se usa más en la conversación.',
        en: '"Not as ... as" says that the first one has less of that quality. It means almost the same as "less ... than", but it is more common in conversation.',
      },
      examples: ["This film isn't as good as the book.", 'This film is less interesting than the book.', "It's not as cold as yesterday."],
    },
    {
      title: { es: 'as many / as much + sustantivo + as', en: 'as many / as much + noun + as' },
      formula: 'as many + plural + as · as much + incontable + as',
      text: {
        es: 'Con sustantivos contables en plural se usa "as many"; con incontables, "as much". También sirve en negativas: "not as many ... as".',
        en: 'With plural countable nouns use "as many"; with uncountable nouns use "as much". It also works in negatives: "not as many ... as".',
      },
      examples: ['I have as many books as you.', "There isn't as much traffic as usual.", "We don't have as many chairs as guests."],
    },
    {
      title: { es: 'twice as ... as, the same as, different from', en: 'twice as ... as, the same as, different from' },
      formula: 'twice / half as + adj + as · the same as · different from',
      text: {
        es: 'Con "twice", "three times" o "half" se indica cuántas veces es mayor o menor algo. Para decir que algo es idéntico se usa "the same as" (con "the"). "Different" va con "from".',
        en: 'With "twice", "three times" or "half" you say how many times bigger or smaller something is. To say something is identical use "the same as" (with "the"). "Different" goes with "from".',
      },
      examples: ['This bag is twice as heavy as that one.', 'Her phone is the same as mine.', 'His accent is different from mine.'],
    },
  ],
  accuracy: [
    {
      wrong: 'She is as tall than her mother.',
      right: 'She is as tall as her mother.',
      note: { es: 'La igualdad usa "as ... as", no "than". "Than" es solo para comparativos (-er / more).', en: 'Equality uses "as ... as", not "than". "Than" is only for comparatives (-er / more).' },
    },
    {
      wrong: 'We have as much problems as before.',
      right: 'We have as many problems as before.',
      note: { es: 'Problems es contable: as many.', en: 'Problems is countable: as many.' },
    },
    {
      wrong: 'My phone is same as yours.',
      right: 'My phone is the same as yours.',
      note: { es: '"The same as" siempre lleva "the".', en: '"The same as" always takes "the".' },
    },
    {
      wrong: 'The exam was not as difficult than I expected.',
      right: 'The exam was not as difficult as I expected.',
      note: { es: 'El segundo elemento también se introduce con "as".', en: 'The second element is also introduced with "as".' },
    },
  ],
  register: [
    {
      informal: "He isn't as tall as me.",
      formal: "He isn't as tall as I am.",
      note: { es: 'En conversación se usa el pronombre objeto ("me"); en textos formales, "I am".', en: 'In conversation we use the object pronoun ("me"); in formal texts, "I am".' },
    },
    {
      informal: "Not as good as I'd hoped, to be honest.",
      formal: 'The results were not as favourable as anticipated.',
      note: { es: 'Hablado: frase corta y personal. Escrito formal: vocabulario más técnico y sin contracciones.', en: 'Spoken: short, personal phrase. Formal writing: more technical vocabulary and no contractions.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'My new flat is ___ (big) my old one.', answer: 'as big as', accept: [], hint: { es: 'Igualdad con adjetivo', en: 'Equality with an adjective' } },
    { type: 'fill', prompt: "I don't have ___ (much) free time as I used to.", answer: 'as much', accept: [], hint: { es: 'Incontable, negativa', en: 'Uncountable, negative' } },
    { type: 'fill', prompt: 'She speaks English ___ (fluently) her teacher.', answer: 'as fluently as', accept: [], hint: { es: 'Igualdad con adverbio', en: 'Equality with an adverb' } },
    { type: 'fill', prompt: 'This suitcase weighs 20 kg and that one weighs 10 kg. This one is ___ (heavy) that one.', answer: 'twice as heavy as', accept: ['two times as heavy as'], hint: { es: 'Doble de pesado', en: 'Double the weight' } },
    { type: 'choose', prompt: "Maria isn't ___ tall as her sister.", options: ['as', 'than', 'that', 'like'], answer: 'as', why: { es: 'Not as ... as.', en: 'Not as ... as.' } },
    { type: 'choose', prompt: "There aren't ___ chairs as people.", options: ['as many', 'as much', 'more many', 'as a lot of'], answer: 'as many', why: { es: 'Chairs es contable en plural.', en: 'Chairs is a plural countable noun.' } },
    { type: 'choose', prompt: 'Your answer is the same ___ mine.', options: ['as', 'than', 'to', 'like'], answer: 'as', why: { es: 'The same as.', en: 'The same as.' } },
    { type: 'choose', prompt: 'His accent is different ___ mine.', options: ['from', 'as', 'that', 'of'], answer: 'from', why: { es: 'Different from.', en: 'Different from.' } },
    { type: 'fix', text: 'She is as tall than her mother.', ok: false, fixed: 'She is as tall as her mother.', why: { es: 'La igualdad usa as ... as.', en: 'Equality uses as ... as.' } },
    { type: 'fix', text: 'We have as much problems as before.', ok: false, fixed: 'We have as many problems as before.', why: { es: 'Problems es contable: as many.', en: 'Problems is countable: as many.' } },
    { type: 'fix', text: 'The exam was not as difficult as I expected.', ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'fix', text: 'My phone is same as yours.', ok: false, fixed: 'My phone is the same as yours.', why: { es: 'Falta "the".', en: 'The article "the" is missing.' } },
    { type: 'order', answer: "He doesn't run as fast as his brother." },
    { type: 'order', answer: 'Is the hotel as expensive as the hostel?' },
    { type: 'order', answer: 'There is twice as much sugar as flour.' },
    { type: 'transform', instruction: { es: 'Reescribe con "not as ... as" (sin cambiar el significado).', en: 'Rewrite with "not as ... as" (keep the meaning).' }, from: 'Tea is cheaper than coffee.', answer: "Coffee isn't as cheap as tea.", accept: [] },
    { type: 'transform', instruction: { es: 'Combina las dos oraciones con "as many ... as".', en: 'Combine the two sentences with "as many ... as".' }, from: 'I have ten cousins. You have ten cousins.', answer: 'I have as many cousins as you.', accept: ['I have as many cousins as you do.', 'You have as many cousins as I do.', 'You have as many cousins as me.', 'I have as many cousins as you have.'] },
  ],
};
