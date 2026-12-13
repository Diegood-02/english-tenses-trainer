// Condicionales reales: cero y primer condicional (if / when / unless)
export default {
  id: 'cond_real',
  level: 'A2',
  group: 'conditionals',
  icon: 'GitBranch',
  title: { es: 'Condicionales reales: if y when', en: 'Real conditionals: if and when' },
  summary: {
    es: 'Situaciones posibles o seguras en presente y futuro: If it rains, I\'ll stay home.',
    en: 'Possible or certain situations in the present and future: If it rains, I\'ll stay home.',
  },
  rules: [
    {
      title: { es: 'Futuro real (primer condicional)', en: 'Real future (first conditional)' },
      formula: 'If + presente simple, will + base',
      text: {
        es: 'La condición es posible. En la parte con "if" va presente simple, aunque hablemos del futuro; "will" solo va en el resultado.',
        en: 'The condition is possible. The "if" part takes the present simple even though we talk about the future; "will" only goes in the result.',
      },
      examples: ["If it rains, I'll stay home.", "She'll be late if she misses the bus.", "If you don't hurry, we won't catch the train."],
    },
    {
      title: { es: 'Verdades generales (condicional cero)', en: 'General truths (zero conditional)' },
      formula: 'If + presente simple, presente simple',
      text: {
        es: 'Para hechos y rutinas que siempre pasan. Aquí "if" casi equivale a "whenever".',
        en: 'For facts and routines that always happen. Here "if" is almost "whenever".',
      },
      examples: ['If you heat ice, it melts.', 'If I drink coffee at night, I can\'t sleep.'],
    },
    {
      title: { es: 'if vs. when y unless', en: 'if vs. when and unless' },
      formula: 'when = seguro · if = posible · unless = if ... not',
      text: {
        es: '"When" se usa si estás seguro de que pasará; "if" si puede pasar o no. "Unless" significa "a menos que" y ya trae la negación.',
        en: '"When" is for things you are sure will happen; "if" for things that may or may not. "Unless" means "if ... not" and already carries the negation.',
      },
      examples: ["I'll call you when I arrive.", "I'll call you if I have time.", "We'll go unless it rains."],
    },
    {
      title: { es: 'Orden de las cláusulas y coma', en: 'Clause order and comma' },
      formula: 'If ..., ...  /  ... if ...',
      text: {
        es: 'Si "if" va al inicio, se pone coma. Si va al final, no. El significado es el mismo. El resultado también puede ser un imperativo o can / must / should.',
        en: 'If the "if" clause comes first, add a comma. If it comes last, no comma. The meaning is the same. The result can also be an imperative or can / must / should.',
      },
      examples: ['If you see Ana, tell her to call me.', 'You can stay here if you want.'],
    },
  ],
  accuracy: [
    {
      wrong: "If it will rain, I'll stay home.",
      right: "If it rains, I'll stay home.",
      note: { es: 'Nunca "will" justo después de if (ni de when) para el futuro.', en: 'Never "will" right after if (or when) for the future.' },
    },
    {
      wrong: "I'll call you when I will arrive.",
      right: "I'll call you when I arrive.",
      note: { es: 'Después de when también va presente simple.', en: 'After when you also use the present simple.' },
    },
    {
      wrong: "I won't go unless it doesn't rain.",
      right: "I won't go unless it stops raining. / I won't go if it doesn't stop raining.",
      note: { es: 'Unless ya es negativo: no le pongas otra negación.', en: 'Unless is already negative: do not add another negation.' },
    },
    {
      wrong: 'If you will help me, I will finish sooner.',
      right: "If you help me, I'll finish sooner.",
      note: { es: 'Solo "will" en el resultado (excepto peticiones corteses: "If you\'ll wait here...").', en: 'Only "will" in the result (except polite requests: "If you\'ll wait here...").' },
    },
  ],
  register: [
    {
      informal: "If you need anything, just give me a shout.",
      formal: 'Should you require any assistance, please contact us.',
      note: { es: 'La inversión con "Should" (sin if) suena muy formal y se usa en correos y avisos.', en: 'Inversion with "Should" (no if) sounds very formal and appears in emails and notices.' },
    },
    {
      informal: "Unless I hear from you, I'll assume it's fine.",
      formal: 'Unless we receive notification, the booking will be confirmed.',
      note: { es: 'Unless es común en ambos registros; en formal se prefiere el pasivo.', en: 'Unless works in both registers; formal writing prefers the passive.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: "If she ___ (study), she'll pass the exam.", answer: 'studies', accept: [], hint: { es: 'Presente simple tras if', en: 'Present simple after if' } },
    { type: 'fill', prompt: "If we miss the bus, we ___ (be) late.", answer: 'will be', accept: ["'ll be"], hint: { es: 'Resultado: will + base', en: 'Result: will + base form' } },
    { type: 'fill', prompt: 'If you ___ (not / hurry), you will miss the train.', answer: "don't hurry", accept: ['do not hurry'], hint: { es: 'Negativa en presente', en: 'Present negative' } },
    { type: 'fill', prompt: 'When water ___ (reach) 100 degrees, it boils.', answer: 'reaches', accept: [], hint: { es: 'Verdad general', en: 'General truth' } },
    { type: 'choose', prompt: "I'll text you ___ I get home. I'm sure it'll be before nine.", options: ['when', 'if', 'unless', 'although'], answer: 'when', why: { es: 'Es seguro que llegarás: when.', en: 'You are sure to arrive: when.' } },
    { type: 'choose', prompt: "We'll have a picnic ___ it rains.", options: ['unless', 'when', 'since', 'so'], answer: 'unless', why: { es: 'Unless = if ... not.', en: 'Unless = if ... not.' } },
    { type: 'choose', prompt: "If it ___ tomorrow, we'll cancel the trip.", options: ['snows', 'will snow', 'snowed', 'would snow'], answer: 'snows', why: { es: 'If + presente simple.', en: 'If + present simple.' } },
    { type: 'fix', text: "If it will be sunny, we'll go to the beach.", ok: false, fixed: "If it is sunny, we'll go to the beach.", accept: ["If it's sunny, we'll go to the beach.", "If it is sunny, we will go to the beach.", "If it's sunny, we will go to the beach."], why: { es: 'No "will" después de if.', en: 'No "will" after if.' } },
    { type: 'fix', text: "I'll tell her when I see her.", ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'fix', text: "She won't come unless you don't invite her.", ok: false, fixed: "She won't come unless you invite her.", why: { es: 'Unless ya es negativo.', en: 'Unless is already negative.' } },
    { type: 'order', answer: "If you study, you'll pass the exam." },
    { type: 'order', answer: "I'll stay home if it rains." },
    { type: 'order', answer: "We won't go out unless the rain stops." },
    { type: 'transform', instruction: { es: 'Cambia la posición de la cláusula con "if".', en: 'Change the position of the "if" clause.' }, from: "If it rains, I'll stay home.", answer: "I'll stay home if it rains.", accept: ['I will stay home if it rains.'] },
    { type: 'transform', instruction: { es: 'Empieza con "If".', en: 'Start with "If".' }, from: "She'll be angry if you forget her birthday.", answer: "If you forget her birthday, she'll be angry.", accept: ['If you forget her birthday, she will be angry.'] },
  ],
};
