/* Datos de la ciudad: Miami (tarjeta #363).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-miami.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.miami = {
  id: "miami",
  name: "Miami",
  fullName: "Miami",
  country: "Estados Unidos",
  tz: "America/New_York",
  currency: "USD",
  tagline: "Todo lo que necesitás para recorrer la ciudad",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🌴", color: "#0e7c86", desc: "Playas, museos, parques y barrios" },
    { id: "comer", name: "Dónde comer", icon: "🥪", color: "#d1552f", desc: "Cocina cubana, pescados, cafés y restaurantes" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Música en vivo, bares, terrazas y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#1f9d8a", desc: "Barcos, paseos a pie y vuelos" },
    { id: "escapadas", name: "Excursiones", icon: "🐊", color: "#3a9a3f", desc: "Everglades, los Cayos y ciudades cercanas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c2497a", desc: "Hostels, hoteles art déco y lujo" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Centros comerciales, outlets, tiendas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏀", color: "#0b7285", desc: "Estadios, deportes de agua y golf" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatros, cines, casinos y planes con chicos" }
  ],

  /* Los lugares están en data/miami-lugares.js. */
  places: [],

  barrios: [
    { name: "Downtown y Brickell", vibe: "Torres, bahía y museos", desc: "El centro de Miami: los museos junto a la bahía, Bayside, el Metromover gratis y las torres de Brickell.", stay: "Cómodo sin auto y con buen transporte." },
    { name: "Wynwood y Design District", vibe: "Murales, galerías y diseño", desc: "Los murales de Wynwood, las tiendas de diseño, Little Haiti y los restaurantes nuevos.", stay: "Más para ir a pasear y comer que para dormir." },
    { name: "Little Havana", vibe: "Cuba en Miami", desc: "La Calle Ocho, el cafecito, el dominó y la música en vivo.", stay: "Más barato, aunque lejos de la playa." },
    { name: "South Beach", vibe: "Playa y art déco", desc: "Ocean Drive, los edificios art déco, Lincoln Road y la playa más famosa.", stay: "La zona más buscada para una primera visita; ruidosa de noche." },
    { name: "Mid y North Beach", vibe: "Playa más tranquila", desc: "Los grandes hoteles de Collins Avenue, el paseo junto a la arena y Bal Harbour.", stay: "Para descansar frente al mar." },
    { name: "Coral Gables y Coconut Grove", vibe: "Arbolado y elegante", desc: "El hotel Biltmore, la pileta veneciana, los jardines y el barrio náutico del Grove.", stay: "Tranquilo; conviene tener auto o usar apps." },
    { name: "Key Biscayne", vibe: "Una isla con playas", desc: "Parques, playas, el faro y deportes de agua a pocos minutos del centro.", stay: "Para un viaje tranquilo y en familia." },
    { name: "Resto de Miami-Dade", vibe: "Compras y paseos", desc: "Los grandes centros comerciales, el zoológico y los parques del condado.", stay: "Más barato, pero hace falta auto." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/miami-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Miami en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Distrito Art Déco" },
      { when: "Mañana", ref: "Playa de South Beach y Lummus Park" },
      { when: "Mediodía", ref: "Versailles" },
      { when: "Tarde", ref: "Calle Ocho" },
      { when: "Tarde", ref: "Wynwood y sus murales" },
      { when: "De noche", ref: "Ocean Drive de noche" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Distrito Art Déco" },
      { when: "Día 1 · mediodía", ref: "Española Way" },
      { when: "Día 1 · tarde", ref: "Playa de South Beach y Lummus Park" },
      { when: "Día 1 · atardecer", ref: "South Pointe Park" },
      { when: "Día 2 · mañana", ref: "Museo y Jardines Vizcaya" },
      { when: "Día 2 · mediodía", ref: "Versailles" },
      { when: "Día 2 · tarde", ref: "Calle Ocho" },
      { when: "Día 2 · noche", ref: "Ball & Chain" },
      { when: "Día 3 · mañana", ref: "Pérez Art Museum Miami" },
      { when: "Día 3 · mediodía", ref: "Paseo en barco por la bahía de Biscayne" },
      { when: "Día 3 · tarde", ref: "Wynwood y sus murales" },
      { when: "Día 3 · noche", ref: "Lincoln Road de noche" }
    ] },
    { id: "naturaleza", name: "Un día de naturaleza", icon: "🐊", desc: "Humedales, jardines y playa.", steps: [
      { when: "Mañana", ref: "Shark Valley en tranvía o bici", note: "Salí temprano: es cuando más animales se ven." },
      { when: "Mediodía", ref: "La Carreta" },
      { when: "Tarde", ref: "Jardín Botánico Fairchild" },
      { when: "Atardecer", ref: "Matheson Hammock Park" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Pérez Art Museum Miami" },
      { when: "Mañana", ref: "Museo de Ciencia Frost" },
      { when: "Mediodía", ref: "Versailles" },
      { when: "Tarde", ref: "Bayside Marketplace" },
      { when: "De noche", ref: "Adrienne Arsht Center" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Calle Ocho" },
      { when: "De noche", ref: "El Cuban Diner" },
      { when: "De noche", ref: "Ball & Chain" },
      { when: "Trasnoche", ref: "Café La Trova" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Versailles" },
      { when: "Mediodía", ref: "Sanguich de Miami" },
      { when: "Tarde", ref: "Azucar Ice Cream" },
      { when: "De noche", ref: "La Camaronera" }
    ] },
    { id: "gratis", name: "Miami gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Recorrido art déco por tu cuenta" },
      { when: "Mediodía", ref: "Memorial del Holocausto" },
      { when: "Tarde", ref: "Parque del Dominó" },
      { when: "Tarde", ref: "Wynwood y sus murales" },
      { when: "Atardecer", ref: "South Pointe Park" },
      { when: "De noche", ref: "Lincoln Road de noche" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo de Ciencia Frost" },
      { when: "Mediodía", ref: "Bayside Marketplace" },
      { when: "Tarde", ref: "Crandon Park" },
      { when: "Atardecer", ref: "Juegos de Bayfront Park" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Líneas del Metrorail; estaciones de OpenStreetMap. */
  subte: [
    { line: "Verde", color: "#00854a", route: "Palmetto – Dadeland South", useful: "Government Center, Brickell, Vizcaya, Coconut Grove, University y Dadeland" },
    { line: "Naranja", color: "#f47b20", route: "Aeropuerto – Dadeland South", useful: "Aeropuerto de Miami, Civic Center, Government Center y Brickell" },
    { line: "Metromover", color: "#0066b3", route: "Omni – Downtown – Brickell", useful: "Tren elevado gratis: Bayside, Kaseya Center, los museos de la bahía y Brickell" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Apoyá la tarjeta o el celular", d: "En el Metrorail y los colectivos se paga apoyando una tarjeta sin contacto o el celular. También hay tarjeta recargable EASY Card y la app oficial de transporte." },
      { t: "Efectivo", d: "Los molinetes del Metrorail no aceptan efectivo: en las máquinas de las estaciones se compra la EASY Card o el EASY Ticket." },
      { t: "Última revisión", d: "5 de diciembre de 2026, con la web oficial del condado de Miami-Dade. Si algo no coincide, valen los carteles de las estaciones." }
    ] },
    { icon: "🚆", title: "Metrorail y Metromover", items: [
      { t: "Metrorail", d: "Tren elevado que une el aeropuerto, el centro, Coral Gables y Kendall. No anda toda la noche." },
      { t: "Metromover", d: "Tren elevado gratis que da vueltas por el centro, Omni y Brickell." },
      { t: "Trenes a otras ciudades", d: "Tri-Rail y Brightline van a Fort Lauderdale y West Palm Beach." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Para ir a la playa", d: "El Metrorail no llega a Miami Beach: se va en colectivo, taxi o app." },
      { t: "Frecuencia", d: "Algunas líneas tardan bastante: mirá en la app cuánto falta." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Miami (MIA)", d: "El tren MIA Mover une las terminales con la estación central del aeropuerto, donde salen el Metrorail y Tri-Rail." },
      { t: "Fort Lauderdale (FLL)", d: "Muchos vuelos baratos llegan a Fort Lauderdale, al norte: fijate cuál es tu aeropuerto antes de reservar el traslado." },
      { t: "Taxis", d: "Tomá taxi solo en la fila oficial." }
    ] },
    { icon: "🚗", title: "Auto, taxis y apps", items: [
      { t: "Conviene auto para salir", d: "Para los Everglades, los Cayos o los outlets, el auto es lo más práctico. En South Beach estacionar es difícil." },
      { t: "Uber y Lyft", d: "Funcionan en toda la zona." },
      { t: "La numeración", d: "Las avenidas van de norte a sur y las calles de este a oeste, con las letras NW, NE, SW y SE según el sector." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Policía, ambulancia y bomberos" },
    { n: "311", t: "Información del condado (no es para emergencias)" },
    { n: "988", t: "Línea de ayuda en crisis de salud mental" },
    { n: "1-800-222-1222", t: "Centro de toxicología: intoxicaciones y envenenamientos" }
  ],
  safety: [
    { icon: "✅", title: "Cuidados de siempre", tone: "ok", items: [
      "En las zonas turísticas hay mucha gente: cuidá el celular y la billetera.",
      "No dejes bolsos ni valijas a la vista dentro del auto.",
      "De noche, moveté en app o taxi si no conocés la zona."
    ] },
    { icon: "🌊", title: "Mar y sol", tone: "warn", items: [
      "Mirá las banderas de los guardavidas: puede haber corrientes que arrastran mar adentro.",
      "El sol es muy fuerte: protector, gorra y agua.",
      "En los Everglades no te acerques a los caimanes ni les des comida."
    ] },
    { icon: "🌀", title: "Clima", tone: "warn", items: [
      "De junio a noviembre es temporada de huracanes: seguí los avisos oficiales.",
      "En verano hay tormentas eléctricas fuertes, sobre todo a la tarde."
    ] },
    { icon: "📄", title: "Leyes y estafas", tone: "warn", items: [
      "Para tomar alcohol hay que tener 21 años: en bares y boliches piden documento.",
      "En Ocean Drive, preguntá el precio antes de pedir y revisá si la propina ya está sumada en la cuenta.",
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
    { icon: "🌴", title: "Costumbres", items: [
      { t: "Se habla castellano", d: "En buena parte de Miami se habla castellano además de inglés." },
      { t: "Cafecito", d: "El café cubano se pide en la ventanita; la colada es para compartir." },
      { t: "El aire acondicionado", d: "En locales y transporte suele estar muy fuerte: llevá un abrigo liviano." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Invierno y primavera", d: "De diciembre a abril el tiempo es seco y agradable: es la temporada alta." },
      { t: "Verano y otoño", d: "De junio a octubre hace mucho calor y humedad, llueve seguido y puede haber huracanes." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "120 V. Los enchufes son de dos patas planas (y a veces una redonda). Llevá un adaptador." },
      { t: "Agua", d: "El agua de la canilla se puede tomar." },
      { t: "Idioma", d: "Inglés, con mucho castellano y creole haitiano." }
    ] }
  ]
};
