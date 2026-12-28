/* Datos de la ciudad: Montevideo (tarjeta #324).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-montevideo.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.montevideo = {
  id: "montevideo",
  name: "Montevideo",
  fullName: "Montevideo",
  country: "Uruguay",
  tz: "America/Montevideo",
  currency: "UYU",
  tagline: "Rambla, mate, candombe y parrilla junto al río",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#c0392b", desc: "Ciudad Vieja, la rambla, museos y parques" },
    { id: "comer", name: "Dónde comer", icon: "🥩", color: "#d1552f", desc: "Parrillas, chivitos, pizza, pastas y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, tango, candombe y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Caminatas, bodegas, bici y río" },
    { id: "escapadas", name: "Excursiones", icon: "⛵", color: "#3a9a3f", desc: "Colonia, Punta del Este, Piriápolis y la costa" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Ferias, mercados, cueros, almacenes y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, rambla, golf y vela" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatros, cines, parques y juegos" }
  ],

  /* Los lugares están en data/montevideo-lugares.js. */
  places: [],

  /* Barrios (Wikivoyage, leído el 4/12/2026). */
  barrios: [
    { name: "Ciudad Vieja", vibe: "Casco antiguo y puerto", desc: "El centro histórico: peatonal Sarandí, plazas, museos y el Mercado del Puerto.", stay: "Muy lindo de día; de noche conviene quedarse en las calles con movimiento." },
    { name: "Centro y Cordón", vibe: "18 de Julio", desc: "La avenida principal, con comercios, teatros, galerías y la feria de Tristán Narvaja.", stay: "Práctico y bien conectado." },
    { name: "Parque Rodó y Punta Carretas", vibe: "Verde y rambla", desc: "El parque, el museo de artes visuales, el faro y muchos lugares para comer.", stay: "De las zonas más tranquilas y buscadas." },
    { name: "Pocitos y Buceo", vibe: "Playa y barrio", desc: "La playa de Pocitos, la rambla, el puerto del Buceo y torres con vista al río.", stay: "Muy buscado para alojarse." },
    { name: "Carrasco y Malvín", vibe: "Residencial junto al río", desc: "Casas con jardines, playas amplias y restaurantes, camino al aeropuerto.", stay: "Tranquilo y de nivel alto, lejos del centro." },
    { name: "Prado y norte", vibe: "Parques y casonas", desc: "El parque del Prado, el Museo Blanes, el Palacio Legislativo y el Mercado Agrícola.", stay: "Mejor de día." },
    { name: "Fuera de Montevideo", vibe: "Costa, campo y viñedos", desc: "Colonia del Sacramento, Punta del Este, Piriápolis y las bodegas.", stay: "Para ir en el día o pasar una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Montevideo en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Plaza Independencia" },
      { when: "Mediodía", ref: "Mercado del Puerto" },
      { when: "Tarde", ref: "Teatro Solís" },
      { when: "Atardecer", ref: "Rambla de Montevideo" },
      { when: "De noche", ref: "Baar Fun Fun" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Plaza Independencia" },
      { when: "Día 1 · mediodía", ref: "Mercado del Puerto" },
      { when: "Día 1 · tarde", ref: "Museo Torres García" },
      { when: "Día 2 · mañana", ref: "Palacio Legislativo" },
      { when: "Día 2 · tarde", ref: "Estadio Centenario" },
      { when: "Día 2 · atardecer", ref: "Playa de Pocitos" },
      { when: "Día 3 · mañana", ref: "Parque Rodó" },
      { when: "Día 3 · tarde", ref: "Faro de Punta Carretas" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Torres García" },
      { when: "Mañana", ref: "Museo del Carnaval" },
      { when: "Mediodía", ref: "Mercado del Puerto" },
      { when: "Tarde", ref: "Visita guiada al Teatro Solís" },
      { when: "De noche", ref: "Montevideo Shopping" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Plaza Independencia" },
      { when: "De noche", ref: "Es Mercat" },
      { when: "De noche", ref: "Baar Fun Fun" },
      { when: "Trasnoche", ref: "Shannon Irish Pub" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café Brasilero" },
      { when: "Mediodía", ref: "Mercado del Puerto" },
      { when: "Tarde", ref: "Oro del Rhin" },
      { when: "De noche", ref: "La Pasiva" }
    ] },
    { id: "gratis", name: "Montevideo gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Plaza Independencia" },
      { when: "Mediodía", ref: "Puerta de la Ciudadela" },
      { when: "Tarde", ref: "Parque Rodó" },
      { when: "Atardecer", ref: "Rambla de Montevideo" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Parque Rodó" },
      { when: "Tarde", ref: "Museo del Carnaval" },
      { when: "Atardecer", ref: "Playa de Pocitos" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Montevideo (llegada, ómnibus, taxis, ferry). Leído el 4/12/2026. */
  subte: [
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta STM", d: "La tarjeta del transporte es gratuita y abarata el viaje; se puede sacar en locales de pago como los de la terminal Tres Cruces." },
      { t: "Efectivo", d: "También se paga al subir; llevá billetes chicos." }
    ] },
    { icon: "🚌", title: "Ómnibus", items: [
      { t: "El transporte de la ciudad", d: "No hay metro: se viaja en ómnibus. Se sube por adelante." },
      { t: "Las paradas", d: "Muchas no muestran el recorrido: mirá una app antes de salir." },
      { t: "1 de enero y 1 de mayo", d: "Ese día casi no hay ómnibus ni taxis: organizate antes." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Carrasco (MVD)", d: "Hay ómnibus urbanos e interurbanos hasta la ciudad, taxis y traslados." }
    ] },
    { icon: "⛴️", title: "Desde Buenos Aires", items: [
      { t: "Barco directo", d: "Buquebús une las dos ciudades cruzando el Río de la Plata." },
      { t: "Por Colonia", d: "Otra opción es el barco hasta Colonia y seguir en bus." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Apps", d: "Hay apps de autos con chofer; revisá la matrícula antes de subir." },
      { t: "Taxi", d: "Usan taxímetro: mirá que esté encendido." }
    ] },
    { icon: "🚍", title: "Buses de larga distancia", items: [
      { t: "Terminal Tres Cruces", d: "De ahí salen los buses al interior y a los países vecinos." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Emergencias" },
    { n: "105", t: "Ambulancia (SAME)" },
    { n: "106", t: "Emergencias en la costa" },
    { n: "1701", t: "Emergencias en el mar" }
  ],
  safety: [
    { icon: "👜", title: "Robos al paso", tone: "warn", items: [
      "Cuidá la mochila y el celular en el centro y en los ómnibus.",
      "No dejes nada a la vista en el auto: pueden romper el vidrio."
    ] },
    { icon: "🌃", title: "De noche", tone: "warn", items: [
      "En la Ciudad Vieja, fuera de las peatonales, conviene no andar a pie de noche.",
      "Evitá la zona del puerto y las playas desiertas cuando oscurece."
    ] },
    { icon: "✅", title: "Dónde moverse", tone: "ok", items: [
      "Pocitos, Punta Carretas, Parque Rodó y Buceo están entre las zonas más tranquilas.",
      "Los barrios de la periferia que no conozcas, mejor dejarlos."
    ] },
    { icon: "🌊", title: "Rambla, río y calle", tone: "warn", items: [
      "En la rambla los autos van rápido: cruzá por los semáforos y las cebras.",
      "Bañate en las playas habilitadas y con guardavidas, y mirá las banderas."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Uruguay", items: [
      { t: "Requisitos según tu pasaporte", d: "Revisá en la web oficial del consulado qué documento o visa necesitás antes de comprar pasajes." },
      { t: "Países vecinos", d: "Muchos viajeros de la región entran con su documento: confirmalo antes." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso uruguayo (UYU)." },
      { t: "Dólares y reales", d: "Muchos comercios aceptan dólares o reales, pero el cambio suele convenir menos." },
      { t: "Cambio", d: "En el aeropuerto el cambio rinde menos que en las casas de cambio del centro." },
      { t: "Cubierto y propina", d: "Muchos restaurantes cobran cubierto; la propina se deja aparte si te atendieron bien." }
    ] },
    { icon: "🥩", title: "Comer como local", items: [
      { t: "Chivito", d: "El sándwich uruguayo de carne, que también se sirve al plato." },
      { t: "Parrilla", d: "La carne asada es el gran clásico." },
      { t: "Pizza y fainá", d: "La pizza se come con fainá, hecha de harina de garbanzo." },
      { t: "Dulce de leche", d: "Está en casi todos los postres." }
    ] },
    { icon: "☀️", title: "Clima", items: [
      { t: "Las estaciones al revés", d: "El verano va de diciembre a marzo y es la mejor época de playa." },
      { t: "Viento", d: "En la rambla sopla fuerte: llevá abrigo aun con sol." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla castellano." },
      { t: "Alcohol al volante", d: "No se puede manejar con nada de alcohol en sangre." },
      { t: "Tabaco", d: "No se fuma en lugares públicos cerrados." }
    ] }
  ]
};
