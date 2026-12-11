/* Datos complementarios de Cusco (tarjeta #401): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.cusco = {
  tz: "America/Lima",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "incas", icon: "🪨", name: "Huella inca", desc: "4 sitios incas", n: 4, sub: "Sitios incas" },
    { id: "iglesias", icon: "⛪", name: "Campanas y claustros", desc: "3 iglesias o conventos", n: 3, sub: "Iglesias y conventos" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y calles" },
    { id: "cusquena", icon: "🍲", name: "Sabor cusqueño", desc: "2 lugares de cocina cusqueña", n: 2, sub: "Cocina cusqueña" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🌈", name: "Cusqueño honorario", desc: "20 lugares visitados", n: 20 }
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
      "Comprar la entrada de Machu Picchu y el tren con anticipación",
      "Consultar a un médico si tenés dudas por la altura",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Descansar el primer día por la altura",
      "Acordar el precio del taxi antes de subir",
      "Conseguir monedas y billetes chicos"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "plaza-de-armas-del-cusco" },
    { name: "Sitios incas", icon: "🪨", filter: { cat: "ver", sub: "Sitios incas" }, cover: "sacsayhuaman" },
    { name: "Iglesias y conventos", icon: "⛪", filter: { cat: "ver", sub: "Iglesias y conventos" }, cover: "catedral-del-cusco" },
    { name: "Miradores", icon: "🌅", filter: { cat: "ver", sub: "Miradores" }, cover: "cristo-blanco" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y calles" }, cover: "mercado-de-san-pedro" },
    { name: "Cusco gratis", icon: "💸", filter: { prices: [0] }, cover: "plaza-de-san-blas" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio", sub: "Con chicos" }, cover: "awana-kancha" },
    { name: "Valle Sagrado", icon: "🌽", filter: { cat: "escapadas", sub: "Valle Sagrado" }, cover: "pueblo-de-ollantaytambo" },
    { name: "Excursiones", icon: "⛰️", filter: { cat: "escapadas" }, cover: "salineras-de-maras" }
  ],

  zones: [
    { name: "Plaza de Armas y San Blas", barrios: ["Plaza de Armas", "San Blas"] },
    { name: "San Pedro y El Sol", barrios: ["San Pedro y San Francisco", "Avenida El Sol y Qoricancha"] },
    { name: "Las alturas del Cusco", barrios: ["Sacsayhuamán y alrededores", "San Cristóbal y Santa Ana"] },
    { name: "Wanchaq", barrios: ["Wanchaq y La Cultura"] },
    { name: "Valle Sagrado", barrios: ["Pisac", "Urubamba y Maras", "Ollantaytambo"] },
    { name: "Machu Picchu", barrios: ["Machu Picchu Pueblo"] },
    { name: "Fuera de Cusco", barrios: ["Fuera de Cusco"] }
  ],
  zonasDosDias: [["El centro y sus alturas", [0, 1, 2]], ["Valle Sagrado y Machu Picchu", [4, 5]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", lonche: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", futbol: "fútbol", ruinas: "inca", incas: "inca",
    shopping: "compras", souvenirs: "recuerdos", mall: "centro comercial", malls: "centro comercial",
    kiosco: "bodega", almacen: "bodega", super: "supermercado", museo: "museo", museos: "museo",
    trekking: "caminata", senderismo: "caminata", aguascalientes: "machu picchu"
  },

  /* Calendario: fechas en docs/fuentes-cusco.md. */
  events: [
    { m: [2, 3], when: "Febrero o marzo", icon: "🎉", name: "Carnaval", desc: "Comparsas, agua y espuma en las calles y pueblos." },
    { m: [3, 4], when: "Lunes Santo", icon: "⛪", name: "Señor de los Temblores", desc: "La gran procesión del patrono de la ciudad, en Semana Santa." },
    { m: [5, 6], when: "Antes de Corpus Christi", icon: "🏔️", name: "Qoyllur Rit'i", desc: "Peregrinación andina a la montaña, con danzas." },
    { m: [5, 6], when: "Mayo o junio", icon: "🕯️", name: "Corpus Christi", desc: "Las imágenes de las parroquias recorren la Plaza de Armas." },
    { m: [6], when: "24 de junio", icon: "☀️", name: "Inti Raymi", desc: "La fiesta del sol, desde el Qoricancha hasta Sacsayhuamán. Reservá con mucha anticipación." },
    { m: [7], when: "Mediados de julio", icon: "💃", name: "Virgen del Carmen de Paucartambo", desc: "Días de danzas y máscaras en el pueblo de Paucartambo." },
    { m: [12], when: "24 de diciembre", icon: "🎄", name: "Santurantikuy", desc: "Feria de artesanías navideñas en la Plaza de Armas." }
  ],

  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 106 pide una ambulancia y el 105 llama a la policía." },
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
    "Tren a Machu Picchu": [["Machu Picchu Pueblo", -13.15585, -72.52397], ["Ollantaytambo", -13.26307, -72.27050], ["Poroy", -13.49463, -72.04234], ["San Pedro", -13.52161, -71.98370], ["Urubamba", -13.30848, -72.11985], ["Wanchaq", -13.52544, -71.97116]]
  }
};
