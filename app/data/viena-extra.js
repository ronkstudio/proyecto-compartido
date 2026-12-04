/* Datos complementarios de Viena (tarjeta #314): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.viena = {
  tz: "Europe/Vienna",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🎻", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "palacios", icon: "👑", name: "Vida imperial", desc: "3 palacios", n: 3, sub: "Palacios" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos de arte", n: 3, sub: "Museos de arte" },
    { id: "cafes", icon: "☕", name: "Cultura de café", desc: "3 cafés vieneses", n: 3, sub: "Cafés vieneses" },
    { id: "heuriger", icon: "🍷", name: "Vino nuevo", desc: "2 tabernas de vino", n: 2, sub: "Heuriger (tabernas de vino)" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇦🇹", name: "Vienés honorario", desc: "20 lugares visitados", n: 20 }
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
      "Adaptador de enchufe tipo F (230 V)",
      "Reservar con anticipación la Ópera y los conciertos que no querés perderte",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: tren, colectivo o taxi",
      "Sacar el boleto o el pase de transporte y validarlo",
      "Llevar algo de efectivo para puestos y bares chicos"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🎻", filter: { q: "imperdible" }, cover: "palacio-de-schonbrunn" },
    { name: "Palacios", icon: "👑", filter: { cat: "ver", sub: "Palacios" }, cover: "belvedere-superior" },
    { name: "Museos de arte", icon: "🖼️", filter: { cat: "ver", sub: "Museos de arte" }, cover: "museo-de-historia-del-arte" },
    { name: "Cafés vieneses", icon: "☕", filter: { cat: "comer", sub: "Cafés vieneses" } },
    { name: "Tabernas de vino", icon: "🍷", filter: { cat: "noche", sub: "Heuriger (tabernas de vino)" } },
    { name: "Música", icon: "🎼", filter: { cat: "ocio", sub: "Ópera y música" } },
    { name: "Viena gratis", icon: "💸", filter: { prices: [0] }, cover: "casa-hundertwasser" },
    { name: "Excursiones de un día", icon: "🍇", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Innere Stadt", barrios: ["Innere Stadt"] },
    { name: "Mariahilf y Neubau", barrios: ["Mariahilf y Neubau"] },
    { name: "Landstraße y Belvedere", barrios: ["Landstraße y Belvedere"] },
    { name: "Schönbrunn y Hietzing", barrios: ["Schönbrunn y Hietzing"] },
    { name: "Leopoldstadt y Prater", barrios: ["Leopoldstadt y Prater"] },
    { name: "Wieden y Margareten", barrios: ["Wieden y Margareten"] },
    { name: "Josefstadt y Alsergrund", barrios: ["Josefstadt y Alsergrund"] },
    { name: "Döbling y colinas", barrios: ["Döbling y colinas"] },
    { name: "Ottakring y el oeste", barrios: ["Ottakring y el oeste"] }
  ],
  zonasDosDias: [["Centro y museos", [0, 1]], ["Belvedere y Schönbrunn", [2, 3]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", birra: "cerveza", cervezas: "cerveza", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    heladeria: "helado", eissalon: "helado", kiosco: "kiosco", trafik: "kiosco", greisslerei: "almacén", supermarkt: "supermercado",
    museos: "museo", milanesa: "schnitzel", futbol: "fútbol"
  },

  /* Calendario: fechas en docs/fuentes-viena.md. */
  events: [
    { m: [1], when: "1 de enero", icon: "🎼", name: "Concierto de Año Nuevo", desc: "El famoso concierto de la Filarmónica en el Musikverein; las entradas se sortean con mucha anticipación." },
    { m: [2, 3], when: "Jueves antes del miércoles de ceniza", icon: "💃", name: "Baile de la Ópera", desc: "El baile más famoso de la temporada de carnaval, en la Ópera Estatal." },
    { m: [4], when: "Abril", icon: "🏃", name: "Maratón de Viena", desc: "Miles de corredores y cortes de calles en el centro." },
    { m: [5, 6], when: "Mayo y junio", icon: "🎭", name: "Wiener Festwochen", desc: "El gran festival de teatro, música y artes de la ciudad." },
    { m: [6, 7], when: "Verano", icon: "🎸", name: "Fiesta de la isla del Danubio", desc: "Un enorme festival de música al aire libre y de acceso libre." },
    { m: [7, 8], when: "Julio y agosto", icon: "🎬", name: "Cine en la Rathausplatz", desc: "Óperas y conciertos en pantalla gigante frente al ayuntamiento." },
    { m: [10], when: "Octubre", icon: "🎞️", name: "Viennale", desc: "El festival internacional de cine de Viena." },
    { m: [11, 12], when: "Desde mediados de noviembre", icon: "🎄", name: "Mercados de Navidad", desc: "Puestos, ponche y luces en la Rathausplatz, Spittelberg y otras plazas." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Eingang · Ausgang", d: "Entrada y salida." },
      { t: "Geöffnet · Geschlossen", d: "Abierto y cerrado." },
      { t: "Bahnsteig", d: "Andén." },
      { t: "Trafik · Greißlerei", d: "La tabaquería que vende boletos y diarios, y el almacén de barrio." },
      { t: "Apotheke", d: "Farmacia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 144." },
      { t: "Farmacias", d: "Buscá el cartel Apotheke. De noche y los domingos hay farmacias de turno." },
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
