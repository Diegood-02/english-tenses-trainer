// Preguntas y afirmaciones indirectas: orden de oración afirmativa
export default {
  id: 'indirect_questions',
  level: 'B1',
  group: 'reporting',
  icon: 'MessageCircle',
  title: { es: 'Preguntas indirectas', en: 'Indirect questions' },
  summary: {
    es: 'Do you know where the station is? Después de la frase introductoria el orden es el de una oración afirmativa.',
    en: 'Do you know where the station is? After the opening phrase the word order is that of a statement.',
  },
  rules: [
    {
      title: { es: 'Con where, what, when, how...', en: 'With where, what, when, how...' },
      formula: 'frase introductoria + palabra wh- + sujeto + verbo',
      text: {
        es: 'Sin do / does / did y sin invertir sujeto y verbo. El verbo vuelve a su forma normal: "What time does it start?" → "Do you know what time it starts?"',
        en: 'No do / does / did and no inversion of subject and verb. The verb goes back to its normal form: "What time does it start?" → "Do you know what time it starts?"',
      },
      examples: ['Do you know where the station is?', 'Could you tell me what time the shop opens?', "I don't know where he went."],
    },
    {
      title: { es: 'Preguntas de sí / no: if o whether', en: 'Yes / no questions: if or whether' },
      formula: 'frase introductoria + if / whether + sujeto + verbo',
      text: {
        es: 'Como no hay palabra wh-, se añade "if" o "whether" (más formal). Aquí tampoco hay do / does / did.',
        en: 'Since there is no wh- word, add "if" or "whether" (more formal). There is no do / does / did here either.',
      },
      examples: ['I wonder if she likes pizza.', "I don't know whether the museum is open.", 'Do you know if he has finished?'],
    },
    {
      title: { es: 'Frases introductorias y puntuación', en: 'Opening phrases and punctuation' },
      formula: 'Do you know / Could you tell me / I wonder / I\'d like to know / I have no idea',
      text: {
        es: 'Solo usas "?" si la frase de inicio es una pregunta (Do you know...? Could you tell me...?). Con "I wonder" o "I don\'t know" termina en punto. Estas frases hacen la pregunta más cortés.',
        en: 'Use "?" only if the opening phrase is a question (Do you know...? Could you tell me...?). With "I wonder" or "I don\'t know" end with a full stop. These phrases make the question more polite.',
      },
      examples: ['Do you have any idea what time it is?', "I'd like to know whether the shop is open.", 'I wonder why she left.'],
    },
    {
      title: { es: 'Afirmaciones indirectas', en: 'Indirect statements' },
      formula: "I don't know / I'm not sure / I can't remember + wh- + sujeto + verbo",
      text: {
        es: 'El mismo orden se usa en afirmaciones: "I can\'t remember where I parked." Si la pregunta original lleva auxiliar do, desaparece y el verbo toma el tiempo correcto.',
        en: 'The same order is used in statements: "I can\'t remember where I parked." If the original question has the auxiliary do, it disappears and the verb takes the correct tense.',
      },
      examples: ["I can't remember where I parked.", "She isn't sure when the train arrives.", 'Nobody knows how they did it.'],
    },
  ],
  accuracy: [
    {
      wrong: 'Do you know where is the station?',
      right: 'Do you know where the station is?',
      note: { es: 'Sujeto antes del verbo: no invertir.', en: 'Subject before the verb: no inversion.' },
    },
    {
      wrong: 'Could you tell me what time does the shop open?',
      right: 'Could you tell me what time the shop opens?',
      note: { es: 'Sin does: el verbo lleva la -s.', en: 'No does: the verb takes the -s.' },
    },
    {
      wrong: 'I wonder does she like it.',
      right: 'I wonder if she likes it.',
      note: { es: 'Añade if o whether y quita does.', en: 'Add if or whether and drop does.' },
    },
    {
      wrong: "I don't know where did he go.",
      right: "I don't know where he went.",
      note: { es: 'Sin did: el verbo va en pasado.', en: 'No did: the verb goes in the past.' },
    },
  ],
  register: [
    {
      informal: "Where's the loo?",
      formal: 'Could you tell me where the restroom is?',
      note: { es: 'La pregunta indirecta suena más cortés, ideal con desconocidos.', en: 'The indirect question sounds more polite, ideal with strangers.' },
    },
    {
      informal: 'Know what time it starts?',
      formal: 'Do you know what time it starts?',
      note: { es: 'Al hablar se omite "Do you"; por escrito, no.', en: 'In speech "Do you" is dropped; in writing it is not.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'Where is the post office? → Do you know where the post office ___?', answer: 'is', accept: [], hint: { es: 'Orden afirmativo', en: 'Statement order' } },
    { type: 'fill', prompt: 'Could you tell me what time the train ___ (leave)?', answer: 'leaves', accept: [], hint: { es: 'Sin does', en: 'No does' } },
    { type: 'fill', prompt: 'Does she like pizza? → I wonder ___ she likes pizza.', answer: 'if', accept: ['whether'], hint: { es: 'Pregunta de sí / no', en: 'Yes / no question' } },
    { type: 'fill', prompt: 'I have no idea where he ___ (go).', answer: 'went', accept: [], hint: { es: 'Pasado, sin did', en: 'Past, no did' } },
    { type: 'choose', prompt: 'Do you know where ___?', options: ['the museum is', 'is the museum', 'does the museum', 'the museum does'], answer: 'the museum is', why: { es: 'Sujeto + verbo, sin inversión.', en: 'Subject + verb, no inversion.' } },
    { type: 'choose', prompt: 'Can you tell me ___ the bank opens?', options: ['what time', 'what time does', 'at what time does', 'time what'], answer: 'what time', why: { es: 'Sin does tras la palabra wh-.', en: 'No does after the wh- word.' } },
    { type: 'choose', prompt: "I don't know ___ he will come.", options: ['if', 'that does', 'what', 'do'], answer: 'if', why: { es: 'Pregunta de sí / no: if.', en: 'Yes / no question: if.' } },
    { type: 'fix', text: 'Do you know where is the bus stop?', ok: false, fixed: 'Do you know where the bus stop is?', why: { es: 'Sujeto antes del verbo.', en: 'Subject before the verb.' } },
    { type: 'fix', text: 'Could you tell me what time does the film start?', ok: false, fixed: 'Could you tell me what time the film starts?', why: { es: 'Sin does; el verbo lleva -s.', en: 'No does; the verb takes -s.' } },
    { type: 'fix', text: 'I wonder if she is at home.', ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'fix', text: "I don't know where did they park.", ok: false, fixed: "I don't know where they parked.", why: { es: 'Sin did: pasado simple.', en: 'No did: past simple.' } },
    { type: 'order', answer: 'Do you know where the station is?' },
    { type: 'order', answer: 'Could you tell me how much this costs?' },
    { type: 'order', answer: 'I wonder if he has finished yet.' },
    { type: 'order', answer: 'Do you have any idea what time it is?' },
    { type: 'order', answer: "I'd like to know whether the shop is open." },
    { type: 'transform', instruction: { es: 'Conviértela en pregunta indirecta con "Do you know...".', en: 'Turn it into an indirect question with "Do you know...".' }, from: 'Where does Paula live?', answer: 'Do you know where Paula lives?', accept: [] },
    { type: 'transform', instruction: { es: 'Empieza con "I wonder if".', en: 'Start with "I wonder if".' }, from: 'Is the museum open on Mondays?', answer: 'I wonder if the museum is open on Mondays.', accept: ['I wonder whether the museum is open on Mondays.'] },
  ],
};
