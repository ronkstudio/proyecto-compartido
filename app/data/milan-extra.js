/* Datos complementarios de Milán (tarjeta #301): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.milan = {
  tz: "Europe/Rome",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛪", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "🕯️", name: "Entre iglesias", desc: "3 iglesias o basílicas", n: 3, sub: "Iglesias" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "milanesa", icon: "🍝", name: "Mesa milanesa", desc: "2 lugares de cocina milanesa", n: 2, sub: "Cocina milanesa" },
    { id: "helado", icon: "🍨", name: "Gelato", desc: "2 heladerías", n: 2, sub: "Heladerías" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇮🇹", name: "Milanés honorario", desc: "20 lugares visitados", n: 20 }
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
      "Reservar la visita a la Última Cena con mucha anticipación",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: metro, tren, colectivo o taxi",
      "Pagar el transporte con la tarjeta sin contacto o sacar un pase",
      "Llevar un pañuelo para entrar a las iglesias con los hombros tapados"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "⛪", filter: { q: "imperdible" }, cover: "duomo-di-milano" },
    { name: "Iglesias", icon: "🕯️", filter: { cat: "ver", sub: "Iglesias" }, cover: "basilica-di-sant-ambrogio" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "pinacoteca-di-brera" },
    { name: "Cocina milanesa", icon: "🍝", filter: { cat: "comer", sub: "Cocina milanesa" } },
    { name: "Aperitivo", icon: "🍸", filter: { q: "aperitivo" } },
    { name: "Moda y compras", icon: "👗", filter: { cat: "compras", sub: "Moda y diseño" } },
    { name: "Milán gratis", icon: "💸", filter: { prices: [0] }, cover: "parco-sempione" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Brera", barrios: ["Brera"] },
    { name: "Magenta y CityLife", barrios: ["Magenta y CityLife"] },
    { name: "Navigli y Ticinese", barrios: ["Navigli y Ticinese"] },
    { name: "Sempione y Chinatown", barrios: ["Sempione y Chinatown"] },
    { name: "Isola y Porta Nuova", barrios: ["Isola y Porta Nuova"] },
    { name: "Centrale y Porta Venezia", barrios: ["Centrale y Porta Venezia"] },
    { name: "Porta Romana", barrios: ["Porta Romana"] }
  ],
  zonasDosDias: [["Centro y Brera", [0, 1]], ["Magenta, Navigli y Sempione", [2, 3, 4]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    gelato: "helado", heladeria: "helado", kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercado",
    alimentari: "almacenes", tabaccheria: "kioscos", edicola: "kioscos", museo: "museo", museos: "museo",
    cenacolo: "última cena", futbol: "estadio"
  },

  /* Calendario: fechas en docs/fuentes-milan.md. */
  events: [
    { m: [1], when: "6 de enero", icon: "👑", name: "Desfile de los Reyes Magos", desc: "El Corteo dei Re Magi recorre el centro el día de Epifanía." },
    { m: [2, 3], when: "Febrero o marzo", icon: "🎭", name: "Carnaval Ambrosiano", desc: "El carnaval de Milán termina unos días después que en el resto de Italia." },
    { m: [2, 9], when: "Febrero y septiembre", icon: "👗", name: "Semana de la Moda", desc: "Desfiles y mucho movimiento; los hoteles suben mucho de precio." },
    { m: [4], when: "Abril", icon: "🪑", name: "Salone del Mobile y Fuorisalone", desc: "La gran semana del diseño: muestras por toda la ciudad. Reservá alojamiento con tiempo." },
    { m: [6], when: "Fines de junio", icon: "🌈", name: "Milano Pride", desc: "Desfile y festival del orgullo." },
    { m: [9], when: "Septiembre", icon: "🏎️", name: "Gran Premio de Italia", desc: "La Fórmula 1 corre en el autódromo de Monza, cerca de Milán." },
    { m: [12], when: "7 de diciembre", icon: "🎄", name: "Sant'Ambrogio", desc: "La fiesta del patrono de la ciudad, con la feria Oh Bej! Oh Bej! junto al Castello y la apertura de temporada de la Scala." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Entrata · Uscita", d: "Entrada y salida." },
      { t: "Aperto · Chiuso", d: "Abierto y cerrado." },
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
  }
};
