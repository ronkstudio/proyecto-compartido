/* Datos complementarios de Salvador de Bahía (tarjeta #438): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario y fotos.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.salvador = {
  tz: "America/Bahia",
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "⛪", name: "Peregrino", desc: "3 iglesias", n: 3, sub: "Iglesias" },
    { id: "playas", icon: "🏖️", name: "Rey de la playa", desc: "3 playas", n: 3, sub: "Playas" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "fuertes", icon: "🏰", name: "Guardián de la bahía", desc: "2 fuertes o faros", n: 2, sub: "Fuertes y faros" },
    { id: "acaraje", icon: "🍤", name: "Probador de acarajé", desc: "2 lugares de cocina bahiana", n: 2, sub: "Cocina bahiana" },
    { id: "barrios", icon: "🗺️", name: "Explorador de la ciudad", desc: "Lugares en 4 barrios distintos", n: 4, barrios: true },
    { id: "honorario", icon: "🇧🇷", name: "Soteropolitano honorario", desc: "20 lugares visitados", n: 20 }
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
    { title: "Para el calor y la playa", items: [
      "Protector solar, gorra y ropa liviana",
      "Una campera fina para la lluvia, que cae fuerte entre abril y julio",
      "Calzado cómodo para las calles empedradas del centro histórico"
    ] }
  ],
  collections: [
    { name: "Clásicos de Salvador", icon: "🏛️", filter: { q: "imperdible" }, cover: "largo-do-pelourinho" },
    { name: "Playas", icon: "🏖️", filter: { cat: "ver", sub: "Playas" }, cover: "praia-do-porto-da-barra" },
    { name: "Iglesias", icon: "⛪", filter: { cat: "ver", sub: "Iglesias" }, cover: "igreja-senhor-do-bonfim" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "museu-afro-brasileiro" },
    { name: "Cocina bahiana", icon: "🍤", filter: { cat: "comer", sub: "Cocina bahiana" }, cover: "restaurante-tropicalia" },
    { name: "Salvador gratis", icon: "💸", filter: { prices: [0] }, cover: "largo-do-pelourinho" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "magic-games" },
    { name: "Excursiones", icon: "🚌", filter: { cat: "escapadas" }, cover: "ilha-de-itaparica" }
  ],
  zones: [
    { name: "Pelourinho y Centro Histórico", barrios: ["Pelourinho y Centro Histórico"] },
    { name: "Comercio y Ciudad Baja", barrios: ["Comercio y Ciudad Baja"] },
    { name: "Barra y Ondina", barrios: ["Barra y Ondina"] },
    { name: "Rio Vermelho y Amaralina", barrios: ["Rio Vermelho y Amaralina"] },
    { name: "Pituba, Stella Maris e Itapuã", barrios: ["Pituba, Stella Maris e Itapuã"] },
    { name: "Bonfim e Itapagipe", barrios: ["Bonfim e Itapagipe"] }
  ],
  zonasDosDias: [["Centro histórico y ciudad baja", [0, 1, 5]], ["Barra, Rio Vermelho y las playas", [2, 3, 4]]],
  zonaChicos: 2,
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", pousada: "posada",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", asado: "parrilla", carne: "parrilla",
    shopping: "compras", souvenirs: "recuerdos", mall: "centro comercial", malls: "centro comercial",
    kiosco: "almacén", banca: "kiosco", mercadinho: "almacén", autoservicio: "almacén", super: "supermercado", museo: "museo", museos: "museo",
    acaraje: "acarajé", moqueca: "cocina bahiana", capoeira: "capoeira", candomble: "candomblé", mar: "playas"
  },
  /* Calendario: fechas en docs/fuentes-salvador.md. */
  events: [
    { m: [12, 1, 2], when: "De diciembre a marzo", icon: "☀️", name: "Verano", desc: "Es temporada de calor y de playa: más gente y precios más altos, sobre todo en enero y febrero." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [2, 3], when: "Febrero o marzo, según el año", icon: "🎭", name: "Carnaval", desc: "El carnaval de Salvador dura una semana y es de los más grandes del mundo, con desfiles en el centro histórico, en Campo Grande y entre la Barra y Ondina. Las fechas cambian cada año: reservá con mucha anticipación." },
    { m: [3, 4], when: "Marzo o abril, según el año", icon: "🕊️", name: "Viernes Santo", desc: "Es feriado en muchos lugares: confirmá cómo funcionan comercios y transporte." },
    { m: [4], when: "21 de abril", icon: "🇧🇷", name: "Tiradentes", desc: "Feriado nacional." },
    { m: [5], when: "1 de mayo", icon: "🛠️", name: "Día del Trabajador", desc: "Feriado nacional." },
    { m: [7], when: "2 de julio", icon: "🎉", name: "Independencia de Bahía", desc: "Feriado del estado de Bahía, con desfiles y fiestas en la ciudad." },
    { m: [9], when: "7 de septiembre", icon: "🇧🇷", name: "Independencia de Brasil", desc: "Feriado nacional." },
    { m: [10], when: "12 de octubre", icon: "⛪", name: "Nuestra Señora Aparecida", desc: "Feriado nacional." },
    { m: [11], when: "2 y 15 de noviembre", icon: "🕯️", name: "Finados y República", desc: "Dos feriados nacionales." },
    { m: [11], when: "20 de noviembre", icon: "✊", name: "Día de la Conciencia Negra", desc: "Día en homenaje a Zumbi dos Palmares, con actividades culturales." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional, en plena temporada de verano." }
  ],
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 190 es la policía y el 192 es el servicio de ambulancia." },
      { t: "Playas", d: "Antes de bañarte, mirá el boletín de balneabilidad del organismo ambiental del estado: algunas playas no son aptas." },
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
    "Línea 1": [["Lapa", -12.98236, -38.51229], ["Campo da Pólvora", -12.97933, -38.50791], ["Brotas", -12.97932, -38.49908], ["Acesso Norte", -12.96892, -38.47701], ["Retiro", -12.95603, -38.47212], ["Bonocô", -12.98387, -38.48378], ["Bom Juá", -12.94072, -38.47053], ["Pirajá", -12.92432, -38.46753], ["Campinas", -12.91556, -38.46232], ["Rodoviária", -12.89612, -38.44459]],
    "Línea 2": [["Acesso Norte", -12.96892, -38.47701], ["Detran", -12.97801, -38.47110], ["Iguatemi", -12.97838, -38.46343], ["Pernambués", -12.97565, -38.45785], ["Imbuí", -12.96449, -38.43622], ["CAB", -12.95573, -38.42901], ["Pituaçu", -12.94542, -38.42134], ["Flamboyant", -12.93793, -38.40573], ["Tamburugy", -12.93459, -38.39449], ["Bairro da Paz", -12.92573, -38.38123], ["Mussurunga", -12.92151, -38.35902], ["Aeroporto", -12.90419, -38.34109]]
  }
};
