/* Datos de la ciudad: Hong Kong (tarjeta #296).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-hongkong.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.hongkong = {
  id: "hongkong",
  name: "Hong Kong",
  fullName: "Hong Kong",
  country: "China",
  tz: "Asia/Hong_Kong",
  currency: "HKD",
  tagline: "Rascacielos, montañas, barcos y dim sum a un paso del mar",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏙️", color: "#c0392b", desc: "Miradores, templos, museos, barrios y parques" },
    { id: "comer", name: "Dónde comer", icon: "🥟", color: "#d1552f", desc: "Dim sum, fideos, cocina cantonesa y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, música en vivo y puestos callejeros" },
    { id: "tours", name: "Tours y experiencias", icon: "⛵", color: "#1f9d8a", desc: "Barcos, tranvías y recorridos" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Islas, playas, pueblos y ciudades cercanas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, centros comerciales, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🥾", color: "#0b7285", desc: "Senderos, playas, piletas y golf" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Parques, carreras, cines y espectáculos" }
  ],

  /* Los lugares están en data/hongkong-lugares.js. */
  places: [],

  barrios: [
    { name: "Central y Sheung Wan", vibe: "El centro de negocios y las calles empinadas", desc: "Rascacielos, templos, mercados y bares, con la subida al Pico.", stay: "Muy bien conectado; hoteles de precio medio y alto." },
    { name: "Wan Chai y Causeway Bay", vibe: "Compras, comida y vida de noche", desc: "Calles llenas de gente, centros comerciales, tranvías y el puerto.", stay: "Buena base, con muchas opciones." },
    { name: "Tsim Sha Tsui", vibe: "La mejor vista del puerto", desc: "El paseo junto al agua, museos, tiendas y el Star Ferry.", stay: "Muy cómodo para un primer viaje." },
    { name: "Mong Kok y Yau Ma Tei", vibe: "Mercados y carteles", desc: "Calles muy densas con ferias, puestos y comida barata.", stay: "Hostels y hoteles más económicos." },
    { name: "Kowloon", vibe: "Barrios con historia y templos", desc: "Templos, jardines, el distrito cultural de West Kowloon y Sham Shui Po.", stay: "Más tranquilo, con buen metro." },
    { name: "Sur de la isla", vibe: "Playas y puertos", desc: "Stanley, Repulse Bay, Aberdeen y senderos con vista al mar.", stay: "Para días de playa." },
    { name: "Lantau y las islas", vibe: "Naturaleza, templos e islas", desc: "El gran Buda, el teleférico, pueblos de pescadores e islas.", stay: "Para ir en el día o dormir en calma." },
    { name: "Nuevos Territorios", vibe: "Pueblos, montañas y costa", desc: "Aldeas amuralladas, humedales, el geoparque y playas.", stay: "Lejos del centro." },
    { name: "Fuera de Hong Kong", vibe: "Excursiones cruzando la frontera", desc: "Macao y ciudades vecinas, con trámites de entrada propios.", stay: "Revisá antes qué documentos necesitás." }
  ],

  itineraries: [
    { id: "1-dia", name: "Hong Kong en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Man Mo Temple" },
      { when: "Mediodía", ref: "Tai Kwun" },
      { when: "Tarde", ref: "Peak Tram" },
      { when: "Atardecer", ref: "Victoria Peak" },
      { when: "De noche", ref: "Victoria Harbour" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Man Mo Temple" },
      { when: "Día 1 · tarde", ref: "Victoria Peak" },
      { when: "Día 1 · noche", ref: "Lan Kwai Fong" },
      { when: "Día 2 · mañana", ref: "Tian Tan Buddha" },
      { when: "Día 2 · tarde", ref: "Tai O" },
      { when: "Día 3 · mañana", ref: "Wong Tai Sin Temple" },
      { when: "Día 3 · tarde", ref: "Chi Lin Nunnery" },
      { when: "Día 3 · noche", ref: "Temple Street Night Market" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Hong Kong Museum of History" },
      { when: "Mediodía", ref: "Australia Dairy Company" },
      { when: "Tarde", ref: "Hong Kong Palace Museum" },
      { when: "Tarde", ref: "M+" },
      { when: "De noche", ref: "Hong Kong Cultural Centre" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Victoria Peak" },
      { when: "De noche", ref: "Yung Kee" },
      { when: "De noche", ref: "Lan Kwai Fong" },
      { when: "Trasnoche", ref: "Peel Fresco" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Lan Fong Yuen" },
      { when: "Mediodía", ref: "Luk Yu Tea House" },
      { when: "Tarde", ref: "Mak's Noodle" },
      { when: "De noche", ref: "Yung Kee" }
    ] },
    { id: "gratis", name: "Hong Kong gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Hong Kong Park" },
      { when: "Mediodía", ref: "Man Mo Temple" },
      { when: "Tarde", ref: "Avenue of Stars" },
      { when: "De noche", ref: "Temple Street Night Market" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Ocean Park" },
      { when: "Tarde", ref: "Hong Kong Space Museum" },
      { when: "De noche", ref: "Avenue of Stars" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Hong Kong (leído el 3/12/2026). */
  subte: [
    { line: "Línea de la isla", color: "#0075c2", route: "Por la costa norte de la isla de Hong Kong", useful: "Central, Wan Chai, Causeway Bay" },
    { line: "Línea Tsuen Wan", color: "#e2231a", route: "De Central a Kowloon y Tsuen Wan por Nathan Road", useful: "Tsim Sha Tsui, Mong Kok, Sham Shui Po" },
    { line: "Línea Tung Chung", color: "#f7943e", route: "Hacia Lantau", useful: "Kowloon, Sunny Bay, Tung Chung" },
    { line: "Línea East Rail", color: "#53b7e8", route: "Hacia los Nuevos Territorios y la frontera", useful: "Admiralty, Sha Tin, Lo Wu" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta Octopus", d: "Tarjeta recargable para metro, tranvía, colectivos y ferris, y también para kioscos y supermercados. Hay una versión para turistas en el aeropuerto." },
      { t: "Tarjeta bancaria sin contacto", d: "En los molinetes del metro también se puede apoyar una tarjeta de crédito sin contacto." }
    ] },
    { icon: "🚇", title: "Metro (MTR)", items: [
      { t: "Rápido y claro", d: "Los carteles están en chino e inglés. El precio depende de la distancia." },
      { t: "Reglas", d: "No se come ni se toma en las estaciones ni en los trenes. En las escaleras mecánicas, quedate a la derecha." }
    ] },
    { icon: "🚋", title: "Tranvía y ferris", items: [
      { t: "Tranvía de dos pisos", d: "Recorre la costa norte de la isla; se sube por atrás y se paga al bajar." },
      { t: "Star Ferry", d: "Cruza el puerto entre Central, Wan Chai y Tsim Sha Tsui: es un paseo en sí mismo." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Hong Kong (HKG)", d: "Está en Lantau. El tren Airport Express es la forma más rápida y cómoda de llegar al centro; también hay colectivos y taxis." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Tres colores", d: "Rojos en la ciudad, verdes en los Nuevos Territorios y azules en Lantau. Ante la duda, tomá uno rojo." },
      { t: "Dirección en chino", d: "Llevá la dirección escrita en chino: muchos choferes hablan poco inglés." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Escaleras mecánicas de Central", d: "Un sistema de escaleras y pasarelas ayuda a subir las calles empinadas." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* 999 y teléfonos: police.gov.hk, adcc.gov.hk y 1823.gov.hk (3/12/2026). */
  emergencies: [
    { n: "999", t: "Emergencias: policía, bomberos y ambulancia" },
    { n: "2527 7177", t: "Policía: consultas que no son urgencias" },
    { n: "18222", t: "Línea contra estafas" },
    { n: "1823", t: "Consultas sobre servicios del gobierno" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad segura", tone: "ok", items: [
      "El delito violento es poco común, y mucha gente camina sola de noche.",
      "Igual hay carteristas en lugares llenos, sobre todo en el transporte en hora pico."
    ] },
    { icon: "🎣", title: "Estafas", tone: "warn", items: [
      "Desconfiá de llamadas o mensajes que piden plata o datos.",
      "Preguntá el precio antes de comprar en puestos y antes de pedir pescado."
    ] },
    { icon: "🌀", title: "Tifones y lluvias", tone: "warn", items: [
      "Los tifones suelen llegar entre mayo y noviembre. Las señales 8, 9 y 10 paran casi todo.",
      "Con aviso de lluvia roja o negra, quedate bajo techo."
    ] },
    { icon: "🥾", title: "Calor y senderos", tone: "warn", items: [
      "En verano el calor y la humedad son fuertes: llevá agua y no salgas a caminar al mediodía.",
      "En zonas sin señal, el 112 también comunica con emergencias cuando hay alguna red disponible."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Hong Kong", items: [
      { t: "Visa según tu pasaporte", d: "Muchos países entran sin visa. Revisá tu caso en la web oficial de Inmigración antes de comprar pasajes." },
      { t: "China continental y Macao", d: "Tienen sus propios requisitos de entrada: una visa de Hong Kong no sirve para la China continental." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dólar de Hong Kong (HKD)." },
      { t: "Efectivo", d: "Muchos comercios chicos aceptan solo efectivo; los cajeros se encuentran en todos lados." },
      { t: "Propina", d: "No es costumbre. En restaurantes de precio medio y alto suele venir un cargo por servicio en la cuenta." }
    ] },
    { icon: "🥢", title: "Comer como local", items: [
      { t: "Mesas compartidas", d: "En casas de comida chicas es normal compartir la mesa." },
      { t: "Cha chaan teng", d: "Son cafés populares de comida local, rápidos y concurridos." }
    ] },
    { icon: "☀️", title: "Clima y agua", items: [
      { t: "Verano húmedo", d: "Los veranos son muy calurosos y con mucha lluvia; el invierno es suave." },
      { t: "Agua", d: "La oficial es potable, pero en edificios viejos la cañería puede estar mal: mucha gente la hierve o compra agua." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Enchufes", d: "De tres patas planas, tipo G, con 220 voltios." },
      { t: "Se maneja por la izquierda", d: "Al cruzar, mirá primero a la derecha." },
      { t: "Idioma", d: "Se habla cantonés, y el inglés está muy presente en carteles." }
    ] }
  ]
};
