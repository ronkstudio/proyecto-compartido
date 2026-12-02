/* Datos complementarios de Estambul (tarjeta #274): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.estambul = {
  tz: "Europe/Istanbul",

  /* Pasaporte de Estambul: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🕌", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museo" },
    { id: "mezquitas", icon: "🕌", name: "Cúpulas y minaretes", desc: "3 mezquitas", n: 3, sub: "Mezquita" },
    { id: "hammam", icon: "♨️", name: "Baño turco", desc: "Un hammam", n: 1, sub: "Hammam" },
    { id: "bazar", icon: "🛍️", name: "Entre bazares", desc: "2 bazares o mercados", n: 2, sub: "Bazares y mercados" },
    { id: "barco", icon: "⛴️", name: "Por el agua", desc: "Un paseo en barco o ferry", n: 1, sub: "Paseos en barco y cruceros" },
    { id: "pescado", icon: "🐟", name: "Pescado del Bósforo", desc: "Un restaurante de pescado", n: 1, sub: "Pescados y mariscos" },
    { id: "desayuno", icon: "🍳", name: "Desayuno a la turca", desc: "2 cafés y desayunos", n: 2, sub: "Cafés y desayunos" },
    { id: "islas", icon: "🏝️", name: "Islas de los Príncipes", desc: "Una isla", n: 1, sub: "Islas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇹🇷", name: "Estambulita honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/estambul-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["santa-sofia", "mezquita-azul", "palacio-de-topkap", "cisterna-basilica", "gran-bazar", "mezquita-de-suleymaniye"],
    1: ["capitol-avm", "kidzania-estambul", "cine-atlas"]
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
      "Revisar en la web oficial del gobierno turco (evisa.gov.tr) si necesitás visa según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Instalar un traductor y la app del transporte",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Adaptador de enchufe (en Turquía se usa el enchufe europeo de dos patas redondas)",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Cubrirte hombros y rodillas para entrar a las mezquitas, y llevar algo para el pelo si sos mujer",
      "Tener a mano algo de efectivo para puestos chicos",
      "Mirar el pronóstico: en invierno hace frío y llueve"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Estambul", icon: "🕌", filter: { q: "clásico" }, cover: "santa-sofia" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museo" }, cover: "museos-arqueologicos-de-estambul" },
    { name: "Mezquitas", icon: "🕌", filter: { cat: "ver", sub: "Mezquita" }, cover: "mezquita-azul" },
    { name: "Hammams", icon: "♨️", filter: { cat: "tours", sub: "Hammam" }, cover: "hammam-de-cagaloglu" },
    { name: "Bazares y mercados", icon: "🛍️", filter: { cat: "compras", sub: "Bazares y mercados" }, cover: "bazar-de-las-especias" },
    { name: "Cocina turca", icon: "🥙", filter: { cat: "comer", sub: "Cocina turca" }, cover: "ciya-sofras" },
    { name: "Pescados y mariscos", icon: "🐟", filter: { cat: "comer", sub: "Pescados y mariscos" } },
    { name: "Estambul gratis", icon: "💸", filter: { prices: [0] }, cover: "mezquita-azul" },
    { name: "Por el agua", icon: "⛴️", filter: { cat: "tours", sub: "Paseos en barco y cruceros" }, cover: "paseo-en-barco-por-el-bosforo" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" } },
    { name: "Excursiones de un día", icon: "🌲", filter: { cat: "escapadas" }, cover: "isla-buyukada" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Sultanahmet", barrios: ["Sultanahmet"] },
    { name: "Bazares y Cuerno de Oro", barrios: ["Eminönü y Fatih", "Balat y Fener"] },
    { name: "Gálata y Beyoğlu", barrios: ["Karaköy y Gálata", "Beyoğlu y Taksim"] },
    { name: "Bósforo", barrios: ["Beşiktaş y Ortaköy", "Bósforo y alrededores"] },
    { name: "Lado asiático", barrios: ["Kadıköy y Moda", "Üsküdar"] },
    { name: "Islas de los Príncipes", barrios: ["Islas de los Príncipes"] }
  ],
  zonasDosDias: [["Sultanahmet y bazares", [0, 1]], ["Gálata, Bósforo y lado asiático", [2, 3, 4]]],
  zonaChicos: 3,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos", regalos: "regalos",
    lluvia: "lluvia", llueve: "lluvia", guia: "tours", guias: "tours", visita: "tours",
    kebab: "cocina turca", kebabs: "cocina turca", doner: "pides", donner: "pides", baklava: "dulces", te: "çay",
    banos: "hammam", bano: "hammam", turco: "hammam", mezquita: "mezquita", mezquitas: "mezquita", museo: "museo", museos: "museo",
    ferry: "barco", barco: "barco", crucero: "barco", puente: "puente", playa: "playa", bazar: "bazar", bazares: "bazar",
    kiosco: "bakkal", almacen: "bakkal", supermercado: "supermercado"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [5], when: "5 y 6 de mayo", icon: "🌸", name: "Hıdırellez", desc: "Fiesta popular turca que empieza la noche del 5 de mayo y termina el 6 (Wikipedia)." },
    { m: [7], when: "Julio", icon: "🎷", name: "Festival de Jazz de Estambul", desc: "Un festival que se hace todos los julios, con artistas de todo el mundo (Wikipedia)." },
    { m: [10], when: "28 y 29 de octubre", icon: "🇹🇷", name: "Día de la República", desc: "Feriado nacional por la proclamación de la República el 29 de octubre de 1923, con festejos desde la tarde del día 28 (Wikipedia)." },
    { m: [11], when: "Noviembre", icon: "🏃", name: "Maratón de Estambul", desc: "El único maratón del mundo cuyo recorrido pasa por dos continentes (Wikipedia). Habrá cortes de calles." },
    { m: [3, 4, 5, 6, 7], when: "Fecha cambia cada año", icon: "🌙", name: "Fiestas religiosas (Bayram)", desc: "Las fiestas del calendario islámico, como la Fiesta del Sacrificio (Kurban Bayramı), cambian de fecha cada año: la ciudad se llena de gente y muchos comercios cierran. Consultá el calendario oficial antes de viajar." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🥙", title: "Comer en Estambul", items: [
      { t: "Desayuno turco", d: "Un desayuno de varios platitos con queso, aceitunas, huevos y pan, siempre con té." },
      { t: "Lokantas", d: "Son comedores simples donde los platos del día están en una vitrina: señalás lo que querés." },
      { t: "Pescado en el puerto", d: "Cerca del puente de Gálata y en los muelles se venden sándwiches de pescado y pescado a la parrilla." },
      { t: "Propina", d: "En restaurantes sentados es habitual dejar algo; confirmá en la cuenta si el servicio ya está incluido." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Llamá al 112 para ambulancia, policía o bomberos." },
      { t: "Farmacias (eczane)", d: "En turco se llaman eczane: buscalas en el mapa con ese nombre." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares con fuente: Wikipedia, OpenStreetMap y webs oficiales. Cada ficha dice de dónde sale." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-estambul.md). */
  photos: {
  },

  /* Estaciones: todavía no están (son opcionales). */
  stations: {
  }
};
