/* Datos complementarios de Córdoba (tarjeta #492): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.cordoba = {
  tz: "America/Argentina/Cordoba",

  /* Pasaporte de Córdoba: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛪", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "jesuitas", icon: "🏛️", name: "Legado jesuita", desc: "3 lugares de la Manzana Jesuítica y las iglesias", n: 3, sub: "Manzana Jesuítica e iglesias" },
    { id: "plazas", icon: "🌳", name: "Plazas y parques", desc: "2 plazas, parques o paseos", n: 2, sub: "Plazas, parques y paseos" },
    { id: "lomito", icon: "🥪", name: "Lomito cordobés", desc: "2 lomiterías, milanesas o parrillas", n: 2, sub: "Lomitos, milanesas y parrillas" },
    { id: "museos", icon: "🖼️", name: "Museos de la Docta", desc: "3 museos", n: 3, sub: "Museos y cultura" },
    { id: "bares", icon: "🍻", name: "Noche cordobesa", desc: "Un bar o un boliche", n: 1, cat: "noche" },
    { id: "estancias", icon: "⛪", name: "Estancias jesuíticas", desc: "Una estancia fuera de la ciudad", n: 1, sub: "Estancias jesuíticas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇦🇷", name: "Cordobés honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["manzana-jesuitica", "catedral-de-cordoba", "iglesia-de-la-compania-de-jesus", "cabildo-de-cordoba",
      "paseo-del-buen-pastor", "parque-sarmiento", "estancia-jesuitica-de-alta-gracia", "mercado-norte",
      "museo-superior-de-bellas-artes-evita-palacio-ferreyra", "feria-de-guemes"],
    1: []
  },
  awards: {
  },

  /* Dietas: sin fuente, no se marca ninguna. */
  diet: {
  },
  dietFull: [],

  /* Días que abren o cierran (0 = domingo … 6 = sábado): sin fuente leída, no se marca ninguno. */
  only: {
  },
  closed: {
  },

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Documento o pasaporte vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Ropa liviana en verano; en invierno, abrigo para las noches frías",
      "Protector solar, lentes de sol y calzado cómodo para caminar",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Comprar la tarjeta del colectivo en un kiosco adherido",
      "Llevar efectivo en pesos para ferias, kioscos y comercios chicos",
      "Reservar las excursiones a las sierras y a las estancias",
      "Mirar el pronóstico: en verano hay tormentas fuertes por la tarde",
      "Para volver de noche, pedir un remís o un auto por aplicación"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Manzana Jesuítica e iglesias", icon: "⛪", filter: { cat: "ver", sub: "Manzana Jesuítica e iglesias" }, cover: "manzana-jesuitica" },
    { name: "Clásicos de Córdoba", icon: "🏛️", filter: { q: "imperdible" }, cover: "catedral-de-cordoba" },
    { name: "Córdoba gratis", icon: "💸", filter: { prices: [0] }, cover: "plaza-san-martin" },
    { name: "Plazas y parques", icon: "🌳", filter: { cat: "ver", sub: "Plazas, parques y paseos" }, cover: "parque-sarmiento" },
    { name: "Estancias y sierras", icon: "⛰️", filter: { cat: "escapadas" }, cover: "estancia-jesuitica-de-alta-gracia" },
    { name: "Lomitos y parrillas", icon: "🥪", filter: { cat: "comer", sub: "Lomitos, milanesas y parrillas" }, cover: "lomo-club" },
    { name: "Museos y teatros", icon: "🖼️", filter: { cat: "ocio" }, cover: "museo-historico-provincial-marques-de-sobremonte" },
    { name: "Noche en Córdoba", icon: "🍻", filter: { cat: "noche" }, cover: "rooftop-guemes" },
    { name: "Mercados y ferias", icon: "🛍️", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "mercado-norte" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro y Manzana Jesuítica", barrios: ["Centro y Manzana Jesuítica"] },
    { name: "Nueva Córdoba y Parque Sarmiento", barrios: ["Nueva Córdoba y Parque Sarmiento"] },
    { name: "Güemes y Paseo de las Artes", barrios: ["Güemes y Paseo de las Artes"] },
    { name: "Alberdi y General Paz", barrios: ["Alberdi y General Paz"] },
    { name: "Cerro de las Rosas y Chateau", barrios: ["Cerro de las Rosas y Chateau"] },
    { name: "Sierras del norte", barrios: ["Sierras del norte"] },
    { name: "Alta Gracia y Calamuchita", barrios: ["Alta Gracia y Calamuchita"] }
  ],
  zonasDosDias: [["Estancias y sierras", [6, 5]], ["Centro y Nueva Córdoba", [0, 1]]],
  zonaChicos: 1,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "boliches", discoteca: "boliches", bailar: "boliches", birra: "cerveza", cervecerias: "cerveza",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos",
    jesuitas: "jesuitica", jesuita: "jesuitica", estancias: "estancia", sierras: "sierra", cuarteto: "boliches",
    sandwich: "lomito", lomo: "lomito", carne: "parrilla", asado: "parrilla",
    kiosko: "kiosco", almacen: "kiosco", despensa: "kiosco", minimarket: "kiosco"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Verano", desc: "Calor fuerte y húmedo, con tormentas por la tarde. Muchos cordobeses se van a las sierras." },
    { m: [3, 4, 5, 9, 10, 11], when: "Otoño y primavera", icon: "🍂", name: "La mejor época", desc: "Según las guías, otoño y primavera son los mejores meses: días templados, con cambios bruscos de temperatura." },
    { m: [6, 7, 8], when: "Invierno", icon: "❄️", name: "Invierno", desc: "Seco y soleado de día, con noches frías y heladas leves." },
    { m: [3, 4], when: "Marzo o abril", icon: "🕊️", name: "Semana Santa", desc: "Feriado nacional con muchos viajeros: reservá hotel y excursiones con tiempo." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [4], when: "2 de abril", icon: "🇦🇷", name: "Día del Veterano y de los Caídos en la Guerra de Malvinas", desc: "Feriado nacional." },
    { m: [5], when: "25 de mayo", icon: "🇦🇷", name: "Día de la Revolución de Mayo", desc: "Feriado nacional." },
    { m: [7], when: "9 de julio", icon: "🇦🇷", name: "Día de la Independencia", desc: "Feriado nacional, en plena temporada de vacaciones de invierno." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Kiosco y despensa", d: "Negocios chicos donde se compran agua, golosinas y recargas. La despensa es un almacén de barrio." },
      { t: "Colectivo y remís", d: "El colectivo es el bus urbano. El remís es un auto con chofer que se pide por teléfono o en una agencia." },
      { t: "La Docta", d: "Apodo de la ciudad, por sus universidades." },
      { t: "Lomito", d: "Sándwich de lomo con ingredientes como jamón, queso, huevo y lechuga: el clásico para comer al paso." },
      { t: "Cuarteto", d: "El género de música popular más típico de la ciudad, con mucho baile." },
      { t: "Manzana Jesuítica", d: "El conjunto de edificios jesuitas del centro, junto con las estancias de la provincia, declarado Patrimonio de la Humanidad." },
      { t: "Peso argentino (ARS)", d: "La moneda del país: mirá la cotización del momento antes de cambiar." },
      { t: "Aeropuerto COR", d: "El Aeropuerto Internacional Ingeniero Ambrosio Taravella." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911 o al 107 para una ambulancia. La ciudad tiene hospitales públicos, sanatorios y clínicas privadas, y centros de salud en los barrios." },
      { t: "Calor", d: "En verano tomá agua seguido, usá protector solar y evitá las horas de más sol." },
      { t: "Seguro de viaje", d: "Muy recomendable: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-cordoba.md). Todavía no se cargaron. */
  stations: {
    "Terminales": [["Aeropuerto Taravella", -31.31, -64.208333], ["Terminal de Ómnibus de Córdoba", -31.422793, -64.175621], ["Estación Mitre", -31.420453, -64.175177]]
  },
  photos: {
  }
};
