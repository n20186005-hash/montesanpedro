import type { Locale } from '../i18n';

type Question = { question: string; answer: string };
const faq: Record<string, Record<Locale, Question>> = {
  'aquarium-finisterrae': {
    gl: { question: 'Como reservo na xornada de entrada gratuíta?', answer: 'Reserva na web do Aquarium desde as 09:00 da véspera. Para unha visita ordinaria, podes mercar a entrada xeral na web ou en recepción.' },
    es: { question: '¿Cómo reservo para un día de entrada gratuita?', answer: 'Reserva en la web del Aquarium desde las 09:00 del día anterior. En una visita ordinaria puedes comprar la entrada general en la web o en recepción.' },
    en: { question: 'How do I book for a free-admission day?', answer: 'Reserve on the Aquarium website from 09:00 the day before. For a regular visit, buy a standard ticket online or at reception.' }
  },
  'casa-das-ciencias': {
    gl: { question: 'Que fago se se esgotan as prazas do planetario?', answer: 'Dedica a visita ás tres plantas de exposicións interactivas e continúa polo parque. Para outra sesión, escolle a hora na programación oficial antes de volver.' },
    es: { question: '¿Qué hago si se agotan las plazas del planetario?', answer: 'Dedica la visita a las tres plantas de exposiciones interactivas y continúa por el parque. Para otra sesión, elige la hora en la programación oficial antes de volver.' },
    en: { question: 'What can I do if the planetarium is sold out?', answer: 'Visit the three floors of interactive exhibitions, then walk through the park. Choose a time from the official programme before returning for another session.' }
  },
  'museo-belas-artes': {
    gl: { question: 'Que documento levo para a tarifa reducida?', answer: 'Leva o carné xove, de estudante ou o equivalente internacional. O museo distingue esa tarifa da entrada gratuíta de fin de semana.' },
    es: { question: '¿Qué documento llevo para la tarifa reducida?', answer: 'Lleva el carné joven, de estudiante o el equivalente internacional. El museo distingue esa tarifa de la entrada pública gratuita del fin de semana.' },
    en: { question: 'What should I bring for reduced admission?', answer: 'Bring a youth or student card, or its international equivalent. This discount is separate from the museum’s free public admission on weekends.' }
  },
  'castelo-de-san-anton': {
    gl: { question: 'Que alternativa teño se a miña prioridade é o patrimonio da Cidade Vella?', answer: 'Combina o exterior da fortaleza co xardín de San Carlos e a praza de Azcárraga. A ruta da Cidade Vella enlaza as tres paradas co paseo do Parrote.' },
    es: { question: '¿Qué alternativa tengo si mi prioridad es el patrimonio de la Ciudad Vieja?', answer: 'Combina el exterior de la fortaleza con el jardín de San Carlos y la plaza de Azcárraga. La ruta de la Ciudad Vieja enlaza las tres paradas con el paseo del Parrote.' },
    en: { question: 'What else can I see if my priority is Old Town heritage?', answer: 'Combine the fortress exterior with San Carlos Garden and Azcárraga Square. The Old Town walk connects all three with the O Parrote waterfront.' }
  }
};

export function nearbyFaq(slug: string, locale: Locale): Question[] {
  const entry = faq[slug]?.[locale];
  return entry ? [entry] : [];
}
