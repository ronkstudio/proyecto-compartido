/* Datos de la ciudad: Ushuaia (tarjeta #442).
   Tiene la estructura y la información de "Info". Los lugares están en data/ushuaia-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-ushuaia.md):
   Wikivoyage (Ushuaia), OpenStreetMap, webs oficiales de cada lugar y del Parque Nacional.
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.ushuaia = {
  id: "ushuaia",
  name: "Ushuaia",
  fullName: "Ushuaia y el Canal Beagle",
  country: "Argentina",
  tz: "America/Argentina/Ushuaia",
  currency: "ARS",
  tagline: "El fin del mundo, entre la montaña y el Canal Beagle",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏔️", color: "#2b6cb0", desc: "Museos, miradores, el Parque Nacional y el Canal Beagle" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Centolla, cordero fueguino, pescado y chocolate caliente" },
    { id: "noche", name: "Noche", icon: "🍺", color: "#8a4fd1", desc: "Cervecerías, bares y música en vivo" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Navegaciones, pingüinos, trekking con guía y expediciones" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Lago Escondido, Harberton, Tolhuin y Puerto Williams" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles con vista al canal, cabañas, hostels y camping" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Ropa de montaña, recuerdos, chocolates y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⛷️", color: "#0b7285", desc: "Esquí, trineos con perros, trekking, kayak y bici" },
    { id: "ocio", name: "Entretenimiento", icon: "🐧", color: "#e8590c", desc: "Museos, tren, cine y planes con chicos o con lluvia" }
  ],

  /* Los lugares están en data/ushuaia-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro y costanera", vibe: "Calle San Martín y puerto", desc: "La calle San Martín y la avenida Maipú, paralelas al canal: restaurantes, tiendas, agencias de navegación, museos y el cartel del fin del mundo.", stay: "La zona más cómoda para caminar, cenar y tomar los barcos; las calles hacia la montaña son empinadas." },
    { name: "Puerto y muelle", vibe: "Barcos y expediciones", desc: "El muelle turístico y el puerto, de donde salen las navegaciones por el Canal Beagle, los cruceros y las expediciones a la Antártida.", stay: "Todo se hace a pie desde el Centro; si salís en barco, llegá con tiempo." },
    { name: "Zona oeste y aeropuerto", vibe: "Residencial y tranquila", desc: "El oeste de la ciudad, con barrios residenciales, comercios locales, la costa de la bahía y el aeropuerto sobre una península.", stay: "Más tranquila y con precios más bajos; conviene tener bus o remís para ir al Centro." },
    { name: "Glaciar Martial y montaña", vibe: "Senderos y nieve", desc: "El valle detrás de la ciudad, con la ruta al Glaciar Martial, el cerro, la aerosilla y las vistas del canal.", stay: "Hay cabañas y hoteles de montaña; para ir al Centro se usa taxi o la combi." },
    { name: "Parque Nacional Tierra del Fuego", vibe: "Bosque y bahías", desc: "El parque nacional al oeste, hasta la bahía Lapataia y el final de la Ruta 3, con senderos, el Tren del Fin del Mundo y la oficina de correo del fin del mundo.", stay: "No se duerme en el parque, salvo en los campings. Se llega en combi, auto o con tour." },
    { name: "Canal Beagle y alrededores", vibe: "Islas, lobos y pingüinos", desc: "El canal con sus islas, el faro Les Éclaireurs, la Isla Martillo, la estancia Harberton y los paseos hacia Tolhuin, el lago Fagnano y Puerto Williams, en Chile.", stay: "Son excursiones de un día: ver Excursiones y Tours." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/ushuaia-lugares.js ("ref" = nombre exacto). Se completan al armar los lugares. */
  itineraries: [
    { id: "1-dia", name: "Ushuaia en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Parque Nacional Tierra del Fuego", note: "Entrá temprano, con abrigo e impermeable." },
      { when: "Mañana", ref: "Bahía Lapataia", note: "El final del camino, con pasarelas y vista a las islas." },
      { when: "Mediodía", ref: "Fin de la Ruta Nacional 3", note: "La foto clásica del viaje." },
      { when: "Tarde", ref: "Museo del Fin del Mundo" },
      { when: "Atardecer", ref: "Cartel del Fin del Mundo" },
      { when: "De noche", ref: "Kaupé", note: "Centolla o cordero fueguino para cerrar el día." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Canal, montaña y Parque Nacional, a buen ritmo.", steps: [
      { when: "Día 1 · mañana", ref: "Navegación por el Canal Beagle", note: "Salí del muelle y llevá abrigo para la cubierta." },
      { when: "Día 1 · tarde", ref: "Museo Marítimo de Ushuaia" },
      { when: "Día 1 · noche", ref: "La Casa de los Mariscos" },
      { when: "Día 2 · mañana", ref: "Parque Nacional Tierra del Fuego" },
      { when: "Día 2 · tarde", ref: "Tren del Fin del Mundo" },
      { when: "Día 2 · tarde", ref: "Bahía Lapataia" },
      { when: "Día 3 · mañana", ref: "Glaciar Martial", note: "Sendero empinado: llevá zapatos firmes." },
      { when: "Día 3 · tarde", ref: "Laguna Esmeralda", note: "Caminata larga: salí temprano y volvé antes de que oscurezca." },
      { when: "Día 3 · noche", ref: "Ice Bar" }
    ] },
    { id: "gratis", name: "Ushuaia gratis", icon: "💸", desc: "Paseos de la ciudad y la naturaleza sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Plaza Cívica 12 de Octubre" },
      { when: "Mañana", ref: "Cartel del Fin del Mundo" },
      { when: "Mediodía", ref: "Muelle Turístico" },
      { when: "Tarde", ref: "Reserva Natural Urbana Bosque Yatana" },
      { when: "Tarde", ref: "Camino de los Presos" },
      { when: "Atardecer", ref: "Mirador Wallner" }
    ] },
    { id: "chicos", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes cortos con techo, animales y juegos.", steps: [
      { when: "Mañana", ref: "Museo del Fin del Mundo" },
      { when: "Mañana", ref: "Museo Marítimo de Ushuaia" },
      { when: "Tarde", ref: "Parque Centenario" },
      { when: "Tarde", ref: "Cine Pakewaia" },
      { when: "De noche", ref: "Pizzeria Dieguito" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto, Centro y Parque", color: "#2b6cb0", route: "Aeropuerto, Centro, puerto y Parque Nacional", useful: "Aeropuerto Malvinas Argentinas, Centro, puerto, Glaciar Martial, entrada del Parque Nacional" }
  ],
  transport: [
    /* Revisado el 23/12/2026 con Wikivoyage (Ushuaia). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Malvinas Argentinas (USH)", d: "Está en una península, a pocos kilómetros del Centro. Tiene vuelos diarios desde Buenos Aires y desde otras ciudades del país; en temporada alta se llena y conviene reservar con tiempo." },
      { t: "Al Centro", d: "Se puede ir en taxi o remís; el viaje es corto. También hay minibuses que te dejan en el hotel." },
      { t: "Vuelos a la Antártida", d: "La ciudad es el puerto y aeropuerto principal de los cruceros y de los vuelos a la Antártida. La temporada va de noviembre a marzo." }
    ] },
    { icon: "🚌", title: "Buses y combis", items: [
      { t: "Buses urbanos", d: "Hay líneas con letras que recorren la ciudad de este a oeste. Sirven para ir a Playa Larga o de un barrio a otro, pero llegan a pocas atracciones." },
      { t: "Combis a las atracciones", d: "Salen de paradas del Centro hacia el Parque Nacional, el Glaciar Martial y el inicio del sendero a la Laguna Esmeralda. Se compra el pasaje de ida y vuelta y te avisan cuándo volver." },
      { t: "Larga distancia", d: "Los buses a otras ciudades de la Patagonia salen de una parada sobre la avenida Maipú; no hay edificio de terminal. Se cruza a Chile y se toma un ferry en el estrecho de Magallanes." }
    ] },
    { icon: "🚗", title: "Auto, taxis y remises", items: [
      { t: "Taxis y remises", d: "Los taxis usan taxímetro y son más caros que en Buenos Aires. Para ir al Glaciar Martial o al aeropuerto son una opción cómoda." },
      { t: "Alquiler", d: "Hay agencias de autos y de bicicletas en el Centro y en el aeropuerto. Con hielo y nieve los caminos de montaña pueden estar cortados: preguntá antes de salir." },
      { t: "Calles de montaña", d: "En las calles en pendiente tiene prioridad el vehículo que sube; es una regla local para evitar accidentes con el hielo." }
    ] },
    { icon: "⛴️", title: "Barcos y cruces", items: [
      { t: "Navegaciones por el canal", d: "Salen del muelle turístico hacia la Isla de los Lobos, el faro Les Éclaireurs y otras islas. Algunas incluyen un desembarco y otras no: mirá qué incluye cada agencia." },
      { t: "A Puerto Williams", d: "Hay un cruce en lancha hacia Chile. Llevá pasaporte o el documento que pida tu nacionalidad y confirmá los horarios antes de ir." },
      { t: "Cruceros", d: "Varios cruceros llegan a la ciudad o parten hacia Punta Arenas, el Cabo de Hornos y la Antártida." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Emergencias (policía, ambulancia, bomberos)" },
    { n: "107", t: "Emergencias médicas (ambulancia)" },
    { n: "100", t: "Bomberos" },
    { n: "101", t: "Policía" }
  ],
  safety: [
    { icon: "🎒", title: "Robos al paso", tone: "ok", items: [
      "La ciudad es tranquila y más segura que la mayoría de las argentinas. Igual conviene cuidar la mochila y el celular en el puerto y en las colas.",
      "No dejes cosas a la vista en el auto, sobre todo en los miradores y en los comienzos de los senderos.",
      "Guardá el pasaporte en el hotel y llevá una copia, salvo que cruces a Chile."
    ] },
    { icon: "🌦️", title: "Clima cambiante", tone: "warn", items: [
      "El tiempo cambia varias veces en un día, incluso en verano: llevá ropa en capas, un impermeable y un abrigo.",
      "El sol del sur es fuerte aunque haya nubes y el ozono es más fino: usá protector y lentes.",
      "En invierno hay hielo en veredas y rutas; usá calzado con buen agarre."
    ] },
    { icon: "🥾", title: "Senderos y montaña", tone: "warn", items: [
      "Para el Glaciar Martial y los senderos del Parque Nacional usá zapatos firmes e impermeables, porque el terreno es empinado, embarrado y resbaladizo.",
      "No camines sobre el glaciar sin guía. Avisá en el hotel adónde vas y volvé antes de que oscurezca.",
      "Para caminatas de más de un día, contratá un guía o preguntá en el Club Andino por las condiciones."
    ] },
    { icon: "🌊", title: "Mar y frío", tone: "warn", items: [
      "El agua del Canal Beagle es muy fría todo el año: no hay baño recreativo y una caída al agua es peligrosa.",
      "En los barcos seguí las indicaciones de la tripulación y llevá abrigo; en cubierta hace viento.",
      "Si tenés mareos, tomá una pastilla antes de embarcar."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la mayoría de las visitas transcurre sin problemas.",
      "Contratá un seguro de salud para viajeros.",
      "Reservá las excursiones en agencias conocidas y mirá qué incluyen."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso argentino (ARS). Los precios cambian muy seguido y en Ushuaia suelen ser más altos que en el resto del país: mirá la cotización y los medios de pago del momento antes de viajar." },
      { t: "Tarjetas", d: "Se aceptan en la mayoría de los hoteles, restaurantes y excursiones. Llevá algo de efectivo para kioscos, combis y comercios chicos." },
      { t: "Cajeros y cambio", d: "Hay bancos, cajeros y casas de cambio sobre la calle San Martín. Evitá cambiar dinero en la calle." },
      { t: "Propina", d: "En restaurantes se suele dejar alrededor de un diez por ciento si el servicio fue bueno." }
    ] },
    { icon: "🕘", title: "Horarios y temporadas", items: [
      { t: "Comidas", d: "La cena es tarde, desde el anochecer, que en verano llega muy tarde. El almuerzo se extiende hasta media tarde." },
      { t: "Temporada alta", d: "Enero y febrero concentran a los turistas argentinos y los precios más altos; reservá hospedaje con anticipación. También es alta en invierno, para el esquí." },
      { t: "Luz del día", d: "En verano hay luz hasta muy tarde y en invierno los días son muy cortos: planificá las salidas a la montaña con tiempo." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "Fresco, con días largos, algo de lluvia y viento. Es la mejor época para navegar, caminar y visitar el Parque Nacional." },
      { t: "Otoño y primavera", d: "Más tranquilos y con menos gente. Los bosques de lenga cambian de color en el otoño." },
      { t: "Invierno", d: "Frío, con nieve y pocas horas de luz. Es la temporada del esquí, los trineos con perros y la nieve en las pistas." },
      { t: "Todo el año", d: "Puede nevar incluso en verano y hay muchos días nublados. Llevá siempre un impermeable." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V con enchufes de dos patas redondas o con tres patas en V; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "Preguntá en tu alojamiento si el agua de la canilla se puede tomar. En las excursiones llevá una botella." },
      { t: "Internet", d: "Hay wifi en hoteles, restaurantes y la oficina de turismo. Para tener datos en todos lados, lo más simple es un chip local o una eSIM." },
      { t: "Información turística", d: "Hay oficinas en el Centro, en el puerto y en el aeropuerto." },
      { t: "Entradas", d: "El Parque Nacional cobra entrada y tiene tarifas distintas para extranjeros, argentinos y residentes: miralo en la web oficial antes de ir." }
    ] },
    { icon: "🧉", title: "Costumbres", items: [
      { t: "Mate", d: "Es costumbre argentina y se comparte: si te ofrecen, se toma y se devuelve al cebador." },
      { t: "Para probar", d: "Centolla, cordero fueguino, merluza negra, trucha y chocolate caliente con tortas." },
      { t: "Fin del mundo", d: "Es tradición sacarse la foto en el cartel del puerto y sellar el pasaporte o las postales en el correo del Parque Nacional." }
    ] }
  ]
};
