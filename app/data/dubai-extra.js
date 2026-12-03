/* Datos complementarios de Dubái (tarjeta #278): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.dubai = {
  tz: "Asia/Dubai",

  /* Pasaporte de Dubái: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏙️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "zocos", icon: "🛍️", name: "Entre zocos", desc: "3 zocos o barrios históricos", n: 3, sub: "Zocos y barrio histórico" },
    { id: "mezquitas", icon: "🕌", name: "Cúpulas y minaretes", desc: "Una mezquita", n: 1, sub: "Mezquitas y templos" },
    { id: "rascacielos", icon: "🏙️", name: "Cerca del cielo", desc: "2 rascacielos o miradores", n: 2, sub: "Rascacielos y miradores" },
    { id: "playas", icon: "🏖️", name: "Pies en la arena", desc: "Una playa o paseo de la costa", n: 1, sub: "Playas y costa" },
    { id: "abra", icon: "⛵", name: "En abra", desc: "Un paseo en abra por el Creek", n: 1, sub: "Barcos, abras y buses acuáticos" },
    { id: "centros", icon: "🛒", name: "Mall con todo", desc: "2 centros comerciales", n: 2, sub: "Centros comerciales" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇦🇪", name: "Dubaiota honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/dubai-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["burj-khalifa", "fuente-de-dubai", "barrio-historico-de-al-fahidi", "zoco-del-oro", "zoco-de-las-especias"],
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
      "Pasaporte vigente (según Wikipedia, con al menos 6 meses de vigencia) y una copia en el celular",
      "Revisar en la web oficial del gobierno de Emiratos (u.ae) si necesitás visa según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Revisar las normas sobre alcohol, drogas y medicamentos en la web oficial del gobierno y de tu embajada",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Llevar ropa que cubra hombros y rodillas para mezquitas, zocos y centros comerciales",
      "Comprar la tarjeta Nol para el metro y el tranvía",
      "Tomar agua seguido y usar protector solar"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Dubái", icon: "🏙️", filter: { q: "imperdible" }, cover: "burj-khalifa" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-de-dubai" },
    { name: "Zocos y barrios históricos", icon: "🛍️", filter: { cat: "ver", sub: "Zocos y barrio histórico" }, cover: "zoco-del-oro" },
    { name: "Rascacielos y miradores", icon: "🌆", filter: { cat: "ver", sub: "Rascacielos y miradores" }, cover: "burj-khalifa" },
    { name: "Playas y costa", icon: "🏖️", filter: { cat: "ver", sub: "Playas y costa" }, cover: "playa-de-jumeirah" },
    { name: "Dubái gratis", icon: "💸", filter: { prices: [0] }, cover: "barrio-historico-de-al-fahidi" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "acuario-de-dubai" },
    { name: "Centros comerciales", icon: "🛒", filter: { cat: "compras", sub: "Centros comerciales" }, cover: "dubai-mall" },
    { name: "Excursiones de un día", icon: "🏜️", filter: { cat: "escapadas" } }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Dubái antiguo: Bur Dubai y Deira", barrios: ["Bur Dubai y Al Fahidi", "Deira"] },
    { name: "Downtown y Business Bay", barrios: ["Downtown Dubai", "Business Bay y el Canal"] },
    { name: "Jumeirah", barrios: ["Jumeirah"] },
    { name: "Marina y Palm", barrios: ["Dubai Marina y JBR", "Palm Jumeirah"] },
    { name: "Fuera de Dubái", barrios: ["Fuera de Dubái"] }
  ],
  zonasDosDias: [["Dubái antiguo y Downtown", [0, 1]], ["Jumeirah, Marina y Palm", [2, 3]]],
  zonaChicos: 1,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", souk: "zoco", souq: "zoco", zocos: "zoco",
    abra: "barco", barco: "barco", crucero: "barco", playa: "playa", mezquita: "mezquita", mezquitas: "mezquita", museo: "museo", museos: "museo",
    kiosco: "bakala", almacen: "bakala", supermercado: "supermercado", shawarma: "cocina árabe", desierto: "excursiones"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], when: "Fecha cambia cada año", icon: "🌙", name: "Ramadán", desc: "Durante el Ramadán se come y se bebe con más discreción en la calle durante el día y cambian los horarios de muchos locales. Las fechas varían cada año: confirmalas antes de viajar." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🥙", title: "Comer en Dubái", items: [
      { t: "Cocina árabe", d: "Shawarma, platos de carne y arroz, harees (un guiso de trigo y carne) y dátiles son típicos de la región." },
      { t: "Cocinas del mundo", d: "Por la cantidad de residentes de todo el mundo, hay restaurantes de casi todas las cocinas." },
      { t: "Propina", d: "En restaurantes sentados es habitual dejar algo; confirmá en la cuenta si el servicio ya está incluido." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Policía 999, ambulancia 998 y bomberos 997." },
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

  /* Fotos: todavía no están (se cargan de Wikimedia Commons con licencia libre). */
  photos: {
  },

  /* Estaciones: todavía no están (son opcionales). */
  stations: {
  }
};
