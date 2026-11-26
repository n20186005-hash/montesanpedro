/** Visitor content in Galician, Spanish and English. */

export type Locale = 'gl' | 'es' | 'en';

export const locales: Locale[] = ['gl', 'es', 'en'];
export const defaultLocale: Locale = 'gl';

export const localeMeta: Record<Locale, { htmlLang: string; ogLocale: string }> = {
  gl: { htmlLang: 'gl', ogLocale: 'gl_ES' },
  es: { htmlLang: 'es', ogLocale: 'es_ES' },
  en: { htmlLang: 'en', ogLocale: 'en_US' }
};

/** Ruta base de cada idioma (o idioma por defecto queda en "/"). */
export function pagePath(locale: Locale): string {
  return locale === 'gl' ? '/' : `/${locale}/`;
}

/** Alternates hreflang para inserir no <head> de cada páxina. */
export function hreflangAlternates(site: string, slug = ''): { hreflang: string; href: string }[] {
  const base = site.replace(/\/$/, '');
  const suffix = slug ? `${slug}/` : '';
  const alternates = locales.map((locale) => ({ hreflang: String(locale), href: `${base}${pagePath(locale)}${suffix}` }));
  alternates.push({ hreflang: 'x-default', href: `${base}${pagePath(defaultLocale)}${suffix}` });
  return alternates;
}

export interface Content {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  twitterTitle: string;
  twitterDescription: string;
  nav: { historia: string; visita: string; chegar: string; arredores: string; opinions: string; faq: string };
  hero: {
    kicker: string;
    title1: string;
    title2: string;
    cityLine: string;
    breadcrumb: [string, string, string, string];
    intro: string;
    ctaPlan: string;
    ctaOpinions: string;
    ctaMaps: string;
  };
  stats: {
    ratingLabel: string;
    ratingSub: string;
    bestLabel: string;
    bestSub: string;
    entryLabel: string;
    entrySub: string;
    entryNote: string;
    timeLabel: string;
    timeSub: string;
  };
  sobre: {
    kicker: string;
    title: string;
    paragraphs: [string, string, string];
    ficha: { official: string; address: string; coords: string; rating: string; entry: string };
  };
  historia: {
    kicker: string;
    title: string;
    paragraphs: [string];
    highlight: string;
    highlightText: string;
  };
  visita: {
    kicker: string;
    title: string;
    cards: { icon: string; title: string; text: string }[];
  };
  miradoiro: {
    kicker: string;
    title: string;
    paragraphs: [string, string];
    points: { title: string; text: string }[];
  };
  cupula: {
    kicker: string;
    title: string;
    paragraphs: [string, string];
    note: string;
  };
  ascensor: {
    kicker: string;
    title: string;
    paragraphs: [string, string];
    note: string;
  };
  chegar: {
    kicker: string;
    title: string;
    intro: string;
    cards: { title: string; text: string }[];
    mapPre: string;
    mapLinkLabel: string;
    mapPost: string;
  };
  arredores: {
    kicker: string;
    title: string;
    comerTitle: string;
    comerItems: { name: string; text: string }[];
    comerNote: string;
    lugaresTitle: string;
    lugares: { name: string; text: string }[];
  };
  opinions: {
    kicker: string;
    title: string;
    ctaText: string;
    ctaNote: string;
    reviews: { rating: number; text: string }[];
  };
  faq: { q: string; a: string }[];
  fontes: {
    kicker: string;
    title: string;
    intro: string;
    syncNote: string;
    ctaLabels: { tourism: string; galicia: string; bus: string; maps: string };
  };
  footer: {
    about: string;
    legalLabels: [string, string, string];
    legal: { privacidade: string; termos: string; cookies: string };
    bottomNote: string;
  };
}

export const content: Record<Locale, Content> = {
  "gl": {
    "metaTitle": "Monte de San Pedro, A Coruña: horario, miradoiro e ascensor",
    "metaDescription": "Un parque sobre a costa atlántica da Coruña, con miradoiros exteriores e memoria da antiga batería. Distingue o paseo polo parque da Cúpula Atlántica e do ascensor pechado: non comparten necesariamente condicións de acceso.",
    "ogTitle": "Monte de San Pedro - Guía de viaxe de A Coruña",
    "ogDescription": "A páxina turística municipal consultada o 2026-10-30 di que o ascensor está pechado temporalmente. Non contes con el para subir ou baixar. Non se verificou ningunha data de reapertura.",
    "twitterTitle": "Monte de San Pedro (A Coruña)",
    "twitterDescription": "Turismo da Coruña identifica a Cúpula Atlántica como miradoiro cuberto. Non se verificaron horarios actuais, entrada, exposicións nin actividades: confirma a apertura por separado, sen trasladarlle o horario do parque.",
    "nav": {
      "historia": "Historia",
      "visita": "Visita",
      "chegar": "Como chegar",
      "arredores": "Arredores",
      "opinions": "Opinións",
      "faq": "FAQ"
    },
    "hero": {
      "kicker": "A Coruña · Galicia · Atlántico",
      "title1": "Monte de",
      "title2": "San Pedro",
      "cityLine": "(A Coruña)",
      "breadcrumb": [
        "Monte de San Pedro",
        "A Coruña",
        "Galicia",
        "España"
      ],
      "intro": "Un parque sobre a costa atlántica da Coruña, con miradoiros exteriores e memoria da antiga batería. Distingue o paseo polo parque da Cúpula Atlántica e do ascensor pechado: non comparten necesariamente condicións de acceso.",
      "ctaPlan": "Planificar a visita",
      "ctaOpinions": "Opinións de Google Maps",
      "ctaMaps": "Abrir en Google Maps"
    },
    "stats": {
      "ratingLabel": "Valoración",
      "ratingSub": "Instantánea manual de Google Maps do 2026-10-30: 4,7/5 e 12.458 opinións. Non se actualiza automaticamente; non son opinións recollidas aquí.",
      "bestLabel": "O mellor",
      "bestSub": "Mar, cidade e Costa Ártabra",
      "entryLabel": "Entrada",
      "entrySub": "Consultar condicións",
      "entryNote": "Esta consulta non verificou unha tarifa municipal actual de acceso xeral. Confirma as condicións; os servizos e locais poden ter prezos propios.",
      "timeLabel": "Duración",
      "timeSub": "Ao teu ritmo"
    },
    "sobre": {
      "kicker": "Sobre este lugar",
      "title": "Sobre o Monte de San Pedro",
      "paragraphs": [
        "Un parque sobre a costa atlántica da Coruña, con miradoiros exteriores e memoria da antiga batería. Distingue o paseo polo parque da Cúpula Atlántica e do ascensor pechado: non comparten necesariamente condicións de acceso.",
        "Google Maps indicaba peche ás 22:00 na consulta do 2026-10-30. Non é un horario semanal confirmado polo Concello nin se aplica á Cúpula, ao ascensor ou aos restaurantes. Comproba a apertura do parque antes de saír.",
        "Maps marcou unha entrada accesible o 2026-10-30. Non é unha inspección de todos os camiños, pendentes, aseos ou obstáculos temporais. Co ascensor pechado, confirma un acceso adecuado ás túas necesidades."
      ],
      "ficha": {
        "official": "Nome oficial",
        "address": "Enderezo",
        "coords": "Coordenadas",
        "rating": "Valoración en Google Maps",
        "entry": "Entrada"
      }
    },
    "historia": {
      "kicker": "Da defensa ao paseo",
      "title": "Historia e significado do Monte de San Pedro",
      "paragraphs": [
        "Turismo da Coruña data en 1999 a transformación do antigo punto defensivo en parque. As dúas pezas Vickers foron adquiridas en 1929 e instaladas en 1933."
      ],
      "highlight": "As pezas protagonistas:",
      "highlightText": "Turismo da Coruña data en 1999 a transformación do antigo punto defensivo en parque. As dúas pezas Vickers foron adquiridas en 1929 e instaladas en 1933."
    },
    "visita": {
      "kicker": "Plan de visita",
      "title": "O esencial, sen présa",
      "cards": [
        {
          "icon": "◉",
          "title": "Acceso ao parque",
          "text": "Google Maps indicaba peche ás 22:00 na consulta do 2026-10-30. Non é un horario semanal confirmado polo Concello nin se aplica á Cúpula, ao ascensor ou aos restaurantes. Comproba a apertura do parque antes de saír."
        },
        {
          "icon": "◒",
          "title": "Cúpula Atlántica",
          "text": "Turismo da Coruña identifica a Cúpula Atlántica como miradoiro cuberto. Non se verificaron horarios actuais, entrada, exposicións nin actividades: confirma a apertura por separado, sen trasladarlle o horario do parque."
        },
        {
          "icon": "↕",
          "title": "Ascensor panorámico",
          "text": "A páxina turística municipal consultada o 2026-10-30 di que o ascensor está pechado temporalmente. Non contes con el para subir ou baixar. Non se verificou ningunha data de reapertura."
        },
        {
          "icon": "€",
          "title": "Custos",
          "text": "Esta consulta non verificou unha tarifa municipal actual de acceso xeral. Confirma as condicións; os servizos e locais poden ter prezos propios."
        },
        {
          "icon": "☀",
          "title": "Tempo e exposición",
          "text": "Non hai datos meteorolóxicos en directo nesta guía. Consulta MeteoGalicia e os avisos do día; vento, chuvia e visibilidade poden cambiar o plan. Respecta valados e peches e non te achegues aos bordos."
        },
        {
          "icon": "↔",
          "title": "Accesibilidade",
          "text": "Maps marcou unha entrada accesible o 2026-10-30. Non é unha inspección de todos os camiños, pendentes, aseos ou obstáculos temporais. Co ascensor pechado, confirma un acceso adecuado ás túas necesidades."
        }
      ]
    },
    "miradoiro": {
      "kicker": "O miradoiro",
      "title": "O miradoiro do Monte de San Pedro",
      "paragraphs": [
        "Os miradoiros exteriores permiten observar a costa e a cidade cando a visibilidade o permite. Non se garante unha vista despexada desde todos os puntos.",
        "Cara ao oeste, nos días claros, a liña do horizonte alcanza as illas Sisargas e a costa de Arteixo; cara ao leste ábrese A Coruña, con la Torre de Hércules e o Paseo Marítimo como referencias inconfundibles."
      ],
      "points": [
        {
          "title": "Costa e océano",
          "text": "A fachada atlántica da Coruña, con praias, rompentes e, se o día acompaña, as illas Sisargas ao fondo."
        },
        {
          "title": "Cidade e ría",
          "text": "O casco urbano, o porto e a Costa Ártabra despregánse cara ao leste."
        }
      ]
    },
    "cupula": {
      "kicker": "Cúpula Atlántica",
      "title": "A Cúpula Atlántica",
      "paragraphs": [
        "Turismo da Coruña identifica a Cúpula Atlántica como miradoiro cuberto. Non se verificaron horarios actuais, entrada, exposicións nin actividades: confirma a apertura por separado, sen trasladarlle o horario do parque.",
        "Google Maps indicaba peche ás 22:00 na consulta do 2026-10-30. Non é un horario semanal confirmado polo Concello nin se aplica á Cúpula, ao ascensor ou aos restaurantes. Comproba a apertura do parque antes de saír."
      ],
      "note": "Consulta de fontes e instantánea manual: 2026-10-30."
    },
    "ascensor": {
      "kicker": "Aviso importante",
      "title": "O ascensor panorámico está pechado temporalmente",
      "paragraphs": [
        "A páxina turística municipal consultada o 2026-10-30 di que o ascensor está pechado temporalmente. Non contes con el para subir ou baixar. Non se verificou ningunha data de reapertura.",
        "Os prezos e horarios antigos do elevador non son información operativa."
      ],
      "note": "Consulta de fontes e instantánea manual: 2026-10-30."
    },
    "chegar": {
      "kicker": "Localización e mobilidade",
      "title": "Localización e como visitar o Monte de San Pedro en A Coruña",
      "intro": "Maps indica Estrada Os Fortes, 7, 15011 A Coruña como referencia do lugar, non como entrada exacta confirmada. Abre a ficha e comproba a ruta e o acceso antes de ir.",
      "cards": [
        {
          "title": "Transporte público",
          "text": "Consulta as liñas, paradas e horarios actuais na Compañía de Tranvías. Esta guía non confirma unha liña concreta nin tempos a pé desde cada parada."
        },
        {
          "title": "Entrada e ruta",
          "text": "Maps marcou unha entrada accesible o 2026-10-30. Non é unha inspección de todos os camiños, pendentes, aseos ou obstáculos temporais. Co ascensor pechado, confirma un acceso adecuado ás túas necesidades."
        },
        {
          "title": "Condicións exteriores",
          "text": "Non hai datos meteorolóxicos en directo nesta guía. Consulta MeteoGalicia e os avisos do día; vento, chuvia e visibilidade poden cambiar o plan. Respecta valados e peches e non te achegues aos bordos."
        }
      ],
      "mapPre": "Para datos oficiais e información turística rexional, consulta o ",
      "mapLinkLabel": "Turismo da Coruña",
      "mapPost": " · A Coruña / Galicia ↗"
    },
    "arredores": {
      "kicker": "Arredores",
      "title": "Lugares e atractivos arredor do Monte de San Pedro",
      "comerTitle": "Comer preto, con horizonte",
      "comerItems": [
        {
          "name": "Árbore da Veira",
          "text": "Turismo da Coruña cita Árbore da Veira como restaurante no alto do monte."
        },
        {
          "name": "Taberna 5 Mares",
          "text": "O mesmo portal municipal menciona Taberna 5 Mares como proposta máis informal."
        }
      ],
      "comerNote": "Non se confirmaron de forma independente a actividade actual, os menús, as reservas nin os accesos destes locais; consulta directamente antes de ir.",
      "lugaresTitle": "Outros lugares da costa coruñesa",
      "lugares": [
        {
          "name": "Paseo Marítimo",
          "text": "Paseo costeiro da cidade; escolle un tramo e comproba a ruta e o desnivel ata o parque."
        },
        {
          "name": "Torre de Hércules",
          "text": "Faro e destino separado da Coruña. Consulta a súa propia páxina municipal para acceso, entradas e horarios."
        }
      ]
    },
    "opinions": {
      "kicker": "Instantánea de Maps",
      "title": "Opinións de Google Maps sobre o Monte de San Pedro",
      "ctaText": "Ver todas as opinións en Google Maps",
      "ctaNote": "Instantánea manual de Google Maps do 2026-10-30: 4,7/5 e 12.458 opinións. Non se actualiza automaticamente; non son opinións recollidas aquí.",
      "reviews": []
    },
    "faq": [
      {
        "q": "Cal é o horario do parque?",
        "a": "Google Maps indicaba peche ás 22:00 na consulta do 2026-10-30. Non é un horario semanal confirmado polo Concello nin se aplica á Cúpula, ao ascensor ou aos restaurantes. Comproba a apertura do parque antes de saír."
      },
      {
        "q": "Funciona o ascensor panorámico?",
        "a": "A páxina turística municipal consultada o 2026-10-30 di que o ascensor está pechado temporalmente. Non contes con el para subir ou baixar. Non se verificou ningunha data de reapertura."
      },
      {
        "q": "Está aberta a Cúpula Atlántica?",
        "a": "Turismo da Coruña identifica a Cúpula Atlántica como miradoiro cuberto. Non se verificaron horarios actuais, entrada, exposicións nin actividades: confirma a apertura por separado, sen trasladarlle o horario do parque."
      },
      {
        "q": "Págase entrada?",
        "a": "Esta consulta non verificou unha tarifa municipal actual de acceso xeral. Confirma as condicións; os servizos e locais poden ter prezos propios."
      },
      {
        "q": "Onde está a entrada?",
        "a": "Maps indica Estrada Os Fortes, 7, 15011 A Coruña como referencia do lugar, non como entrada exacta confirmada. Abre a ficha e comproba a ruta e o acceso antes de ir."
      },
      {
        "q": "É accesible a ruta?",
        "a": "Maps marcou unha entrada accesible o 2026-10-30. Non é unha inspección de todos os camiños, pendentes, aseos ou obstáculos temporais. Co ascensor pechado, confirma un acceso adecuado ás túas necesidades."
      },
      {
        "q": "Que autobús debo tomar?",
        "a": "Consulta as liñas, paradas e horarios actuais na Compañía de Tranvías. Esta guía non confirma unha liña concreta nin tempos a pé desde cada parada."
      },
      {
        "q": "Actualízase automaticamente a valoración?",
        "a": "Instantánea manual de Google Maps do 2026-10-30: 4,7/5 e 12.458 opinións. Non se actualiza automaticamente; non son opinións recollidas aquí."
      }
    ],
    "fontes": {
      "kicker": "Fontes e actualización",
      "title": "Información práctica, fontes e actualización",
      "intro": "As fontes cobren ámbitos distintos: o Concello describe a historia e os equipamentos, o operador publica o transporte e MeteoGalicia ofrece avisos. Consulta as condicións actuais de cada servizo.",
      "syncNote": "Consulta de fontes e instantánea manual: 2026-10-30.",
      "ctaLabels": {
        "tourism": "Turismo A Coruña",
        "galicia": "Turismo de Galicia",
        "bus": "Liñas de autobús",
        "maps": "Google Maps"
      }
    },
    "footer": {
      "about": "Guía turística e de divulgación independente, non oficial e sen ánimo de lucro; non representa ao Concello, operadores nin Google.",
      "legalLabels": [
        "Privacidade",
        "Termos",
        "Cookies"
      ],
      "legal": {
        "privacidade": "Google Analytics 4 cárgase automaticamente: pode usar cookies e recibir URL, referente, eventos e datos do navegador e dispositivo. Non hai interruptor de consentimento ou desactivación nesta web e non se promete anonimato. Cloudflare procesa datos de conexión, IP, solicitudes, seguridade e rendemento; tamén pode engadir medición independente de visitas, con páxinas vistas, URL, referentes e datos de dispositivo. Unha marca de script non proba execución nin envío. Isto é independente de GA e do procesamento de seguridade no edge. As ligazóns externas teñen políticas propias; o mapa incrustado foi substituído por unha ligazón. Non hai contas, reservas, pagos, formularios nin solicitude de localización. Unha mostra da portada recibida por LAX o 2026-10-30 non contiña marca de beacon; non exclúe outras respostas ou cambios posteriores.",
        "termos": "A información é orientativa. Horarios, accesos, servizos e condicións poden cambiar; confirma sempre os detalles operativos coas fontes oficiais antes de desprazarte.",
        "cookies": "Podes limitar ou eliminar cookies desde a configuración do navegador. As ferramentas analíticas de terceiros poden establecer identificadores segundo a súa propia política."
      },
      "bottomNote": "Consulta de fontes e instantánea manual: 2026-10-30. Instantánea manual de Google Maps do 2026-10-30: 4,7/5 e 12.458 opinións. Non se actualiza automaticamente; non son opinións recollidas aquí."
    }
  },
  "es": {
    "metaTitle": "Monte de San Pedro, A Coruña: horario, mirador y ascensor",
    "metaDescription": "Un parque sobre la costa atlántica de A Coruña, con miradores exteriores y memoria de la antigua batería. Distingue el paseo por el parque de la Cúpula Atlántica y del ascensor cerrado: no comparten necesariamente condiciones de acceso.",
    "ogTitle": "Monte de San Pedro - Guía de visita de A Coruña",
    "ogDescription": "La página turística municipal consultada el 2026-10-30 dice que el ascensor está cerrado temporalmente. No cuentes con él para subir o bajar. No se ha verificado ninguna fecha de reapertura.",
    "twitterTitle": "Monte de San Pedro (A Coruña)",
    "twitterDescription": "Turismo de A Coruña identifica la Cúpula Atlántica como mirador cubierto. No se verificaron horarios actuales, entrada, exposiciones ni actividades: confirma la apertura por separado, sin trasladarle el horario del parque.",
    "nav": {
      "historia": "Historia",
      "visita": "Visita",
      "chegar": "Cómo llegar",
      "arredores": "Alrededores",
      "opinions": "Opiniones",
      "faq": "FAQ"
    },
    "hero": {
      "kicker": "A Coruña · Galicia · Atlántico",
      "title1": "Monte de",
      "title2": "San Pedro",
      "cityLine": "(A Coruña)",
      "breadcrumb": [
        "Monte de San Pedro",
        "A Coruña",
        "Galicia",
        "España"
      ],
      "intro": "Un parque sobre la costa atlántica de A Coruña, con miradores exteriores y memoria de la antigua batería. Distingue el paseo por el parque de la Cúpula Atlántica y del ascensor cerrado: no comparten necesariamente condiciones de acceso.",
      "ctaPlan": "Planificar la visita",
      "ctaOpinions": "Opiniones de Google Maps",
      "ctaMaps": "Abrir en Google Maps"
    },
    "stats": {
      "ratingLabel": "Valoración",
      "ratingSub": "Instantánea manual de Google Maps del 2026-10-30: 4,7/5 y 12.458 reseñas. No se actualiza automáticamente; no son reseñas recogidas aquí.",
      "bestLabel": "Lo mejor",
      "bestSub": "Mar, ciudad y Costa Ártabra",
      "entryLabel": "Entrada",
      "entrySub": "Consultar condiciones",
      "entryNote": "Esta consulta no verificó una tarifa municipal actual de acceso general. Confirma las condiciones; los servicios y locales pueden tener precios propios.",
      "timeLabel": "Duración",
      "timeSub": "A tu ritmo"
    },
    "sobre": {
      "kicker": "Sobre este lugar",
      "title": "Sobre el Monte de San Pedro",
      "paragraphs": [
        "Un parque sobre la costa atlántica de A Coruña, con miradores exteriores y memoria de la antigua batería. Distingue el paseo por el parque de la Cúpula Atlántica y del ascensor cerrado: no comparten necesariamente condiciones de acceso.",
        "Google Maps indicaba cierre a las 22:00 en la consulta del 2026-10-30. No es un horario semanal confirmado por el Ayuntamiento ni se aplica a la Cúpula, al ascensor o a los restaurantes. Confirma la apertura del parque antes de salir.",
        "Maps marcó una entrada accesible el 2026-10-30. No es una inspección de todos los caminos, pendientes, aseos u obstáculos temporales. Con el ascensor cerrado, confirma un acceso adecuado a tus necesidades."
      ],
      "ficha": {
        "official": "Nombre oficial",
        "address": "Dirección",
        "coords": "Coordenadas",
        "rating": "Valoración en Google Maps",
        "entry": "Entrada"
      }
    },
    "historia": {
      "kicker": "De la defensa al paseo",
      "title": "Historia y significado del Monte de San Pedro",
      "paragraphs": [
        "Turismo de A Coruña fecha en 1999 la transformación del antiguo punto defensivo en parque. Las dos piezas Vickers se adquirieron en 1929 y se instalaron en 1933."
      ],
      "highlight": "Las piezas protagonistas:",
      "highlightText": "Turismo de A Coruña fecha en 1999 la transformación del antiguo punto defensivo en parque. Las dos piezas Vickers se adquirieron en 1929 y se instalaron en 1933."
    },
    "visita": {
      "kicker": "Plan de visita",
      "title": "Lo esencial, sin prisa",
      "cards": [
        {
          "icon": "◉",
          "title": "Acceso al parque",
          "text": "Google Maps indicaba cierre a las 22:00 en la consulta del 2026-10-30. No es un horario semanal confirmado por el Ayuntamiento ni se aplica a la Cúpula, al ascensor o a los restaurantes. Confirma la apertura del parque antes de salir."
        },
        {
          "icon": "◒",
          "title": "Cúpula Atlántica",
          "text": "Turismo de A Coruña identifica la Cúpula Atlántica como mirador cubierto. No se verificaron horarios actuales, entrada, exposiciones ni actividades: confirma la apertura por separado, sin trasladarle el horario del parque."
        },
        {
          "icon": "↕",
          "title": "Ascensor panorámico",
          "text": "La página turística municipal consultada el 2026-10-30 dice que el ascensor está cerrado temporalmente. No cuentes con él para subir o bajar. No se ha verificado ninguna fecha de reapertura."
        },
        {
          "icon": "€",
          "title": "Costes",
          "text": "Esta consulta no verificó una tarifa municipal actual de acceso general. Confirma las condiciones; los servicios y locales pueden tener precios propios."
        },
        {
          "icon": "☀",
          "title": "Tiempo y exposición",
          "text": "Esta guía no ofrece datos meteorológicos en directo. Consulta MeteoGalicia y los avisos del día; viento, lluvia y visibilidad pueden cambiar el plan. Respeta vallas y cierres y no te acerques a los bordes."
        },
        {
          "icon": "↔",
          "title": "Accesibilidad",
          "text": "Maps marcó una entrada accesible el 2026-10-30. No es una inspección de todos los caminos, pendientes, aseos u obstáculos temporales. Con el ascensor cerrado, confirma un acceso adecuado a tus necesidades."
        }
      ]
    },
    "miradoiro": {
      "kicker": "El mirador",
      "title": "El mirador del Monte de San Pedro",
      "paragraphs": [
        "Los miradores exteriores permiten observar la costa y la ciudad cuando la visibilidad lo permite. No se garantiza una vista despejada desde todos los puntos.",
        "Hacia el oeste, en días claros, la línea del horizonte alcanza las islas Sisargas y la costa de Arteixo; hacia el este se abre A Coruña, con la Torre de Hércules y el Paseo Marítimo como referencias inconfundibles."
      ],
      "points": [
        {
          "title": "Costa y océano",
          "text": "La fachada atlántica de A Coruña, con playas, rompientes y, si el día acompaña, las islas Sisargas al fondo."
        },
        {
          "title": "Ciudad y ría",
          "text": "El casco urbano, el puerto y la Costa Ártabra se despliegan hacia el este."
        }
      ]
    },
    "cupula": {
      "kicker": "Cúpula Atlántica",
      "title": "La Cúpula Atlántica",
      "paragraphs": [
        "Turismo de A Coruña identifica la Cúpula Atlántica como mirador cubierto. No se verificaron horarios actuales, entrada, exposiciones ni actividades: confirma la apertura por separado, sin trasladarle el horario del parque.",
        "Google Maps indicaba cierre a las 22:00 en la consulta del 2026-10-30. No es un horario semanal confirmado por el Ayuntamiento ni se aplica a la Cúpula, al ascensor o a los restaurantes. Confirma la apertura del parque antes de salir."
      ],
      "note": "Consulta de fuentes e instantánea manual: 2026-10-30."
    },
    "ascensor": {
      "kicker": "Aviso importante",
      "title": "El ascensor panorámico está cerrado temporalmente",
      "paragraphs": [
        "La página turística municipal consultada el 2026-10-30 dice que el ascensor está cerrado temporalmente. No cuentes con él para subir o bajar. No se ha verificado ninguna fecha de reapertura.",
        "Los precios y horarios antiguos del elevador no son información operativa."
      ],
      "note": "Consulta de fuentes e instantánea manual: 2026-10-30."
    },
    "chegar": {
      "kicker": "Localización y movilidad",
      "title": "Localización y cómo visitar el Monte de San Pedro en A Coruña",
      "intro": "Maps indica Estrada Os Fortes, 7, 15011 A Coruña como referencia del lugar, no como entrada exacta confirmada. Abre la ficha y confirma la ruta y el acceso antes de ir.",
      "cards": [
        {
          "title": "Transporte público",
          "text": "Consulta líneas, paradas y horarios actuales en la Compañía de Tranvías. Esta guía no confirma una línea concreta ni tiempos a pie desde cada parada."
        },
        {
          "title": "Entrada y ruta",
          "text": "Maps marcó una entrada accesible el 2026-10-30. No es una inspección de todos los caminos, pendientes, aseos u obstáculos temporales. Con el ascensor cerrado, confirma un acceso adecuado a tus necesidades."
        },
        {
          "title": "Condiciones exteriores",
          "text": "Esta guía no ofrece datos meteorológicos en directo. Consulta MeteoGalicia y los avisos del día; viento, lluvia y visibilidad pueden cambiar el plan. Respeta vallas y cierres y no te acerques a los bordes."
        }
      ],
      "mapPre": "Para datos oficiales e información turística regional, consulta el ",
      "mapLinkLabel": "Turismo da Coruña",
      "mapPost": " · A Coruña / Galicia ↗"
    },
    "arredores": {
      "kicker": "Alrededores",
      "title": "Lugares y atractivos alrededor del Monte de San Pedro",
      "comerTitle": "Comer cerca, con horizonte",
      "comerItems": [
        {
          "name": "Árbore da Veira",
          "text": "Turismo de A Coruña cita Árbore da Veira como restaurante en lo alto del monte."
        },
        {
          "name": "Taberna 5 Mares",
          "text": "El mismo portal municipal menciona Taberna 5 Mares como propuesta más informal."
        }
      ],
      "comerNote": "No se confirmaron de forma independiente la actividad actual, los menús, las reservas ni los accesos de estos locales; consulta directamente antes de ir.",
      "lugaresTitle": "Otros lugares de la costa coruñesa",
      "lugares": [
        {
          "name": "Paseo Marítimo",
          "text": "Paseo costero de la ciudad; elige un tramo y confirma la ruta y el desnivel hasta el parque."
        },
        {
          "name": "Torre de Hércules",
          "text": "Faro y destino separado de A Coruña. Consulta su propia página municipal para acceso, entradas y horarios."
        }
      ]
    },
    "opinions": {
      "kicker": "Instantánea de Maps",
      "title": "Opiniones de Google Maps sobre el Monte de San Pedro",
      "ctaText": "Ver todas las opiniones en Google Maps",
      "ctaNote": "Instantánea manual de Google Maps del 2026-10-30: 4,7/5 y 12.458 reseñas. No se actualiza automáticamente; no son reseñas recogidas aquí.",
      "reviews": []
    },
    "faq": [
      {
        "q": "¿Cuál es el horario del parque?",
        "a": "Google Maps indicaba cierre a las 22:00 en la consulta del 2026-10-30. No es un horario semanal confirmado por el Ayuntamiento ni se aplica a la Cúpula, al ascensor o a los restaurantes. Confirma la apertura del parque antes de salir."
      },
      {
        "q": "¿Funciona el ascensor panorámico?",
        "a": "La página turística municipal consultada el 2026-10-30 dice que el ascensor está cerrado temporalmente. No cuentes con él para subir o bajar. No se ha verificado ninguna fecha de reapertura."
      },
      {
        "q": "¿Está abierta la Cúpula Atlántica?",
        "a": "Turismo de A Coruña identifica la Cúpula Atlántica como mirador cubierto. No se verificaron horarios actuales, entrada, exposiciones ni actividades: confirma la apertura por separado, sin trasladarle el horario del parque."
      },
      {
        "q": "¿Se paga entrada?",
        "a": "Esta consulta no verificó una tarifa municipal actual de acceso general. Confirma las condiciones; los servicios y locales pueden tener precios propios."
      },
      {
        "q": "¿Dónde está la entrada?",
        "a": "Maps indica Estrada Os Fortes, 7, 15011 A Coruña como referencia del lugar, no como entrada exacta confirmada. Abre la ficha y confirma la ruta y el acceso antes de ir."
      },
      {
        "q": "¿Es accesible la ruta?",
        "a": "Maps marcó una entrada accesible el 2026-10-30. No es una inspección de todos los caminos, pendientes, aseos u obstáculos temporales. Con el ascensor cerrado, confirma un acceso adecuado a tus necesidades."
      },
      {
        "q": "¿Qué autobús debo tomar?",
        "a": "Consulta líneas, paradas y horarios actuales en la Compañía de Tranvías. Esta guía no confirma una línea concreta ni tiempos a pie desde cada parada."
      },
      {
        "q": "¿Se actualiza automáticamente la valoración?",
        "a": "Instantánea manual de Google Maps del 2026-10-30: 4,7/5 y 12.458 reseñas. No se actualiza automáticamente; no son reseñas recogidas aquí."
      }
    ],
    "fontes": {
      "kicker": "Fuentes y actualización",
      "title": "Información práctica, fuentes y actualización",
      "intro": "Las fuentes cubren ámbitos distintos: el Ayuntamiento describe la historia y los equipamientos, el operador publica el transporte y MeteoGalicia ofrece avisos. Consulta las condiciones actuales de cada servicio.",
      "syncNote": "Consulta de fuentes e instantánea manual: 2026-10-30.",
      "ctaLabels": {
        "tourism": "Turismo A Coruña",
        "galicia": "Turismo de Galicia",
        "bus": "Líneas de autobús",
        "maps": "Google Maps"
      }
    },
    "footer": {
      "about": "Guía turística y de divulgación independiente, no oficial y sin ánimo de lucro; no representa al Ayuntamiento, operadores ni Google.",
      "legalLabels": [
        "Privacidad",
        "Términos",
        "Cookies"
      ],
      "legal": {
        "privacidade": "Google Analytics 4 se carga automáticamente: puede usar cookies y recibir URL, referente, eventos y datos del navegador y dispositivo. Esta web no tiene interruptor de consentimiento o desactivación y no promete anonimato. Cloudflare procesa datos de conexión, IP, solicitudes, seguridad y rendimiento; también puede añadir medición independiente de visitas, con páginas vistas, URL, referentes y datos de dispositivo. Una marca de script no prueba ejecución ni envío. Esto es independiente de GA y del procesamiento de seguridad en el edge. Los enlaces externos tienen políticas propias; el mapa incrustado se sustituyó por un enlace. No hay cuentas, reservas, pagos, formularios ni solicitud de ubicación. Una muestra de la portada recibida por LAX el 2026-10-30 no contenía marca de beacon; no excluye otras respuestas o cambios posteriores.",
        "termos": "La información es orientativa. Horarios, accesos, servicios y condiciones pueden cambiar; confirma siempre los detalles operativos con las fuentes oficiales antes de desplazarte.",
        "cookies": "Puedes limitar o eliminar cookies desde la configuración del navegador. Las herramientas analíticas de terceros pueden establecer identificadores según su propia política."
      },
      "bottomNote": "Consulta de fuentes e instantánea manual: 2026-10-30. Instantánea manual de Google Maps del 2026-10-30: 4,7/5 y 12.458 reseñas. No se actualiza automáticamente; no son reseñas recogidas aquí."
    }
  },
  "en": {
    "metaTitle": "Monte de San Pedro, A Coruña: park, hours and lift status",
    "metaDescription": "A park above A Coruña’s Atlantic coast, with outdoor viewpoints and reminders of a former coastal battery. Distinguish the park visit from Cúpula Atlántica and the closed lift: their access conditions do not necessarily coincide.",
    "ogTitle": "Monte de San Pedro - Visitor Guide to A Coruña",
    "ogDescription": "The municipal tourism page checked on 2026-10-30 says the lift is temporarily closed. Do not rely on it to ascend or descend. No reopening date has been verified.",
    "twitterTitle": "Monte de San Pedro (A Coruña)",
    "twitterDescription": "A Coruña Tourism identifies Cúpula Atlántica as a covered viewpoint. Current hours, admission, exhibitions and activities were not verified: confirm its opening separately rather than applying park hours to it.",
    "nav": {
      "historia": "History",
      "visita": "Visit",
      "chegar": "Getting there",
      "arredores": "Around",
      "opinions": "Reviews",
      "faq": "FAQ"
    },
    "hero": {
      "kicker": "A Coruña · Galicia · Atlantic",
      "title1": "Monte de",
      "title2": "San Pedro",
      "cityLine": "(A Coruña)",
      "breadcrumb": [
        "Monte de San Pedro",
        "A Coruña",
        "Galicia",
        "Spain"
      ],
      "intro": "A park above A Coruña’s Atlantic coast, with outdoor viewpoints and reminders of a former coastal battery. Distinguish the park visit from Cúpula Atlántica and the closed lift: their access conditions do not necessarily coincide.",
      "ctaPlan": "Plan your visit",
      "ctaOpinions": "Google Maps reviews",
      "ctaMaps": "Open in Google Maps"
    },
    "stats": {
      "ratingLabel": "Rating",
      "ratingSub": "Manual Google Maps snapshot dated 2026-10-30: 4.7/5 and 12,458 reviews. It does not update automatically; these are not reviews collected here.",
      "bestLabel": "The best",
      "bestSub": "Sea, city & Costa Ártabra",
      "entryLabel": "Entry",
      "entrySub": "Check conditions",
      "entryNote": "This review did not verify a current municipal general-admission tariff. Confirm access conditions; services and venues may have separate charges.",
      "timeLabel": "Duration",
      "timeSub": "At your pace"
    },
    "sobre": {
      "kicker": "About this place",
      "title": "About Monte de San Pedro",
      "paragraphs": [
        "A park above A Coruña’s Atlantic coast, with outdoor viewpoints and reminders of a former coastal battery. Distinguish the park visit from Cúpula Atlántica and the closed lift: their access conditions do not necessarily coincide.",
        "Google Maps showed closing at 22:00 when checked on 2026-10-30. This is not a weekly schedule confirmed by the City and does not apply to the dome, lift or restaurants. Confirm park access before setting out.",
        "Maps marked an accessible entrance on 2026-10-30. That is not a survey of every path, slope, toilet or temporary obstruction. With the lift closed, confirm an entrance suited to your needs."
      ],
      "ficha": {
        "official": "Official name",
        "address": "Address",
        "coords": "Coordinates",
        "rating": "Google Maps rating",
        "entry": "Entry"
      }
    },
    "historia": {
      "kicker": "From defence to promenade",
      "title": "History and meaning of Monte de San Pedro",
      "paragraphs": [
        "A Coruña Tourism dates the conversion of the former defensive site into a park to 1999. Its two Vickers guns were acquired in 1929 and installed in 1933."
      ],
      "highlight": "The starring pieces:",
      "highlightText": "A Coruña Tourism dates the conversion of the former defensive site into a park to 1999. Its two Vickers guns were acquired in 1929 and installed in 1933."
    },
    "visita": {
      "kicker": "Visit plan",
      "title": "The essentials, at leisure",
      "cards": [
        {
          "icon": "◉",
          "title": "Park access",
          "text": "Google Maps showed closing at 22:00 when checked on 2026-10-30. This is not a weekly schedule confirmed by the City and does not apply to the dome, lift or restaurants. Confirm park access before setting out."
        },
        {
          "icon": "◒",
          "title": "Cúpula Atlántica",
          "text": "A Coruña Tourism identifies Cúpula Atlántica as a covered viewpoint. Current hours, admission, exhibitions and activities were not verified: confirm its opening separately rather than applying park hours to it."
        },
        {
          "icon": "↕",
          "title": "Panoramic lift",
          "text": "The municipal tourism page checked on 2026-10-30 says the lift is temporarily closed. Do not rely on it to ascend or descend. No reopening date has been verified."
        },
        {
          "icon": "€",
          "title": "Fees",
          "text": "This review did not verify a current municipal general-admission tariff. Confirm access conditions; services and venues may have separate charges."
        },
        {
          "icon": "☀",
          "title": "Weather and exposure",
          "text": "This guide has no live weather feed. Check MeteoGalicia forecasts and warnings; wind, rain and visibility can change your plan. Respect barriers and closures and keep away from edges."
        },
        {
          "icon": "↔",
          "title": "Accessibility",
          "text": "Maps marked an accessible entrance on 2026-10-30. That is not a survey of every path, slope, toilet or temporary obstruction. With the lift closed, confirm an entrance suited to your needs."
        }
      ]
    },
    "miradoiro": {
      "kicker": "The viewpoint",
      "title": "The viewpoint of Monte de San Pedro",
      "paragraphs": [
        "Outdoor viewpoints offer views of the coast and city when visibility allows. Clear views are not guaranteed from every location.",
        "To the west, on clear days, the horizon reaches the Sisargas Islands and the coast of Arteixo; to the east A Coruña opens up, with the Torre de Hércules and the Paseo Marítimo as unmistakable references."
      ],
      "points": [
        {
          "title": "Coast & ocean",
          "text": "A Coruña's Atlantic façade, with beaches, surf and, weather permitting, the Sisargas Islands in the distance."
        },
        {
          "title": "City & ría",
          "text": "The urban centre, the port and the Costa Ártabra unfold to the east."
        }
      ]
    },
    "cupula": {
      "kicker": "Cúpula Atlántica",
      "title": "The Cúpula Atlántica",
      "paragraphs": [
        "A Coruña Tourism identifies Cúpula Atlántica as a covered viewpoint. Current hours, admission, exhibitions and activities were not verified: confirm its opening separately rather than applying park hours to it.",
        "Google Maps showed closing at 22:00 when checked on 2026-10-30. This is not a weekly schedule confirmed by the City and does not apply to the dome, lift or restaurants. Confirm park access before setting out."
      ],
      "note": "Sources checked and manual snapshot: 2026-10-30."
    },
    "ascensor": {
      "kicker": "Important notice",
      "title": "The panoramic lift is temporarily closed",
      "paragraphs": [
        "The municipal tourism page checked on 2026-10-30 says the lift is temporarily closed. Do not rely on it to ascend or descend. No reopening date has been verified.",
        "Old lift fares or timetables are not operating information."
      ],
      "note": "Sources checked and manual snapshot: 2026-10-30."
    },
    "chegar": {
      "kicker": "Location & mobility",
      "title": "Location and how to visit Monte de San Pedro in A Coruña",
      "intro": "Maps lists Estrada Os Fortes, 7, 15011 A Coruña as a place reference, not a verified exact entrance. Open the listing and confirm the route and entrance before travelling.",
      "cards": [
        {
          "title": "Public transport",
          "text": "Check current routes, stops and schedules with Compañía de Tranvías. This guide does not confirm a particular bus route or walking time from each stop."
        },
        {
          "title": "Entrance and route",
          "text": "Maps marked an accessible entrance on 2026-10-30. That is not a survey of every path, slope, toilet or temporary obstruction. With the lift closed, confirm an entrance suited to your needs."
        },
        {
          "title": "Outdoor conditions",
          "text": "This guide has no live weather feed. Check MeteoGalicia forecasts and warnings; wind, rain and visibility can change your plan. Respect barriers and closures and keep away from edges."
        }
      ],
      "mapPre": "For official data and regional tourist information, see the ",
      "mapLinkLabel": "Turismo da Coruña",
      "mapPost": " · A Coruña / Galicia ↗"
    },
    "arredores": {
      "kicker": "Around",
      "title": "Places and attractions around Monte de San Pedro",
      "comerTitle": "Eat nearby, with a view",
      "comerItems": [
        {
          "name": "Árbore da Veira",
          "text": "A Coruña Tourism names Árbore da Veira as a restaurant at the top of the hill."
        },
        {
          "name": "Taberna 5 Mares",
          "text": "The same municipal portal names Taberna 5 Mares as a more informal dining option."
        }
      ],
      "comerNote": "Current trading, menus, reservations and access for these venues were not independently confirmed; check directly before visiting.",
      "lugaresTitle": "Other spots on the Coruña coast",
      "lugares": [
        {
          "name": "Paseo Marítimo",
          "text": "The city’s coastal promenade; choose a section and confirm its route and climb to the park."
        },
        {
          "name": "Torre de Hércules",
          "text": "A lighthouse and separate A Coruña destination. Consult its own municipal page for access, tickets and hours."
        }
      ]
    },
    "opinions": {
      "kicker": "Maps snapshot",
      "title": "Google Maps reviews of Monte de San Pedro",
      "ctaText": "See all reviews on Google Maps",
      "ctaNote": "Manual Google Maps snapshot dated 2026-10-30: 4.7/5 and 12,458 reviews. It does not update automatically; these are not reviews collected here.",
      "reviews": []
    },
    "faq": [
      {
        "q": "What are the park hours?",
        "a": "Google Maps showed closing at 22:00 when checked on 2026-10-30. This is not a weekly schedule confirmed by the City and does not apply to the dome, lift or restaurants. Confirm park access before setting out."
      },
      {
        "q": "Is the panoramic lift running?",
        "a": "The municipal tourism page checked on 2026-10-30 says the lift is temporarily closed. Do not rely on it to ascend or descend. No reopening date has been verified."
      },
      {
        "q": "Is Cúpula Atlántica open?",
        "a": "A Coruña Tourism identifies Cúpula Atlántica as a covered viewpoint. Current hours, admission, exhibitions and activities were not verified: confirm its opening separately rather than applying park hours to it."
      },
      {
        "q": "Is there an admission charge?",
        "a": "This review did not verify a current municipal general-admission tariff. Confirm access conditions; services and venues may have separate charges."
      },
      {
        "q": "Where is the entrance?",
        "a": "Maps lists Estrada Os Fortes, 7, 15011 A Coruña as a place reference, not a verified exact entrance. Open the listing and confirm the route and entrance before travelling."
      },
      {
        "q": "Is the route accessible?",
        "a": "Maps marked an accessible entrance on 2026-10-30. That is not a survey of every path, slope, toilet or temporary obstruction. With the lift closed, confirm an entrance suited to your needs."
      },
      {
        "q": "Which bus should I take?",
        "a": "Check current routes, stops and schedules with Compañía de Tranvías. This guide does not confirm a particular bus route or walking time from each stop."
      },
      {
        "q": "Does the rating update automatically?",
        "a": "Manual Google Maps snapshot dated 2026-10-30: 4.7/5 and 12,458 reviews. It does not update automatically; these are not reviews collected here."
      }
    ],
    "fontes": {
      "kicker": "Sources & updates",
      "title": "Practical information, sources & updates",
      "intro": "Sources cover different subjects: the City describes history and facilities, the operator publishes transport information, and MeteoGalicia provides warnings. Check current conditions for each service.",
      "syncNote": "Sources checked and manual snapshot: 2026-10-30.",
      "ctaLabels": {
        "tourism": "Turismo A Coruña",
        "galicia": "Turismo de Galicia",
        "bus": "Bus lines",
        "maps": "Google Maps"
      }
    },
    "footer": {
      "about": "An independent, unofficial, nonprofit tourism and educational guide; it does not represent the City, operators or Google.",
      "legalLabels": [
        "Privacy",
        "Terms",
        "Cookies"
      ],
      "legal": {
        "privacidade": "Google Analytics 4 loads automatically and may use cookies and receive URLs, referrers, events, browser and device data. This site has no consent or disable switch and does not promise anonymity. Cloudflare processes IP, connection, request, security and performance data; it may also add independent visit measurement involving page views, URLs, referrers and device data. A script marker alone does not prove execution or transmission. This is separate from GA and edge security processing. External links have their own policies; the embedded map has been replaced with a link. There are no accounts, bookings, payments, forms or location requests.One homepage HTML sample received through LAX on 2026-10-30 had no beacon marker; that does not exclude other responses or later changes.",
        "termos": "Information is indicative. Timetables, access, services and conditions may change; always confirm operational details with the official sources before travelling.",
        "cookies": "You can limit or delete cookies from your browser settings. Third-party analytics tools may set identifiers under their own policy."
      },
      "bottomNote": "Sources checked and manual snapshot: 2026-10-30. Manual Google Maps snapshot dated 2026-10-30: 4.7/5 and 12,458 reviews. It does not update automatically; these are not reviews collected here."
    }
  }
};
