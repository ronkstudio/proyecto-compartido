/* Datos de la ciudad: Budapest (tarjeta #393).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-budapest.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.budapest = {
  id: "budapest",
  name: "Budapest",
  fullName: "Budapest",
  country: "Hungría",
  tz: "Europe/Budapest",
  currency: "HUF",
  tagline: "Termas, puentes sobre el Danubio, cafés dorados y bares en ruinas",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#1c4e80", desc: "Castillo, parlamento, iglesias, museos y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🍲", color: "#8f2d1f", desc: "Cocina húngara, cafés históricos y dulces" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#5b2a6e", desc: "Bares en ruinas, música, vino y terrazas" },
    { id: "tours", name: "Tours y experiencias", icon: "🚢", color: "#1f6d72", desc: "A pie, en barco, en tren y guiados" },
    { id: "escapadas", name: "Excursiones", icon: "🏰", color: "#46722c", desc: "El recodo del Danubio, el Balaton y pueblos" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#7d5d17", desc: "Hostels, pensiones y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#a8325c", desc: "Mercados, tiendas, almacenes y supermercados" },
    { id: "deporte", name: "Deportes", icon: "♨️", color: "#1a6a8f", desc: "Baños termales, piletas, estadios y aire libre" },
    { id: "ocio", name: "Entretenimiento", icon: "🎼", color: "#b24a1a", desc: "Ópera, conciertos, teatros, cines y parques" }
  ],

  /* Los lugares están en data/budapest-lugares.js. */
  places: [],

  barrios: [
    { name: "Castillo y Víziváros", vibe: "La colina real y la orilla de Buda", desc: "El Castillo, la iglesia de Matías, el Bastión y los baños junto al río.", stay: "Muy lindo y tranquilo de noche." },
    { name: "Gellért y Újbuda", vibe: "Monte, termas y vida joven", desc: "El monte Gellért, la península de Kopaszi y Memento Park más al sur.", stay: "Bien conectado y con precios algo menores." },
    { name: "Belváros y Lipótváros", vibe: "El centro de Pest", desc: "El Parlamento, la Basílica, la costanera y la calle Váci.", stay: "Todo a pie; es la zona más cara." },
    { name: "Terézváros", vibe: "La avenida Andrássy", desc: "La Ópera, la plaza Liszt Ferenc y la Casa del Terror.", stay: "Céntrico y elegante, con la línea de metro histórica." },
    { name: "Barrio judío", vibe: "Sinagogas y bares en ruinas", desc: "La Gran Sinagoga, Gozsdu Udvar y la noche de la calle Kazinczy.", stay: "Muy animado: puede haber ruido." },
    { name: "Józsefváros y Ferencváros", vibe: "Mercado, museos y estadios", desc: "El Mercado Central, el Museo Nacional y las salas junto al Danubio.", stay: "Más económico y en crecimiento." },
    { name: "Városliget y Zugló", vibe: "El gran parque", desc: "La Plaza de los Héroes, los baños Széchenyi, el zoológico y museos.", stay: "Verde y con metro al centro." },
    { name: "Isla Margarita y Újlipótváros", vibe: "Verde y barrio local", desc: "La isla sin autos, Palatinus y las calles de Pozsonyi út.", stay: "Residencial y agradable." },
    { name: "Óbuda", vibe: "La ciudad romana y las tabernas", desc: "Las ruinas de Aquincum, el museo Vasarely y mesones tradicionales.", stay: "Más lejos del centro, con tren suburbano." },
    { name: "Colinas de Buda", vibe: "Bosques y cuevas", desc: "El mirador de János, Normafa, el Tren de los Niños y cuevas.", stay: "Para quien busca verde." },
    { name: "Fuera de Budapest", vibe: "Excursiones por Hungría", desc: "Szentendre, Gödöllő, Visegrád, Esztergom, Eger y el Balaton.", stay: "Para ir en el día o quedarse una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Budapest en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Parlamento de Hungría" },
      { when: "Mediodía", ref: "Frici Papa" },
      { when: "Tarde", ref: "Bastión de los Pescadores" },
      { when: "Atardecer", ref: "Puente de las Cadenas" },
      { when: "De noche", ref: "Szimpla Kert" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Basílica de San Esteban" },
      { when: "Día 1 · tarde", ref: "Parlamento de Hungría" },
      { when: "Día 1 · noche", ref: "Crucero por el Danubio" },
      { when: "Día 2 · mañana", ref: "Iglesia de Matías" },
      { when: "Día 2 · tarde", ref: "Baños Rudas" },
      { when: "Día 3 · mañana", ref: "Mercado Central" },
      { when: "Día 3 · tarde", ref: "Baños Széchenyi" },
      { when: "Día 3 · noche", ref: "Ópera Estatal de Hungría" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Visita al Parlamento" },
      { when: "Mediodía", ref: "Mercado Central" },
      { when: "Tarde", ref: "Museo Nacional de Hungría" },
      { when: "Tarde", ref: "Baños Széchenyi" },
      { when: "De noche", ref: "Café New York" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Bastión de los Pescadores" },
      { when: "De noche", ref: "Gettó Gulyás" },
      { when: "De noche", ref: "Szimpla Kert" },
      { when: "Trasnoche", ref: "Instant-Fogas" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café New York" },
      { when: "Mediodía", ref: "Mercado Central" },
      { when: "Tarde", ref: "Gerbeaud" },
      { when: "De noche", ref: "Borkonyha" }
    ] },
    { id: "gratis", name: "Budapest gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Castillo de Buda" },
      { when: "Mediodía", ref: "Isla Margarita" },
      { when: "Tarde", ref: "Plaza de los Héroes" },
      { when: "De noche", ref: "Paseo nocturno por el Danubio de Pest" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Zoológico de Budapest" },
      { when: "Tarde", ref: "Gran plaza de juegos de Városliget" },
      { when: "De noche", ref: "Circo de la Capital" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Budapest, sección "Get around" (leído el 10/12/2026). */
  subte: [
    { line: "M1 (amarilla)", color: "#e8b400", route: "El metro histórico, bajo la avenida Andrássy", useful: "Vörösmarty tér, Opera, Oktogon, Hősök tere, Széchenyi fürdő" },
    { line: "M2 (roja)", color: "#d6232a", route: "De este a oeste, cruzando el Danubio", useful: "Keleti pályaudvar, Astoria, Deák Ferenc tér, Batthyány tér, Széll Kálmán tér" },
    { line: "M3 (azul)", color: "#1c6bb5", route: "De norte a sur, por el centro de Pest", useful: "Nyugati pályaudvar, Deák Ferenc tér, Kálvin tér, Corvin-negyed" },
    { line: "M4 (verde)", color: "#2e8b46", route: "Del sur de Buda a la estación Keleti", useful: "Móricz Zsigmond körtér, Fővám tér, Kálvin tér, Keleti pályaudvar" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Boletos y pases", d: "Sirven en metro, tranvías, colectivos y trolebuses. Se compran en las máquinas y en la app BudapestGO." },
      { t: "Validar", d: "El boleto de papel se valida antes de entrar al metro o al subir. Hay controles seguidos." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Cuatro líneas", d: "Las cuatro se combinan en pocas estaciones: la principal es Deák Ferenc tér." }
    ] },
    { icon: "🚋", title: "Tranvías y colectivos", items: [
      { t: "Tranvía 2", d: "Recorre la orilla de Pest con vista al Castillo." },
      { t: "Tranvías 4 y 6", d: "Dan la vuelta por el gran bulevar y cruzan por el puente Margarita." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Liszt Ferenc (BUD)", d: "Se llega al centro con el colectivo 100E, con el 200E más metro o en taxi oficial." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Empresas grandes", d: "Pedí uno por teléfono o app de una empresa conocida. No aceptes ofertas de taxistas en el aeropuerto o las estaciones." }
    ] },
    { icon: "🚲", title: "Bici y a pie", items: [
      { t: "Bicis públicas", d: "Hay un sistema de bicicletas para tramos cortos y ciclovías junto al río." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* 112, 104, 105 y 107: Wikivoyage: Budapest, "Stay safe". */
  emergencies: [
    { n: "112", t: "Emergencias (número único europeo)" },
    { n: "107", t: "Policía" },
    { n: "104", t: "Ambulancia" },
    { n: "105", t: "Bomberos" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas", tone: "warn", items: [
      "Pasa sobre todo en el transporte, en las estaciones y en las zonas muy turísticas.",
      "Llevá la mochila adelante y no dejes el celular sobre la mesa."
    ] },
    { icon: "🎭", title: "Estafas típicas", tone: "warn", items: [
      "En bares y restaurantes de la zona turística, pedí ver la carta con precios antes de sentarte.",
      "No aceptes invitaciones de desconocidos a un bar: las cuentas pueden ser enormes.",
      "Cambiá plata solo en casas de cambio o bancos, nunca en la calle."
    ] },
    { icon: "🌙", title: "De noche", tone: "warn", items: [
      "Es una ciudad bastante segura; igual, evitá caminar sin compañía por parques vacíos y alrededor de las estaciones."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Llevá solo lo del día; el pasaporte, en el alojamiento.",
      "Si te roban, hacé la denuncia en la policía: la vas a necesitar para el seguro.",
      "Viajá con un seguro que cubra atención médica."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Forinto húngaro (HUF)." },
      { t: "Efectivo", d: "Las tarjetas se aceptan en muchos lugares, pero conviene llevar algo de forintos para puestos y mercados." },
      { t: "Propina", d: "Fijate si la cuenta ya incluye el servicio antes de dejar propina." },
      { t: "Cajeros", d: "Usá los de bancos. Si te ofrecen cobrarte en tu moneda, elegí pagar en forintos." }
    ] },
    { icon: "♨️", title: "Cultura de termas", items: [
      { t: "Qué llevar", d: "Malla, ojotas y toalla; algunos baños las alquilan." },
      { t: "Horarios por sexo", d: "En algunos baños turcos hay días para un solo sexo: fijate antes." },
      { t: "Platos de la ciudad", d: "Gulyás, pollo al paprika, lángos, strudel y el rollo dulce kürtőskalács." }
    ] },
    { icon: "🎼", title: "Entradas y reservas", items: [
      { t: "Ópera y conciertos", d: "Comprá en las webs oficiales de cada sala." },
      { t: "Parlamento", d: "La visita guiada se reserva con anticipación en su web oficial." }
    ] },
    { icon: "🌤️", title: "Clima y agua", items: [
      { t: "Verano", d: "Caluroso, con tormentas." },
      { t: "Invierno", d: "Frío y a veces con nieve." },
      { t: "Agua", d: "El agua de la canilla es potable." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V, enchufes tipo C y F." },
      { t: "Se maneja por la derecha", d: "Como en la Argentina." },
      { t: "Idioma", d: "Húngaro. En las zonas turísticas muchos hablan inglés." }
    ] }
  ]
};
