/* Datos complementarios de Orlando (tarjeta #405): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.orlando = {
  tz: "America/New_York",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🎢", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "parques", icon: "🏰", name: "Fan de los parques", desc: "4 parques temáticos", n: 4, sub: "Parques temáticos" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museos" },
    { id: "bbq", icon: "🍖", name: "Maestro parrillero", desc: "2 lugares de carnes y barbacoa", n: 2, sub: "Carnes y barbacoa" },
    { id: "alta", icon: "⭐", name: "Mesa de lujo", desc: "Un restaurante de alta cocina", n: 1, sub: "Alta cocina" },
    { id: "musica", icon: "🎸", name: "Noche con música", desc: "Un lugar con música en vivo", n: 1, sub: "Música en vivo" },
    { id: "barco", icon: "⛵", name: "Por el agua y el aire", desc: "Un paseo en bote, aerobote o helicóptero", n: 1, sub: "En barco y por el aire" },
    { id: "naturaleza", icon: "🐊", name: "Tierra de caimanes", desc: "Una salida a la naturaleza", n: 1, sub: "Naturaleza" },
    { id: "playa", icon: "🏖️", name: "Pies en la arena", desc: "Una excursión a la playa", n: 1, sub: "Playas y costa" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🌴", name: "Orlandense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: ["magic-kingdom", "epcot", "universal-studios-florida", "universal-islands-of-adventure", "universal-epic-universe", "disney-s-animal-kingdom",
      "disney-springs", "kennedy-space-center", "charles-hosmer-morse-museum-of-american-art", "winter-park-scenic-boat-tour", "wekiwa-springs-state-park", "park-avenue-de-winter-park"],
    1: ["circle-k-de-kissimmee", "motel-6-international-drive", "super-8-maingate"]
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
      "Visa de turista o autorización ESTA, según tu pasaporte (solo en webs .gov)",
      "Seguro de viaje con cobertura médica: la atención en Estados Unidos es muy cara",
      "Entradas de los parques y reservas de restaurantes con personajes"
    ] },
    { title: "En la valija", items: [
      "Calzado cómodo ya usado: se camina muchísimo",
      "Protector solar, gorra y botella para agua",
      "Poncho de lluvia y un abrigo liviano",
      "Adaptador de enchufe, si hace falta"
    ] },
    { title: "Al llegar", items: [
      "Bajar las apps de los parques",
      "Mirar el pronóstico, sobre todo en temporada de huracanes",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  collections: [
    { name: "Clásicos de Orlando", icon: "🎢", filter: { q: "imperdible" }, cover: "magic-kingdom" },
    { name: "Parques temáticos", icon: "🏰", filter: { q: "parque" }, cover: "universal-studios-florida" },
    { name: "Naturaleza", icon: "🐊", filter: { q: "naturaleza" }, cover: "wekiwa-springs-state-park" },
    { name: "Museos y arte", icon: "🎨", filter: { q: "museo" }, cover: "charles-hosmer-morse-museum-of-american-art" },
    { name: "Compras", icon: "🛍️", filter: { q: "outlet" }, cover: "orlando-international-premium-outlets" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "gatorland" }
  ],

  zones: [
    { name: "Walt Disney World", barrios: ["Walt Disney World", "Disney Springs y alrededores"] },
    { name: "Universal", barrios: ["Universal Orlando"] },
    { name: "International Drive y Sand Lake", barrios: ["International Drive", "Dr. Phillips y Sand Lake"] },
    { name: "Centro y Winter Park", barrios: ["Centro de Orlando", "Mills 50 y Loch Haven", "Winter Park"] },
    { name: "Kissimmee y Celebration", barrios: ["Kissimmee y Celebration"] }
  ],
  zonasDosDias: [["Walt Disney World", [0]], ["Universal e International Drive", [1, 2]]],
  zonaChicos: 0,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "coctel", cocktail: "coctel", rooftop: "terraza", vistas: "vista",
    kiosco: "almacén", market: "almacén", super: "supermercado", disney: "disney", universal: "universal"
  },
  events: [
    { m: [2, 3, 4], when: "De febrero a abril", icon: "🎭", name: "Mardi Gras en Universal", desc: "Desfile y recitales inspirados en el carnaval de Nueva Orleans, dentro del parque." },
    { m: [2], when: "Fines de febrero", icon: "🤠", name: "Rodeo Silver Spurs", desc: "El rodeo tradicional de Kissimmee." },
    { m: [3], when: "Marzo", icon: "🎨", name: "Festival de arte de Winter Park", desc: "Artistas exponen en las calles y el parque de Winter Park." },
    { m: [9, 10], when: "Septiembre y octubre", icon: "🎃", name: "Halloween Horror Nights", desc: "Universal se llena de casas del terror a la noche. No es para chicos." },
    { m: [9, 10], when: "Septiembre y octubre", icon: "🍬", name: "Fiesta de Halloween de Magic Kingdom", desc: "Noches especiales con disfraces y golosinas, con entrada aparte." },
    { m: [10, 11], when: "Otoño", icon: "🍷", name: "Festival de comida y vino de EPCOT", desc: "Puestos de cocina de muchos países alrededor del lago." },
    { m: [11, 12], when: "Noviembre y diciembre", icon: "🎄", name: "Navidad en los parques", desc: "Luces, desfiles y fiestas de Navidad en Disney y Universal. Hay mucha gente." }
  ],

  practicalMore: [
    { icon: "🍖", title: "Comer en Orlando", items: [
      { t: "Barbacoa", d: "Carne ahumada por horas, con salsas y guarniciones: un clásico del sur de Estados Unidos." },
      { t: "Porciones grandes", d: "Las porciones suelen ser enormes: se pueden compartir o llevar lo que sobra." },
      { t: "Propina e impuesto", d: "Al precio del menú se suman el impuesto y la propina. Mirá si la propina ya viene en la cuenta." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Convenience store", d: "Así se llaman los kioscos: venden bebidas, snacks y cosas básicas, muchas veces junto a la estación de servicio." },
      { t: "Publix", d: "La cadena de supermercados más conocida de la Florida, con comida lista para llevar." }
    ] }
  ],

  photos: {
  },
  stations: {
    "SunRail": [["DeBary", 28.85562, -81.32337], ["Sanford", 28.81367, -81.29848], ["Lake Mary", 28.75855, -81.31842], ["Longwood", 28.70153, -81.34523], ["Altamonte Springs", 28.66396, -81.35652], ["Maitland", 28.63473, -81.36221], ["Winter Park", 28.59710, -81.35187], ["AdventHealth", 28.57282, -81.37142], ["Lynx Central", 28.54847, -81.38093], ["Church Street", 28.53990, -81.38060], ["Orlando Health", 28.52591, -81.38165], ["Sand Lake Road", 28.45316, -81.36694], ["Meadow Woods", 28.38627, -81.37398], ["Tupperware", 28.34314, -81.39000], ["Kissimmee", 28.29388, -81.40390], ["Poinciana", 28.25885, -81.48433]]
  }

};
