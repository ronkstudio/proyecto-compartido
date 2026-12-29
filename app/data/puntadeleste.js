/* Datos de la ciudad: Punta del Este (tarjeta #436).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-puntadeleste.md. Sin precios ni horarios exactos.
   Tiene la estructura y la información de "Info". Los lugares están en data/puntadeleste-lugares.js. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.puntadeleste = {
  id: "puntadeleste",
  name: "Punta del Este",
  fullName: "Punta del Este",
  country: "Uruguay",
  tz: "America/Montevideo",
  currency: "UYU",
  tagline: "Playas, puerto y atardeceres en la península del verano",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#1b6fa8", desc: "Playas, puerto, esculturas, museos y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Pescados, parrillas, cafés y mesas frente al mar" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, boliches y casinos" },
    { id: "tours", name: "Tours y experiencias", icon: "⛵", color: "#1f9d8a", desc: "Paseos en barco, lobos marinos y circuitos" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Isla Gorriti, Punta Ballena, José Ignacio y la costa" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y resorts" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Ferias, shoppings, almacenes y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏄", color: "#0b7285", desc: "Surf, golf, vela y deportes de playa" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Casinos, cines, teatros y parques" }
  ],

  /* Los lugares están en data/puntadeleste-lugares.js. */
  places: [],

  /* Barrios (Wikivoyage y OpenStreetMap, leídos el 23/12/2026). */
  barrios: [
    { name: "Península", vibe: "Puerto y centro", desc: "La punta de tierra con el puerto, las calles comerciales, restaurantes, la iglesia y los paseos junto al agua.", stay: "Lo más práctico para ir a pie." },
    { name: "Playa Mansa", vibe: "Agua calma", desc: "La costa del lado del río, de aguas tranquilas, con la rambla, hoteles y la marina.", stay: "Buena para ir con chicos." },
    { name: "Playa Brava", vibe: "Mar abierto y esculturas", desc: "La costa del lado del océano, con olas, surf, La Mano y las paradas numeradas.", stay: "Con viento y oleaje: mirá las banderas." },
    { name: "La Barra y Manantiales", vibe: "Boliches y playas", desc: "Playas, ferias, restaurantes y vida nocturna al este del arroyo Maldonado.", stay: "Conviene moverse en auto." },
    { name: "José Ignacio y la costa", vibe: "Pueblo de pescadores", desc: "El faro, las playas anchas y los restaurantes de moda sobre la costa de Rocha.", stay: "Tranquilo y de nivel alto." },
    { name: "Punta Ballena y Maldonado", vibe: "Casapueblo y ciudad", desc: "Casapueblo, el mirador y la ciudad de Maldonado, con su terminal y su centro histórico.", stay: "Para ir en el día o alojarse más barato." }
  ],

  itineraries: [
    { id: "1-dia", name: "Punta del Este en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Playa Mansa", note: "La costa de agua calma, para empezar tranquilo." },
      { when: "Mañana", ref: "Puerto de Punta del Este", note: "Barcos, yates y el movimiento del puerto." },
      { when: "Tarde", ref: "La Mano", note: "La escultura más conocida, sobre Playa Brava." },
      { when: "Tarde", ref: "Museo Ralli Punta del Este", note: "Arte latinoamericano contemporáneo." },
      { when: "De noche", ref: "La Fonda del Pesca", note: "Una cena en la zona del puerto." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Playa Mansa" },
      { when: "Día 1 · tarde", ref: "La Mano" },
      { when: "Día 1 · noche", ref: "Puerto de Punta del Este", note: "Para ver el movimiento de la tarde." },
      { when: "Día 2 · mañana", ref: "Isla Gorriti", note: "Salida en barco desde el puerto." },
      { when: "Día 2 · tarde", ref: "Museo Ralli Punta del Este" },
      { when: "Día 3 · mañana", ref: "Punta Ballena", note: "Acantilados y miradores." },
      { when: "Día 3 · tarde", ref: "Museo – Taller de Casapueblo", note: "Para ver el atardecer." },
      { when: "Día 3 · noche", ref: "José Ignacio", note: "El pueblo y su faro." }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo – Taller de Casapueblo" },
      { when: "Mediodía", ref: "Punta Shopping" },
      { when: "Tarde", ref: "Museo Ralli Punta del Este" },
      { when: "De noche", ref: "Enjoy Punta del Este Resort & Casino" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Puerto de Punta del Este" },
      { when: "De noche", ref: "Lo de Tere" },
      { when: "De noche", ref: "Capi Bar" },
      { when: "Trasnoche", ref: "Enjoy Punta del Este Resort & Casino" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mediodía", ref: "La Pasiva" },
      { when: "Tarde", ref: "Freddo Puerto" },
      { when: "De noche", ref: "El Tonel" }
    ] },
    { id: "gratis", name: "Punta del Este gratis", icon: "💸", desc: "Playas, miradores y paseos sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Playa Mansa" },
      { when: "Mañana", ref: "Puerto de Punta del Este" },
      { when: "Tarde", ref: "La Mano" },
      { when: "Tarde", ref: "Faro de Punta del Este", note: "Con vista al mar." },
      { when: "Tarde", ref: "Mirador Punta Ballena", note: "Para ver el atardecer." }
    ] },
    { id: "chicos-lluvia", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes para chicos y para los días de mal tiempo.", steps: [
      { when: "Mañana", ref: "Playa Mansa", note: "Agua calma para los chicos, si el día acompaña." },
      { when: "Mañana", ref: "Museo del Mar", note: "Aves y objetos del mar." },
      { when: "Tarde", ref: "Museo Ralli Punta del Este", note: "Un plan bajo techo." },
      { when: "Tarde", ref: "Cine Punta Shopping", note: "Para un día de lluvia." },
      { when: "Tarde", ref: "Parque Cnel. Mancebo", note: "Para que los chicos corran." }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Punta del Este (llegar y desplazarse). Leído el 23/12/2026. */
  subte: [
    { line: "Aeropuerto y terminal", color: "#1a7f8e", route: "Aeropuerto, terminal de buses y Península", useful: "Aeropuerto Laguna del Sauce, terminal de buses, Península" }
  ],
  transport: [
    { icon: "🚌", title: "Ómnibus de la ciudad", items: [
      { t: "El transporte local", d: "No hay metro: la ciudad y los balnearios se unen con ómnibus locales." },
      { t: "Antes de salir", d: "Los recorridos hacia La Barra y José Ignacio no son muy frecuentes: mirá la web de la empresa antes de ir." },
      { t: "La península a pie", d: "El borde de la península se recorre caminando." }
    ] },
    { icon: "🚍", title: "Llegar en bus", items: [
      { t: "Desde Montevideo", d: "Hay buses seguidos desde la terminal Tres Cruces; el viaje dura un par de horas." },
      { t: "Terminal de Punta del Este", d: "Cuando comprás el pasaje, fijate que baje en Punta del Este y no en la terminal de Maldonado, que queda unos kilómetros al norte." },
      { t: "Pasajes online", d: "Se compran por internet en la web de venta de pasajes de las empresas." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Laguna del Sauce (PDP)", d: "Está unos 20 kilómetros al oeste de la península. En temporada alta hay vuelos desde Buenos Aires y otras ciudades; fuera de temporada son pocos." },
      { t: "Montevideo (MVD)", d: "Tiene más vuelos y suele ser más barato; desde ahí se sigue en bus." }
    ] },
    { icon: "⛴️", title: "Desde Buenos Aires", items: [
      { t: "Barco y bus", d: "Se cruza el Río de la Plata hasta Colonia o Montevideo y se sigue por tierra." },
      { t: "En auto", d: "Con el cruce en barco son unas cuatro horas desde Colonia; por tierra desde Buenos Aires, mucho más y con demoras en la frontera en verano." }
    ] },
    { icon: "🚕", title: "Taxis, motos y auto", items: [
      { t: "Taxi", d: "Suele pedirse por teléfono y sale caro comparado con el resto de Uruguay." },
      { t: "Alquiler de auto", d: "Es lo mejor para recorrer La Barra, José Ignacio y Punta Ballena." },
      { t: "Motos", d: "Se alquilan scooters en varios locales." }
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
      "Es una ciudad bastante segura, pero en verano hay mucha gente: cuidá el celular y la billetera en la playa.",
      "No dejes nada a la vista en el auto."
    ] },
    { icon: "🌊", title: "Mar y corrientes", tone: "warn", items: [
      "En la Brava hay olas y corrientes fuertes: bañate donde haya guardavidas y mirá las banderas.",
      "La Mansa es más calma, pero igual conviene no alejarse de la orilla."
    ] },
    { icon: "🌃", title: "De noche", tone: "warn", items: [
      "Los boliches quedan lejos unos de otros: organizá cómo volver antes de salir.",
      "No manejes si tomaste: en Uruguay no se permite nada de alcohol al volante."
    ] },
    { icon: "✅", title: "Temporada baja", tone: "ok", items: [
      "Fuera del verano muchos locales cierran y la ciudad queda casi vacía: confirmá que el lugar abra antes de ir.",
      "Es tranquila, pero las calles desiertas de noche piden precaución."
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
      { t: "Dólares y pesos argentinos", d: "En temporada muchos comercios aceptan dólares o pesos argentinos, pero el cambio suele convenir menos." },
      { t: "Cubierto y propina", d: "Muchos restaurantes cobran cubierto; la propina se deja aparte si te atendieron bien." }
    ] },
    { icon: "🐟", title: "Comer como local", items: [
      { t: "Pescados y mariscos", d: "Es la especialidad del puerto." },
      { t: "Parrilla", d: "La carne asada es el gran clásico de Uruguay." },
      { t: "Chivito", d: "El sándwich uruguayo de carne, que también se sirve al plato." },
      { t: "Dulce de leche", d: "Está en casi todos los postres." }
    ] },
    { icon: "☀️", title: "Clima y temporada", items: [
      { t: "Las estaciones al revés", d: "El verano va de diciembre a marzo y es la temporada alta: playa, boliches y mucha gente." },
      { t: "Fuera de temporada", d: "En invierno la ciudad queda casi desierta y muchos lugares cierran." },
      { t: "Viento", d: "Del lado de la Brava sopla fuerte: llevá abrigo aun con sol." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla castellano." },
      { t: "Alcohol al volante", d: "No se puede manejar con nada de alcohol en sangre." },
      { t: "Tabaco", d: "No se fuma en lugares públicos cerrados." }
    ] }
  ]
};
