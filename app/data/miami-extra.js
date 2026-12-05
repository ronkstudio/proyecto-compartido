/* Datos complementarios de Miami (tarjeta #363): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.miami = {
  tz: "America/New_York",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🌴", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museos" },
    { id: "cubano", icon: "☕", name: "Cafecito", desc: "3 lugares de comida cubana", n: 3, sub: "Cubana" },
    { id: "playa", icon: "🏖️", name: "Pies en la arena", desc: "3 parques o playas", n: 3, sub: "Parques y playas" },
    { id: "michelin", icon: "⭐", name: "Mesa con estrella", desc: "Un restaurante de alta cocina", n: 1, sub: "Alta cocina" },
    { id: "musica", icon: "💃", name: "Noche con música", desc: "Un lugar con música en vivo", n: 1, sub: "Música en vivo" },
    { id: "barco", icon: "⛵", name: "Por el agua", desc: "Un paseo en barco o por el aire", n: 1, sub: "En barco y por el aire" },
    { id: "naturaleza", icon: "🐊", name: "Tierra de caimanes", desc: "Una salida a la naturaleza", n: 1, sub: "Naturaleza" },
    { id: "cayos", icon: "🏝️", name: "Rumbo a los Cayos", desc: "Una excursión de playas y cayos", n: 1, sub: "Playas y cayos" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🌺", name: "Miamense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: ["museo-y-jardines-vizcaya", "perez-art-museum-miami", "distrito-art-deco", "playa-de-south-beach-y-lummus-park",
      "calle-ocho", "wynwood-y-sus-murales", "jardin-botanico-fairchild", "versailles", "joe-s-stone-crab", "biltmore-hotel",
      "parque-nacional-everglades", "south-pointe-park"],
    1: ["bayside-marketplace", "tiger-mart-de-calle-ocho", "7-eleven-de-biscayne-boulevard", "holiday-inn-port-of-miami"]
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
      "Reservar auto y hotel, y preguntar por el cargo diario del hotel"
    ] },
    { title: "En la valija", items: [
      "Protector solar, gorra y traje de baño",
      "Un abrigo liviano para el aire acondicionado",
      "Repelente si vas a los Everglades",
      "Adaptador de enchufe, si hace falta"
    ] },
    { title: "Al llegar", items: [
      "Bajar las apps de transporte",
      "Mirar el pronóstico, sobre todo en temporada de huracanes",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  collections: [
    { name: "Clásicos de Miami", icon: "🌴", filter: { q: "imperdible" }, cover: "distrito-art-deco" },
    { name: "Sabor cubano", icon: "☕", filter: { q: "cubano" }, cover: "versailles" },
    { name: "Art déco", icon: "🏨", filter: { q: "art deco" }, cover: "distrito-art-deco" },
    { name: "Arte y murales", icon: "🎨", filter: { q: "arte" }, cover: "wynwood-y-sus-murales" },
    { name: "Playas", icon: "🏖️", filter: { q: "playa" }, cover: "playa-de-south-beach-y-lummus-park" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "museo-de-ciencia-frost" }
  ],

  zones: [
    { name: "South Beach", barrios: ["South Beach"] },
    { name: "Centro, Brickell y Wynwood", barrios: ["Downtown y Brickell", "Wynwood y Design District"] },
    { name: "Little Havana", barrios: ["Little Havana"] },
    { name: "Coral Gables y Coconut Grove", barrios: ["Coral Gables y Coconut Grove"] },
    { name: "Key Biscayne", barrios: ["Key Biscayne"] },
    { name: "Mid y North Beach", barrios: ["Mid y North Beach"] }
  ],
  zonasDosDias: [["South Beach", [0]], ["Centro, Wynwood y Little Havana", [1, 2]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "coctel", cocktail: "coctel", rooftop: "terraza", vistas: "vista",
    kiosco: "almacén", market: "almacén", super: "supermercado", outlet: "outlet"
  },
  events: [
    { m: [12], when: "Después de Navidad", icon: "🎊", name: "King Mango Strut", desc: "Un desfile en broma sobre la actualidad, en Coconut Grove, en los últimos días del año." },
    { m: [2], when: "Febrero", icon: "🍷", name: "Festival de comida y vino de South Beach", desc: "Degustaciones y cocineros conocidos, a fines de febrero." },
    { m: [2, 3], when: "Febrero y marzo", icon: "🎭", name: "Carnaval Miami", desc: "Varios días de eventos de la comunidad latina." },
    { m: [3], when: "Marzo", icon: "💃", name: "Calle Ocho", desc: "La gran fiesta callejera hispana de la Calle Ocho, con música y comida." },
    { m: [3], when: "Marzo", icon: "🎧", name: "Ultra Music Festival", desc: "Un enorme festival de música electrónica en el centro." },
    { m: [7], when: "4 de julio", icon: "🎆", name: "Día de la Independencia", desc: "Fuegos artificiales sobre la bahía y la playa." },
    { m: [12], when: "Principios de diciembre", icon: "🖼️", name: "Art Basel Miami Beach", desc: "La gran feria de arte, con muestras en toda la ciudad. Los hoteles se llenan." }
  ],

  practicalMore: [
    { icon: "🥪", title: "Comer en Miami", items: [
      { t: "Sándwich cubano", d: "Pan, cerdo, jamón, queso y pepinillos, prensado y caliente: el clásico de la ciudad." },
      { t: "Propina e impuesto", d: "Al precio del menú se suman el impuesto y la propina. Mirá si la propina ya viene en la cuenta." },
      { t: "Reservas", d: "Los restaurantes de moda se llenan, sobre todo en temporada alta." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Convenience store y food market", d: "Así se llaman los kioscos y almacenes chicos: venden bebidas, snacks y cosas básicas." },
      { t: "Publix", d: "La cadena de supermercados más conocida de la Florida, con comida lista para llevar." }
    ] }
  ],

  photos: {
  },
  stations: {
  }
};
