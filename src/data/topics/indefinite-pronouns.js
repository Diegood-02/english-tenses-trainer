// Pronombres indefinidos: some-, any-, no-, every- + -one / -body / -thing / -where
export default {
  id: 'indefinite_pronouns',
  level: 'A2',
  group: 'nouns',
  icon: 'Users',
  title: { es: 'Pronombres indefinidos: someone, anything, nowhere...', en: 'Indefinite pronouns: someone, anything, nowhere...' },
  summary: {
    es: 'Hablar de personas, cosas y lugares sin decir cuáles: every-, some-, any- y no-.',
    en: 'Talking about people, things and places without saying which: every-, some-, any- and no-.',
  },
  rules: [
    {
      title: { es: 'Cómo se forman', en: 'How they are formed' },
      formula: 'every- / some- / any- / no- + -one / -body / -thing / -where',
      text: {
        es: '-one y -body son personas (con el mismo significado), -thing son cosas y -where son lugares. Every- = todos, some- = alguno, any- = cualquiera o ninguno, no- = ninguno.',
        en: '-one and -body are people (same meaning), -thing is for things and -where is for places. Every- = all, some- = a certain one, any- = it does not matter which or none, no- = none.',
      },
      examples: ['Everyone is here.', 'I need something to eat.', "She can't find her keys anywhere.", 'There is nowhere to park.'],
    },
    {
      title: { es: 'some- vs. any-', en: 'some- vs. any-' },
      formula: 'some-: afirmativas, ofertas, peticiones · any-: negativas y preguntas',
      text: {
        es: 'Usa some- en oraciones afirmativas y en ofertas o peticiones en las que esperas un "sí". Usa any- en negativas y preguntas neutrales. En afirmativas, any- significa "cualquiera": "Anyone can join".',
        en: 'Use some- in affirmative sentences and in offers or requests where you expect "yes". Use any- in negatives and neutral questions. In affirmatives, any- means "it does not matter who": "Anyone can join".',
      },
      examples: ['Would you like something to drink?', "I don't know anyone here.", 'Is there anything in the fridge?', 'Anyone can learn to swim.'],
    },
    {
      title: { es: 'no-: el verbo va en afirmativo', en: 'no-: the verb stays affirmative' },
      formula: 'no- + verbo afirmativo  =  not + verbo + any-',
      text: {
        es: 'No- ya contiene la negación, así que no se agrega otra. Puedes decir "I saw nothing" o "I didn\'t see anything", pero nunca "I didn\'t see nothing".',
        en: 'No- already contains the negation, so you do not add another. You can say "I saw nothing" or "I didn\'t see anything", but never "I didn\'t see nothing".',
      },
      examples: ['Nobody called.', "There's nothing to do.", "I didn't see anybody. / I saw nobody."],
    },
    {
      title: { es: 'Verbo en singular y "their"', en: 'Singular verb and "their"' },
      formula: 'everyone / someone + verbo singular (+ they / their)',
      text: {
        es: 'Aunque everyone signifique "todos", el verbo va en singular. Para referirse a ellos en inglés cotidiano se usa "they / their", sin importar el género.',
        en: 'Even though everyone means "all people", the verb is singular. In everyday English we refer back with "they / their", whatever the gender.',
      },
      examples: ['Everybody is ready.', 'Everyone has their own phone.', 'Someone left their umbrella here.'],
    },
  ],
  accuracy: [
    {
      wrong: "I don't know nothing about it.",
      right: "I don't know anything about it. / I know nothing about it.",
      note: { es: 'No uses doble negación: elige "not ... any-" o "no-".', en: 'Do not use a double negative: choose "not ... any-" or "no-".' },
    },
    {
      wrong: 'Everybody are late today.',
      right: 'Everybody is late today.',
      note: { es: 'Everybody / everyone llevan verbo singular.', en: 'Everybody / everyone take a singular verb.' },
    },
    {
      wrong: "There isn't nobody in the office.",
      right: "There isn't anybody in the office. / There is nobody in the office.",
      note: { es: 'Con "isn\'t" usa any-.', en: 'After "isn\'t" use any-.' },
    },
    {
      wrong: "I'm bored. There's anything to do.",
      right: "I'm bored. There's nothing to do.",
      note: { es: 'Para negar sin "not", usa no-.', en: 'To negate without "not", use no-.' },
    },
    {
      wrong: 'Everyone have their own phone.',
      right: 'Everyone has their own phone.',
      note: { es: 'Singular: has, no have.', en: 'Singular: has, not have.' },
    },
  ],
  register: [
    {
      informal: 'Anyone got a pen?',
      formal: 'Does anyone have a pen?',
      note: { es: 'En conversación se omite el auxiliar y el sujeto. Por escrito, la pregunta completa.', en: 'In conversation the auxiliary and subject are dropped. In writing, use the full question.' },
    },
    {
      informal: "Someone's left their keys here.",
      formal: 'Someone has left his or her keys here.',
      note: { es: '"Their" es natural hablando; algunos textos formales todavía usan "his or her".', en: '"Their" is natural when speaking; some formal texts still use "his or her".' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: "I didn't see ___ (any + person) I knew at the party.", answer: 'anyone', accept: ['anybody'], hint: { es: 'Negativa + persona', en: 'Negative + person' } },
    { type: 'fill', prompt: 'Would you like ___ (some + thing) to drink?', answer: 'something', accept: [], hint: { es: 'Oferta', en: 'Offer' } },
    { type: 'fill', prompt: '___ (no + person) was at home, so we left a note.', answer: 'Nobody', accept: ['No one', 'Noone'], hint: { es: 'Sujeto negativo', en: 'Negative subject' } },
    { type: 'fill', prompt: "I've looked ___ (every + place) for my glasses, but I can't find them.", answer: 'everywhere', accept: [], hint: { es: 'En todos los lugares', en: 'In all places' } },
    { type: 'choose', prompt: "There isn't ___ in the fridge.", options: ['anything', 'something', 'nothing', 'everywhere'], answer: 'anything', why: { es: 'Con "isn\'t" se usa any-.', en: 'After "isn\'t" we use any-.' } },
    { type: 'choose', prompt: '___ is perfect. Everyone makes mistakes.', options: ['Nobody', 'Anybody', 'Somebody', 'Everywhere'], answer: 'Nobody', why: { es: 'Nobody is perfect: nadie es perfecto.', en: 'Nobody is perfect.' } },
    { type: 'choose', prompt: 'Can I ask you ___? It is a bit personal.', options: ['something', 'nothing', 'everywhere', 'nobody'], answer: 'something', why: { es: 'Petición en la que esperas un sí: some-.', en: 'A request where you expect "yes": some-.' } },
    { type: 'choose', prompt: 'Everyone ___ ready for the test.', options: ['is', 'are', 'be', 'were'], answer: 'is', why: { es: 'Everyone lleva verbo singular.', en: 'Everyone takes a singular verb.' } },
    { type: 'fix', text: "I don't know nothing about it.", ok: false, fixed: "I don't know anything about it.", accept: ['I know nothing about it.'], why: { es: 'Doble negación.', en: 'Double negative.' } },
    { type: 'fix', text: 'Everybody are late today.', ok: false, fixed: 'Everybody is late today.', why: { es: 'Everybody lleva verbo singular.', en: 'Everybody takes a singular verb.' } },
    { type: 'fix', text: 'Someone left their umbrella here.', ok: true, why: { es: 'Correcta: "their" es natural con someone.', en: 'Correct: "their" is natural with someone.' } },
    { type: 'fix', text: "There isn't nobody in the office.", ok: false, fixed: "There isn't anybody in the office.", accept: ["There isn't anyone in the office.", 'There is nobody in the office.', 'There is no one in the office.', "There's nobody in the office."], why: { es: 'Doble negación: usa any- o cambia a "is nobody".', en: 'Double negative: use any- or change to "is nobody".' } },
    { type: 'order', answer: 'Does anyone know where he lives?' },
    { type: 'order', answer: 'Nothing special happened yesterday.' },
    { type: 'order', answer: 'Would you like something to drink?' },
    { type: 'transform', instruction: { es: 'Hazla negativa con "anything".', en: 'Make it negative with "anything".' }, from: 'I bought something.', answer: "I didn't buy anything.", accept: [] },
    { type: 'transform', instruction: { es: 'Reescribe con "nobody".', en: 'Rewrite with "nobody".' }, from: "There isn't anybody at home.", answer: 'There is nobody at home.', accept: ['Nobody is at home.', "There's nobody at home.", 'There is no one at home.', 'Nobody is home.'] },
  ],
};
