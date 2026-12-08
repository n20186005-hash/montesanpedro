import type { Locale } from '../i18n';

const stays: Record<string, Record<Locale, string>> = {
  Oleiros: {
    gl: 'Para combinar a visita con outros puntos da costa de Oleiros, escolle unha base na mesma beira da ría. Comproba a volta ao teu aloxamento antes de engadir unha segunda praia ou miradoiro.',
    es: 'Para combinar la visita con otros puntos de la costa de Oleiros, elige una base en la misma orilla de la ría. Comprueba el regreso a tu alojamiento antes de añadir una segunda playa o mirador.',
    en: 'For more stops on the Oleiros coast, stay on the same side of the estuary. Check the return journey to your accommodation before adding another beach or viewpoint.'
  },
  Arteixo: {
    gl: 'Se reservas a mañá para o litoral, busca aloxamento en Arteixo ou planifica a ida desde A Coruña. Garda no mapa o acceso á praia e o punto de volta antes de empezar o paseo.',
    es: 'Si reservas la mañana para la costa, busca alojamiento en Arteixo o planifica la ida desde A Coruña. Guarda en el mapa el acceso a la playa y el punto de regreso antes de empezar el paseo.',
    en: 'If you are spending the morning on the coast, stay in Arteixo or plan the trip from A Coruña. Save the beach access and your return point before starting the walk.'
  },
  Bergondo: {
    gl: 'Para combinar o pazo con Betanzos, busca unha base na contorna da ría. Organiza primeiro o traslado a Mariñán e axusta a saída ao horario dos xardíns ou da visita interior.',
    es: 'Para combinar el pazo con Betanzos, busca una base en el entorno de la ría. Organiza primero el traslado a Mariñán y ajusta la salida al horario de los jardines o de la visita interior.',
    en: 'To combine the manor with Betanzos, look for a base around the estuary. Plan the journey to Mariñán first, then time it for the gardens or an interior visit.'
  }
};

export function nearbyStay(municipality: string, locale: Locale, cityAdvice: string): string {
  return stays[municipality]?.[locale] ?? cityAdvice;
}
