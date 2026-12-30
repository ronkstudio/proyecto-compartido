/* Datos de la ciudad: Salta (tarjeta #484).
   Tiene la estructura y la información de "Info". Los lugares están en data/salta-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-salta.md):
   Wikivoyage (Salta), OpenStreetMap, webs oficiales de cada lugar y del ente de turismo.
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.salta = {
  id: "salta",
  name: "Salta",
  fullName: "Salta la Linda y el Norte argentino",
  country: "Argentina",
  tz: "America/Argentina/Salta",
  currency: "ARS",
  tagline: "Salta la Linda: iglesias coloniales, peñas, empanadas y puerta del Norte",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "⛪", color: "#b5532b", desc: "Plaza 9 de Julio, iglesias, museos y el cerro San Bernardo" },
    { id: "comer", name: "Dónde comer", icon: "🥟", color: "#d1552f", desc: "Empanadas salteñas, locro, humitas, tamales y cocina del Norte" },
    { id: "noche", name: "Noche", icon: "🪕", color: "#8a4fd1", desc: "Peñas folclóricas, bares y vinotecas de la calle Balcarce" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Excursiones a Cafayate, Cachi, Humahuaca y Salinas Grandes" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Quebrada de las Conchas, Cafayate, Purmamarca y Cachi" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles de casco histórico, casonas, hostels y cabañas" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Artesanías, ponchos, vinos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🚵", color: "#0b7285", desc: "Trekking, cabalgatas, rafting, bici y parapente" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Museos, teatros, cines y planes con chicos o con lluvia" }
  ],

  /* Los lugares están en data/salta-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro histórico", vibe: "Plaza, iglesias y balcones", desc: "Alrededor de la Plaza 9 de Julio: la catedral, el Cabildo, las iglesias, los museos y las calles Caseros, Córdoba y Balcarce con casonas coloniales.", stay: "La zona más cómoda para caminar y cenar; hay hoteles de todos los precios y mucho ruido de peñas los fines de semana." },
    { name: "Calle Balcarce y zona de peñas", vibe: "Música y noche", desc: "Las cuadras de la calle Balcarce y sus vecinas, con peñas folclóricas, bares, restaurantes y vinotecas.", stay: "Si querés dormir tranquilo, elegí una calle lateral; si no, es la zona más viva por la noche." },
    { name: "Parque San Martín y teleférico", vibe: "Verde y cerro", desc: "El parque con su laguna, la terminal de ómnibus cerca y la estación del teleférico que sube al cerro San Bernardo.", stay: "Es una zona residencial y con espacios verdes; se llega al centro caminando unas cuadras." },
    { name: "Zona sur y Tres Cerritos", vibe: "Residencial y moderna", desc: "Barrios con comercios, restaurantes y hoteles más nuevos, hacia el sur del casco histórico, con avenidas anchas y centros comerciales.", stay: "Más tranquila y con estacionamiento; conviene tener remís o bus para ir al centro." },
    { name: "Cerro San Bernardo y alrededores", vibe: "Vistas y senderos", desc: "El cerro al este del centro, con su sendero de escalones, el Monumento a Güemes y los miradores sobre la ciudad.", stay: "Hay pocos alojamientos; se sube en teleférico o a pie desde el parque." },
    { name: "Valles Calchaquíes y Quebrada", vibe: "Pueblos y paisaje", desc: "Los destinos fuera de la ciudad: Cafayate, Cachi, la Quebrada de las Conchas, Purmamarca y la Quebrada de Humahuaca, en Jujuy.", stay: "Son excursiones de un día o con una noche: ver Excursiones y Tours." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/salta-lugares.js ("ref" = nombre exacto). Se completan al armar los lugares. */
  itineraries: [
    { id: "1-dia", name: "Salta en 1 día", icon: "⚡", desc: "Lo esencial del casco histórico y el cerro si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Plaza 9 de Julio", note: "Empezá por la plaza, con la catedral y el Cabildo alrededor." },
      { when: "Mañana", ref: "Catedral Basílica de Salta" },
      { when: "Mañana", ref: "Cabildo de Salta y Museo Histórico del Norte" },
      { when: "Mediodía", ref: "La Posta", note: "Empanadas salteñas o locro para el almuerzo." },
      { when: "Tarde", ref: "Museo de Arqueología de Alta Montaña (MAAM)" },
      { when: "Tarde", ref: "Teleférico Salta (estación Parque San Martín)", note: "Subí al cerro con luz de tarde." },
      { when: "Atardecer", ref: "Mirador Cerro San Bernardo" },
      { when: "De noche", ref: "Boliche Balderrama", note: "Cena regional y música en la zona de peñas." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Ciudad, cerro y una excursión a la Quebrada de las Conchas.", steps: [
      { when: "Día 1 · mañana", ref: "Plaza 9 de Julio" },
      { when: "Día 1 · mañana", ref: "Iglesia San Francisco" },
      { when: "Día 1 · tarde", ref: "Museo de Arqueología de Alta Montaña (MAAM)" },
      { when: "Día 1 · noche", ref: "Boliche Balderrama" },
      { when: "Día 2 · mañana", ref: "Quebrada de las Conchas", note: "Excursión de día completo: llevá agua y protector solar." },
      { when: "Día 2 · mañana", ref: "Garganta del Diablo" },
      { when: "Día 2 · tarde", ref: "Bodega El Esteco", note: "Reservá la visita con anticipación." },
      { when: "Día 3 · mañana", ref: "Cerro San Bernardo", note: "Subí en teleférico y bajá caminando." },
      { when: "Día 3 · tarde", ref: "Feria Balcarce" },
      { when: "Día 3 · noche", ref: "Peña Turística" }
    ] },
    { id: "gratis", name: "Salta gratis", icon: "💸", desc: "Paseos de la ciudad sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Plaza 9 de Julio" },
      { when: "Mañana", ref: "Catedral Basílica de Salta" },
      { when: "Mediodía", ref: "Iglesia San Francisco" },
      { when: "Tarde", ref: "Parque San Martín" },
      { when: "Tarde", ref: "Cerro San Bernardo", note: "Se sube a pie por los escalones; llevá agua." },
      { when: "Atardecer", ref: "Mirador Cerro San Bernardo" }
    ] },
    { id: "chicos", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes con techo, animales de museo y juegos.", steps: [
      { when: "Mañana", ref: "Museo de Ciencias Naturales" },
      { when: "Mediodía", ref: "Parque Infantil Municipal" },
      { when: "Tarde", ref: "Teleférico Salta (estación Parque San Martín)" },
      { when: "Tarde", ref: "Alto NOA Shopping", note: "Para los días de lluvia: cine y patio de comidas." }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto, Centro y Parque", color: "#b5532b", route: "Aeropuerto, Centro, Parque San Martín y teleférico", useful: "Aeropuerto Martín Miguel de Güemes, Plaza 9 de Julio, terminal de ómnibus, teleférico San Bernardo" }
  ],
  transport: [
    /* Revisado el 30/12/2026 con Wikivoyage (Salta). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Martín Miguel de Güemes (SLA)", d: "Está a pocos kilómetros al sudoeste del centro. Tiene vuelos desde Buenos Aires y otras ciudades del país y de Bolivia; algunos son de temporada." },
      { t: "Al centro", d: "Hay taxis y remises, y un colectivo urbano que llega al centro con una caminata corta hasta la parada. El colectivo se paga con tarjeta, no con efectivo." },
      { t: "Altura", d: "La ciudad está a más de mil metros, pero las excursiones suben mucho más: ver Seguridad." }
    ] },
    { icon: "🚌", title: "Colectivos y micros", items: [
      { t: "SAETA", d: "Es la red de colectivos de la ciudad y el área metropolitana. No recibe efectivo: se paga con la tarjeta SAETA, recargable o descartable, o con tarjeta de débito." },
      { t: "Terminal de ómnibus", d: "Está frente al Parque San Martín, a unas diez cuadras de la plaza principal. Salen micros a las ciudades de Argentina y a los pueblos de la provincia." },
      { t: "A Cafayate", d: "Hay varios micros por día y el viaje dura unas cuatro horas; los horarios cambian, confirmalos en la terminal." }
    ] },
    { icon: "🚗", title: "Auto, taxis y remises", items: [
      { t: "Taxis y remises", d: "Se piden por teléfono o por aplicación y son una buena opción de noche." },
      { t: "Alquiler", d: "Hay muchas agencias de autos, camionetas y 4x4 en el centro y en el aeropuerto. Para los valles es muy cómodo, pero los caminos de montaña y de ripio piden manejar con cuidado." },
      { t: "Rutas del Norte", d: "Salta es el punto de partida de los circuitos a Cafayate, Cachi y Jujuy. Con lluvia, algunos tramos se cortan: preguntá antes de salir." }
    ] },
    { icon: "🚂", title: "Tren y excursiones en tren", items: [
      { t: "Tren a las Nubes", d: "Es un tren turístico de un día entero hacia la puna, a más de cuatro mil metros. Su funcionamiento cambia con los años: confirmá en la web oficial si está operando antes de planear." },
      { t: "Tren urbano", d: "Un servicio local de Trenes Argentinos une pueblos cercanos, pero no llega a Cafayate ni a Jujuy." }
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
      "El centro es tranquilo, pero hay robos de oportunidad en la plaza, en las colas y en la terminal. Cuidá la mochila y el celular.",
      "De noche, después de las peñas, volvé en taxi o remís en vez de caminar por calles vacías.",
      "No dejes cosas a la vista en el auto, sobre todo en los miradores y en los pueblos."
    ] },
    { icon: "⛰️", title: "Altura", tone: "warn", items: [
      "Muchas excursiones superan los tres mil metros. Puede dar dolor de cabeza, mareos o falta de aire: andá despacio, tomá agua y no tomes alcohol el primer día.",
      "Ante síntomas fuertes, bajá a un lugar más bajo y pedí ayuda médica. Consultá a tu médico si tenés problemas del corazón o respiratorios.",
      "En el Tren a las Nubes hay personal médico y oxígeno a bordo, según la información oficial."
    ] },
    { icon: "☀️", title: "Sol y clima", tone: "warn", items: [
      "El sol es fuerte y el aire seco: usá protector, lentes y sombrero, y llevá agua.",
      "El verano trae tormentas fuertes y cortes de ruta. En invierno hay heladas de noche y días templados: llevá abrigo.",
      "Los caminos de ripio pueden cortarse con lluvia; preguntá el estado antes de salir."
    ] },
    { icon: "🚗", title: "En ruta", tone: "warn", items: [
      "Tené cuidado con los animales sueltos y los vados con agua. No manejes de noche en rutas de montaña.",
      "Cargá combustible antes de salir hacia los valles; las estaciones están lejos entre sí.",
      "Avisá el recorrido en el hotel y llevá agua y algo de comida."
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
      { t: "Moneda", d: "Peso argentino (ARS). Los precios cambian muy seguido: mirá la cotización y los medios de pago del momento antes de viajar." },
      { t: "Tarjetas", d: "Se aceptan en hoteles, restaurantes y agencias. En peñas, ferias y pueblos del interior llevá efectivo." },
      { t: "Cajeros y cambio", d: "Hay bancos y cajeros alrededor de la plaza y sobre las calles principales. Evitá cambiar dinero en la calle." },
      { t: "Propina", d: "En restaurantes se suele dejar alrededor de un diez por ciento si el servicio fue bueno." }
    ] },
    { icon: "🕘", title: "Horarios y temporadas", items: [
      { t: "Comidas", d: "La cena empieza tarde y las peñas arrancan avanzada la noche. Muchos comercios cierran a la siesta." },
      { t: "Temporada alta", d: "Julio, por las vacaciones de invierno, y las semanas de feriados largos concentran turistas: reservá hospedaje y excursiones con anticipación." },
      { t: "Fiestas", d: "En junio se recuerda a Güemes y en septiembre se celebra la fiesta del Señor y la Virgen del Milagro, con mucha gente en la catedral." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "Cálido y lluvioso, con tormentas frecuentes y cortes de ruta en la montaña." },
      { t: "Otoño y primavera", d: "Días agradables y noches frescas; son buenas épocas para excursiones." },
      { t: "Invierno", d: "Seco, con días suaves y noches frías; es la temporada alta para viajar a los valles." },
      { t: "Todo el año", d: "El sol es fuerte y el aire es seco; llevá abrigo para la noche y las alturas." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V con enchufes de dos patas redondas o con tres patas en V; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "Preguntá en tu alojamiento si el agua de la canilla se puede tomar. En las excursiones llevá botella." },
      { t: "Internet", d: "Hay wifi en hoteles, restaurantes y la oficina de turismo. Para tener datos en todos lados, lo más simple es un chip local o una eSIM." },
      { t: "Información turística", d: "Hay oficinas de turismo en el centro, cerca de la plaza." }
    ] },
    { icon: "🧉", title: "Costumbres", items: [
      { t: "Mate", d: "Es costumbre argentina y se comparte: si te ofrecen, se toma y se devuelve al cebador." },
      { t: "Para probar", d: "Empanadas salteñas, locro, humitas, tamales, vinos de altura y chicha." },
      { t: "Peñas", d: "Son locales con música folclórica en vivo, comida regional y baile; la gente canta y baila. Se llega tarde y se come ahí." }
    ] }
  ]
};
