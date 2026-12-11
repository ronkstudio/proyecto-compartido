/* Datos complementarios de Sídney (tarjeta #407): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.sidney = {
  tz: "Australia/Sydney",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛵", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museos y galerías" },
    { id: "playas", icon: "🏖️", name: "Entre las banderas", desc: "3 playas", n: 3, sub: "Playas" },
    { id: "jardines", icon: "🌿", name: "Al aire libre", desc: "3 parques y jardines", n: 3, sub: "Parques y jardines" },
    { id: "mar", icon: "🦪", name: "Del mar a la mesa", desc: "2 lugares de pescados y mariscos", n: 2, sub: "Pescados y mariscos" },
    { id: "cafe", icon: "☕", name: "Cafetero", desc: "3 cafés", n: 3, sub: "Cafés" },
    { id: "pubs", icon: "🍺", name: "De pub en pub", desc: "2 pubs históricos", n: 2, sub: "Pubs históricos" },
    { id: "barco", icon: "⛴️", name: "Por el puerto", desc: "Un paseo en barco", n: 1, sub: "En barco" },
    { id: "monte", icon: "🐨", name: "Hacia las montañas", desc: "Una excursión de montaña o naturaleza", n: 1, sub: "Montañas y naturaleza" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🦘", name: "Sidneyense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: ["sydney-opera-house", "sydney-harbour-bridge", "circular-quay", "the-rocks", "bondi-beach", "manly-beach", "royal-botanic-garden-sydney",
      "art-gallery-of-new-south-wales", "mrs-macquarie-s-chair", "taronga-zoo-sydney", "echo-point-y-las-tres-hermanas", "opera-bar"],
    1: ["7-eleven-george-street", "7-eleven-wynyard", "coles-manly"]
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
      "Visa o autorización electrónica para Australia, pedida antes de salir (solo en la web oficial del gobierno)",
      "Seguro de viaje con cobertura médica",
      "Reservas de BridgeClimb, funciones en la Ópera y restaurantes muy pedidos"
    ] },
    { title: "En la valija", items: [
      "Protector solar, gorra y lentes de sol: el sol es muy fuerte",
      "Calzado cómodo para caminar",
      "Traje de baño y un abrigo liviano",
      "Adaptador de enchufe australiano"
    ] },
    { title: "Al llegar", items: [
      "Declarar en la aduana la comida y los productos de origen animal o vegetal",
      "Mirar la web de playas antes de meterse al agua",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  collections: [
    { name: "Clásicos de Sídney", icon: "⛵", filter: { q: "imperdible" }, cover: "sydney-opera-house" },
    { name: "Playas y mar", icon: "🏖️", filter: { q: "playa" }, cover: "bondi-beach" },
    { name: "Gratis", icon: "💸", filter: { q: "gratis" }, cover: "royal-botanic-garden-sydney" },
    { name: "Museos y arte", icon: "🎨", filter: { q: "museo" }, cover: "art-gallery-of-new-south-wales" },
    { name: "Vistas", icon: "🌇", filter: { q: "vistas" }, cover: "mrs-macquarie-s-chair" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "taronga-zoo-sydney" }
  ],

  zones: [
    { name: "El puerto y el centro", barrios: ["Centro y Circular Quay", "The Rocks y Barangaroo"] },
    { name: "Darling Harbour y alrededores", barrios: ["Darling Harbour y Pyrmont", "Newtown y Glebe"] },
    { name: "Surry Hills y el este", barrios: ["Surry Hills y Darlinghurst", "Paddington y Moore Park", "Potts Point y Woolloomooloo"] },
    { name: "Las playas del este", barrios: ["Bondi y playas del este"] },
    { name: "El norte y Manly", barrios: ["Manly", "North Sydney y Mosman"] }
  ],
  zonasDosDias: [["El puerto y el centro", [0]], ["Playas y barrios", [3, 2]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "coctel", cocktail: "coctel", rooftop: "azotea", vistas: "vista",
    kiosco: "almacén", market: "almacén", super: "supermercado", opera: "ópera", canguro: "animales", koala: "koalas"
  },
  events: [
    { m: [1], when: "Enero", icon: "🎭", name: "Festival de Sídney", desc: "Teatro, música y arte en toda la ciudad durante el verano." },
    { m: [2, 3], when: "Febrero y marzo", icon: "🏳️‍🌈", name: "Mardi Gras", desc: "El gran festival del orgullo, con desfile por Oxford Street." },
    { m: [3, 4], when: "Marzo y abril", icon: "🎡", name: "Royal Easter Show", desc: "Feria rural y parque de juegos en el Parque Olímpico, para Pascua." },
    { m: [5, 6], when: "Mayo y junio", icon: "💡", name: "Vivid Sydney", desc: "Luces proyectadas sobre la Ópera y el puerto, con música y charlas." },
    { m: [8], when: "Agosto", icon: "🏃", name: "City2Surf", desc: "La carrera popular desde el centro hasta Bondi." },
    { m: [10, 11], when: "Octubre y noviembre", icon: "🗿", name: "Sculpture by the Sea", desc: "Esculturas al aire libre en la costa de Bondi." },
    { m: [12], when: "31 de diciembre", icon: "🎆", name: "Fuegos de Año Nuevo", desc: "El gran show de fuegos sobre el puente y la Ópera. Hay que llegar muy temprano." }
  ],

  practicalMore: [
    { icon: "🥧", title: "Comer en Sídney", items: [
      { t: "Meat pie", d: "El pastel de carne individual, el bocado más australiano." },
      { t: "Café", d: "Se toma muy buen café: el más pedido es el flat white." },
      { t: "Recargos", d: "Los domingos y feriados muchos locales suman un recargo: suele avisarlo el menú." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Convenience store y milk bar", d: "Así se llaman los kioscos y almacenes de barrio." },
      { t: "Woolworths y Coles", d: "Las dos grandes cadenas de supermercados." }
    ] }
  ],

  photos: {
  },
  stations: {
    "Trenes": [["Central", -33.88388, 151.20597], ["Town Hall", -33.87357, 151.20685], ["Wynyard", -33.86599, 151.20581], ["Circular Quay", -33.86136, 151.21072], ["St James", -33.87090, 151.21182], ["Museum", -33.87590, 151.21000], ["Martin Place", -33.86728, 151.21121], ["Kings Cross", -33.87449, 151.22223], ["Bondi Junction", -33.89124, 151.24846], ["Redfern", -33.89229, 151.19833], ["Newtown", -33.89792, 151.17961], ["Milsons Point", -33.84586, 151.21179], ["North Sydney", -33.84121, 151.20746]]
  }

};
