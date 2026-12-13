// Present perfect vs. present perfect continuous
export default {
  id: 'pp_vs_ppc',
  level: 'B1',
  group: 'perfect',
  icon: 'Scale',
  title: { es: 'Present perfect vs. present perfect continuous', en: 'Present perfect vs. present perfect continuous' },
  summary: {
    es: 'Resultado y cantidad (I\'ve painted the room) frente a actividad en progreso y duración (I\'ve been painting all day).',
    en: 'Result and quantity (I\'ve painted the room) vs. ongoing activity and duration (I\'ve been painting all day).',
  },
  rules: [
    {
      title: { es: 'Present perfect: resultado, cantidad, acción completada', en: 'Present perfect: result, quantity, completed action' },
      formula: 'have / has + participio',
      text: {
        es: 'Nos importa lo que se logró o cuántas veces / cuántas cosas se hicieron. La acción está terminada o se ve el resultado.',
        en: 'We care about what was achieved or how many things were done. The action is finished or we can see the result.',
      },
      examples: ["I've painted the kitchen. It looks great!", 'She has written three emails this morning.', 'How many books have you read this year?'],
    },
    {
      title: { es: 'Continuous: actividad en progreso, duración, evidencia reciente', en: 'Continuous: ongoing activity, duration, recent evidence' },
      formula: 'have / has + been + verbo-ing',
      text: {
        es: 'Nos importa la actividad en sí y cuánto tiempo lleva. Puede seguir pasando o haber terminado hace poco con una pista visible (cansancio, manos sucias, suelo mojado).',
        en: 'We care about the activity itself and how long it has lasted. It may still be happening or have just stopped, with visible evidence (tiredness, dirty hands, wet ground).',
      },
      examples: ["I've been painting all day.", "Your hands are dirty. Have you been gardening?", 'How long have you been waiting?'],
    },
    {
      title: { es: 'Verbos de estado: no van en continuous', en: 'State verbs: no continuous' },
      formula: 'know, have (posesión), like, want, believe, be → present perfect',
      text: {
        es: 'Los verbos que describen estados y no acciones casi nunca llevan -ing. Para decir cuánto tiempo, usa present perfect simple.',
        en: 'Verbs that describe states, not actions, almost never take -ing. To say how long, use the simple present perfect.',
      },
      examples: ["I've known her for ten years.", 'How long have you had that car?', "He's been here since nine."],
    },
    {
      title: { es: 'Cuando casi no hay diferencia', en: 'When there is little difference' },
      formula: 'live, work, study, teach + for / since',
      text: {
        es: 'Con verbos como live, work, study y teach ambas formas valen para situaciones que siguen. El continuous suena más temporal; el simple, más permanente.',
        en: 'With verbs like live, work, study and teach both forms work for situations that continue. The continuous sounds more temporary; the simple, more permanent.',
      },
      examples: ["I've lived here since 2019.", "I've been living here since March. (for now)"],
    },
  ],
  accuracy: [
    {
      wrong: "I've been knowing her for years.",
      right: "I've known her for years.",
      note: { es: 'Know es verbo de estado: sin -ing.', en: 'Know is a state verb: no -ing.' },
    },
    {
      wrong: "She's been writing three reports this week.",
      right: "She's written three reports this week.",
      note: { es: 'Con cantidad (three reports) se usa el simple.', en: 'With a quantity (three reports) use the simple form.' },
    },
    {
      wrong: "I've been finding my keys!",
      right: "I've found my keys!",
      note: { es: 'Encontrar es un logro puntual: resultado = simple.', en: 'Finding is a one-off achievement: result = simple.' },
    },
    {
      wrong: "He's been having that car for five years.",
      right: "He's had that car for five years.",
      note: { es: 'Have (posesión) es estado: sin continuous.', en: 'Have (possession) is a state: no continuous.' },
    },
  ],
  register: [
    {
      informal: "I've been meaning to call you.",
      formal: 'I have been intending to contact you.',
      note: { es: '"Meaning to" es natural al hablar; "intending to" suena más formal por escrito.', en: '"Meaning to" is natural in speech; "intending to" sounds more formal in writing.' },
    },
    {
      informal: "I've been up to my eyes in work.",
      formal: 'I have been extremely busy.',
      note: { es: 'Las expresiones idiomáticas funcionan al hablar; en un correo formal, mejor lo directo.', en: 'Idioms work in conversation; in a formal email, plain wording is better.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: "I ___ (read) this novel all week. I'm almost at the end.", answer: 'have been reading', accept: ["'ve been reading"], hint: { es: 'Actividad en progreso durante una semana', en: 'Ongoing activity over a week' } },
    { type: 'fill', prompt: 'She ___ (write) six emails this morning.', answer: 'has written', accept: ["'s written"], hint: { es: 'Hay una cantidad', en: 'There is a quantity' } },
    { type: 'fill', prompt: 'Your hands are covered in paint! What ___ (you / do)?', answer: 'have you been doing', accept: [], hint: { es: 'Actividad reciente con evidencia', en: 'Recent activity with evidence' } },
    { type: 'fill', prompt: 'He ___ (know) Laura since they were at school.', answer: 'has known', accept: ["'s known"], hint: { es: 'Verbo de estado', en: 'State verb' } },
    { type: 'choose', prompt: "I'm exhausted. I ___ the house all day.", options: ['have been cleaning', 'have cleaned', 'am cleaning', 'cleaned'], answer: 'have been cleaning', why: { es: 'Actividad larga con efecto visible: continuous.', en: 'Long activity with a visible effect: continuous.' } },
    { type: 'choose', prompt: 'I ___ my homework, so now I can watch TV.', options: ['have finished', 'have been finishing', 'finish', 'am finishing'], answer: 'have finished', why: { es: 'Acción completada con resultado.', en: 'Completed action with a result.' } },
    { type: 'choose', prompt: 'How many pages have you ___ today?', options: ['written', 'been writing', 'wrote', 'write'], answer: 'written', why: { es: 'How many → cantidad → present perfect simple.', en: 'How many → quantity → simple present perfect.' } },
    { type: 'fix', text: "I've been knowing her for ten years.", ok: false, fixed: "I've known her for ten years.", accept: ['I have known her for ten years.'], why: { es: 'Know no se usa en continuous.', en: 'Know is not used in the continuous.' } },
    { type: 'fix', text: "She's been writing three reports this week.", ok: false, fixed: "She's written three reports this week.", accept: ['She has written three reports this week.'], why: { es: 'Con número de informes, usa el simple.', en: 'With a number of reports, use the simple form.' } },
    { type: 'fix', text: "It has been raining, so the streets are wet.", ok: true, why: { es: 'Correcta: evidencia reciente.', en: 'Correct: recent evidence.' } },
    { type: 'fix', text: 'How long have you had your phone?', ok: true, why: { es: 'Correcta: have (posesión) es estado.', en: 'Correct: have (possession) is a state.' } },
    { type: 'order', answer: "I've been waiting for you since six o'clock." },
    { type: 'order', answer: 'How many emails have you sent today?' },
    { type: 'order', answer: 'She has been learning Italian for two years.' },
    { type: 'transform', instruction: { es: 'Cambia al continuous para enfatizar la duración.', en: 'Change to the continuous to stress the duration.' }, from: 'I have worked here for five years.', answer: 'I have been working here for five years.', accept: ["I've been working here for five years."] },
    { type: 'transform', instruction: { es: 'Di que ya terminó (acción completada).', en: 'Say it is finished (completed action).' }, from: 'She has been painting the bedroom.', answer: 'She has painted the bedroom.', accept: ["She's painted the bedroom."] },
  ],
};
