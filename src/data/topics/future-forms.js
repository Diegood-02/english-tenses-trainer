// Futuro: will, be going to y present continuous
export default {
  id: 'future_forms',
  level: 'A2',
  group: 'future',
  icon: 'Rocket',
  title: { es: 'Futuro: will, be going to y present continuous', en: 'Future: will, be going to and present continuous' },
  summary: {
    es: 'Decisiones del momento y promesas (will), planes y predicciones con evidencia (going to) y citas acordadas (present continuous).',
    en: 'On-the-spot decisions and promises (will), plans and predictions with evidence (going to) and arranged meetings (present continuous).',
  },
  rules: [
    {
      title: { es: 'will: decisiones del momento, promesas, ofertas', en: 'will: sudden decisions, promises, offers' },
      formula: 'will + verbo base',
      text: {
        es: 'Decides en el momento de hablar, ofreces ayuda, prometes algo o das una opinión sobre el futuro ("I think...").',
        en: 'You decide at the moment of speaking, offer help, make a promise or give an opinion about the future ("I think...").',
      },
      examples: ["The phone's ringing. I'll get it.", "I promise I won't be late.", 'I think it will be a great party.'],
    },
    {
      title: { es: 'be going to: planes y predicciones con evidencia', en: 'be going to: plans and predictions with evidence' },
      formula: 'am / is / are + going to + verbo base',
      text: {
        es: 'Hablas de una intención que ya existía antes de hablar, o predices algo porque ves señales ahora mismo.',
        en: 'You talk about an intention that existed before speaking, or predict something because you can see signs right now.',
      },
      examples: ["We're going to visit my aunt in July.", "Look at those clouds! It's going to rain.", "She's going to have a baby."],
    },
    {
      title: { es: 'Present continuous: citas ya acordadas', en: 'Present continuous: arranged plans' },
      formula: 'am / is / are + verbo-ing + tiempo o lugar',
      text: {
        es: 'Para planes fijos con otra persona, normalmente con hora, día o lugar. Suena más seguro que "going to".',
        en: 'For fixed plans with other people, usually with a time, day or place. It sounds more certain than "going to".',
      },
      examples: ["I'm meeting Sam at seven tonight.", "We're flying to Cusco on Friday.", 'Are you coming to the party?'],
    },
    {
      title: { es: 'Negativas y preguntas', en: 'Negatives and questions' },
      formula: "won't + base · Will you...? · Are you going to...?",
      text: {
        es: '"Will you...?" sirve para pedir algo o ayuda ("Will you open the door?"). "Are you going to...?" pregunta por los planes de alguien.',
        en: '"Will you...?" is used to ask for something or for help ("Will you open the door?"). "Are you going to...?" asks about someone\'s plans.',
      },
      examples: ['Will you help me with this box?', "What are you going to do this weekend?", "It won't take long."],
    },
  ],
  accuracy: [
    {
      wrong: 'Look at the sky! It will rain.',
      right: "Look at the sky! It's going to rain.",
      note: { es: 'Si ves evidencia ahora, usa going to.', en: 'If you can see evidence now, use going to.' },
    },
    {
      wrong: "A: The phone is ringing. B: I'm going to answer it.",
      right: "A: The phone is ringing. B: I'll answer it.",
      note: { es: 'Decisión del momento = will.', en: 'On-the-spot decision = will.' },
    },
    {
      wrong: 'I will meeting my friends tonight.',
      right: "I'm meeting my friends tonight.",
      note: { es: 'Will va con verbo base, no con -ing.', en: 'Will takes the base verb, not -ing.' },
    },
    {
      wrong: 'She is going to arrives later.',
      right: 'She is going to arrive later.',
      note: { es: 'After going to, verbo base sin -s.', en: 'After going to, use the base verb with no -s.' },
    },
  ],
  register: [
    {
      informal: "I'm gonna call him tonight.",
      formal: 'I am going to call him this evening.',
      note: { es: '"Gonna" solo se dice o se escribe en mensajes informales.', en: '"Gonna" is only spoken or used in informal messages.' },
    },
    {
      informal: "It's gonna rain tomorrow.",
      formal: 'Rain is expected tomorrow.',
      note: { es: 'Los pronósticos escritos usan "is expected / will" en lugar de "gonna".', en: 'Written forecasts use "is expected / will" instead of "gonna".' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'Look at those clouds! It ___ (rain).', answer: 'is going to rain', accept: ["'s going to rain"], hint: { es: 'Evidencia visible', en: 'Visible evidence' } },
    { type: 'fill', prompt: "A: I don't have any money. B: Don't worry, I ___ (lend) you some.", answer: 'will lend', accept: ["'ll lend"], hint: { es: 'Oferta espontánea', en: 'Spontaneous offer' } },
    { type: 'fill', prompt: 'We ___ (have) dinner with my parents on Friday. It is all arranged.', answer: 'are having', accept: ["'re having", 'are going to have', "'re going to have"], hint: { es: 'Plan acordado', en: 'Arranged plan' } },
    { type: 'fill', prompt: "I promise I ___ (not / tell) anyone your secret.", answer: "won't tell", accept: ['will not tell'], hint: { es: 'Promesa', en: 'Promise' } },
    { type: 'choose', prompt: 'The phone is ringing. I ___ it!', options: ['will get', 'am getting', 'got', 'get'], answer: 'will get', why: { es: 'Decisión en el momento: will.', en: 'On-the-spot decision: will.' } },
    { type: 'choose', prompt: 'She bought a ticket yesterday. She ___ to Cusco next week.', options: ['is going to fly', 'will fly', 'flies', 'flew'], answer: 'is going to fly', why: { es: 'El plan ya estaba decidido: going to.', en: 'The plan was already decided: going to.' } },
    { type: 'choose', prompt: "I ___ Dan at six tonight, so I can't come.", options: ['am meeting', 'will meet', 'met', 'have met'], answer: 'am meeting', why: { es: 'Cita acordada con hora: present continuous.', en: 'Arranged meeting with a time: present continuous.' } },
    { type: 'fix', text: 'Look out! The car will hit that tree.', ok: false, fixed: 'Look out! The car is going to hit that tree.', accept: ["Look out! The car's going to hit that tree."], why: { es: 'Hay evidencia inmediata: going to.', en: 'There is immediate evidence: going to.' } },
    { type: 'fix', text: 'I will meeting my friends tonight.', ok: false, fixed: "I'm meeting my friends tonight.", accept: ['I am meeting my friends tonight.', "I'm going to meet my friends tonight.", 'I am going to meet my friends tonight.'], why: { es: 'Will + base, o present continuous.', en: 'Will + base form, or the present continuous.' } },
    { type: 'fix', text: 'I think she will love the gift.', ok: true, why: { es: 'Correcta: opinión con "I think".', en: 'Correct: opinion with "I think".' } },
    { type: 'fix', text: 'He is going to arrives at noon.', ok: false, fixed: 'He is going to arrive at noon.', accept: ["He's going to arrive at noon."], why: { es: 'Going to + verbo base.', en: 'Going to + base verb.' } },
    { type: 'order', answer: "I'm going to study medicine next year." },
    { type: 'order', answer: 'Are you going to join us tonight?' },
    { type: 'order', answer: "Don't worry, I'll carry your bag." },
    { type: 'transform', instruction: { es: 'Cámbiala a present continuous (plan acordado).', en: 'Change it to the present continuous (arranged plan).' }, from: "I'm going to see the doctor at four tomorrow.", answer: "I'm seeing the doctor at four tomorrow.", accept: ['I am seeing the doctor at four tomorrow.'] },
    { type: 'transform', instruction: { es: 'Hazla negativa.', en: 'Make it negative.' }, from: 'It will rain this weekend.', answer: "It won't rain this weekend.", accept: ['It will not rain this weekend.'] },
  ],
};
