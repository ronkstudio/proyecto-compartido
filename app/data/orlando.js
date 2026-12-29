/* Datos de la ciudad: Orlando (tarjeta #405).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-orlando.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.orlando = {
  id: "orlando",
  name: "Orlando",
  fullName: "Orlando",
  country: "Estados Unidos",
  tz: "America/New_York",
  currency: "USD",
  tagline: "Parques, lagos y compras: todo lo que necesitás",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🎢", color: "#5b3fc4", desc: "Parques temáticos, museos, lagos y jardines" },
    { id: "comer", name: "Dónde comer", icon: "🍖", color: "#c2410c", desc: "Barbacoa, cocinas del mundo, cafés y restaurantes" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#9b3fb5", desc: "Bares, música en vivo y cenas con show" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#0f8a7e", desc: "Botes, aerobotes, globos y paseos a pie" },
    { id: "escapadas", name: "Excursiones", icon: "🚀", color: "#2f7d32", desc: "Centro espacial, manantiales, playas y pueblos" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#b03a6f", desc: "Resorts de parques, hoteles y moteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Outlets, shoppings, tiendas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏀", color: "#1a6fb0", desc: "Estadios, golf y planes al aire libre" },
    { id: "ocio", name: "Entretenimiento", icon: "🎪", color: "#b45309", desc: "Shows, cines, juegos y planes con chicos" }
  ],

  /* Los lugares están en data/orlando-lugares.js. */
  places: [],

  barrios: [
    { name: "International Drive", vibe: "La avenida turística", desc: "Atracciones, acuario, rueda gigante, outlets, SeaWorld y el parque Epic Universe.", stay: "Cómodo para moverse entre parques." },
    { name: "Universal Orlando", vibe: "Parques de Universal", desc: "Los parques Universal Studios e Islands of Adventure, el parque de agua y CityWalk.", stay: "En los hoteles de Universal se camina o se toma el barco al parque." },
    { name: "Walt Disney World", vibe: "Los parques de Disney", desc: "Magic Kingdom, EPCOT, Hollywood Studios, Animal Kingdom y sus hoteles.", stay: "Para quien viaja sobre todo por Disney." },
    { name: "Disney Springs y alrededores", vibe: "Paseo y compras", desc: "El paseo de Disney Springs, hoteles cercanos, outlets y la zona de Lake Buena Vista.", stay: "Cerca de Disney, con más opciones de precio." },
    { name: "Dr. Phillips y Sand Lake", vibe: "Restaurantes", desc: "La zona de buenos restaurantes, supermercados y golf, entre los parques.", stay: "Tranquila; conviene tener auto." },
    { name: "Kissimmee y Celebration", vibe: "Familiar y económico", desc: "Al sur de Disney: moteles, Gatorland, ferias, shows y el pueblo de Celebration.", stay: "Suele ser lo más económico; se necesita auto." },
    { name: "Centro de Orlando", vibe: "La ciudad de verdad", desc: "El lago Eola, bares, el teatro Dr. Phillips y el estadio del Magic.", stay: "Para quien quiere conocer la ciudad, no solo los parques." },
    { name: "Mills 50 y Loch Haven", vibe: "Barrial y de museos", desc: "Comida asiática, cafés, bares de barrio, jardines y museos.", stay: "Más para pasear que para dormir." },
    { name: "Winter Park", vibe: "Arbolado y con lagos", desc: "Park Avenue, el museo Morse, paseos en bote y el campus de Rollins.", stay: "Lindo y tranquilo, lejos de los parques." },
    { name: "Millenia y Florida Mall", vibe: "Shoppings", desc: "Los grandes centros comerciales y supermercados, cerca del aeropuerto.", stay: "Práctico para comprar y volar." },
    { name: "Fuera de Orlando", vibe: "Para un día entero", desc: "El centro espacial, las playas de los dos lados, manantiales y pueblos.", stay: "Se hacen en el día, con auto o excursión." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/orlando-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Orlando en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Universal Studios Florida" },
      { when: "Mediodía", ref: "Universal CityWalk" },
      { when: "Tarde", ref: "Universal Islands of Adventure" },
      { when: "De noche", ref: "Disney Springs" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · todo el día", ref: "Magic Kingdom" },
      { when: "Día 1 · noche", ref: "Disney Springs" },
      { when: "Día 2 · mañana", ref: "Universal Studios Florida" },
      { when: "Día 2 · tarde", ref: "Universal Islands of Adventure" },
      { when: "Día 2 · noche", ref: "Universal CityWalk" },
      { when: "Día 3 · mañana", ref: "EPCOT" },
      { when: "Día 3 · tarde", ref: "Orlando International Premium Outlets" },
      { when: "Día 3 · noche", ref: "International Drive" }
    ] },
    { id: "sin-parques", name: "Un día sin parques", icon: "🌿", desc: "La Orlando de los lagos y los museos.", steps: [
      { when: "Mañana", ref: "Charles Hosmer Morse Museum of American Art" },
      { when: "Mañana", ref: "Winter Park Scenic Boat Tour" },
      { when: "Mediodía", ref: "4 Rivers Smokehouse" },
      { when: "Tarde", ref: "Harry P. Leu Gardens" },
      { when: "Atardecer", ref: "Lake Eola Park" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Orlando Science Center" },
      { when: "Mediodía", ref: "East End Market" },
      { when: "Tarde", ref: "SEA LIFE Orlando Aquarium" },
      { when: "De noche", ref: "Disney Springs" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Disney Springs" },
      { when: "De noche", ref: "Chef Art Smith's Homecomin'" },
      { when: "De noche", ref: "Jock Lindsey's Hangar Bar" },
      { when: "Trasnoche", ref: "House of Blues" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Lineage Coffee Roasting" },
      { when: "Mediodía", ref: "Hawkers Asian Street Food" },
      { when: "Tarde", ref: "Kelly's Homemade Ice Cream" },
      { when: "De noche", ref: "The Ravenous Pig" }
    ] },
    { id: "gratis", name: "Orlando gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Park Avenue de Winter Park" },
      { when: "Mediodía", ref: "Kraft Azalea Garden" },
      { when: "Tarde", ref: "Lake Eola Park" },
      { when: "Atardecer", ref: "Hoteles de Disney en monorriel" },
      { when: "De noche", ref: "Disney's BoardWalk" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Gatorland" },
      { when: "Mediodía", ref: "Kelly's Homemade Ice Cream" },
      { when: "Tarde", ref: "Orlando Science Center" },
      { when: "De noche", ref: "Medieval Times" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Tren de cercanías SunRail; estaciones de OpenStreetMap. */
  subte: [
    { line: "SunRail", color: "#0a5aa8", route: "DeBary – Poinciana", useful: "Winter Park, el centro (Church Street y Lynx Central) y Kissimmee" }
  ],
  transport: [
    { icon: "🗺️", title: "Lo primero", items: [
      { t: "Todo está lejos", d: "Los parques están al sur y el centro más al norte: sin auto, calculá traslados en app o taxi." },
      { t: "Cada parque tiene sus traslados", d: "Disney y Universal ofrecen colectivos, barcos u otros traslados para quienes se alojan en sus hoteles." },
      { t: "Última revisión", d: "11 de diciembre de 2026. Si algo no coincide, valen los carteles y las webs oficiales." }
    ] },
    { icon: "🚌", title: "Colectivos y trolley", items: [
      { t: "Lynx", d: "Los colectivos de la ciudad. Salen del aeropuerto hacia el centro, International Drive y la zona de Disney." },
      { t: "I-Ride Trolley", d: "Trolley turístico que recorre International Drive." }
    ] },
    { icon: "🚇", title: "SunRail", items: [
      { t: "Tren de cercanías", d: "Une el centro con Winter Park y Kissimmee. Fijate qué días circula." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Orlando (MCO)", d: "El principal. Hay autos de alquiler, taxis, apps, colectivos y traslados." },
      { t: "Sanford (SFB)", d: "Más chico y al norte: fijate cuál es tu aeropuerto antes de reservar el traslado." },
      { t: "Trenes", d: "Desde el aeropuerto salen trenes de Brightline al sur de Florida." }
    ] },
    { icon: "🚗", title: "Auto, taxis y apps", items: [
      { t: "El auto conviene", d: "Es la forma más fácil de moverse entre parques, outlets y excursiones." },
      { t: "Peajes", d: "Muchas autopistas son con peaje electrónico: preguntá a la agencia cómo se cobra." },
      { t: "Estacionamiento", d: "En los parques el estacionamiento se paga aparte." },
      { t: "Uber y Lyft", d: "Funcionan en toda la zona." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Policía, ambulancia y bomberos" },
    { n: "511", t: "Información de tránsito (no es para emergencias)" },
    { n: "988", t: "Línea de ayuda en crisis de salud mental" },
    { n: "1-800-222-1222", t: "Centro de toxicología: intoxicaciones y envenenamientos" }
  ],
  safety: [
    { icon: "✅", title: "Cuidados de siempre", tone: "ok", items: [
      "No dejes cosas de valor ni bolsas de compras a la vista dentro del auto.",
      "En el hotel, cerrá siempre la puerta con la traba y usá la caja de seguridad.",
      "En piletas de hoteles no suele haber guardavidas: no pierdas de vista a los chicos."
    ] },
    { icon: "⛈️", title: "Clima", tone: "warn", items: [
      "En verano hay tormentas eléctricas casi a diario: si hay rayos, metete adentro.",
      "De junio a noviembre es temporada de huracanes: seguí los avisos oficiales.",
      "El sol y el calor son fuertes: agua, protector y gorra."
    ] },
    { icon: "🐊", title: "Naturaleza", tone: "warn", items: [
      "En lagos y pantanos puede haber caimanes: no te acerques al borde ni les des comida.",
      "Respetá los carteles que prohíben nadar."
    ] },
    { icon: "📄", title: "Leyes y estafas", tone: "warn", items: [
      "Para tomar alcohol hay que tener 21 años: en bares y shows piden documento.",
      "Comprá las entradas de los parques en las webs oficiales o en agencias conocidas.",
      "Llevá el pasaporte o una copia."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Estados Unidos", items: [
      { t: "Países del Programa de Exención de Visas", d: "España, Italia, Chile y otros países del programa entran sin visa hasta 90 días, por turismo, con una autorización ESTA que se pide por internet antes de viajar, en la web oficial del gobierno de Estados Unidos." },
      { t: "Visa de turista", d: "La mayoría de los países de Latinoamérica (entre ellos Argentina, Brasil, Colombia, México, Perú y Uruguay) necesita visa de turista, que se tramita con turno en la embajada o el consulado de Estados Unidos. Confirmá los requisitos en su web antes de viajar." },
      { t: "Webs falsas", d: "Hay muchas webs que cobran de más por el ESTA o por llenar el formulario de visa: usá solo las oficiales, que terminan en .gov." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dólar estadounidense (USD)." },
      { t: "Tarjetas", d: "Se paga con tarjeta casi en todos lados, también sin contacto." },
      { t: "Impuestos", d: "Los precios de las vidrieras y los menús no incluyen el impuesto: se suma al pagar." },
      { t: "Propina", d: "En restaurantes y bares se deja propina, y es parte del sueldo de quien te atiende. Revisá si ya está sumada en la cuenta." },
      { t: "Cargo diario del hotel", d: "Muchos hoteles suman un cargo por día aparte de la tarifa: preguntá antes de reservar." }
    ] },
    { icon: "🎢", title: "Parques temáticos", items: [
      { t: "Apps de los parques", d: "Bajá la app de cada parque antes de ir: muestra las filas, los horarios de los shows y el mapa." },
      { t: "Reservas", d: "Los restaurantes con personajes y los shows se llenan: reservá apenas puedas." },
      { t: "Cuándo hay más gente", d: "En vacaciones escolares y feriados de Estados Unidos las filas son más largas." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Invierno y primavera", d: "El tiempo suele ser más seco y agradable, aunque puede haber días frescos." },
      { t: "Verano", d: "Mucho calor, humedad y lluvias fuertes por la tarde: llevá un poncho." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "120 V. Los enchufes son de dos patas planas (y a veces una redonda). Llevá un adaptador." },
      { t: "Agua", d: "El agua de la canilla se puede tomar." },
      { t: "Idioma", d: "Inglés, y mucha gente habla castellano." }
    ] }
  ]
};
