/* Datos de la ciudad: Salvador de Bahía (tarjeta #438).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-salvador.md. Sin precios ni horarios exactos.
   Tiene la estructura y la información de "Info". Los lugares están en data/salvador-lugares.js. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.salvador = {
  id: "salvador",
  name: "Salvador de Bahía",
  fullName: "Salvador de Bahía",
  country: "Brasil",
  tz: "America/Bahia",
  currency: "BRL",
  tagline: "Centro histórico, música afrobrasileña y playas del nordeste",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#c2410c", desc: "Pelourinho, iglesias, fuertes, miradores y playas" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Acarajé, moqueca, mercados y mesas frente al mar" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares con música, rodas de samba y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "⛵", color: "#1f9d8a", desc: "Paseos por el centro histórico, en barco y con música" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Praia do Forte, islas de la bahía y la costa" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Posadas en el centro histórico, hostels y hoteles frente al mar" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, artesanías, shoppings, almacenes y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏄", color: "#0b7285", desc: "Surf, capoeira, buceo y deportes de playa" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Espectáculos, teatros, cines y fiestas" }
  ],

  /* Los lugares están en data/salvador-lugares.js. */
  places: [],

  /* Barrios (Wikivoyage y OpenStreetMap, leídos el 23/12/2026). */
  barrios: [
    { name: "Pelourinho y Centro Histórico", vibe: "Iglesias y música", desc: "La Ciudad Alta colonial, patrimonio de la humanidad, con iglesias, museos, restaurantes, bares y casas de capoeira y percusión.", stay: "Lo más cómodo para ir a pie, pero muy turístico." },
    { name: "Comercio y Ciudad Baja", vibe: "Puerto y mercado", desc: "La parte baja, junto a la bahía, con el Mercado Modelo, el puerto y el Elevador Lacerda que la une con la parte alta.", stay: "Para pasar el día, no para dormir." },
    { name: "Barra y Ondina", vibe: "Punta de la península", desc: "El extremo de la península, con el Farol da Barra, playas, hoteles y el zoológico en Ondina.", stay: "La mejor base alternativa al centro histórico." },
    { name: "Rio Vermelho y Amaralina", vibe: "Bares y vida nocturna", desc: "Barrios de moda sobre la costa atlántica, con bares, restaurantes y música en vivo.", stay: "Para quienes buscan noche más local." },
    { name: "Pituba, Stella Maris e Itapuã", vibe: "Playas anchas", desc: "La costa más al norte, con playas amplias, quioscos de playa y paseos junto al mar.", stay: "Tranquilo, con auto o taxis." },
    { name: "Bonfim e Itapagipe", vibe: "Iglesia y atardeceres", desc: "La península del lado de la bahía, con la iglesia de Nosso Senhor do Bonfim y el barrio de Ribeira.", stay: "Para visitar en el día." },
    { name: "Fuera de Salvador", vibe: "Excursiones", desc: "Praia do Forte, Imbassaí, las islas de la bahía y destinos más lejanos del nordeste.", stay: "Son otros destinos: ver Excursiones." }
  ],

  itineraries: [
    { id: "1-dia", name: "Salvador en 1 día", icon: "⚡", desc: "Lo esencial del centro histórico y la costa si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Largo do Pelourinho", note: "El corazón del centro histórico." },
      { when: "Mañana", ref: "Igreja de São Francisco de Assis", note: "Una de las iglesias para ver por dentro." },
      { when: "Tarde", ref: "Elevador Lacerda", note: "Para bajar a la ciudad baja sin riesgos." },
      { when: "Tarde", ref: "Mercado Modelo", note: "Artesanías y recuerdos junto al puerto." },
      { when: "Atardecer", ref: "Farol da Barra", note: "El mejor lugar para ver el atardecer." },
      { when: "De noche", ref: "Casa do Olodum", note: "Música bahiana para cerrar el día." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Largo do Pelourinho" },
      { when: "Día 1 · mañana", ref: "Museu Afro-Brasileiro", note: "Para entender la herencia africana." },
      { when: "Día 1 · tarde", ref: "Elevador Lacerda" },
      { when: "Día 1 · tarde", ref: "Mercado Modelo" },
      { when: "Día 2 · mañana", ref: "Igreja Senhor do Bonfim", note: "La iglesia de las cintas de colores." },
      { when: "Día 2 · tarde", ref: "Forte de Monte Serrat", note: "Vista a la bahía en la punta de la península." },
      { when: "Día 2 · noche", ref: "Deck do Rio Vermelho", note: "Para el atardecer y los bares de la zona." },
      { when: "Día 3 · mañana", ref: "Praia do Flamengo", note: "Playa de la costa norte." },
      { when: "Día 3 · tarde", ref: "Praia de Itapuã" },
      { when: "Día 3 · tarde", ref: "Lagoa do Abaeté", note: "Laguna rodeada de dunas." }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museu Afro-Brasileiro" },
      { when: "Mañana", ref: "Casa do Carnaval da Bahia" },
      { when: "Mediodía", ref: "Mercado Modelo" },
      { when: "De noche", ref: "Teatro Castro Alves" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Farol da Barra" },
      { when: "De noche", ref: "Yemanjá" },
      { when: "Trasnoche", ref: "Groove Bar" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Cafélier" },
      { when: "Mediodía", ref: "Restaurante Tropicália" },
      { when: "De noche", ref: "Yemanjá" }
    ] },
    { id: "gratis", name: "Salvador gratis", icon: "💸", desc: "Plazas, playas y miradores sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Largo do Pelourinho" },
      { when: "Mañana", ref: "Terreiro de Jesus" },
      { when: "Tarde", ref: "Praça da Sé" },
      { when: "Tarde", ref: "Dique do Tororó", note: "Con las esculturas de los orixás sobre el agua." },
      { when: "Atardecer", ref: "Praia do Porto da Barra" },
      { when: "Atardecer", ref: "Deck do Rio Vermelho" }
    ] },
    { id: "chicos-lluvia", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes para chicos y para los días de mal tiempo.", steps: [
      { when: "Mañana", ref: "Parque Zoobotânico Getúlio Vargas", note: "Zoológico y jardín botánico." },
      { when: "Mañana", ref: "Praia de Placaford", note: "Aguas calmas, si el día acompaña." },
      { when: "Tarde", ref: "Casa do Carnaval da Bahia", note: "Un plan bajo techo." },
      { when: "Tarde", ref: "Magic Games", note: "Juegos bajo techo." },
      { when: "Tarde", ref: "Cinemark", note: "Para un día de lluvia." }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Salvador (llegar y desplazarse). Leído el 23/12/2026. */
  subte: [
    { line: "Línea 1", color: "#d1252f", route: "Lapa – Rodoviária", useful: "Lapa (terminal de buses), Campo da Pólvora (900 metros del Pelourinho), Rodoviária (terminal de larga distancia)" },
    { line: "Línea 2", color: "#1a7f8e", route: "Acesso Norte – Aeroporto", useful: "Acesso Norte (combina con la línea 1), Iguatemi, Aeroporto" }
  ],
  transport: [
    { icon: "🚇", title: "Metro", items: [
      { t: "Dos líneas", d: "El metro une el centro con barrios del interior, la terminal de buses de larga distancia y el aeropuerto: del centro al aeropuerto se combinan las dos líneas." },
      { t: "Hacia el Pelourinho", d: "La estación Campo da Pólvora queda a unos 900 metros del centro histórico." },
      { t: "Hacia la Barra", d: "Desde la estación Lapa salen buses muy seguidos hacia la Barra y Ondina." },
      { t: "Tarjeta", d: "Se compra en cualquier estación y sirve también para combinar con los buses de la ciudad." }
    ] },
    { icon: "🚌", title: "Buses de la ciudad", items: [
      { t: "Cómo son", d: "Hay muchísimas líneas y confunden: conviene saber el nombre del barrio o del shopping al que vas." },
      { t: "Ejecutivos", d: "Los buses con aire acondicionado cuestan más y van más cómodos; se sube por la puerta de atrás en los comunes." },
      { t: "De noche", d: "El servicio para a la medianoche y vuelve de madrugada; solo unas pocas líneas andan toda la noche." }
    ] },
    { icon: "🛗", title: "Entre la ciudad alta y la baja", items: [
      { t: "Elevador Lacerda", d: "Une el Pelourinho con el Comercio en un minuto: es la forma segura de bajar y subir." },
      { t: "La cuesta", d: "No bajes a pie por las calles en pendiente hacia el puerto, ni de día." }
    ] },
    { icon: "✈️", title: "Aeropuerto y buses", items: [
      { t: "Aeropuerto (SSA)", d: "Está unos 28 kilómetros del centro; hay conexión con el metro y vuelos desde Buenos Aires y otras ciudades de Sudamérica." },
      { t: "Terminal de larga distancia", d: "Queda en la parte nueva de la ciudad, lejos del centro, junto a la estación Rodoviária del metro." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Taxis", d: "Los comunes pueden negarse a usar el taxímetro de noche: acordá el precio antes." },
      { t: "Taxis ejecutivos", d: "Blancos y azules, sin taxímetro y con tarifa en una tabla: más caros pero más previsibles." },
      { t: "Auto y bici", d: "El tránsito es agresivo y casi no hay ciclovías, salvo la de la costa atlántica." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "190", t: "Policía" },
    { n: "192", t: "Ambulancia (SAMU)" },
    { n: "193", t: "Bomberos" },
    { n: "197", t: "Policía Civil" }
  ],
  safety: [
    { icon: "👜", title: "Robos y asaltos", tone: "warn", items: [
      "Salvador tiene fama de robos en la calle: salí con lo mínimo y sin joyas ni cámaras a la vista.",
      "Los sitios más turísticos, como el Pelourinho y el Mercado Modelo, suelen tener presencia policial.",
      "Desconfiá de quien te aborda con amabilidad para ofrecerte algo."
    ] },
    { icon: "🛗", title: "Entre la ciudad alta y la baja", tone: "warn", items: [
      "Usá siempre el Elevador Lacerda: las calles en pendiente al puerto son peligrosas aun de día.",
      "La zona del puerto de noche no es para ir caminando."
    ] },
    { icon: "🌃", title: "De noche", tone: "warn", items: [
      "Movete en taxi o en auto con aplicación y quedate en lugares con gente.",
      "No vayas a la playa de noche.",
      "No compartas taxi con desconocidos que se acercan."
    ] },
    { icon: "🏖️", title: "Playas", tone: "ok", items: [
      "Las playas de Flamengo y Stella Maris suelen ser de las más tranquilas de día.",
      "Antes de meterte al agua, mirá el boletín de balneabilidad del organismo ambiental del estado."
    ] },
    { icon: "🚦", title: "Tránsito", tone: "warn", items: [
      "Cruzá recién cuando los autos ya pararon: el semáforo en verde para el peatón no alcanza.",
      "Si alquilás auto, no te quedes mucho tiempo adentro con el motor apagado en la calle."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Brasil", items: [
      { t: "Requisitos según tu pasaporte", d: "Revisá en la web oficial del consulado qué documento o visa necesitás antes de comprar pasajes." },
      { t: "Países vecinos", d: "Muchos viajeros de la región entran con su documento: confirmalo antes." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Real brasileño (BRL)." },
      { t: "Tarjetas y efectivo", d: "Casi todo se paga con tarjeta; en puestos callejeros conviene tener algo de efectivo." },
      { t: "Servicio", d: "Muchos restaurantes suman el servicio en la cuenta: fijate antes de dejar más." }
    ] },
    { icon: "🍤", title: "Comer como local", items: [
      { t: "Acarajé", d: "La bola de feijão frito con camarones, el clásico de las baianas en la calle." },
      { t: "Moqueca", d: "El guiso de pescado o mariscos con leche de coco y dendê." },
      { t: "Abará y vatapá", d: "Otras comidas de la cocina bahiana, de raíz afrobrasileña." },
      { t: "Tapioca", d: "Se come en el desayuno y en los puestos de la costa." }
    ] },
    { icon: "☀️", title: "Clima y temporada", items: [
      { t: "Verano", d: "De diciembre a marzo hace calor y es temporada de playa y fiestas." },
      { t: "Lluvias", d: "Llueve más entre abril y julio, con chubascos fuertes." },
      { t: "Carnaval", d: "Es una de las fiestas más grandes del país: reservá con mucha anticipación." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla portugués; con el castellano se entiende bastante." },
      { t: "Playas", d: "Algunas playas no son aptas para bañarse en ciertos días: consultá el boletín." },
      { t: "Precios", d: "Preguntá el valor antes de comprar en puestos callejeros: a los turistas suelen pedirles más." }
    ] }
  ]
};
