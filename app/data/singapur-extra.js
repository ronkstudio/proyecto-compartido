/* Datos complementarios de Singapur (tarjeta #280): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.singapur = {
  tz: "Asia/Singapore",

  /* Pasaporte de Singapur: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🌆", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "templos", icon: "🛕", name: "Templos y mezquitas", desc: "2 templos o mezquitas", n: 2, sub: "Templos y mezquitas" },
    { id: "jardines", icon: "🌳", name: "Ciudad jardín", desc: "2 jardines o parques", n: 2, sub: "Jardines y parques" },
    { id: "hawker", icon: "🍜", name: "Mesa compartida", desc: "3 hawker centres", n: 3, sub: "Hawker centres" },
    { id: "miradores", icon: "🌃", name: "Cerca del cielo", desc: "2 miradores", n: 2, sub: "Miradores y rascacielos" },
    { id: "centros", icon: "🛒", name: "Mall con todo", desc: "2 centros comerciales", n: 2, sub: "Centros comerciales" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇸🇬", name: "Singapurense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/singapur-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: [],
    1: []
  },
  awards: {
  },

  /* Dietas: sin datos con fuente todavía (no se cargan de memoria). */
  diet: {
  },
  dietFull: [],

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Revisar en la web oficial del gobierno (ICA) si necesitás visa o permiso de entrada según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Revisar las normas sobre drogas, vapeadores y medicamentos en la web oficial del gobierno y de tu embajada",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Llevar paraguas y ropa liviana: hace calor y humedad todo el año",
      "Activar el pago del transporte con una tarjeta sin contacto o comprar una tarjeta de transporte",
      "Tomar agua seguido y usar protector solar"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Singapur", icon: "🌆", filter: { q: "imperdible" }, cover: "gardens-by-the-bay" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" } },
    { name: "Templos y mezquitas", icon: "🛕", filter: { cat: "ver", sub: "Templos y mezquitas" }, cover: "mezquita-del-sultan" },
    { name: "Jardines y parques", icon: "🌳", filter: { cat: "ver", sub: "Jardines y parques" }, cover: "jardin-botanico-de-singapur" },
    { name: "Hawker centres", icon: "🍜", filter: { cat: "comer", sub: "Hawker centres" }, cover: "maxwell-food-centre" },
    { name: "Singapur gratis", icon: "💸", filter: { prices: [0] }, cover: "chinatown" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "zoo-de-singapur" },
    { name: "Centros comerciales", icon: "🛒", filter: { cat: "compras", sub: "Centros comerciales" } },
    { name: "Excursiones de un día", icon: "🏝️", filter: { cat: "escapadas" } }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Chinatown, Clarke Quay y el río", barrios: ["Chinatown", "Clarke Quay y el río"] },
    { name: "Marina Bay", barrios: ["Marina Bay"] },
    { name: "Little India y Kampong Glam", barrios: ["Little India", "Kampong Glam"] },
    { name: "Orchard Road", barrios: ["Orchard Road"] },
    { name: "Sentosa", barrios: ["Sentosa"] },
    { name: "Fuera del centro", barrios: ["Fuera del centro"] }
  ],
  zonasDosDias: [["Chinatown, Marina Bay y el río", [0, 1]], ["Barrios, Orchard y Sentosa", [2, 3, 4]]],
  zonaChicos: 1,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", hawker: "hawker centres", templo: "templo", templos: "templo",
    kiosco: "minimarket", almacen: "minimarket", supermercado: "supermercado", museo: "museo", museos: "museo", jardin: "jardines", jardines: "jardines"
  },

  /* Calendario: sin fechas con fuente todavía. */
  events: [
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Policía 999, bomberos y ambulancia de emergencia 995, ambulancia sin emergencia 1777." },
      { t: "Medicamentos", d: "Hay reglas estrictas para ciertos medicamentos: consultá la web oficial del gobierno y de tu embajada antes de viajar." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares con fuente: Wikipedia, OpenStreetMap y webs oficiales. Cada ficha dice de dónde sale." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  /* Fotos de Wikimedia Commons con licencia libre (Wikidata P18): se cargan después. */
  photos: {
  },

  /* Estaciones: todavía no están (son opcionales). */
  stations: {
  }
};
