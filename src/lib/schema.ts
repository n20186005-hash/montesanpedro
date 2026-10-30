import {ATTRACTION_FULL_NAME,CITY_NAME,STATE_PROVINCE,COUNTRY_CODE_2LETTER,GOVT_TOURISM_URL} from '../data/site';
import type { Content } from '../i18n';

/** JSON-LD TouristAttraction + Park. A mesma entidade (#attraction) en todos os idiomas. */
export function attractionSchema(canonical: string, ogImage: string) {
 return {'@context':'https://schema.org','@type':'WebPage','@id':canonical+'#webpage',url:canonical,name:ATTRACTION_FULL_NAME,image:ogImage,about:{'@type':'Park','@id':'https://montesanpedro.com/#park',name:ATTRACTION_FULL_NAME,address:{'@type':'PostalAddress',addressLocality:CITY_NAME,addressRegion:STATE_PROVINCE,addressCountry:COUNTRY_CODE_2LETTER}},citation:GOVT_TOURISM_URL};
}

/** JSON-LD FAQPage a partir das FAQ do idioma activo. */
export function faqSchema(faqs: Content['faq']) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
}
