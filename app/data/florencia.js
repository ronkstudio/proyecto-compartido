/* Datos de la ciudad: Florencia (tarjeta #368).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-florencia.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.florencia = {
  id: "florencia",
  name: "Florencia",
  fullName: "Florencia",
  country: "Italia",
  tz: "Europe/Rome",
  currency: "EUR",
  tagline: "La cúpula, los Uffizi, el Arno y los talleres de Oltrarno",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "⛪", color: "#c0392b", desc: "El Duomo, museos, palacios, plazas y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🍝", color: "#d1552f", desc: "Cocina toscana, sándwiches, helados y cafés" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Aperitivo, bares y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Recorridos, talleres y paseos" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Pueblos y ciudades de la Toscana" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Cuero, papel, mercados, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Estadios, piletas y parques" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatros, música, cines y paseos" }
  ],

  /* Los lugares están en data/florencia-lugares.js. */
  places: [],

  barrios: [
    { name: "Duomo y Signoria", vibe: "El corazón monumental", desc: "La catedral, la Piazza della Signoria, los Uffizi y el Ponte Vecchio.", stay: "Todo a pie; es la zona más cara y con más gente." },
    { name: "San Lorenzo y San Marco", vibe: "Mercado, David y estudiantes", desc: "El Mercato Centrale, la basílica de San Lorenzo, la Accademia y San Marco.", stay: "Céntrico y con muchos hospedajes de precio medio." },
    { name: "Santa Maria Novella", vibe: "La estación y las calles elegantes", desc: "La estación central, la basílica y la Via Tornabuoni.", stay: "Práctico para llegar en tren; atención con los carteristas cerca de la estación." },
    { name: "Santa Croce y Sant'Ambrogio", vibe: "Trattorias, mercado y noche", desc: "La basílica de Santa Croce, el mercado de Sant'Ambrogio y muchos bares.", stay: "Buena comida y salida de noche; puede haber ruido." },
    { name: "Oltrarno", vibe: "Artesanos al otro lado del río", desc: "Santo Spirito, San Frediano, el Palazzo Pitti y los jardines de Boboli.", stay: "Con ambiente de barrio y cerca de todo." },
    { name: "San Niccolò y miradores", vibe: "Las vistas desde la colina", desc: "El Piazzale Michelangelo, San Miniato al Monte y las calles de San Niccolò.", stay: "Tranquilo; hay subidas." },
    { name: "Otros barrios", vibe: "Fuera de las viejas murallas", desc: "Campo di Marte, Rifredi, Novoli, las Cascine y las afueras.", stay: "Más barato; fijate que haya tranvía o colectivo cerca." },
    { name: "Fuera de Florencia", vibe: "La Toscana en el día", desc: "Fiesole, Siena, Pisa, Lucca y San Gimignano.", stay: "Para ir en el día o quedarse una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Florencia en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Santa Maria del Fiore" },
      { when: "Mediodía", ref: "Piazza della Signoria" },
      { when: "Tarde", ref: "Galleria degli Uffizi" },
      { when: "Atardecer", ref: "Ponte Vecchio" },
      { when: "De noche", ref: "Piazzale Michelangelo" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Santa Maria del Fiore" },
      { when: "Día 1 · tarde", ref: "Galleria degli Uffizi" },
      { when: "Día 1 · noche", ref: "Piazza Santa Croce" },
      { when: "Día 2 · mañana", ref: "Galleria dell'Accademia" },
      { when: "Día 2 · tarde", ref: "Palazzo Vecchio" },
      { when: "Día 3 · mañana", ref: "Palazzo Pitti" },
      { when: "Día 3 · tarde", ref: "Giardino di Boboli" },
      { when: "Día 3 · noche", ref: "Piazza Santo Spirito" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Galleria degli Uffizi" },
      { when: "Mañana", ref: "Palazzo Vecchio" },
      { when: "Mediodía", ref: "Mercato Centrale" },
      { when: "Tarde", ref: "Galleria dell'Accademia" },
      { when: "De noche", ref: "Teatro della Pergola" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Piazzale Michelangelo" },
      { when: "De noche", ref: "Trattoria Cammillo" },
      { when: "De noche", ref: "Piazza Santo Spirito de noche" },
      { when: "Trasnoche", ref: "La Cité" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Rivoire" },
      { when: "Mediodía", ref: "Mercato Centrale" },
      { when: "Tarde", ref: "Gelateria Perché No" },
      { when: "De noche", ref: "Vini e Vecchi Sapori" }
    ] },
    { id: "gratis", name: "Florencia gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Piazza del Duomo" },
      { when: "Mediodía", ref: "Piazza della Signoria" },
      { when: "Tarde", ref: "Ponte Vecchio" },
      { when: "Atardecer", ref: "Piazzale Michelangelo" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo Galileo" },
      { when: "Tarde", ref: "Giardino di Boboli" },
      { when: "De noche", ref: "Piazza della Repubblica" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Florence, secciones "Get in" y "Get around" (leído el 5/12/2026). */
  subte: [
    { line: "Tranvía T1", color: "#2a7f4f", route: "De Villa Costanza y Scandicci a la estación y la zona de los hospitales", useful: "Santa Maria Novella, Cascine, Careggi" },
    { line: "Tranvía T2", color: "#b5442f", route: "Del aeropuerto al centro, por Santa Maria Novella hasta San Marco", useful: "Aeropuerto, Santa Maria Novella, San Marco" }
  ],
  transport: [
    { icon: "🚶", title: "A pie: lo primero", items: [
      { t: "Todo queda cerca", d: "El centro histórico se cruza caminando en poco tiempo y es la mejor forma de verlo." },
      { t: "Atención al cruzar", d: "Aun en calles cerradas al tránsito pueden pasar monopatines y motos eléctricas." }
    ] },
    { icon: "💳", title: "Cómo pagar", items: [
      { t: "Tarjeta sin contacto", d: "En colectivos y tranvías se puede apoyar la tarjeta o el celular en el lector al subir." },
      { t: "Boletos de papel", d: "Se compran en tabaccherie (la T grande), kioscos y máquinas, y se validan al subir." }
    ] },
    { icon: "🚋", title: "Tranvías y colectivos", items: [
      { t: "Tranvías", d: "Unen el aeropuerto, la estación Santa Maria Novella y los barrios del oeste y del norte." },
      { t: "Colectivos", d: "Los opera Autolinee Toscane. Cuidá tus cosas cuando van llenos." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Florencia (FLR)", d: "El aeropuerto de Peretola está muy cerca: el tranvía T2 lo une con el centro y los taxis tienen tarifa fija." },
      { t: "Pisa y Bolonia", d: "Tienen más vuelos que Florencia y se llega en tren." }
    ] },
    { icon: "🚆", title: "Trenes", items: [
      { t: "Santa Maria Novella", d: "La estación principal, junto al centro, con trenes directos a Roma, Milán, Venecia, Nápoles y la Toscana." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Pedirlos", d: "Es difícil pararlos en la calle: se piden por teléfono o app, o se toman en las paradas, como la de la estación." }
    ] },
    { icon: "🚗", title: "Auto y bici", items: [
      { t: "Zona de tráfico limitado", d: "Manejar en el centro histórico está prohibido sin permiso y las cámaras multan. Dejá el auto en un estacionamiento de las afueras." },
      { t: "Bicicletas", d: "Hay alquiler y bici compartida; el centro es plano pero con mucho movimiento." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* 112, 113, 115 y 118: ver docs/fuentes-florencia.md. */
  emergencies: [
    { n: "112", t: "Emergencias (número único europeo)" },
    { n: "113", t: "Policía" },
    { n: "118", t: "Ambulancia" },
    { n: "115", t: "Bomberos" },
    { n: "1522", t: "Violencia contra mujeres" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas", tone: "warn", items: [
      "Pasa sobre todo alrededor de la estación Santa Maria Novella y en los colectivos llenos, a veces con alguien que distrae.",
      "Llevá la mochila adelante y no dejes el celular sobre la mesa de las terrazas."
    ] },
    { icon: "🎭", title: "Vendedores y falsificaciones", tone: "warn", items: [
      "Los puestos callejeros de anteojos, relojes y carteras de marca venden falsificaciones.",
      "Preguntá el precio antes de sentarte: comer en la mesa suele costar más que en la barra."
    ] },
    { icon: "🌙", title: "De noche", tone: "warn", items: [
      "Es una ciudad bastante segura, pero cerca del Ponte Vecchio y otros puntos turísticos puede acercarse gente que finge estar borracha para sacarte cosas."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Llevá solo lo del día; el pasaporte, en el alojamiento.",
      "Si te roban, hacé la denuncia en la Policía o los Carabinieri: la vas a necesitar para el seguro.",
      "Viajá con un seguro que cubra atención médica."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Euro (EUR)." },
      { t: "Tarjetas", d: "Se aceptan casi en todos lados, también sin contacto. Conviene tener algo de efectivo." },
      { t: "El cubierto", d: "Muchos restaurantes cobran un \"coperto\" por persona. Es legal si figura en la carta." },
      { t: "Propina", d: "No es costumbre. Se puede redondear si te atendieron bien." },
      { t: "Cajeros", d: "Usá los de bancos. Si te ofrecen cobrarte en tu moneda, elegí pagar en euros." }
    ] },
    { icon: "🍸", title: "Comer como florentino", items: [
      { t: "Aperitivo", d: "Al caer la tarde muchos bares sirven un trago con algo para picar." },
      { t: "Café en la barra", d: "Tomado de pie en la barra suele salir menos que sentado." },
      { t: "Platos de la ciudad", d: "Bistecca alla fiorentina (se cobra por peso), lampredotto, schiacciata, crostini toscani y cantucci." },
      { t: "Cerca de las zonas turísticas", d: "Alrededor del Duomo y del mercado de San Lorenzo suele haber lugares caros y flojos: mirá la carta con precios antes de sentarte." }
    ] },
    { icon: "⛪", title: "Entradas y reservas", items: [
      { t: "Uffizi y Accademia", d: "Conviene reservar con anticipación en el sitio oficial para no hacer filas largas." },
      { t: "Iglesias", d: "Para entrar a la catedral y a otras iglesias, hombros y rodillas tapados." },
      { t: "Lunes", d: "Muchos museos suelen cerrar los lunes." }
    ] },
    { icon: "🌤️", title: "Clima y agua", items: [
      { t: "Verano", d: "Muy caluroso y bastante seco." },
      { t: "Invierno", d: "Fresco y con lluvias." },
      { t: "Agua", d: "El agua de la canilla es potable, y hay una fuente con agua gratis en el costado del Palazzo Vecchio." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V, enchufes tipo F y L." },
      { t: "Se maneja por la derecha", d: "Como en la Argentina." },
      { t: "Idioma", d: "Italiano. En las zonas turísticas muchos hablan inglés." }
    ] }
  ]
};
