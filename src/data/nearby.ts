import rawPlaces from './nearby-places.json';
import expansion from './nearby-expansion.json';
import { pagePath, type Locale } from '../i18n';

type PlaceKind = keyof typeof visitAdvice;
export interface NearbyPlace {
  slug: string;
  name: string;
  kind: PlaceKind;
  address: string;
  municipality: string;
  text: Record<Locale, string>;
  detail: Record<Locale, string>;
  source: string;
  management: Record<Locale, string>;
  managementSource?: string;
  history: Record<Locale, string>;
  admission?: Record<Locale, string>;
  hours?: Record<Locale, string>;
  price?: Record<Locale, string>;
  suggestedMinutes: [number, number];
  localQuestion: Record<Locale, { question: string; answer: string }>;
  features: Record<Locale, string>;
  walk: [string, string, string];
  photo?: string;
  photoSource?: string;
  detailPhoto?: { src: string; source: string; alt: Record<Locale, string> };
}
export const nearbyPlaces = [...rawPlaces, ...expansion] as NearbyPlace[];

export function nearbyPath(locale: Locale, slug: string): string {
  return `${pagePath(locale)}${slug}/`;
}

export function placeMapQuery(name: string, address: string, city: string): string {
  return [...new Set([name, address, city, 'Galicia', 'España'])].join(', ');
}

export function mapLink(name: string, address: string, city: string): string {
  return 'https://www.google.com/maps/search/?' + new URLSearchParams({
    api: '1', query: placeMapQuery(name, address, city)
  });
}

export const visitAdvice = {
  lighthouse: {
    gl: ['Reserva a subida no portal da torre. A visita exterior faise pola explanada e os camiños públicos.', 'Hai escaleiras no interior. Se precisas evitar chanzos, escolle o paseo exterior.'],
    es: ['Reserva la subida en el portal de la torre. La visita exterior recorre la explanada y los caminos públicos.', 'Hay escaleras en el interior. Si necesitas evitar escalones, elige el paseo exterior.'],
    en: ['Book the climb through the tower’s visitor site. The forecourt and public paths offer an outdoor visit.', 'There are stairs inside the tower. Choose the exterior walk if you need to avoid steps.']
  },
  museum: {
    gl: ['Antes de saír, consulta as franxas de visita, a tarifa e as reservas para a data que escollas.', 'Pregunta na recepción polo itinerario sen chanzos e polas salas dispoñibles ese día.'],
    es: ['Antes de salir, consulta las franjas de visita, la tarifa y las reservas para la fecha que elijas.', 'Pregunta en recepción por el itinerario sin escalones y las salas disponibles ese día.'],
    en: ['Before setting out, check admission hours, prices and bookings for your chosen date.', 'Ask reception about the step-free route and which rooms are open that day.']
  },
  garden: {
    gl: ['Organiza o paseo con luz de día e fai caso dos avisos nos accesos e portelos.', 'Para unha volta curta, marca a entrada no mapa e volve polo mesmo camiño.'],
    es: ['Organiza el paseo con luz de día y atiende a los avisos en los accesos y cancelas.', 'Para una vuelta corta, marca la entrada en el mapa y regresa por el mismo camino.'],
    en: ['Plan a daylight walk and follow notices posted at entrances and gates.', 'For a short outing, mark your entrance on the map and return the way you came.']
  },
  square: {
    gl: ['Podes ver o exterior desde o espazo público. Reserva tempo adicional se vas coincidir cun evento.', 'Para unha foto da fachada ou do monumento completo, busca perspectiva no lado oposto sen invadir a calzada.'],
    es: ['Puedes ver el exterior desde el espacio público. Reserva tiempo adicional si vas a coincidir con un evento.', 'Para fotografiar la fachada o el monumento completo, busca perspectiva desde el lado opuesto sin invadir la calzada.'],
    en: ['You can see the exterior from public space. Allow extra time if your visit coincides with an event.', 'For a full view of the facade or monument, find a viewpoint opposite and stay on the pavement.']
  },
  beach: {
    gl: ['O paseo exterior é de acceso libre. Para baixar á praia, segue os accesos sinalizados.', 'Consulta a marea e os avisos de baño no acceso. O paseo é unha alternativa cando hai ondada.'],
    es: ['El paseo exterior es de acceso libre. Para bajar a la playa, sigue los accesos señalizados.', 'Consulta la marea y los avisos de baño en el acceso. El paseo es una alternativa cuando hay oleaje.'],
    en: ['The public promenade is free to use. Take a marked access point down to the beach.', 'Check the tide and posted bathing advice at the entrance. The promenade is an alternative when the surf is rough.']
  },
  church: {
    gl: ['O exterior forma parte do paseo pola Cidade Vella. Para entrar, respecta os horarios e os avisos da comunidade.', 'Durante o culto, deixa a fotografía para o exterior e mantén libre a porta.'],
    es: ['El exterior forma parte del paseo por la Ciudad Vieja. Para entrar, respeta los horarios y los avisos de la comunidad.', 'Durante el culto, deja la fotografía para el exterior y mantén libre la puerta.'],
    en: ['The exterior is a stop on an Old Town walk. For interior access, follow the community’s posted hours and notices.', 'During worship, take photos outside and keep the doorway clear.']
  },
  theatre: {
    gl: ['Consulta a carteleira para escoller función e ver o prezo antes de ir.', 'Se vas a unha función, toma a hora da entrada como referencia e deixa tempo para atopar a túa fila.'],
    es: ['Consulta la cartelera para elegir función y ver el precio antes de ir.', 'Si vas a una función, toma la hora de la entrada como referencia y deja tiempo para encontrar tu fila.'],
    en: ['Check the programme to choose a performance and see the ticket price before going.', 'For a show, plan around the time on your ticket and allow time to find your row.']
  },
  market: {
    gl: ['Vai pola mañá para centrar a visita nos postos e consulta o horario se viaxas nun festivo.', 'Leva unha bolsa reutilizable para a compra e detente á beira para deixar libre o corredor.'],
    es: ['Ve por la mañana para centrar la visita en los puestos y consulta el horario si viajas en festivo.', 'Lleva una bolsa reutilizable para la compra y apártate para dejar libre el pasillo.'],
    en: ['Go in the morning to focus on the stalls, and check opening hours if travelling on a holiday.', 'Bring a reusable shopping bag and step aside when you stop so the aisle stays clear.']
  },
  stadium: {
    gl: ['O paseo exterior é de acceso libre. Para un partido, consulta a venda de entradas e a hora de apertura de portas.', 'En día de partido, fai a aproximación a pé desde Riazor e revisa os cortes de tráfico.'],
    es: ['El paseo exterior es de acceso libre. Para un partido, consulta la venta de entradas y la hora de apertura de puertas.', 'En día de partido, acércate a pie desde Riazor y revisa los cortes de tráfico.'],
    en: ['The public streets around the ground are free to explore. For a match, check ticket sales and gate opening times.', 'On match days, approach on foot from Riazor and check for road closures.']
  }
};

export const directoryLabel: Record<Locale, string> = {
  gl: 'Máis lugares dos arredores',
  es: 'Más lugares de los alrededores',
  en: 'More places to visit nearby'
};
