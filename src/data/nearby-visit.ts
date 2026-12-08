import type { Locale } from '../i18n';
import type { NearbyPlace } from './nearby';

type Localized = Record<Locale, string>;
interface VisitSchedule {
  hours?: Localized;
  outdoorVisit?: Localized;
  price?: Localized;
  source?: string;
}

const localized = (gl: string, es: string, en: string): Localized => ({ gl, es, en });
const free = localized('Entrada gratuíta.', 'Entrada gratuita.', 'Free admission.');
const outdoor = localized('O percorrido exterior é de acceso libre.', 'El recorrido exterior es de acceso libre.', 'The outdoor route is free to visit.');
const scienceHours = localized(
  'Xaneiro e febreiro: de luns a venres 10:00–18:00, fins de semana e festivos 11:00–19:00. Marzo a xuño e setembro a decembro: 10:00–19:00. Xullo e agosto: 10:00–20:00. Pecha o 1 e 6 de xaneiro e o 25 de decembro. O 24 e 31 de decembro abre de 10:00 a 14:00.',
  'Enero y febrero: de lunes a viernes 10:00–18:00, fines de semana y festivos 11:00–19:00. Marzo a junio y septiembre a diciembre: 10:00–19:00. Julio y agosto: 10:00–20:00. Cierra el 1 y 6 de enero y el 25 de diciembre. El 24 y 31 de diciembre abre de 10:00 a 14:00.',
  'January and February: weekdays 10:00–18:00, weekends and public holidays 11:00–19:00. March to June and September to December: 10:00–19:00. July and August: 10:00–20:00. Closed 1 and 6 January and 25 December. Open 10:00–14:00 on 24 and 31 December.'
);
const scienceSource = 'https://www.coruna.gal/mc2/es/detalle-contenido-texto/horarios-y-precios/contenido/1453914882388?argIdioma=es';
function scienceSchedule(price: Localized, minutes: number): VisitSchedule {
  return {
    hours: localized(
      `${scienceHours.gl} Último acceso ${minutes} minutos antes do peche.`,
      `${scienceHours.es} Último acceso ${minutes} minutos antes del cierre.`,
      `${scienceHours.en} Last entry is ${minutes} minutes before closing.`
    ),
    price,
    source: scienceSource
  };
}

const houseHours = localized(
  'De martes a sábado, 10:00–13:00 e 17:00–20:00. Pecha os domingos, luns e festivos.',
  'De martes a sábado, 10:00–13:00 y 17:00–20:00. Cierra domingos, lunes y festivos.',
  'Tuesday to Saturday, 10:00–13:00 and 17:00–20:00. Closed Sundays, Mondays and public holidays.'
);

const schedules: Record<string, VisitSchedule> = {
  'torre-de-hercules': {
    hours: localized('Do 16 de setembro ao 15 de xuño, 10:00–17:00. Do 16 de xuño ao 15 de setembro, 10:00–21:00. A venda pecha 75 minutos antes.', 'Del 16 de septiembre al 15 de junio, 10:00–17:00. Del 16 de junio al 15 de septiembre, 10:00–21:00. La venta cierra 75 minutos antes.', '16 September to 15 June, 10:00–17:00. 16 June to 15 September, 10:00–21:00. Ticket sales end 75 minutes before closing.'),
    price: localized('Xeral 3 €. Reducida 1,50 €. Os luns a entrada é gratuíta con billete do CIAV.', 'General 3 €. Reducida 1,50 €. Los lunes la entrada es gratuita con billete del CIAV.', 'Standard €3. Reduced €1.50. Mondays are free with a ticket from the visitor centre (CIAV).'),
    source: 'https://www.torredeherculesacoruna.com/torre/es/visitas/tarifas-y-horarios'
  },
  'aquarium-finisterrae': scienceSchedule(localized('Xeral 10 €. Reducida 4 €.', 'General 10 €. Reducida 4 €.', 'Standard €10. Reduced €4.'), 60),
  domus: scienceSchedule(localized('Xeral 2 €. Reducida 1 €.', 'General 2 €. Reducida 1 €.', 'Standard €2. Reduced €1.'), 30),
  'casa-das-ciencias': scienceSchedule(localized('Museo: xeral 2 €, reducida 1 €. Suplemento do planetario: xeral 2 €, reducido 1 €.', 'Museo: general 2 €, reducida 1 €. Suplemento del planetario: general 2 €, reducido 1 €.', 'Museum: standard €2, reduced €1. Planetarium supplement: standard €2, reduced €1.'), 30),
  'museo-belas-artes': {
    hours: localized('Martes a venres 10:00–20:00. Sábado 10:00–14:00 e 16:30–20:00. Domingo 10:00–14:00. Luns e festivos pechado.', 'Martes a viernes 10:00–20:00. Sábado 10:00–14:00 y 16:30–20:00. Domingo 10:00–14:00. Lunes y festivos cerrado.', 'Tuesday to Friday 10:00–20:00. Saturday 10:00–14:00 and 16:30–20:00. Sunday 10:00–14:00. Closed Mondays and public holidays.'),
    price: localized('Xeral 2,40 €. Reducida 1,40 €. Entrada pública gratuíta sábado pola tarde e domingo pola mañá.', 'General 2,40 €. Reducida 1,40 €. Entrada pública gratuita el sábado por la tarde y el domingo por la mañana.', 'Standard €2.40. Reduced €1.40. Free public admission on Saturday afternoons and Sunday mornings.'),
    source: 'https://museobelasartescoruna.xunta.gal/es'
  },
  'castelo-de-san-anton': {
    outdoorVisit: localized('Desde o Parrote, para na beira de terra antes da pasarela para ver a fortaleza e a canle do porto.', 'Desde el Parrote, detente en tierra antes de la pasarela para ver la fortaleza y el canal del puerto.', 'From O Parrote, stop on the mainland before the causeway to see the fortress and harbour channel.'),
    hours: localized('O Concello anuncia o peche do castelo por obras. Fai a visita exterior desde o paseo do Parrote.', 'El Ayuntamiento anuncia el cierre del castillo por obras. Haz la visita exterior desde el paseo del Parrote.', 'The city has announced a works closure. View the castle from the O Parrote waterfront.'),
    price: localized('O paseo exterior é libre. A tarifa xeral publicada para o museo é 2 € e a reducida 1 €, aplicables cando reabra.', 'El paseo exterior es libre. La tarifa general publicada para el museo es 2 € y la reducida 1 €, aplicables cuando reabra.', 'The outdoor walk is free. The published museum tariffs are €2 standard and €1 reduced, applicable when it reopens.'),
    source: 'https://www.coruna.gal/web/es/comunicate/directorio-municipal/servicio-municipal/castillo-de-san-anton/entidad/1149055937727?argIdioma=es'
  },
  'museo-militar': {
    hours: localized('De luns a sábado 10:00–14:00 e 17:00–19:30. Domingos e festivos 10:00–14:00. O museo anuncia un peche temporal os luns pola mañá.', 'De lunes a sábado 10:00–14:00 y 17:00–19:30. Domingos y festivos 10:00–14:00. El museo anuncia un cierre temporal los lunes por la mañana.', 'Monday to Saturday 10:00–14:00 and 17:00–19:30. Sundays and public holidays 10:00–14:00. The museum has announced a temporary closure on Monday mornings.'),
    price: free,
    source: 'https://patrimoniocultural.defensa.gob.es/es/centros/museo-a-coruna/portada'
  },
  'casa-museo-picasso': { hours: houseHours, price: free, source: 'https://www.coruna.gal/web/es/comunicate/directorio-municipal/servicio-municipal/casa-museo-picasso-cerrada-por-obras-hasta-abril-2025/entidad/1149055947672?argIdioma=es' },
  'casa-museo-maria-pita': { hours: houseHours, price: free, source: 'https://www.coruna.gal/web/es/comunicate/oficinas-de-atencion-ciudadana/oficina-de-atencion-ciudadana/casa-museo-de-maria-pita/entidad/1149055946641?argIdioma=es' },
  'casa-museo-emilia-pardo-bazan': {
    hours: localized('O interior está pechado por obras. A casa museo ofrece unha visita virtual.', 'El interior está cerrado por obras. La casa museo ofrece una visita virtual.', 'The interior is closed for renovation. The house museum offers a virtual visit.'),
    outdoorVisit: localized('Na rúa Tabernas, para diante do número 11 e mira a fachada desde un ángulo antes de continuar cara a Santiago.', 'En la calle Tabernas, detente frente al número 11 y mira la fachada en diagonal antes de continuar hacia Santiago.', 'On Rúa Tabernas, stop opposite number 11 for an angled view of the facade before continuing towards Santiago church.'),
    price: localized('A visita ordinaria é gratuíta cando o museo está aberto.', 'La visita ordinaria es gratuita cuando el museo está abierto.', 'Standard admission is free when the museum is open.'),
    source: 'https://casamuseoemiliapardobazan.gal/es/la-casa-museo/visitanos'
  },
  'xardin-de-san-carlos': {
    hours: localized('Todos os días de 08:00 a 20:00 de novembro a marzo e de 08:00 a 21:00 de abril a outubro.', 'Todos los días de 08:00 a 20:00 de noviembre a marzo y de 08:00 a 21:00 de abril a octubre.', 'Daily 08:00–20:00 from November to March and 08:00–21:00 from April to October.'),
    price: outdoor,
    source: 'https://www.coruna.gal/web/es/temas/sociedad-y-bienestar/ocio-y-cultura/equipamientos-de-ocio/equipamiento/jardin-de-san-carlos/entidad/1149055933418?argIdioma=es'
  },
  'parque-de-santa-margarida': {
    hours: localized('O parque abre durante as horas de luz. A Casa das Ciencias segue o seu propio horario.', 'El parque abre durante las horas de luz. La Casa de las Ciencias sigue su propio horario.', 'The park opens during daylight hours. Casa das Ciencias has its own opening hours.'),
    price: outdoor,
    source: 'https://www.coruna.gal/web/es/temas/sociedad-y-bienestar/ocio-y-cultura/equipamientos-de-ocio/equipamiento/parque-de-santa-margarita/entidad/1399338912350?argIdioma=es'
  },
  'castelo-de-santa-cruz': {
    hours: localized('CEIDA, planta alta: luns a venres 08:00–15:00, agás festivos. Sala de exposicións: martes a sábado, outubro a marzo 10:00–14:00 e 16:00–18:00, abril a setembro 11:00–14:00 e 17:00–20:00.', 'CEIDA, planta alta: lunes a viernes 08:00–15:00, salvo festivos. Sala de exposiciones: martes a sábado, octubre a marzo 10:00–14:00 y 16:00–18:00, abril a septiembre 11:00–14:00 y 17:00–20:00.', 'CEIDA, upper floor: Monday to Friday 08:00–15:00, except public holidays. Exhibition room: Tuesday to Saturday, October to March 10:00–14:00 and 16:00–18:00, April to September 11:00–14:00 and 17:00–20:00.'),
    price: localized('O paseo exterior é libre. Para unha visita guiada de grupo, consulta as condicións co CEIDA ao reservar.', 'El paseo exterior es libre. Para una visita guiada de grupo, consulta las condiciones con el CEIDA al reservar.', 'The outdoor walk is free. Check terms with CEIDA when booking a group tour.'),
    source: 'https://www.ceida.org/es/visitas'
  }
};

const eventHours = localized('A apertura de portas segue o horario de cada evento.', 'La apertura de puertas sigue el horario de cada evento.', 'Doors open according to the schedule for each event.');
const eventPrice = localized('O prezo depende do evento e da localidade. Consulta a venda oficial.', 'El precio depende del evento y de la localidad. Consulta la venta oficial.', 'Prices depend on the event and seat. Check the official ticket sale.');
const dayHours = localized('Planifica o paseo con luz de día. Respecta os avisos e os accesos pechados.', 'Planifica el paseo con luz de día. Respeta los avisos y los accesos cerrados.', 'Plan the walk in daylight and follow notices at closed entrances.');
const defaults: Record<NearbyPlace['kind'], Required<Pick<VisitSchedule, 'hours' | 'price'>>> = {
  lighthouse: { hours: dayHours, price: outdoor },
  garden: { hours: dayHours, price: outdoor },
  square: { hours: localized('O exterior está no espazo público. Visítao durante o paseo e deixa marxe nos días de eventos.', 'El exterior está en el espacio público. Visítalo durante el paseo y deja margen los días de eventos.', 'The exterior is in public space. Stop as part of your walk and allow extra time on event days.'), price: outdoor },
  beach: { hours: localized('O acceso peonil non depende do horario de socorrismo. Consulta no acceso as bandeiras e os avisos da tempada.', 'El acceso peatonal no depende del horario de socorrismo. Consulta en el acceso las banderas y los avisos de temporada.', 'Pedestrian access is separate from lifeguard hours. Check the flags and seasonal notices at the beach entrance.'), price: outdoor },
  church: { hours: localized('O exterior vese desde a rúa. Para entrar, segue o horario e os avisos de culto do templo.', 'El exterior se ve desde la calle. Para entrar, sigue el horario y los avisos de culto del templo.', 'See the exterior from the street. For interior access, follow the church’s worship schedule and notices.'), price: outdoor },
  theatre: { hours: eventHours, price: eventPrice },
  stadium: { hours: eventHours, price: localized('O exterior é de acceso libre. A entrada ao partido depende da bancada e do encontro.', 'El exterior es de acceso libre. La entrada al partido depende de la grada y del encuentro.', 'The exterior is free to visit. Match tickets are priced by fixture and stand.') },
  market: { hours: localized('Vai pola mañá para atopar os postos en actividade. Cada comerciante publica o seu horario.', 'Ve por la mañana para encontrar los puestos en actividad. Cada comerciante publica su horario.', 'Visit in the morning to find the stalls open. Each trader posts their own hours.'), price: localized('Entrada libre. Cada posto cobra as súas compras ou consumicións.', 'Entrada libre. Cada puesto cobra sus compras o consumiciones.', 'Free to enter. Pay the individual stall for purchases or refreshments.') },
  museum: { hours: localized('Consulta as franxas de visita e os días de peche na páxina do museo.', 'Consulta las franjas de visita y los días de cierre en la página del museo.', 'Check visiting slots and closure days on the museum site.'), price: localized('Consulta as tarifas e as condicións de reserva na páxina de visita.', 'Consulta las tarifas y las condiciones de reserva en la página de visitas.', 'Check admission prices and booking terms on the visitor page.') }
};

export function visitorSchedule(place: NearbyPlace, locale: Locale) {
  const schedule = schedules[place.slug];
  const fallback = defaults[place.kind];
  const outdoorVisit = schedule?.outdoorVisit?.[locale];
  const hours = (schedule?.hours ?? place.hours ?? fallback.hours)[locale];
  return {
    hours,
    shortHours: outdoorVisit || !(schedule?.hours ?? place.hours) ? hours : hours.split('. ')[0] + '.',
    price: (schedule?.price ?? place.price ?? fallback.price)[locale],
    source: schedule?.source ?? place.source,
    outdoorVisit
  };
}
