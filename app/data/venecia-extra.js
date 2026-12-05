/* Datos complementarios de Venecia (tarjeta #370): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.venecia = {
  tz: "Europe/Rome",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛪", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "🕯️", name: "Entre iglesias", desc: "3 iglesias o basílicas", n: 3, sub: "Iglesias" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "bacari", icon: "🍷", name: "De bacaro en bacaro", desc: "3 bacari", n: 3, sub: "Bacari y cicchetti" },
    { id: "helado", icon: "🍨", name: "Gelato", desc: "2 heladerías", n: 2, sub: "Heladerías" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🦁", name: "Veneciano honorario", desc: "20 lugares visitados", n: 20 }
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
      "Adaptador de enchufe tipo F o L (230 V)",
      "Reservar con anticipación el Palazzo Ducale y la basílica",
      "Si vas solo por el día, mirar en la web oficial si hay que pagar o registrar el ingreso",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: bus o barco",
      "Comprar el boleto o el pase del vaporetto y validarlo",
      "Llevar un pañuelo para entrar a las iglesias con los hombros tapados"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "⛪", filter: { q: "imperdible" }, cover: "basilica-di-san-marco" },
    { name: "Iglesias", icon: "🕯️", filter: { cat: "ver", sub: "Iglesias" }, cover: "santa-maria-della-salute" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "gallerie-dell-accademia" },
    { name: "Bacari y cicchetti", icon: "🍷", filter: { cat: "comer", sub: "Bacari y cicchetti" } },
    { name: "Heladerías", icon: "🍨", filter: { cat: "comer", sub: "Heladerías" } },
    { name: "Artesanías", icon: "🎭", filter: { cat: "compras", sub: "Artesanías" } },
    { name: "Venecia gratis", icon: "💸", filter: { prices: [0] }, cover: "ponte-di-rialto" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "San Marco", barrios: ["San Marco"] },
    { name: "Castello", barrios: ["Castello"] },
    { name: "Cannaregio", barrios: ["Cannaregio"] },
    { name: "San Polo y Santa Croce", barrios: ["San Polo y Santa Croce"] },
    { name: "Dorsoduro y Giudecca", barrios: ["Dorsoduro", "Giudecca y San Giorgio"] },
    { name: "Murano, Burano y Torcello", barrios: ["Murano, Burano y Torcello"] }
  ],
  zonasDosDias: [["San Marco y Castello", [0, 1]], ["Cannaregio, Rialto y Dorsoduro", [2, 3, 4]]],
  zonaChicos: 0,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    gelato: "helado", heladeria: "helado", kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercado", alimentari: "almacenes", cicchetti: "bacari", barco: "vaporetto", gondolas: "gondola"
  },

  /* Calendario: fechas en docs/fuentes-venecia.md. */
  events: [
    { m: [1, 2], when: "Antes de la Cuaresma", icon: "🎭", name: "Carnaval de Venecia", desc: "Máscaras, desfiles y fiestas por toda la ciudad." },
    { m: [4], when: "25 de abril", icon: "🌹", name: "San Marcos", desc: "Fiesta del patrono; la costumbre es regalar un pimpollo de rosa." },
    { m: [5], when: "El domingo de la Ascensión", icon: "💍", name: "Festa della Sensa", desc: "La ciudad recuerda su boda simbólica con el mar." },
    { m: [5, 6], when: "El domingo de Pentecostés", icon: "🚣", name: "Vogalonga", desc: "Miles de remeros recorren la laguna." },
    { m: [7], when: "Tercer fin de semana de julio", icon: "🎆", name: "Redentore", desc: "Puente de barcas hasta la Giudecca y fuegos artificiales." },
    { m: [8, 9], when: "De fines de agosto a comienzos de septiembre", icon: "🎬", name: "Festival de Cine", desc: "Estrenos y alfombra roja en el Lido." },
    { m: [9], when: "Primer domingo de septiembre", icon: "⛵", name: "Regata Storica", desc: "Desfile de barcos antiguos y carreras por el Gran Canal." },
    { m: [11], when: "21 de noviembre", icon: "🕯️", name: "Festa della Salute", desc: "Un puente provisorio lleva a la basílica de la Salute." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Entrata · Uscita", d: "Entrada y salida." },
      { t: "Aperto · Chiuso", d: "Abierto y cerrado." },
      { t: "Calle · Campo · Fondamenta", d: "Así se llaman las calles angostas, las plazas y las orillas." },
      { t: "Sestiere", d: "Cada uno de los seis barrios del centro; la numeración de las casas va por barrio." },
      { t: "Binario", d: "Andén, en las estaciones de tren." },
      { t: "Sciopero", d: "Paro: si lo ves en el transporte, revisá cómo moverte ese día." },
      { t: "Tabaccheria · Alimentari", d: "El kiosco con la T (boletos y tarjetas) y el almacén de barrio." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 118. Los hospitales grandes tienen guardia (Pronto Soccorso)." },
      { t: "Farmacias", d: "Tienen una cruz verde. De noche y los domingos hay farmacias de turno." },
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
    "Línea 1": [["Piazzale Roma Scomenzera 'C'", 45.43985, 12.31784], ["Ferrovia 'E'", 45.43994, 12.32096], ["Riva di Biasio 'B'", 45.44200, 12.32567], ["San Marcuola 'A'", 45.44243, 12.32881], ["San Stae", 45.44176, 12.33081], ["Ca' D' Oro", 45.44055, 12.33389], ["Rialto Mercato", 45.43944, 12.33531], ["Rialto 'C'", 45.43744, 12.33539], ["San Silvestro", 45.43678, 12.33318], ["Sant'Angelo", 45.43559, 12.33036], ["San Tomà 'B'", 45.43517, 12.32792], ["Ca' Rezzonico", 45.43326, 12.32715], ["Accademia 'A'", 45.43174, 12.32853], ["Giglio", 45.43143, 12.33264], ["Salute", 45.43118, 12.33437], ["San Marco Vallaresso 'B'", 45.43209, 12.33730], ["San Zaccaria (Danieli) 'F'", 45.43328, 12.34192], ["Arsenale 'B'", 45.43288, 12.34833], ["Giardini 'B'", 45.42984, 12.35484], ["S.Elena-Stadio Penzo 'C'", 45.42541, 12.36059], ["Lido Santa Maria Elisabetta 'C'", 45.41770, 12.36821]],
    "Línea 2": [["San Zaccaria (M.V.E.) 'B'", 45.43349, 12.34409], ["San Giorgio", 45.42947, 12.34222], ["Zitelle 'A'", 45.42664, 12.33767], ["Redentore", 45.42559, 12.33202], ["Giudecca Palanca 'A'", 45.42690, 12.32544], ["Zattere 'B'", 45.42924, 12.32627], ["San Basilio", 45.43052, 12.32082], ["Sacca Fisola 'A'", 45.42901, 12.31563], ["Tronchetto", 45.44029, 12.30655], ["Tronchetto Mercato", 45.44137, 12.30938], ["Piazzale Roma Santa Chiara 'G'", 45.43883, 12.31906], ["Ferrovia 'C'", 45.44036, 12.32142], ["San Marcuola 'A'", 45.44243, 12.32881], ["Rialto 'C'", 45.43744, 12.33539], ["San Tomà 'B'", 45.43517, 12.32792], ["San Samuele", 45.43348, 12.32759], ["Accademia 'A'", 45.43174, 12.32853], ["San Marco Giardinetti", 45.43230, 12.33800]]
  }
};
