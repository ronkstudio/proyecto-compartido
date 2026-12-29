/* Datos de la ciudad: Milán (tarjeta #301).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-milan.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.milan = {
  id: "milan",
  name: "Milán",
  fullName: "Milán",
  country: "Italia",
  tz: "Europe/Rome",
  currency: "EUR",
  tagline: "Moda, diseño, el Duomo y el aperitivo junto a los canales",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "⛪", color: "#c0392b", desc: "El Duomo, iglesias, museos, plazas y parques" },
    { id: "comer", name: "Dónde comer", icon: "🍝", color: "#d1552f", desc: "Cocina milanesa, pizza, helados y cafés" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Aperitivo, bares y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🚋", color: "#1f9d8a", desc: "Tranvías, canales y recorridos" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Lagos y ciudades cercanas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Moda, mercados, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Estadios, piletas y parques" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Ópera, teatros, cines y paseos" }
  ],

  /* Los lugares están en data/milan-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro Histórico", vibe: "El Duomo, la Galleria y la moda", desc: "La catedral, la Scala, el Castello y las calles de las grandes marcas.", stay: "Todo a pie; es la zona más cara." },
    { name: "Brera", vibe: "Calles bohemias y arte", desc: "Calles empedradas, la Pinacoteca, galerías y terrazas.", stay: "Muy lindo y céntrico; precios altos." },
    { name: "Isola y Porta Nuova", vibe: "Torres nuevas y barrio joven", desc: "Rascacielos, el Bosco Verticale, Corso Como y el barrio Isola.", stay: "Moderno y bien conectado." },
    { name: "Centrale y Porta Venezia", vibe: "La estación y las compras largas", desc: "La Stazione Centrale, Corso Buenos Aires y los jardines de Porta Venezia.", stay: "Muchos hoteles de precio medio; atención de noche cerca de la estación." },
    { name: "Navigli y Ticinese", vibe: "Canales y aperitivo", desc: "Los canales, bares, ferias de antigüedades y las columnas de San Lorenzo.", stay: "Ideal si querés salir de noche; puede haber ruido." },
    { name: "Porta Romana", vibe: "Barrio tranquilo y de buena mesa", desc: "Calles residenciales con trattorias, la Fondazione Prada y la Rotonda della Besana.", stay: "Calmo y con metro." },
    { name: "Sempione y Chinatown", vibe: "Parque, arco y Via Paolo Sarpi", desc: "El Parco Sempione, el Arco della Pace, el Cimitero Monumentale y el barrio chino.", stay: "Cerca del centro, con ambiente de barrio." },
    { name: "Magenta y CityLife", vibe: "La Última Cena y torres nuevas", desc: "Santa Maria delle Grazie, Sant'Ambrogio y las torres de CityLife.", stay: "Zona elegante y tranquila." },
    { name: "Otros barrios", vibe: "Más lejos del centro", desc: "San Siro, Bicocca, Città Studi y abadías en las afueras.", stay: "Más barato; fijate que haya metro cerca." },
    { name: "Fuera de Milán", vibe: "Excursiones en tren", desc: "Los lagos de Como y Maggiore, Bérgamo, Monza y Pavía.", stay: "Para ir en el día o quedarse una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Milán en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Duomo di Milano" },
      { when: "Mediodía", ref: "Galleria Vittorio Emanuele II" },
      { when: "Tarde", ref: "Castello Sforzesco" },
      { when: "Atardecer", ref: "Arco della Pace" },
      { when: "De noche", ref: "Naviglio Grande" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Duomo di Milano" },
      { when: "Día 1 · tarde", ref: "Teatro alla Scala" },
      { when: "Día 1 · noche", ref: "Naviglio Grande" },
      { when: "Día 2 · mañana", ref: "Cenacolo Vinciano" },
      { when: "Día 2 · tarde", ref: "Basilica di Sant'Ambrogio" },
      { when: "Día 3 · mañana", ref: "Pinacoteca di Brera" },
      { when: "Día 3 · tarde", ref: "Castello Sforzesco" },
      { when: "Día 3 · noche", ref: "Zona de Corso Como" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Cenacolo Vinciano" },
      { when: "Mediodía", ref: "Galleria Vittorio Emanuele II" },
      { when: "Tarde", ref: "Museo del Novecento" },
      { when: "Tarde", ref: "Pinacoteca di Brera" },
      { when: "De noche", ref: "Teatro alla Scala" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Naviglio Grande" },
      { when: "De noche", ref: "El Brellin" },
      { when: "De noche", ref: "Mag Cafè" },
      { when: "Trasnoche", ref: "La Darsena de noche" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Pasticceria Marchesi" },
      { when: "Mediodía", ref: "Spontini" },
      { when: "Tarde", ref: "Gelateria Solferino" },
      { when: "De noche", ref: "Antica Trattoria della Pesa" }
    ] },
    { id: "gratis", name: "Milán gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "San Maurizio al Monastero Maggiore" },
      { when: "Mediodía", ref: "Galleria Vittorio Emanuele II" },
      { when: "Tarde", ref: "Parco Sempione" },
      { when: "De noche", ref: "Naviglio Grande" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo della Scienza e della Tecnologia" },
      { when: "Tarde", ref: "Parco Sempione" },
      { when: "De noche", ref: "Piazza del Duomo" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Milan, sección "Get around" (leído el 3/12/2026) y atm.it. */
  subte: [
    { line: "Línea M1 (roja)", color: "#e2231a", route: "De Sesto a Rho Fiera y Bisceglie, por el centro", useful: "Duomo, Cadorna, Porta Venezia, Loreto" },
    { line: "Línea M2 (verde)", color: "#3a9a3f", route: "De las afueras del este al sudoeste, por las estaciones de tren", useful: "Centrale, Garibaldi, Lanza, Porta Genova" },
    { line: "Línea M3 (amarilla)", color: "#d8a400", route: "De norte a sur por el centro", useful: "Centrale, Montenapoleone, Duomo, Porta Romana" },
    { line: "Línea M4 (azul)", color: "#1c3f94", route: "Del aeropuerto de Linate al oeste, pasando por el centro", useful: "Linate, San Babila, Sant'Ambrogio" },
    { line: "Línea M5 (lila)", color: "#8a4fd1", route: "Del norte a San Siro", useful: "Garibaldi, Isola, Monumentale, San Siro" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta sin contacto", d: "En metro, colectivos y tranvías se puede apoyar la tarjeta o el celular. En el metro hay que apoyarla al entrar y también al salir." },
      { t: "Boletos y pases", d: "Se compran en máquinas, tabaccherie (la T grande), kioscos de diarios y la app de ATM. Hay pases de un día y de tres días." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Cinco líneas", d: "Es la forma más rápida de moverse. Con un boleto podés combinar con tranvía, colectivo y trenes suburbanos dentro de la zona." },
      { t: "Trenes S", d: "Los trenes suburbanos (S) cruzan la ciudad y llegan a los alrededores. No aceptan pago con tarjeta bancaria en la puerta: sacá boleto." }
    ] },
    { icon: "🚋", title: "Tranvías y colectivos", items: [
      { t: "Tranvías antiguos", d: "Algunas líneas usan coches históricos de madera, un paseo en sí mismo." },
      { t: "Validar", d: "Al subir, validá el boleto en la máquina. Arriba no se venden." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Malpensa (MXP)", d: "El principal. Se llega al centro con el tren Malpensa Express, con colectivos o en taxi." },
      { t: "Linate (LIN)", d: "El más cercano: la línea M4 del metro lo une con el centro al precio de un viaje común." },
      { t: "Orio al Serio (BGY)", d: "Está junto a Bérgamo y lo usan aerolíneas de bajo costo; hay colectivos a Milano Centrale." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Paradas y apps", d: "Se toman en las paradas, por teléfono o con una app. Desde Malpensa al centro hay tarifa fija oficial." }
    ] },
    { icon: "🚲", title: "Bici y auto", items: [
      { t: "BikeMi", d: "La bicicleta pública de la ciudad, con abonos por día o por semana." },
      { t: "Area C", d: "El centro tiene un cargo por entrar en auto, controlado con cámaras. Mejor no manejar en el centro." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* 112, 113, 115 y 118: ver docs/fuentes-milan.md. */
  emergencies: [
    { n: "112", t: "Emergencias (número único europeo)" },
    { n: "113", t: "Policía" },
    { n: "118", t: "Ambulancia" },
    { n: "115", t: "Bomberos" },
    { n: "1522", t: "Violencia contra mujeres" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas", tone: "warn", items: [
      "Pasa sobre todo en el metro, en los tranvías llenos, en la Piazza del Duomo y en la Stazione Centrale.",
      "Llevá la mochila adelante y no dejes el celular sobre la mesa de las terrazas."
    ] },
    { icon: "🎭", title: "Estafas típicas", tone: "warn", items: [
      "En el Duomo y el Castello te ofrecen pulseritas \"de regalo\" y después exigen plata: no extiendas la mano.",
      "También te ponen maíz en la mano para las palomas y después cobran.",
      "En la estación, no aceptes ayuda de desconocidos en las máquinas de boletos ni en los cajeros.",
      "Los vendedores callejeros de marcas suelen ofrecer falsificaciones, y comprarlas es ilegal."
    ] },
    { icon: "🌙", title: "De noche", tone: "warn", items: [
      "Es una ciudad bastante segura, pero conviene estar atento cerca de Loreto, de la Stazione Centrale y de Porto di Mare.",
      "Al cruzar la calle no des por hecho que los autos frenan en la senda peatonal."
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
    { icon: "🍸", title: "Comer como milanés", items: [
      { t: "Aperitivo", d: "Al caer la tarde, muchos bares sirven un trago con algo para picar. No es la cena." },
      { t: "Café en la barra", d: "Tomado de pie en la barra suele salir menos que sentado." },
      { t: "Platos de la ciudad", d: "Risotto alla milanese, cotoletta, ossobuco y, en Navidad, panettone." },
      { t: "Cerca de las zonas turísticas", d: "Alrededor del Duomo y de la estación suele haber lugares caros y flojos: mirá la carta con precios antes de sentarte." }
    ] },
    { icon: "⛪", title: "Entradas y reservas", items: [
      { t: "La Última Cena", d: "Hay que reservar con mucha anticipación en el sitio oficial: los turnos se agotan." },
      { t: "Iglesias", d: "Para entrar al Duomo y a otras iglesias, hombros y rodillas tapados." },
      { t: "Lunes", d: "Muchos museos suelen cerrar los lunes." }
    ] },
    { icon: "🌤️", title: "Clima y agua", items: [
      { t: "Verano", d: "Caluroso y húmedo. En agosto muchos comercios cierran por vacaciones." },
      { t: "Invierno", d: "Frío, con niebla y humedad." },
      { t: "Agua", d: "El agua de la canilla y de las fuentes es potable." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V, enchufes tipo F y L." },
      { t: "Se maneja por la derecha", d: "Como en la Argentina." },
      { t: "Idioma", d: "Italiano. En las zonas turísticas muchos hablan inglés." }
    ] }
  ]
};
