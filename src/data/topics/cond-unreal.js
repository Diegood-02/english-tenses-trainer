// Condicionales irreales en presente / futuro (segundo condicional)
export default {
  id: 'cond_unreal',
  level: 'B1',
  group: 'conditionals',
  icon: 'Sparkles',
  title: { es: 'Condicionales irreales: if + pasado', en: 'Unreal conditionals: if + past' },
  summary: {
    es: 'Situaciones imaginarias o poco probables ahora o en el futuro: If I had more time, I would travel.',
    en: 'Imaginary or unlikely situations now or in the future: If I had more time, I would travel.',
  },
  rules: [
    {
      title: { es: 'Estructura básica', en: 'Basic structure' },
      formula: 'If + pasado simple, would / could / might + base',
      text: {
        es: 'El pasado simple aquí no habla del pasado: marca que la situación es irreal o improbable. El resultado lleva "would" + verbo base.',
        en: 'The past simple here is not about the past: it marks the situation as unreal or unlikely. The result takes "would" + base form.',
      },
      examples: ['If I had a car, I would drive to work.', 'If she knew the answer, she would tell us.', "What would you do if you won the lottery?"],
    },
    {
      title: { es: 'If I were...', en: 'If I were...' },
      formula: 'If + I / he / she / it + were',
      text: {
        es: 'Con "be" se usa "were" para todas las personas, sobre todo en la frase de consejo "If I were you...". En el habla informal también se oye "was".',
        en: 'With "be" use "were" for all persons, especially in the advice phrase "If I were you...". In informal speech you also hear "was".',
      },
      examples: ["If I were you, I'd apologise.", 'If he were taller, he could play basketball.'],
    },
    {
      title: { es: 'would, could y might', en: 'would, could and might' },
      formula: 'would = seguro · could = posibilidad / capacidad · might = quizá',
      text: {
        es: '"Would" expresa lo que pasaría con seguridad, "could" lo que sería posible o lo que podrías hacer, "might" lo que quizá pasaría.',
        en: '"Would" is what would certainly happen, "could" what would be possible or what you would be able to do, "might" what would perhaps happen.',
      },
      examples: ['If I had more money, I would buy a flat.', 'If I had a bike, I could ride to work.', 'If we left now, we might catch the train.'],
    },
    {
      title: { es: 'Real vs. irreal', en: 'Real vs. unreal' },
      formula: 'If I win (posible) ≠ If I won (improbable)',
      text: {
        es: 'Compara: "If I win, I\'ll buy a house" (lo veo posible) frente a "If I won, I\'d buy a house" (lo veo muy improbable).',
        en: 'Compare: "If I win, I\'ll buy a house" (I think it is possible) vs "If I won, I\'d buy a house" (I think it is very unlikely).',
      },
      examples: ["If I win the match, I'll celebrate.", "If I won the lottery, I'd quit my job."],
    },
  ],
  accuracy: [
    {
      wrong: 'If I would have time, I would travel more.',
      right: 'If I had time, I would travel more.',
      note: { es: 'No "would" en la cláusula con if.', en: 'No "would" in the if clause.' },
    },
    {
      wrong: 'If she would know, she would tell you.',
      right: 'If she knew, she would tell you.',
      note: { es: 'If + pasado simple.', en: 'If + past simple.' },
    },
    {
      wrong: 'If I had more money, I would to buy a car.',
      right: 'If I had more money, I would buy a car.',
      note: { es: 'Después de would va el verbo base, sin "to".', en: 'After would use the base form, without "to".' },
    },
    {
      wrong: 'If I am you, I would say sorry.',
      right: 'If I were you, I would say sorry.',
      note: { es: 'Para consejos: "If I were you".', en: 'For advice: "If I were you".' },
    },
  ],
  register: [
    {
      informal: "If I was you, I'd just ask her.",
      formal: 'If I were you, I would simply ask her.',
      note: { es: '"Was" se oye en conversación; "were" es la forma estándar y la que se espera por escrito.', en: '"Was" is heard in conversation; "were" is the standard form and expected in writing.' },
    },
    {
      informal: "What'd you do if you got the job?",
      formal: 'What would you do if you were offered the position?',
      note: { es: 'Hablado: contracciones ("what\'d", "I\'d"). Escrito: formas completas.', en: 'Spoken: contractions ("what\'d", "I\'d"). Written: full forms.' },
    },
  ],
  exercises: [
    { type: 'fill', prompt: 'If I ___ (have) a million dollars, I would buy an island.', answer: 'had', accept: [], hint: { es: 'Pasado simple tras if', en: 'Past simple after if' } },
    { type: 'fill', prompt: "If she ___ (know) his number, she'd call him.", answer: 'knew', accept: [], hint: { es: 'Irreal: pasado simple', en: 'Unreal: past simple' } },
    { type: 'fill', prompt: 'We ___ (travel) more if we had more free time.', answer: 'would travel', accept: ["'d travel"], hint: { es: 'would + base', en: 'would + base form' } },
    { type: 'fill', prompt: "If I ___ (be) you, I wouldn't say anything.", answer: 'were', accept: [], hint: { es: 'were para todas las personas', en: 'were for all persons' } },
    { type: 'choose', prompt: 'If it ___ warmer, we could swim in the lake.', options: ['were', 'is', 'will be', 'would be'], answer: 'were', why: { es: 'Irreal: were.', en: 'Unreal: were.' } },
    { type: 'choose', prompt: "If I had a bike, I ___ to work. (it would be possible)", options: ['could ride', 'rode', 'will ride', 'am riding'], answer: 'could ride', why: { es: 'could = sería posible.', en: 'could = it would be possible.' } },
    { type: 'choose', prompt: 'What ___ you do if you lost your phone?', options: ['would', 'will', 'did', 'do'], answer: 'would', why: { es: 'Pregunta irreal: would.', en: 'Unreal question: would.' } },
    { type: 'fix', text: 'If I would be rich, I would help everyone.', ok: false, fixed: 'If I were rich, I would help everyone.', accept: ['If I was rich, I would help everyone.'], why: { es: 'Sin "would" en la cláusula con if.', en: 'No "would" in the if clause.' } },
    { type: 'fix', text: "If he studied more, he'd get better grades.", ok: true, why: { es: 'Correcta.', en: 'Correct.' } },
    { type: 'fix', text: 'If I had time, I would to learn Italian.', ok: false, fixed: 'If I had time, I would learn Italian.', why: { es: 'would + base, sin "to".', en: 'would + base, no "to".' } },
    { type: 'fix', text: "If you are me, you'd understand.", ok: false, fixed: "If you were me, you'd understand.", accept: ['If you were me, you would understand.'], why: { es: 'Situación imaginaria: were.', en: 'Imaginary situation: were.' } },
    { type: 'order', answer: 'If I had a car, I would drive to work.' },
    { type: 'order', answer: 'What would you do if you won the lottery?' },
    { type: 'order', answer: "If I were you, I'd talk to her." },
    { type: 'transform', instruction: { es: 'Hazla irreal (improbable): usa if + pasado simple.', en: 'Make it unreal (unlikely): use if + past simple.' }, from: "If I win the lottery, I'll buy a house.", answer: "If I won the lottery, I'd buy a house.", accept: ['If I won the lottery, I would buy a house.'] },
    { type: 'transform', instruction: { es: 'Cambia la posición de la cláusula con "if".', en: 'Change the position of the "if" clause.' }, from: 'If I had more time, I would learn French.', answer: 'I would learn French if I had more time.', accept: ["I'd learn French if I had more time."] },
  ],
};
