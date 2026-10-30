/**
 * Datos neutros en idioma do Monte de San Pedro (fact sheet).
 * Cambiando estes valores reutilízase a páxina para outro destino.
 * Os textos traducibles viven en src/i18n.ts; aquí só hai feitos.
 */

export const DOMAIN_NAME = 'montesanpedro.com';

export const ATTRACTION_FULL_NAME = 'Monte de San Pedro';
export const ATTRACTION_SHORT_NAME = 'Monte de San Pedro';

export const CITY_NAME = 'A Coruña';
export const STATE_PROVINCE = 'Galicia';
export const COUNTRY_NAME = 'España';
export const COUNTRY_CODE_2LETTER = 'ES';

export const POSTAL_CODE = '15011';
export const STREET_ADDRESS = 'Estrada Os Fortes, 7';
export const MAPS_SHARE_URL = 'https://maps.app.goo.gl/m7xw47wWnHsLna2b8';


export const NEARBY_LANDMARK_1 = 'Torre de Hércules';
export const NEARBY_LANDMARK_2 = 'Paseo Marítimo da Coruña';

export const GOVT_TOURISM_URL =
  'https://www.coruna.gal/tourism/en/what-to-do-in-a-coruna/nature-and-sports/parks-and-gardens/mount-san-pedro';
export const GOVT_TOURISM_LABEL = 'Turismo da Coruña (portal oficial)';
export const GALICIA_TOURISM_URL = 'https://www.turismo.gal/';
export const TRANVIAS_URL = 'https://tranviascoruna.com/lineas-y-horarios/';
export const COMMONS_URL = 'https://commons.wikimedia.org/';

export const RATING_VALUE_LABEL = '4.7';
export const RATING_COUNT_LABEL = '12,458';
export const RATING_SOURCE_NOTE = '2026-10-30 · Google Maps';
export const REVIEWS_SOURCE_NOTE = RATING_SOURCE_NOTE;
export const sources = [];

/* Nome SEO por idioma: «atractivo + cidade + guía de visita». */
export const SITE_NAME: Record<'gl' | 'es' | 'en', string> = {
  gl: 'Monte de San Pedro (A Coruña) — Guía de visita',
  es: 'Monte de San Pedro (A Coruña) — Guía de visita',
  en: 'Monte de San Pedro (A Coruña) — Visitor Guide'
};
