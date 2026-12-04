/* Datos complementarios de Praga (tarjeta #312): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.praga = {
  tz: "Europe/Prague",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏰", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "🕯️", name: "Cien torres", desc: "3 iglesias o sinagogas", n: 3, sub: "Iglesias y sinagogas" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "checa", icon: "🥟", name: "Mesa checa", desc: "2 lugares de cocina checa", n: 2, sub: "Cocina checa" },
    { id: "cerveza", icon: "🍺", name: "Na zdraví", desc: "2 cervecerías o tabernas", n: 2, sub: "Cervecerías y tabernas" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇨🇿", name: "Praguense honorario", desc: "20 lugares visitados", n: 20 }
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
      "Pasaporte o documento vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo E (230 V)",
      "Reservar con anticipación las salas de conciertos que no querés perderte",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: colectivo y metro, o taxi",
      "Comprar un pase de transporte si vas a moverte mucho",
      "Llevar calzado cómodo para los adoquines"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏰", filter: { q: "imperdible" }, cover: "castillo-de-praga" },
    { name: "Iglesias y sinagogas", icon: "🕯️", filter: { cat: "ver", sub: "Iglesias y sinagogas" }, cover: "catedral-de-san-vito" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "museo-nacional" },
    { name: "Cocina checa", icon: "🥟", filter: { cat: "comer", sub: "Cocina checa" } },
    { name: "Cafés históricos", icon: "☕", filter: { cat: "comer", sub: "Cafés y dulces" } },
    { name: "Cervecerías", icon: "🍺", filter: { cat: "noche", sub: "Cervecerías y tabernas" } },
    { name: "Praga gratis", icon: "💸", filter: { prices: [0] }, cover: "puente-de-carlos" },
    { name: "Excursiones de un día", icon: "🌲", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Staré Město y Josefov", barrios: ["Staré Město y Josefov"] },
    { name: "Hradčany", barrios: ["Hradčany"] },
    { name: "Malá Strana", barrios: ["Malá Strana"] },
    { name: "Nové Město y Vyšehrad", barrios: ["Nové Město y Vyšehrad"] },
    { name: "Holešovice y Letná", barrios: ["Holešovice y Letná"] },
    { name: "Vinohrady", barrios: ["Vinohrady"] },
    { name: "Žižkov", barrios: ["Žižkov"] },
    { name: "Smíchov", barrios: ["Smíchov"] },
    { name: "Karlín", barrios: ["Karlín"] }
  ],
  zonasDosDias: [["Castillo y Malá Strana", [1, 2]], ["Ciudad Vieja y Nueva", [0, 3]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", birra: "cerveza", pivo: "cerveza", cervezas: "cerveza", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    heladeria: "helado", gelato: "helado", kiosco: "kiosco", trafika: "kiosco", vecerka: "almacén", potraviny: "almacén", supermercado: "supermercado",
    museos: "museo", hockey: "hockey", futbol: "fútbol"
  },

  /* Calendario: fechas en docs/fuentes-praga.md. */
  events: [
    { m: [3, 4], when: "Marzo o abril", icon: "🥚", name: "Lunes de Pascua", desc: "Es feriado: los supermercados y negocios grandes suelen cerrar." },
    { m: [5], when: "1 de mayo", icon: "💐", name: "Primero de mayo en Petřín", desc: "Según la tradición, las parejas se besan bajo un árbol en flor, junto a la estatua del poeta Mácha." },
    { m: [5, 6], when: "Mayo y junio", icon: "🎼", name: "Primavera de Praga", desc: "El gran festival de música clásica de la ciudad." },
    { m: [9], when: "28 de septiembre", icon: "🇨🇿", name: "Día de San Wenceslao", desc: "Feriado nacional en honor al patrono del país." },
    { m: [10], when: "Un fin de semana de octubre", icon: "💡", name: "Signal Festival", desc: "Proyecciones e instalaciones de luz en edificios del centro, Vinohrady y Karlín." },
    { m: [11], when: "17 de noviembre", icon: "🕯️", name: "Revolución de Terciopelo", desc: "Se recuerda 1989 con actos y velas en la avenida Národní." },
    { m: [12], when: "Diciembre", icon: "🎄", name: "Mercados de Navidad", desc: "El gran árbol y los puestos en la plaza de la Ciudad Vieja y en Wenceslao." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Vchod · Východ", d: "Entrada y salida." },
      { t: "Otevřeno · Zavřeno", d: "Abierto y cerrado." },
      { t: "Nástupiště", d: "Andén." },
      { t: "Potraviny · Večerka · Trafika", d: "Almacén, almacén que cierra tarde y kiosco." },
      { t: "Lékárna", d: "Farmacia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 155." },
      { t: "Farmacias", d: "Buscá el cartel Lékárna. De noche solo abren algunas." },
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
    "A": [["Bořislavka", 50.09837, 14.36359], ["Dejvická", 50.10044, 14.39382], ["Depo Hostivař", 50.07462, 14.51503], ["Hradčanská", 50.09721, 14.40375], ["Jiřího z Poděbrad", 50.07779, 14.45146], ["Malostranská", 50.09106, 14.40940], ["Muzeum", 50.07912, 14.43193], ["Můstek", 50.08321, 14.42482], ["Nemocnice Motol", 50.07548, 14.34186], ["Nádraží Veleslavín", 50.09612, 14.34910], ["Náměstí Míru", 50.07522, 14.44054], ["Petřiny", 50.08718, 14.34482], ["Skalka", 50.06841, 14.50863], ["Staroměstská", 50.08797, 14.41814], ["Strašnická", 50.07281, 14.49087], ["Želivského", 50.07795, 14.47633]],
    "B": [["Anděl", 50.06951, 14.40364], ["Florenc", 50.09055, 14.43692], ["Hloubětín", 50.10683, 14.53592], ["Hůrka", 50.05002, 14.34216], ["Invalidovna", 50.09672, 14.46270], ["Jinonice", 50.05410, 14.36911], ["Karlovo náměstí", 50.07435, 14.41629], ["Kolbenova", 50.11046, 14.51570], ["Křižíkova", 50.09244, 14.45057], ["Luka", 50.04597, 14.32090], ["Lužiny", 50.04448, 14.32977], ["Můstek", 50.08323, 14.42278], ["Nové Butovice", 50.05084, 14.35145], ["Náměstí Republiky", 50.08866, 14.42986], ["Národní třída", 50.07947, 14.42013], ["Palmovka", 50.10370, 14.47381], ["Radlická", 50.05830, 14.38715], ["Rajská zahrada", 50.10678, 14.55985], ["Smíchovské nádraží", 50.06073, 14.40908], ["Stodůlky", 50.04668, 14.30538], ["Vysočanská", 50.10998, 14.50055], ["Zličín", 50.05370, 14.29082], ["Černý Most", 50.10885, 14.57598], ["Českomoravská", 50.10601, 14.49096]],
    "C": [["Budějovická", 50.04404, 14.44925], ["Chodov", 50.03129, 14.49161], ["Florenc", 50.08963, 14.43888], ["Hlavní nádraží", 50.08317, 14.43386], ["Háje", 50.03087, 14.52797], ["I. P. Pavlova", 50.07387, 14.43028], ["Kačerov", 50.04169, 14.45994], ["Kobylisy", 50.12395, 14.45336], ["Letňany", 50.12421, 14.51610], ["Ládví", 50.12663, 14.46873], ["Muzeum", 50.07994, 14.43063], ["Nádraží Holešovice", 50.10856, 14.44036], ["Opatov", 50.02791, 14.50979], ["Pankrác", 50.05060, 14.43990], ["Pražského povstání", 50.05651, 14.43376], ["Prosek", 50.11920, 14.49874], ["Roztyly", 50.03732, 14.47763], ["Střížkov", 50.12651, 14.48914], ["Vltavská", 50.09975, 14.43842], ["Vyšehrad", 50.06268, 14.43051]]
  }
};
