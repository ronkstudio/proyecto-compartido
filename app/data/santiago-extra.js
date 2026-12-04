/* Datos complementarios de Santiago de Chile (tarjeta #316): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.santiago = {
  tz: "America/Santiago",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "barrios-historicos", icon: "🏘️", name: "De barrio en barrio", desc: "3 barrios o calles", n: 3, sub: "Barrios y calles" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y ferias" },
    { id: "nieve", icon: "🏔️", name: "Rumbo a la cordillera", desc: "2 salidas de nieve", n: 2, sub: "Nieve" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇨🇱", name: "Santiaguino honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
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
      "Pasaporte o documento vigente y una copia en el celular",
      "Revisar en la web oficial qué necesitás para entrar según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Declarar frutas, verduras y alimentos en la aduana",
      "Comprar y cargar la tarjeta bip!",
      "Guardar el comprobante de ingreso hasta salir del país"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "plaza-de-armas" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-nacional-de-bellas-artes" },
    { name: "Barrios para caminar", icon: "🏘️", filter: { cat: "ver", sub: "Barrios y calles" }, cover: "barrio-lastarria" },
    { name: "Viñas y vino", icon: "🍷", filter: { q: "vino" }, cover: "visita-a-vina-concha-y-toro" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "mercado-central" },
    { name: "Nieve y cordillera", icon: "🏔️", filter: { cat: "escapadas", sub: "Nieve" }, cover: "valle-nevado" },
    { name: "Santiago gratis", icon: "💸", filter: { prices: [0] }, cover: "cerro-santa-lucia" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "zoologico-nacional" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" }, cover: "valparaiso" }
  ],

  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Lastarria y Bellavista", barrios: ["Lastarria y Bellas Artes", "Bellavista y cerro San Cristóbal"] },
    { name: "Providencia", barrios: ["Providencia"] },
    { name: "Yungay y Brasil", barrios: ["Yungay y Brasil", "Estación Central y sur"] },
    { name: "Las Condes y Vitacura", barrios: ["Las Condes y Vitacura"] },
    { name: "Barrio Italia y Ñuñoa", barrios: ["Barrio Italia y Ñuñoa"] },
    { name: "Fuera de Santiago", barrios: ["Fuera de Santiago"] }
  ],
  zonasDosDias: [["Centro, Lastarria y Bellavista", [0, 1]], ["Providencia, Yungay y Las Condes", [2, 3, 4]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", once: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", futbol: "fútbol", nieve: "esquí", ski: "esquí",
    vino: "vino", vina: "vino", vinas: "vino", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial",
    kiosco: "almacén", almacen: "almacén", botilleria: "almacén", super: "supermercado", museo: "museo", museos: "museo"
  },

  /* Calendario: fechas en docs/fuentes-santiago.md. */
  events: [
    { m: [1], when: "Enero", icon: "🎭", name: "Santiago a Mil", desc: "Un gran festival de teatro y artes escénicas, con funciones en salas y en la calle." },
    { m: [2], when: "Febrero", icon: "🎤", name: "Festival de Viña del Mar", desc: "El festival de la canción más conocido de la región, en la vecina Viña del Mar." },
    { m: [3], when: "Marzo", icon: "🎸", name: "Lollapalooza Chile", desc: "Festival de música de varios días. Las entradas se compran con tiempo." },
    { m: [4], when: "Abril", icon: "🏃", name: "Maratón de Santiago", desc: "La carrera corta calles buena parte de la mañana." },
    { m: [3, 4], when: "El domingo siguiente a Pascua", icon: "🐎", name: "Fiesta de Cuasimodo", desc: "Procesiones a caballo en localidades del valle central." },
    { m: [6], when: "Fines de junio", icon: "🌅", name: "We Tripantu", desc: "El año nuevo mapuche, alrededor del solsticio de invierno." },
    { m: [9], when: "18 y 19 de septiembre", icon: "🇨🇱", name: "Fiestas Patrias", desc: "El Dieciocho: fondas, empanadas, asados y cueca. Muchos negocios cierran y los viajes se llenan." }
  ],

  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 131 pide una ambulancia y el 133 llama a Carabineros." },
      { t: "Medicamentos", d: "Antes de viajar con medicamentos, consultá la web oficial del gobierno y de tu embajada." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  /* Fotos: se cargan con meterfotos. */
  photos: {
  },

  stations: {
  }
};
