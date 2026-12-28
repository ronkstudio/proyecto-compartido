/* Datos de la ciudad: Lima (tarjeta #318).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-lima.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.lima = {
  id: "lima",
  name: "Lima",
  fullName: "Lima",
  country: "Perú",
  tz: "America/Lima",
  currency: "PEN",
  tagline: "Balcones coloniales, huacas y comida frente al Pacífico",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#c0392b", desc: "Centro histórico, huacas, museos y malecón" },
    { id: "comer", name: "Dónde comer", icon: "🐟", color: "#d1552f", desc: "Cebiche, cocina criolla, chifa, nikkei y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, peñas y clubes" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Caminatas, comida, parapente y mar" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Pachacámac, Caral, Paracas y la costa" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, artesanías, bodegas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Surf, fútbol, bicicleta y parapente" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Fuentes de agua, parques, cines y teatros" }
  ],

  /* Los lugares están en data/lima-lugares.js. */
  places: [],

  /* Barrios (Wikivoyage, leído el 4/12/2026). */
  barrios: [
    { name: "Centro Histórico", vibe: "Plaza Mayor y balcones", desc: "El núcleo colonial: la catedral, el Palacio de Gobierno, conventos y casonas.", stay: "Mucho movimiento de día; de noche conviene andar con atención." },
    { name: "Miraflores", vibe: "Malecón y comida", desc: "El distrito más visitado, sobre los acantilados, con parques, restaurantes y la huaca Pucllana.", stay: "Muy buscado y con bastante vigilancia." },
    { name: "Barranco", vibe: "Bohemia y arte", desc: "Casonas, galerías, bares y el Puente de los Suspiros junto al mar.", stay: "Lindo para caminar y con vida de noche." },
    { name: "San Isidro", vibe: "Verde y elegante", desc: "El bosque de olivos, embajadas, hoteles grandes y buenos restaurantes.", stay: "Tranquilo y de nivel alto." },
    { name: "Pueblo Libre y Jesús María", vibe: "Museos y barrio", desc: "El Museo Larco, el museo de arqueología y la vida de barrio.", stay: "Más tranquilo y económico." },
    { name: "San Borja y Surco", vibe: "Museos y centros comerciales", desc: "Distritos residenciales con el Gran Teatro Nacional y centros comerciales.", stay: "Queda lejos del mar: conviene ir en auto por app." },
    { name: "Callao", vibe: "Puerto e historia", desc: "La fortaleza del Real Felipe, el puerto, La Punta y el aeropuerto.", stay: "Andá de puerta a puerta y con atención." },
    { name: "Fuera de Lima", vibe: "Desierto, mar y ruinas", desc: "Pachacámac, Caral, Paracas, Huacachina y las playas del sur.", stay: "Para visitar en el día o pasar una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Lima en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Plaza Mayor de Lima" },
      { when: "Mediodía", ref: "Convento de San Francisco" },
      { when: "Tarde", ref: "Huaca Pucllana" },
      { when: "Atardecer", ref: "Malecón de Miraflores" },
      { when: "De noche", ref: "Puente de los Suspiros" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Plaza Mayor de Lima" },
      { when: "Día 1 · mediodía", ref: "Barrio Chino de Lima" },
      { when: "Día 1 · tarde", ref: "Parque de la Reserva" },
      { when: "Día 2 · mañana", ref: "Museo Larco" },
      { when: "Día 2 · tarde", ref: "Huaca Pucllana" },
      { when: "Día 2 · atardecer", ref: "Parque del Amor" },
      { when: "Día 3 · mañana", ref: "Pachacámac" },
      { when: "Día 3 · tarde", ref: "Puente de los Suspiros" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Larco" },
      { when: "Mediodía", ref: "Café del Museo Larco" },
      { when: "Tarde", ref: "Museo de Arte de Lima" },
      { when: "De noche", ref: "Larcomar" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Puente de los Suspiros" },
      { when: "De noche", ref: "Isolina" },
      { when: "De noche", ref: "Ayahuasca Bar" },
      { when: "Trasnoche", ref: "La Noche de Barranco" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Sangucheria El Chinito" },
      { when: "Mediodía", ref: "Punto Azul" },
      { when: "De noche", ref: "Isolina" }
    ] },
    { id: "gratis", name: "Lima gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Plaza Mayor de Lima" },
      { when: "Mediodía", ref: "Plaza San Martín" },
      { when: "Tarde", ref: "Parque Kennedy" },
      { when: "Atardecer", ref: "Malecón de Miraflores" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Parque de las Leyendas" },
      { when: "Tarde", ref: "Parque Kennedy" },
      { when: "Atardecer", ref: "Parque de la Reserva" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Lima (llegada, metro, Metropolitano, buses y taxis). Leído el 4/12/2026. */
  subte: [
    { line: "Metro Línea 1", color: "#2f9e44", route: "Tren elevado de sur a norte por el este de la ciudad", useful: "San Borja Sur, La Cultura, Gamarra" },
    { line: "Metropolitano", color: "#c92a2a", route: "Buses rápidos por carril propio entre el norte y Chorrillos", useful: "Estación Central, Javier Prado, Ricardo Palma, Bulevar" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta recargable", d: "El Metropolitano y el metro usan tarjetas que se cargan antes de viajar." },
      { t: "Efectivo chico", d: "En muchos buses chicos se paga en mano: llevá monedas." }
    ] },
    { icon: "🚌", title: "Metropolitano", items: [
      { t: "El más útil para turistas", d: "Une Miraflores, Barranco y San Isidro con el centro por carril propio." },
      { t: "Hora pico", d: "Se llena muchísimo: llevá la mochila adelante." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Línea 1", d: "Es un tren elevado que pasa lejos de las zonas más visitadas." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Jorge Chávez (LIM)", d: "Está en el Callao. Hay un bus a Miraflores, buses AeroDirecto y taxis con mostrador dentro de la terminal." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Apps", d: "Pedí el viaje por una app y revisá la patente antes de subir." },
      { t: "En la calle", d: "Si tomás un taxi sin app, acordá el precio antes de subir y preguntá en qué moneda es." }
    ] },
    { icon: "🚍", title: "Buses de larga distancia", items: [
      { t: "Terminal según la empresa", d: "Cada empresa tiene su terminal: mirá bien desde cuál sale tu bus." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "105", t: "Policía" },
    { n: "106", t: "Ambulancia (SAMU)" },
    { n: "116", t: "Bomberos" },
    { n: "113", t: "Salud: orientación" }
  ],
  safety: [
    { icon: "👜", title: "Robos al paso", tone: "warn", items: [
      "Cuidá el celular, la cámara y la mochila en el centro, los buses y las multitudes.",
      "Evitá mostrar joyas o relojes caros en la calle."
    ] },
    { icon: "✅", title: "Dónde moverse", tone: "ok", items: [
      "Miraflores y San Isidro tienen bastante vigilancia.",
      "Evitá La Victoria y los barrios que no conozcas, sobre todo de noche."
    ] },
    { icon: "💱", title: "Cajeros y cambio", tone: "warn", items: [
      "Usá cajeros dentro de bancos o locales, y mirá que nadie te siga al salir.",
      "Cambiá en bancos o casas de cambio y revisá los billetes."
    ] },
    { icon: "🌊", title: "Sismos y mar", tone: "warn", items: [
      "Perú es zona sísmica: ante un temblor fuerte en la costa, alejate del mar y subí.",
      "El mar es frío y puede tener corrientes: bañate donde haya gente y salvavidas."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Perú", items: [
      { t: "Requisitos según tu pasaporte", d: "Revisá en la web oficial del consulado qué documento o visa necesitás antes de comprar pasajes." },
      { t: "Papel de ingreso", d: "Mirá cuántos días te dieron al entrar y guardá el comprobante si te lo entregan." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Sol peruano (PEN), con el símbolo S/." },
      { t: "Tarjeta y efectivo", d: "Se paga con tarjeta en locales grandes; en mercados y bodegas conviene tener efectivo." },
      { t: "Propina", d: "No es obligatoria; en restaurantes se suele dejar algo si te atendieron bien." }
    ] },
    { icon: "🐟", title: "Comer como local", items: [
      { t: "Cebiche", d: "Pescado fresco marinado en limón: es un clásico del mediodía." },
      { t: "Chifa y nikkei", d: "La cocina china y la japonesa se mezclaron con la peruana." },
      { t: "Bodegas", d: "Las bodegas de barrio venden bebidas, pan y lo básico." }
    ] },
    { icon: "☀️", title: "Clima", items: [
      { t: "Casi no llueve", d: "El verano, de diciembre a marzo, es soleado y caluroso. El resto del año suele estar nublado y húmedo." },
      { t: "Sol fuerte", d: "En verano el sol pega muy fuerte: usá protector." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla castellano." },
      { t: "Tránsito", d: "Se maneja por la derecha y el tránsito es pesado: calculá tiempo de más." }
    ] }
  ]
};
