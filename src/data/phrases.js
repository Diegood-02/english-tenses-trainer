// Expresiones funcionales: qué decir en cada situación de la conversación
export const PHRASE_GROUPS = [
  {
    id: 'mind', level: 'B1', icon: 'RefreshCw',
    title: { es: 'Cambiar de opinión', en: 'Changing your mind' },
    phrases: [
      { en: 'Now that I think about it, ...', es: 'Ahora que lo pienso, ...', ex: "Now that I think about it, I'd rather stay home.", use: { es: 'Cambias de idea tras reflexionar.', en: 'You change your idea after reflecting.' } },
      { en: 'On second thought, ...', es: 'Pensándolo mejor, ...', ex: "On second thought, let's take a taxi.", use: { es: 'Corriges lo que acabas de decir.', en: 'You correct what you just said.' } },
      { en: "Actually, I've changed my mind.", es: 'De hecho, cambié de opinión.', ex: "Actually, I've changed my mind. I'll have the soup.", use: { es: 'Anuncias el cambio directamente.', en: 'You announce the change directly.' } },
      { en: "I was going to ..., but ...", es: 'Iba a ..., pero ...', ex: "I was going to call, but I'll send a message instead.", use: { es: 'Explicas un plan que abandonaste.', en: 'You explain a plan you dropped.' } },
    ],
  },
  {
    id: 'comment', level: 'B1', icon: 'MessageSquareQuote',
    title: { es: 'Comentar y opinar (that would be...)', en: 'Commenting (that would be...)' },
    phrases: [
      { en: 'That would be great.', es: 'Eso sería genial.', ex: "Can I give you a lift? — That would be great, thanks.", use: { es: 'Aceptas una oferta con cortesía.', en: 'You politely accept an offer.' } },
      { en: 'That would be nice.', es: 'Eso estaría bien.', ex: "We could have dinner on Friday. — That would be nice.", use: { es: 'Reaccionas a una sugerencia.', en: 'You react to a suggestion.' } },
      { en: 'That would be a shame.', es: 'Sería una lástima.', ex: "If the show is cancelled, that would be a shame.", use: { es: 'Comentas algo hipotético que no te gustaría.', en: 'You comment on a hypothetical you would not like.' } },
      { en: "That wouldn't be easy.", es: 'Eso no sería fácil.', ex: "Finish by Monday? That wouldn't be easy.", use: { es: 'Muestras dudas con tacto.', en: 'You show doubt tactfully.' } },
    ],
  },
  {
    id: 'news', level: 'B1', icon: 'Newspaper',
    title: { es: 'Reaccionar a noticias sorprendentes', en: 'Reacting to surprising news' },
    phrases: [
      { en: "No way!", es: '¡No puede ser!', ex: "She won the lottery? No way!", use: { es: 'Informal. Incredulidad divertida.', en: 'Informal. Playful disbelief.' } },
      { en: "You're kidding!", es: '¡Estás bromeando!', ex: "We're moving to Canada. — You're kidding!", use: { es: 'Informal, entre amigos.', en: 'Informal, among friends.' } },
      { en: "I can't believe it!", es: '¡No lo puedo creer!', ex: "I can't believe it! We got the tickets!", use: { es: 'Sorpresa positiva o negativa.', en: 'Positive or negative surprise.' } },
      { en: 'Really? That is surprising.', es: '¿En serio? Es sorprendente.', ex: 'Really? That is surprising. I thought he liked the job.', use: { es: 'Más neutral o formal.', en: 'More neutral or formal.' } },
      { en: "Wow, I didn't expect that.", es: 'Vaya, no esperaba eso.', ex: "Wow, I didn't expect that.", use: { es: 'Reacción general.', en: 'General reaction.' } },
    ],
  },
  {
    id: 'worry', level: 'B1', icon: 'HeartPulse',
    title: { es: 'Preocupación y alivio', en: 'Worry and relief' },
    phrases: [
      { en: "I'm worried about ...", es: 'Estoy preocupado por ...', ex: "I'm worried about the exam.", use: { es: 'Expresas preocupación.', en: 'You express worry.' } },
      { en: "Don't worry, it'll be fine.", es: 'No te preocupes, todo saldrá bien.', ex: "Don't worry, it'll be fine. You've prepared a lot.", use: { es: 'Tranquilizas a alguien.', en: 'You reassure someone.' } },
      { en: "What a relief!", es: '¡Qué alivio!', ex: "You found my keys? What a relief!", use: { es: 'Alivio después de la tensión.', en: 'Relief after tension.' } },
      { en: "Thank goodness!", es: '¡Gracias a Dios! / ¡Menos mal!', ex: "Thank goodness you're safe!", use: { es: 'Alivio fuerte.', en: 'Strong relief.' } },
      { en: "I was so worried when ...", es: 'Estaba muy preocupado cuando ...', ex: "I was so worried when you didn't answer.", use: { es: 'Cuentas por qué estuviste preocupado.', en: 'You explain why you were worried.' } },
    ],
  },
  {
    id: 'clarify', level: 'B1', icon: 'CircleHelp',
    title: { es: 'Pedir y dar aclaraciones', en: 'Asking for and giving clarification' },
    phrases: [
      { en: 'Sorry, could you say that again?', es: '¿Podrías repetirlo?', ex: 'Sorry, could you say that again? I missed the last part.', use: { es: 'No oíste bien.', en: "You didn't hear well." } },
      { en: 'What do you mean by ...?', es: '¿A qué te refieres con ...?', ex: 'What do you mean by "flexible hours"?', use: { es: 'No entiendes un término o idea.', en: "You don't understand a term or idea." } },
      { en: "Do you mean ...?", es: '¿Quieres decir ...?', ex: 'Do you mean the blue folder?', use: { es: 'Compruebas lo que entendiste.', en: 'You check what you understood.' } },
      { en: "Let me put it another way.", es: 'Déjame decirlo de otra forma.', ex: "Let me put it another way: we need more time.", use: { es: 'Reformulas para que te entiendan.', en: 'You rephrase to be understood.' } },
      { en: "What I mean is ...", es: 'Lo que quiero decir es ...', ex: "What I mean is, we can't finish today.", use: { es: 'Aclaras tu idea.', en: 'You clarify your idea.' } },
    ],
  },
];
