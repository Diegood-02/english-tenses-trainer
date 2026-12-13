// Reported speech: say / tell y el cambio de tiempos
export default {
  id: 'reported_speech',
  level: 'B1',
  group: 'reporting',
  icon: 'MessageCircle',
  title: { es: 'Reported speech: say y tell', en: 'Reported speech: say and tell' },
  summary: {
    es: 'Contar lo que alguien dijo: los tiempos retroceden un paso y cambian pronombres, tiempo y lugar.',
    en: 'Telling what someone said: tenses move one step back and pronouns, time and place change.',
  },
  rules: [
    {
      title: { es: 'Los tiempos retroceden', en: 'Tenses move back' },
      formula: 'presente → pasado · will → would · can → could',
      text: {
        es: 'Cuando el verbo que introduce está en pasado (said, told), el verbo original retrocede: present simple → past simple, present continuous → past continuous, will → would, can → could. "That" es opcional.',
        en: 'When the reporting verb is in the past (said, told), the original verb moves back: present simple → past simple, present continuous → past continuous, will → would, can → could. "That" is optional.',
      },
      examples: ['"I am tired." → She said (that) she was tired.', '"I will call you." → He said he would call me.', '"I can swim." → Ana said she could swim.'],
    },
    {
      title: { es: 'Pasado y present perfect → past perfect', en: 'Past and present perfect → past perfect' },
      formula: 'past simple / present perfect → had + participio',
      text: {
        es: 'Lo que ya había ocurrido retrocede un paso más: past simple y present perfect pasan a past perfect.',
        en: 'What had already happened moves back one more step: past simple and present perfect become past perfect.',
      },
      examples: ['"I visited Rome." → He said he had visited Rome.', '"I\'ve lost my keys." → She said she had lost her keys.'],
    },
    {
      title: { es: 'Pronombres, tiempo y lugar', en: 'Pronouns, time and place' },
      formula: 'tomorrow → the next day · here → there · now → then',
      text: {
        es: 'Los pronombres cambian según quién habla ("my" → "his / her"). Las expresiones de tiempo y lugar también: today → that day, yesterday → the day before, tomorrow → the next day, now → then, here → there, ago → before.',
        en: 'Pronouns change depending on who is speaking ("my" → "his / her"). Time and place words change too: today → that day, yesterday → the day before, tomorrow → the next day, now → then, here → there, ago → before.',
      },
      examples: ['"We\'ll meet here tomorrow." → They said they would meet there the next day.', '"I live in my parents\' house." → She said she lived in her parents\' house.'],
    },
    {
      title: { es: 'say vs. tell', en: 'say vs. tell' },
      formula: 'say (to + persona) · tell + persona',
      text: {
        es: '"Tell" siempre lleva a la persona: tell me, told them. "Say" no la lleva directamente; si la mencionas, va con "to": said to me.',
        en: '"Tell" always takes the person: tell me, told them. "Say" does not take the person directly; if you mention them, use "to": said to me.',
      },
      examples: ['She told me that she was busy.', 'She said that she was busy.', 'She said to me that she was busy.'],
    },
  ],
  accuracy: [
    {
      wrong: 'She said me that she was tired.',
      right: 'She told me that she was tired. / She said (that) she was tired.',
      note: { es: 'Said no lleva la persona directamente: usa told me o said to me.', en: 'Said does not take the person directly: use told me or said to me.' },
    },
    {
      wrong: 'He said he will come the next day.',
      right: 'He said he would come the next day.',
      note: { es: 'Will retrocede a would.', en: 'Will moves back to would.' },
    },
    {
      wrong: 'He said he has finished the report.',
      right: 'He said he had finished the report.',
      note: { es: 'Present perfect → past perfect.', en: 'Present perfect → past perfect.' },
    },
    {
      wrong: 'They said they were waiting for us here.',
      right: 'They said they were waiting for us there.',
      note: { es: 'Here cambia a there cuando cuentas lo dicho desde otro lugar.', en: 'Here becomes there when you report it from another place.' },
    },
  ],
  register: [
    {
      informal: "He said he'd call me.",
      formal: 'He stated that he would call me.',
      note: { es: 'En un informe se usan verbos como stated, explained o informed y no se contrae.', en: 'In a report use verbs like stated, explained or informed and no contractions.' },
    },
    {
      informal: "She was like, 'I'm so tired.'",
      formal: 'She said that she was very tired.',
      note: { es: '"Was like" es solo para hablar con amigos.', en: '"Was like" is only for talking with friends.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'Tom said, "I am hungry." → Tom said he ___ hungry.', answer: 'was', accept: [], hint: { es: 'Present simple → past simple', en: 'Present simple → past simple' } },
    { type: 'fill', prompt: 'Anna said, "I will call you tomorrow." → Anna said she ___ call me the next day.', answer: 'would', accept: [], hint: { es: 'will retrocede', en: 'will moves back' } },
    { type: 'fill', prompt: '"I have lost my wallet," he said. → He said he ___ lost his wallet.', answer: 'had', accept: [], hint: { es: 'Present perfect → past perfect', en: 'Present perfect → past perfect' } },
    { type: 'fill', prompt: 'The boss told us, "You can leave early." → The boss told us we ___ leave early.', answer: 'could', accept: [], hint: { es: 'can retrocede', en: 'can moves back' } },
    { type: 'choose', prompt: 'She ___ me that the meeting was cancelled.', options: ['told', 'said', 'spoke', 'talked'], answer: 'told', why: { es: 'Con persona directa (me) se usa tell.', en: 'With a direct person (me) use tell.' } },
    { type: 'choose', prompt: '"We\'ll meet tomorrow," he said. → He said they would meet ___.', options: ['the next day', 'tomorrow', 'yesterday', 'the day before'], answer: 'the next day', why: { es: 'Tomorrow → the next day.', en: 'Tomorrow → the next day.' } },
    { type: 'choose', prompt: '"I live here," Marta said. → Marta said she lived ___.', options: ['there', 'here', 'now', 'today'], answer: 'there', why: { es: 'Here → there.', en: 'Here → there.' } },
    { type: 'fix', text: 'He said me that he was tired.', ok: false, fixed: 'He told me that he was tired.', accept: ['He told me he was tired.', 'He said to me that he was tired.', 'He said to me he was tired.'], why: { es: 'Said no lleva la persona directamente.', en: 'Said does not take the person directly.' } },
    { type: 'fix', text: 'She said she will arrive the next day.', ok: false, fixed: 'She said she would arrive the next day.', accept: ["She said she'd arrive the next day."], why: { es: 'Will → would.', en: 'Will → would.' } },
    { type: 'fix', text: 'My brother told me he had passed the exam.', ok: true, why: { es: 'Correcta: past simple → past perfect.', en: 'Correct: past simple → past perfect.' } },
    { type: 'fix', text: 'He said he has finished the report.', ok: false, fixed: 'He said he had finished the report.', accept: ["He said he'd finished the report."], why: { es: 'Present perfect → past perfect.', en: 'Present perfect → past perfect.' } },
    { type: 'order', answer: 'She told me that she had already eaten.' },
    { type: 'order', answer: 'He said that he would call the next day.' },
    { type: 'order', answer: 'They said they were waiting for us there.' },
    { type: 'transform', instruction: { es: 'Pásala a estilo indirecto con "said".', en: 'Turn it into reported speech with "said".' }, from: '"I am studying for an exam," Lucy said.', answer: 'Lucy said that she was studying for an exam.', accept: ['Lucy said she was studying for an exam.'] },
    { type: 'transform', instruction: { es: 'Pásala a estilo indirecto con "told me".', en: 'Turn it into reported speech with "told me".' }, from: '"We will help you tomorrow," they told me.', answer: 'They told me that they would help me the next day.', accept: ['They told me they would help me the next day.', 'They told me that they would help me the following day.', 'They told me they would help me the following day.'] },
  ],
};
