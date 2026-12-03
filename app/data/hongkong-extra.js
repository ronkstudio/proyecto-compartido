/* Datos complementarios de Hong Kong (tarjeta #296): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.hongkong = {
  tz: "Asia/Hong_Kong",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏙️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "templos", icon: "🛕", name: "Entre templos", desc: "3 templos o monasterios", n: 3, sub: "Templos y monasterios" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "dimsum", icon: "🥟", name: "Hora del dim sum", desc: "2 casas de dim sum", n: 2, sub: "Dim sum" },
    { id: "senderos", icon: "🥾", name: "A caminar", desc: "2 senderos", n: 2, sub: "Senderos" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇭🇰", name: "Hongkonés honorario", desc: "20 lugares visitados", n: 20 }
  ],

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

  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Revisar en la web oficial de Inmigración si necesitás visa según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Llevar adaptador para enchufes tipo G",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Comprar y cargar la tarjeta Octopus",
      "Anotar la dirección del alojamiento en chino",
      "Mirar el pronóstico y los avisos de tifón o lluvia"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏙️", filter: { q: "imperdible" }, cover: "victoria-peak" },
    { name: "Miradores y puerto", icon: "🌉", filter: { cat: "ver", sub: "Miradores y puerto" }, cover: "victoria-harbour" },
    { name: "Templos", icon: "🛕", filter: { cat: "ver", sub: "Templos y monasterios" }, cover: "wong-tai-sin-temple" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "hong-kong-museum-of-art" },
    { name: "Dim sum", icon: "🥟", filter: { cat: "comer", sub: "Dim sum" } },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y calles" }, cover: "temple-street-night-market" },
    { name: "Hong Kong gratis", icon: "💸", filter: { prices: [0] }, cover: "hong-kong-park" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "ocean-park" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Central y Sheung Wan", barrios: ["Central y Sheung Wan"] },
    { name: "Tsim Sha Tsui", barrios: ["Tsim Sha Tsui"] },
    { name: "Wan Chai y Causeway Bay", barrios: ["Wan Chai y Causeway Bay"] },
    { name: "Mong Kok y Yau Ma Tei", barrios: ["Mong Kok y Yau Ma Tei"] },
    { name: "Kowloon", barrios: ["Kowloon"] },
    { name: "Lantau y las islas", barrios: ["Lantau y las islas"] },
    { name: "Sur de la isla", barrios: ["Sur de la isla"] },
    { name: "Nuevos Territorios", barrios: ["Nuevos Territorios"] }
  ],
  zonasDosDias: [["Central y Tsim Sha Tsui", [0, 1]], ["Wan Chai, Mong Kok y Kowloon", [2, 3, 4]]],
  zonaChicos: 6,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", dimsum: "dim sum",
    kiosco: "tienda de conveniencia", almacen: "tienda de conveniencia", supermercado: "supermercado", museo: "museo", museos: "museo", barco: "junco", ferry: "ferris"
  },

  /* Calendario: fechas en docs/fuentes-hongkong.md. */
  events: [
    { m: [2], when: "Febrero", icon: "🧧", name: "Año Nuevo Chino", desc: "La fiesta más importante: desfiles, leones y fuegos artificiales. Muchos negocios cierran unos días." },
    { m: [2, 3], when: "Febrero y marzo", icon: "🎭", name: "Festival de Artes de Hong Kong", desc: "Un mes de música, danza y teatro de varios países." },
    { m: [3, 4], when: "Fines de marzo o principios de abril", icon: "🏉", name: "Hong Kong Sevens", desc: "El gran torneo de rugby de siete. Las entradas vuelan: comprá con mucho tiempo." },
    { m: [3, 4], when: "Marzo y abril", icon: "🎬", name: "Festival Internacional de Cine", desc: "Tres semanas de funciones en distintos cines." },
    { m: [4], when: "Abril o mayo", icon: "🏮", name: "Fiesta de Tin Hau", desc: "Celebración de la diosa del mar en los templos de Tin Hau." },
    { m: [5], when: "Mayo", icon: "🥮", name: "Festival de los bollos de Cheung Chau", desc: "Competencias para trepar torres de bollos en la isla de Cheung Chau." },
    { m: [6], when: "Junio", icon: "🐉", name: "Fiesta de los botes dragón", desc: "Carreras de botes dragón y paquetitos de arroz glutinoso." },
    { m: [9], when: "Septiembre", icon: "🌕", name: "Fiesta de Medio Otoño", desc: "Faroles en calles y parques, y los pasteles de luna." },
    { m: [10], when: "1 de octubre", icon: "🎆", name: "Día Nacional de China", desc: "Feriado, a veces con fuegos artificiales sobre el puerto." },
    { m: [10], when: "Octubre", icon: "⛰️", name: "Chung Yeung", desc: "Feriado en que muchas familias suben a los cementerios y a las alturas." },
    { m: [12], when: "31 de diciembre", icon: "🎉", name: "Noche de Año Nuevo", desc: "Muchísima gente junto al puerto y transporte toda la noche." }
  ],

  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 999 atiende policía, bomberos y ambulancia." },
      { t: "Medicamentos", d: "Antes de viajar con medicamentos, consultá la web oficial del gobierno y de tu consulado." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  photos: {
  },

  stations: {
  }
};
