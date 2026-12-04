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
    "M1": [["Amendola", 45.47368, 9.15097], ["Bande Nere", 45.46150, 9.13648], ["Bisceglie", 45.45538, 9.11293], ["Bonola", 45.49701, 9.11012], ["Buonarroti", 45.47040, 9.15529], ["Cadorna FN", 45.46822, 9.17648], ["Cairoli", 45.46870, 9.18170], ["Conciliazione", 45.46750, 9.16660], ["Cordusio", 45.46553, 9.18622], ["De Angeli", 45.46643, 9.14957], ["Duomo", 45.46464, 9.18948], ["Gambara", 45.46490, 9.14303], ["Gorla", 45.50614, 9.22274], ["Inganni", 45.45756, 9.12224], ["Lampugnano", 45.48948, 9.12717], ["Lima", 45.48035, 9.21098], ["Loreto", 45.48520, 9.21577], ["Lotto", 45.47863, 9.14443], ["Molino Dorino", 45.50514, 9.09331], ["Pagano", 45.46828, 9.16110], ["Palestro", 45.47162, 9.20216], ["Pasteur", 45.49028, 9.21796], ["Pero", 45.50873, 9.08552], ["Porta Venezia", 45.47531, 9.20592], ["Precotto", 45.51203, 9.22452], ["Primaticcio", 45.45941, 9.12926], ["QT8", 45.48599, 9.13702], ["Rho Fieramilano", 45.51979, 9.08735], ["Rovereto", 45.49553, 9.21954], ["San Babila", 45.46664, 9.19759], ["San Leonardo", 45.50112, 9.10153], ["Sesto 1º Maggio FS", 45.54165, 9.23839], ["Sesto Marelli", 45.52327, 9.22791], ["Sesto Rondò", 45.53433, 9.23157], ["Turro", 45.50044, 9.22102], ["Uruguay", 45.49386, 9.12025], ["Villa San Giovanni", 45.51730, 9.22604], ["Wagner", 45.46793, 9.15581]],
    "M2": [["Abbiategrasso-Chiesa Rossa", 45.43003, 9.17732], ["Assago Milanofiori Forum", 45.40180, 9.14560], ["Assago Milanofiori Nord", 45.40945, 9.15006], ["Bussero", 45.52530, 9.37592], ["Cadorna FN", 45.46814, 9.17715], ["Caiazzo", 45.48529, 9.20942], ["Cascina Antonietta", 45.54210, 9.42362], ["Cascina Burrona", 45.51738, 9.29784], ["Cascina Gobba", 45.51108, 9.26065], ["Cassina de' Pecchi", 45.52206, 9.36358], ["Centrale FS", 45.48448, 9.20321], ["Cernusco sul Naviglio", 45.52099, 9.33166], ["Cimiano", 45.50001, 9.24149], ["Cologno Centro", 45.52779, 9.28331], ["Cologno Nord", 45.53375, 9.29046], ["Cologno Sud", 45.52018, 9.27495], ["Crescenzago", 45.50531, 9.24844], ["Famagosta", 45.43688, 9.16824], ["Garibaldi FS", 45.48344, 9.18775], ["Gessate", 45.54519, 9.43640], ["Gioia", 45.48478, 9.19472], ["Gorgonzola", 45.53673, 9.40345], ["Lambrate FS", 45.48412, 9.23492], ["Lanza", 45.47177, 9.18234], ["Loreto", 45.48420, 9.21587], ["Moscova", 45.47708, 9.18439], ["Piola", 45.48106, 9.22611], ["Porta Genova", 45.45202, 9.16938], ["Romolo", 45.44374, 9.16772], ["Sant'Agostino", 45.45862, 9.16981], ["Sant'Ambrogio", 45.46136, 9.17296], ["Udine", 45.49166, 9.23683], ["Villa Fiorita", 45.52059, 9.34603], ["Villa Pompea", 45.52822, 9.38627], ["Vimodrone", 45.51577, 9.28601]],
    "M3": [["Affori Centro", 45.51355, 9.17398], ["Affori FN", 45.52162, 9.16831], ["Brenta", 45.44281, 9.21856], ["Centrale FS", 45.48481, 9.20265], ["Comasina", 45.52813, 9.16373], ["Corvetto", 45.44041, 9.22347], ["Crocetta", 45.45648, 9.19527], ["Dergano", 45.50555, 9.17959], ["Duomo", 45.46445, 9.18852], ["Lodi T.I.B.B.", 45.44677, 9.21083], ["Maciachini", 45.49770, 9.18504], ["Missori", 45.45987, 9.18949], ["Montenapoleone", 45.47006, 9.19283], ["Porta Romana", 45.45144, 9.20339], ["Porto di Mare", 45.43711, 9.23035], ["Repubblica", 45.47936, 9.19812], ["Rogoredo FS", 45.43359, 9.23807], ["San Donato", 45.42918, 9.25618], ["Sondrio", 45.49010, 9.20036], ["Turati", 45.47462, 9.19478], ["Zara", 45.49261, 9.19286]],
    "M4": [["Argonne", 45.46819, 9.23193], ["Bolivar", 45.45539, 9.15309], ["California", 45.45782, 9.16063], ["Coni Zugna", 45.45922, 9.16503], ["Dateo", 45.46811, 9.21845], ["De Amicis", 45.45926, 9.17754], ["Frattini", 45.45194, 9.14241], ["Gelsomini", 45.44981, 9.13586], ["Linate Aeroporto", 45.46287, 9.27822], ["Repetti", 45.46208, 9.24071], ["San Babila", 45.46599, 9.19752], ["San Cristoforo", 45.44178, 9.12987], ["Sant'Ambrogio", 45.46269, 9.17299], ["Santa Sofia", 45.45654, 9.18834], ["Segneri", 45.44696, 9.13083], ["Sforza-Policlinico", 45.45884, 9.19431], ["Stazione Forlanini", 45.46434, 9.23647], ["Susa", 45.46813, 9.22487], ["Tolstoj", 45.45375, 9.14802], ["Tricolore", 45.46797, 9.20790], ["Vetra", 45.45740, 9.18261]],
    "M5": [["Bicocca", 45.51473, 9.20538], ["Bignami", 45.52678, 9.21221], ["Ca' Granda - Pratocentenaro", 45.50724, 9.20114], ["Cenisio", 45.48737, 9.17226], ["Domodossola FN", 45.48133, 9.16202], ["Garibaldi FS", 45.48350, 9.18665], ["Gerusalemme", 45.48439, 9.16674], ["Isola", 45.48762, 9.19133], ["Istria", 45.50161, 9.19798], ["Lotto", 45.47961, 9.14388], ["Marche", 45.49634, 9.19500], ["Monumentale", 45.48508, 9.18052], ["Ponale", 45.52199, 9.20950], ["Portello", 45.48125, 9.15049], ["San Siro Ippodromo", 45.47598, 9.12903], ["San Siro Stadio", 45.47621, 9.11835], ["Segesta", 45.47617, 9.13798], ["Tre Torri", 45.47798, 9.15685], ["Zara", 45.49260, 9.19313]]
  }
};
