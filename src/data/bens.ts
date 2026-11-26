import { pagePath, type Locale } from '../i18n';

export const bensSlug = 'parque-de-bens';
export const bensName = 'Parque de Bens';

export function bensPath(locale: Locale): string {
  return `${pagePath(locale)}${bensSlug}/`;
}

export const bensIntro: Record<Locale, string> = {
  gl: 'Sendas, un lago e vistas ao mar nun parque costeiro ao que se pode chegar desde O Portiño.',
  es: 'Senderos, un lago y vistas al mar en un parque costero al que se puede llegar desde O Portiño.',
  en: 'Paths, a lake and sea views in a coastal park you can reach from O Portiño.'
};

const municipalPark = 'https://www.coruna.gal/participacion/es/procesos-participativos/proceso-participativo-parque-de-bens';
const municipalBirds = 'https://www.coruna.gal/medioambiente/es/sectores-ambientales/biodiversidad/donde-ver-aves';
const municipalToilets = 'https://www.coruna.gal/medioambiente/es/aseos-publicos';

export const bensSources = {
  gl: [municipalPark, municipalBirds, municipalToilets],
  es: [municipalPark + '?argIdioma=es', municipalBirds + '?argIdioma=es', municipalToilets + '?argIdioma=es'],
  en: [municipalPark + '?argIdioma=es', municipalBirds + '?argIdioma=es', municipalToilets + '?argIdioma=es']
};

export const bensContent = {
  gl: {
    title: 'Parque de Bens na Coruña | Lago, sendas e acceso',
    description: 'Que ver no Parque de Bens, como achegarse desde O Portiño e como combinar a súa visita co Monte de San Pedro.',
    back: 'Guía do Monte de San Pedro',
    surroundings: 'Máis lugares dos arredores',
    map: 'Localizar o Parque de Bens no mapa',
    languageLabel: 'Idiomas',
    sections: [
      {
        title: 'Do lago ás vistas sobre a costa',
        text: 'O Parque de Bens é unha zona verde da Coruña aberta ao Atlántico. Se che apetece un paseo curto, toma o lago como punto de referencia e volve polo mesmo camiño. Se prefires unha volta con máis desnivel, segue as sendas do parque cara á parte alta. Escolle o regreso antes de seguir por un camiño distinto, sobre todo se pensas volver ao Portiño.'
      },
      {
        title: 'Como chegar desde O Portiño',
        text: 'A ruta municipal de observación de aves segue a costa ao pé do Monte de San Pedro, pasa por diante das illas de San Pedro e atravesa o porto do Portiño antes de entrar en Bens. Desde o porto, a subida por sendas leva á parte alta do parque e pasa preto do antigo vertedoiro selado. Se comezas no cumio do Monte de San Pedro, planifica tamén a baixada ata a costa. Para unha visita máis curta, marca Bens como destino no mapa e escolle o acceso segundo de onde saias.'
      },
      {
        title: 'Que observar e onde facer unha parada',
        text: 'O percorrido de Medio Ambiente sinala aves como o xílgaro ou o chasco na subida. Podes pararte a mirar nos camiños, deixando espazo para o paso e sen achegarte ás aves. O listado municipal sitúa un aseo accesible xunto á zona de xogos infantís. Se queres evitar pendentes, comproba antes o acceso concreto á zona do parque que che interesa.'
      }
    ],
    sourcesTitle: 'Fontes municipais',
    checked: 'Fontes consultadas o 26 de novembro de 2026.',
    sourceLabels: ['Parque de Bens e usos do espazo', 'Percorrido de observación de aves polo Portiño e Bens', 'Listado de aseos públicos']
  },
  es: {
    title: 'Parque de Bens en A Coruña | Lago, senderos y acceso',
    description: 'Qué ver en el Parque de Bens, cómo llegar a pie desde O Portiño y cómo combinar la visita con el Monte de San Pedro.',
    back: 'Guía del Monte de San Pedro',
    surroundings: 'Más lugares de los alrededores',
    map: 'Localizar el Parque de Bens en el mapa',
    languageLabel: 'Idiomas',
    sections: [
      {
        title: 'Del lago a las vistas sobre la costa',
        text: 'El Parque de Bens es una zona verde de A Coruña abierta al Atlántico. Para un paseo corto, toma el lago como referencia y vuelve por el mismo camino. Si te apetece subir, sigue los senderos hacia la parte alta del parque para ver la costa desde arriba. Decide por dónde volver antes de tomar otro sendero, sobre todo si vas a regresar a O Portiño.'
      },
      {
        title: 'Cómo llegar desde O Portiño',
        text: 'La ruta municipal de observación de aves recorre la costa al pie del Monte de San Pedro, pasa frente a las islas de San Pedro y cruza el puerto de O Portiño antes de entrar en Bens. Desde el puerto, los senderos pasan cerca del antiguo vertedero sellado y suben a la parte alta del parque. Si partes de la cima del Monte de San Pedro, cuenta también con el descenso hasta la costa. Para una visita más corta, busca el parque directamente en el mapa y elige el acceso según tu punto de partida.'
      },
      {
        title: 'Qué observar y dónde hacer una parada',
        text: 'El itinerario de Medio Ambiente menciona aves como el jilguero y la tarabilla común en la subida. Puedes observarlas desde el camino, dejando sitio a quienes pasan y manteniendo la distancia. El listado municipal sitúa un aseo accesible junto a la zona de juegos infantil. Si necesitas evitar pendientes, revisa el acceso al sector del parque que quieras visitar.'
      }
    ],
    sourcesTitle: 'Fuentes municipales',
    checked: 'Fuentes consultadas el 26 de noviembre de 2026.',
    sourceLabels: ['Parque de Bens y usos del espacio', 'Recorrido de observación de aves por O Portiño y Bens', 'Listado de aseos públicos']
  },
  en: {
    title: 'Parque de Bens, A Coruña | Lake, trails and access',
    description: 'What to see at Parque de Bens, how to walk there from O Portiño and how to combine it with a visit to Monte de San Pedro.',
    back: 'Monte de San Pedro guide',
    surroundings: 'More places nearby',
    map: 'Find Parque de Bens on the map',
    languageLabel: 'Languages',
    sections: [
      {
        title: 'From the lake to the coastal views',
        text: 'Parque de Bens is a green space in A Coruña that overlooks the Atlantic. For a short walk, make the lake your turnaround point and retrace your route. For a climb, follow the park paths uphill for a wider view of the coast. Decide how you will return before taking a different trail, especially if you need to get back to O Portiño.'
      },
      {
        title: 'Walking from O Portiño',
        text: 'The city’s birdwatching itinerary follows the coast below Monte de San Pedro, passes opposite the San Pedro islands and goes through O Portiño harbour before reaching Bens. The trails uphill from the harbour pass near the capped former landfill on the way to the upper part of the park. If you start at the top of Monte de San Pedro, allow for the descent to the coast as well. For a shorter visit, find Bens directly on the map and choose an entrance from your starting point.'
      },
      {
        title: 'What to look for and where to stop',
        text: 'The city’s birdwatching guide lists goldfinches and European stonechats among the birds you may spot on the climb. Pause on the path, leave room for others and watch the birds from a distance. The city lists an accessible toilet by the playground. If you need a route with fewer slopes, check the approach to the part of the park you plan to visit.'
      }
    ],
    sourcesTitle: 'City sources',
    checked: 'Sources checked on 26 November 2026.',
    sourceLabels: ['Parque de Bens and how the park is used', 'Birdwatching route through O Portiño and Bens', 'Public toilet directory']
  }
};
