/* Datos complementarios de Punta Cana (tarjeta #426): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.puntacana = {
  tz: "America/Santo_Domingo",

  /* Pasaporte de Punta Cana: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏝️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "playas", icon: "🏖️", name: "De playa en playa", desc: "4 playas", n: 4, sub: "Playas" },
    { id: "mar", icon: "🤿", name: "Al agua", desc: "2 excursiones en el mar", n: 2, tag: ["snorkel", "mar"] },
    { id: "mariscos", icon: "🦞", name: "Langosta y mariscos", desc: "2 lugares de mariscos", n: 2, sub: "Mariscos y parrilla" },
    { id: "golf", icon: "⛳", name: "Hoyo en uno", desc: "Un campo de golf", n: 1, sub: "Golf" },
    { id: "historia", icon: "🏛️", name: "Historia de la isla", desc: "2 lugares de historia", n: 2, tag: ["historia"] },
    { id: "noche", icon: "🍹", name: "Trasnochador", desc: "2 salidas de noche", n: 2, cat: "noche" },
    { id: "escapada", icon: "🚌", name: "Escapada", desc: "Una excursión fuera de Punta Cana", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇩🇴", name: "Dominicano honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["playa-cabeza-de-toro", "playa-el-cortecito", "playa-macao", "marinarium", "isla-saona", "captain-cook-restaurant",
      "coco-bongo-punta-cana", "imagine-punta-cana", "reserva-ecologica-ojos-indigenas", "zona-colonial-de-santo-domingo",
      "altos-de-chavon", "corales-golf-course"],
    1: ["outback-steakhouse", "hard-rock-cafe-punta-cana", "pizza-hut-punta-cana-village", "starbucks-punta-cana-village"]
  },
  awards: {
  },

  /* Dietas: sin fuente, no se marca ninguna. */
  diet: {
  },
  dietFull: [],

  /* Días que abren o cierran (0 = domingo … 6 = sábado): HorsePlay funciona de lunes a sábado (Wikivoyage). */
  only: {
  },
  closed: {
  },

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente, y una copia en el celular",
      "Completar el eTicket de entrada y salida antes de viajar",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe, por si el de tus aparatos no encaja",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Reservar con anticipación si viajás entre diciembre y abril",
      "Protector solar, sombrero y repelente",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Buscar el cartel de tu hotel o tour a la derecha de la salida de aduana",
      "Acordar el precio del taxi antes de subir",
      "Comprar agua embotellada: no se toma agua de la canilla",
      "Llevar algo de efectivo en pesos dominicanos para los comercios chicos"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Playas", icon: "🏖️", filter: { cat: "ver", sub: "Playas" }, cover: "playa-cabeza-de-toro" },
    { name: "Clásicos de Punta Cana", icon: "🏝️", filter: { q: "imperdible" }, cover: "playa-el-cortecito" },
    { name: "Punta Cana gratis", icon: "💸", filter: { prices: [0] }, cover: "playa-macao" },
    { name: "Mariscos y langosta", icon: "🦞", filter: { cat: "comer", sub: "Mariscos y parrilla" }, cover: "captain-cook-restaurant" },
    { name: "Mar y snorkel", icon: "🤿", filter: { q: "snorkel" }, cover: "marinarium" },
    { name: "Golf", icon: "⛳", filter: { cat: "deporte", sub: "Golf" }, cover: "corales-golf-course" },
    { name: "Con chicos", icon: "🧒", filter: { q: "familias" }, cover: "seaquarium-punta-cana" },
    { name: "Noche en Bávaro", icon: "🍹", filter: { cat: "noche" }, cover: "coco-bongo-punta-cana" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "isla-saona" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Bávaro y Cortecito", barrios: ["Bávaro"] },
    { name: "Punta Cana y Cap Cana", barrios: ["Punta Cana y Cap Cana"] },
    { name: "Uvero Alto y Macao", barrios: ["Uvero Alto y Macao"] },
    { name: "Excursiones fuera de Punta Cana", barrios: ["Fuera de Punta Cana"] }
  ],
  zonasDosDias: [["Bávaro y Punta Cana", [0, 1]], ["Norte y excursiones", [2, 3]]],
  zonaChicos: 0,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", resort: "resorts", "todo incluido": "resorts",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "club", discoteca: "club", bailar: "club",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "compras",
    playas: "playa", beach: "playa", langosta: "mariscos", marisco: "mariscos", pescado: "mariscos",
    snorkel: "mar", buceo: "mar", kiosco: "colmado", almacen: "colmado", minimarket: "colmado"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2, 3, 4], when: "Diciembre a abril", icon: "☀️", name: "Temporada alta", desc: "Los pasajes y los hoteles suben mucho de precio. Conviene reservar con anticipación." },
    { m: [1], when: "6 de enero", icon: "👑", name: "Día de Reyes", desc: "Feriado nacional: comercios y servicios pueden funcionar distinto." },
    { m: [1], when: "21 de enero", icon: "⛪", name: "Día de la Altagracia", desc: "Feriado nacional en honor a la Virgen de la Altagracia, la patrona del país: la Basílica de Higüey recibe a muchos peregrinos." },
    { m: [2], when: "27 de febrero", icon: "🇩🇴", name: "Día de la Independencia", desc: "Feriado nacional: hay actos y los comercios cambian sus horarios." },
    { m: [3, 4], when: "Marzo o abril", icon: "✝️", name: "Semana Santa", desc: "El Viernes Santo es feriado nacional y muchas familias dominicanas viajan a las playas." },
    { m: [6, 7, 8, 9, 10], when: "Junio a octubre", icon: "🌀", name: "Temporada de huracanes", desc: "La isla está en la zona de huracanes: de junio a octubre puede haber tormentas fuertes. Mirá el pronóstico y contratá seguro de viaje." },
    { m: [4, 5, 6, 7, 8, 9, 10, 11], when: "Abril a noviembre", icon: "🌡️", name: "Calor y humedad", desc: "Es la época más calurosa, con días de hasta unos 32 grados. Ropa suelta de algodón y mucha agua." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional, con los resorts llenos." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras dominicanas que vas a ver", items: [
      { t: "Colmado", d: "Almacén de barrio donde se compra agua, bebidas, enlatados y alguna comida." },
      { t: "Guagua", d: "Colectivo o minibús local." },
      { t: "Motoconcho", d: "Mototaxi: es el transporte más barato y rápido, pero no dan casco." },
      { t: "Peso dominicano (DOP)", d: "Gastá los pesos que te sobren antes de irte: es difícil cambiarlos afuera." },
      { t: "Presidente y Bohemia", d: "Las dos cervezas nacionales más conocidas." },
      { t: "Mamajuana", d: "Bebida local de ron, vino, hierbas y miel." },
      { t: "Todo incluido", d: "Régimen de los resorts: comida y bebida incluidas en la tarifa." },
      { t: "Aeropuerto PUJ", d: "El aeropuerto internacional de Punta Cana, de techo de paja y diseño abierto." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911. En la zona hay clínicas privadas con personal que habla varios idiomas." },
      { t: "Agua", d: "No tomes agua de la canilla ni pidas hielo si no es de un lugar de confianza: comprá agua embotellada." },
      { t: "Mosquitos", d: "Hay riesgo de dengue y chikungunya: usá repelente, sobre todo de día." },
      { t: "Sol y calor", d: "El sol es muy fuerte: protector, sombrero y agua; la deshidratación es un peligro." },
      { t: "Seguro de viaje", d: "Muy recomendable: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Resorts", d: "Muchos restaurantes y bares están dentro de resorts todo incluido y no admiten a quien no se aloja ahí: por eso la guía suma sobre todo lugares abiertos al público." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-puntacana.md). Solo las que se encontraron con ubicación y nombre coincidente. */
  stations: {
    "Terminales": [["Aeropuerto Internacional de Punta Cana", 18.5706, -68.3665]]
  },
  photos: {
    "playa-el-cortecito": "c/ca/Bavaro_Beach_045.jpg",
    "isla-catalina": "e/e9/Dominicana-Isla_Catalina2.jpg",
    "bayahibe": "7/79/Atardecer_bayahibe.jpg",
    "zona-colonial-de-santo-domingo": "3/35/Aerial_view_Ciudad_Colonial_Santo_Domingo_09_2019_0067.jpg",
    "anfiteatro-de-altos-de-chavon": "e/ec/Dominicana-Altos_de_Chavon.jpg",
    "isla-saona": "e/eb/Saona-playa.JPG",
    "boca-de-yuma": "f/fa/Boca_de_Yuma_-_Harbour.JPG",
    "playa-cabeza-de-toro": "6/69/PLAYA_CABEZA_DE_TORO-PUNTA_CANA._-_panoramio.jpg",
    "playa-arena-gorda": "2/2a/Playa_arena_gorda_La_Sabana_Vargas_2.JPG",
    "playa-macao": "7/7c/Playa_Macao_Dominican_Republic.jpg",
    "basilica-de-nuestra-senora-de-la-altagracia-higuey": "e/e3/BasílicaHigüey.jpg",
    "altos-de-chavon": "e/ec/Dominicana-Altos_de_Chavon.jpg",
    "catedral-primada-de-america": "2/25/Dominikanische_Republik_Santo_Domingo_Basilica_Catedral_Menor_de_Santa_Maria_02.jpg",
    "alcazar-de-colon": "8/8f/Santo_Domingo_-_Alcazar_de_Colon_02.JPG",
    "fortaleza-ozama": "a/ad/Fortaleza_Ozama_RD_11_2017_6493.jpg",
    "los-tres-ojos": "a/a7/LosTresOjos.JPG",
    "cueva-de-las-maravillas": "a/ae/Cuevas_de_las_Maravillas.jpg",
    "club-med-punta-cana": "4/48/Club_Med_(Punta_Cana).jpg",
  }
};
