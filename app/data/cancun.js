/* Datos de la ciudad: Cancún (tarjeta #378).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-cancun.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.cancun = {
  id: "cancun",
  name: "Cancún",
  fullName: "Cancún",
  country: "México",
  tz: "America/Cancun",
  currency: "MXN",
  tagline: "Mar turquesa, ruinas mayas, cenotes e islas",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#00838f", desc: "Ruinas, museos, playas y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🌮", color: "#d1552f", desc: "Tacos, mariscos, cocina mexicana y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Discotecas, bares y calles para salir" },
    { id: "tours", name: "Tours y experiencias", icon: "🤿", color: "#1f9d8a", desc: "Barcos, buceo y recorridos" },
    { id: "escapadas", name: "Excursiones", icon: "⛴️", color: "#3a9a3f", desc: "Islas, pueblos, ruinas y parques" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y resorts" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, centros comerciales, tienditas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏊", color: "#0b7285", desc: "Playas, cenotes, buceo, pesca y golf" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Parques, spas, cines y espectáculos" }
  ],

  /* Los lugares están en data/cancun-lugares.js. */
  places: [],

  barrios: [
    { name: "Zona Hotelera", vibe: "Playa, resorts y fiesta", desc: "Una franja larga de arena entre el mar y la laguna, sobre el Boulevard Kukulcán.", stay: "Para estar frente al mar; es la zona más cara." },
    { name: "Centro", vibe: "La ciudad de todos los días", desc: "Mercados, plazas, taquerías y la terminal de buses.", stay: "Más barato, sin playa a pie." },
    { name: "Isla Mujeres", vibe: "Isla tranquila", desc: "Playas calmas y calles de pueblo, a un viaje corto en ferry.", stay: "Para descansar lejos del ruido." },
    { name: "Puerto Morelos", vibe: "Pueblo de pescadores", desc: "Plaza frente al mar y un arrecife protegido, al sur del aeropuerto.", stay: "Tranquilo y relajado." },
    { name: "Fuera de Cancún", vibe: "Playa del Carmen, Cozumel, Tulum y excursiones", desc: "Las localidades del sur, las ruinas del interior y otras islas.", stay: "Para visitar en el día o con algunas noches." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/cancun-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Cancún en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Zona Arqueológica El Rey" },
      { when: "Mediodía", ref: "Playa Delfines" },
      { when: "Tarde", ref: "Museo Maya de Cancún y San Miguelito" },
      { when: "Atardecer", ref: "Lorenzillo's" },
      { when: "De noche", ref: "Coco Bongo" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Tres días de playa, ruinas mayas e isla.", steps: [
      { when: "Día 1 · mañana", ref: "Playa Delfines" },
      { when: "Día 1 · tarde", ref: "Museo Maya de Cancún y San Miguelito" },
      { when: "Día 1 · noche", ref: "Parque de las Palapas" },
      { when: "Día 2", ref: "Chichén Itzá" },
      { when: "Día 3 · mañana", ref: "Isla Mujeres" },
      { when: "Día 3 · tarde", ref: "Hacienda Mundaca" },
      { when: "Día 3 · noche", ref: "La Habichuela" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Maya de Cancún y San Miguelito" },
      { when: "Mediodía", ref: "La Isla Shopping Village" },
      { when: "Tarde", ref: "Acuario interactivo de Cancún" },
      { when: "De noche", ref: "Coco Bongo" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Faro de Punta Cancún" },
      { when: "De noche", ref: "Lorenzillo's" },
      { when: "De noche", ref: "Señor Frog's" },
      { when: "Trasnoche", ref: "Coco Bongo" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café Trova El Pabilo" },
      { when: "Mediodía", ref: "La Habichuela" },
      { when: "De noche", ref: "Puestos del Parque de las Palapas" }
    ] },
    { id: "gratis", name: "Cancún gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Playa Delfines" },
      { when: "Mediodía", ref: "Mercado 28" },
      { when: "Tarde", ref: "Faro de Punta Cancún" },
      { when: "De noche", ref: "Parque de las Palapas" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Acuario interactivo de Cancún" },
      { when: "Mediodía", ref: "La Isla Shopping Village" },
      { when: "Tarde", ref: "Ventura Park" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Cancún (leído el 5 y 6/12/2026). */
  subte: [
    { line: "Ferry", color: "#00838f", route: "Muelles de los ferries entre Cancún e Isla Mujeres", useful: "Puerto Juárez, Playa Tortugas, Playa Caracol" }
  ],
  transport: [
    { icon: "🚌", title: "Colectivos (R1 y R2)", items: [
      { t: "Por la Zona Hotelera", d: "Las rutas R1 y R2 recorren el Boulevard Kukulcán y pasan muy seguido; en el centro toman caminos distintos." },
      { t: "Cómo bajar", d: "Tocá el timbre con tiempo o avisale al chofer: puede frenar recién en la próxima parada." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Sin taxímetro", d: "Los taxis cobran por zonas: preguntá el valor antes de subir y llevá cambio." },
      { t: "Apps", d: "Uber y DiDi funcionan en la ciudad. Los precios cambian según la hora." }
    ] },
    { icon: "🚍", title: "Buses a otras ciudades", items: [
      { t: "Terminal ADO", d: "En el centro salen buses a Playa del Carmen, Tulum, Valladolid, Mérida y más." },
      { t: "Tren Maya", d: "El tren conecta con varias ciudades de la península; tiene una estación en el aeropuerto." }
    ] },
    { icon: "⛴️", title: "Ferries a las islas", items: [
      { t: "Isla Mujeres", d: "Salen ferries desde Puerto Juárez y desde muelles de la Zona Hotelera." },
      { t: "Cozumel", d: "El ferry sale desde Playa del Carmen." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Cancún (CUN)", d: "Los taxis del aeropuerto suelen ser caros: mirá el bus ADO o un traslado reservado." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* 911 y 078: web oficial de turismo de México. 089: denuncia anónima. Hospiten: teléfono de OpenStreetMap. */
  emergencies: [
    { n: "911", t: "Emergencias: policía, bomberos y ambulancia" },
    { n: "078", t: "Asistencia al turista" },
    { n: "089", t: "Denuncia anónima (no es para urgencias)" },
    { n: "+52 998 881 3700", t: "Hospiten Cancún (hospital privado)" }
  ],
  safety: [
    { icon: "🌊", title: "El mar", tone: "warn", items: [
      "Mirá las banderas de la playa antes de meterte: puede haber corrientes fuertes.",
      "No te metas al mar si tomaste alcohol."
    ] },
    { icon: "☀️", title: "Sol y calor", tone: "warn", items: [
      "El sol es muy fuerte: usá protector, gorro y tomá agua.",
      "En cenotes y arrecifes puede haber reglas sobre qué protector se permite."
    ] },
    { icon: "🏧", title: "Dinero y cajeros", tone: "warn", items: [
      "Usá cajeros dentro de bancos o centros comerciales y tapá el teclado al marcar la clave.",
      "Desconfiá de las ofertas callejeras de tiempo compartido y tours demasiado baratos."
    ] },
    { icon: "🌀", title: "Ciclones", tone: "ok", items: [
      "En la temporada de ciclones, mirá el pronóstico y seguí las indicaciones de tu alojamiento.",
      "Un seguro de viaje que cubra cancelaciones da tranquilidad."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a México", items: [
      { t: "Visa o permiso según tu pasaporte", d: "Algunos países entran sin visa, otros pueden usar una autorización electrónica y el resto necesita visa. Revisá tu caso en la web oficial antes de comprar pasajes." },
      { t: "Webs falsas", d: "Usá solo la web oficial del gobierno para trámites." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso mexicano (MXN), con el símbolo $. En zonas turísticas muchos precios también aparecen en dólares: mirá en qué moneda te cobran." },
      { t: "Efectivo", d: "En puestos, mercados y colectivos conviene tener billetes chicos." },
      { t: "Propina", d: "En restaurantes se acostumbra dejar propina: mirá si ya viene incluida en la cuenta." }
    ] },
    { icon: "🌮", title: "Comer como local", items: [
      { t: "Picante", d: "Preguntá si la salsa pica antes de ponerla." },
      { t: "Tienditas", d: "Las tiendas de conveniencia y las tienditas venden agua, botanas y lo básico." },
      { t: "Agua", d: "Tomá agua embotellada o filtrada." }
    ] },
    { icon: "🌴", title: "Clima", items: [
      { t: "Calor todo el año", d: "Es un clima tropical, caluroso y húmedo, con chaparrones que llegan y se van rápido." },
      { t: "Temporada alta", d: "De diciembre a abril hay más gente y los alojamientos suben." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla castellano; en zonas turísticas también mucho inglés." },
      { t: "Hora", d: "Cancún tiene una hora más que Yucatán (Chichén Itzá y Valladolid): confirmá al armar excursiones." }
    ] }
  ]
};
