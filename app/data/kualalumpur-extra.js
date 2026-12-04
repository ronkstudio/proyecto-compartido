/* Datos complementarios de Kuala Lumpur (tarjeta #310): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.kualalumpur = {
  tz: "Asia/Kuala_Lumpur",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏙️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "templos", icon: "🛕", name: "Templos y mezquitas", desc: "3 templos o mezquitas", n: 3, sub: "Templos y mezquitas" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "puestos", icon: "🍢", name: "Comida de puesto", desc: "2 puestos o patios de comida", n: 2, sub: "Puestos y patios de comida" },
    { id: "kopitiam", icon: "☕", name: "Kopitiam", desc: "2 cafés tradicionales", n: 2, sub: "Cafés y kopitiam" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇲🇾", name: "KLite honorario", desc: "20 lugares visitados", n: 20 }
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
      "Pasaporte vigente por al menos seis meses, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo G (240 V)",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Ropa liviana y una prenda para cubrir hombros y piernas",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: tren, colectivo o auto por aplicación",
      "Instalar Grab y conseguir una tarjeta Touch 'n Go",
      "Llevar paraguas: las lluvias de la tarde son fuertes"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏙️", filter: { q: "imperdible" }, cover: "petronas-towers" },
    { name: "Templos y mezquitas", icon: "🛕", filter: { cat: "ver", sub: "Templos y mezquitas" }, cover: "batu-caves" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "islamic-arts-museum-malaysia" },
    { name: "Comida de la calle", icon: "🍢", filter: { cat: "comer", sub: "Puestos y patios de comida" } },
    { name: "Bares en altura", icon: "🍸", filter: { cat: "noche", sub: "Bares en altura" } },
    { name: "Mercados y ferias", icon: "🧺", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "central-market" },
    { name: "Kuala Lumpur gratis", icon: "💸", filter: { prices: [0] }, cover: "batu-caves" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "KLCC y Ampang", barrios: ["KLCC y Ampang"] },
    { name: "Chinatown y centro histórico", barrios: ["Chinatown y centro histórico"] },
    { name: "Bukit Bintang", barrios: ["Bukit Bintang"] },
    { name: "Jardines del Lago", barrios: ["Jardines del Lago"] },
    { name: "Brickfields y KL Sentral", barrios: ["Brickfields y KL Sentral"] },
    { name: "Chow Kit y Kampung Baru", barrios: ["Chow Kit y Kampung Baru"] },
    { name: "Bangsar y Mid Valley", barrios: ["Bangsar y Mid Valley"] }
  ],
  zonasDosDias: [["Torres y Bukit Bintang", [0, 2]], ["Centro histórico y jardines", [1, 3, 4]]],
  zonaChicos: 0,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", kopitiam: "cafés",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mamak: "mamak", kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercado",
    petronas: "torres", menara: "torre", masjid: "mezquita", pasar: "mercado", museo: "museo", museos: "museo"
  },

  /* Calendario: fechas en docs/fuentes-kualalumpur.md. Las fiestas de calendario lunar cambian de mes cada año. */
  events: [
    { m: [1, 2], when: "Enero o febrero", icon: "🪔", name: "Thaipusam", desc: "La gran procesión hindú que termina en Batu Caves. Va muchísima gente." },
    { m: [2], when: "Febrero de 2027", icon: "🧧", name: "Año Nuevo chino", desc: "Faroles, danzas del león y muchos comercios cerrados unos días." },
    { m: [3], when: "Marzo de 2027", icon: "🌙", name: "Hari Raya Aidilfitri", desc: "El fin del Ramadán. Mucha gente viaja a ver a la familia y hay cierres." },
    { m: [5], when: "Mayo de 2027", icon: "🪷", name: "Wesak", desc: "La fiesta budista, con procesiones y velas en los templos." },
    { m: [8], when: "31 de agosto", icon: "🇲🇾", name: "Día Nacional (Merdeka)", desc: "Desfile y fuegos artificiales por la independencia." },
    { m: [9], when: "16 de septiembre", icon: "🎉", name: "Día de Malasia", desc: "Feriado que celebra la formación del país." },
    { m: [10, 11], when: "Octubre o noviembre", icon: "✨", name: "Deepavali", desc: "La fiesta de las luces: Little India se llena de colores." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Masuk · Keluar", d: "Entrada y salida." },
      { t: "Buka · Tutup", d: "Abierto y cerrado." },
      { t: "Jalan · Lorong", d: "Calle y callejón." },
      { t: "Tandas", d: "Baño." },
      { t: "Kedai runcit", d: "El almacén de barrio." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 999. Los hospitales grandes tienen guardia." },
      { t: "Farmacias", d: "Hay cadenas en casi todos los centros comerciales." },
      { t: "Mosquitos", d: "Usá repelente, sobre todo en parques y selva." },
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
    "Ampang y Sri Petaling": [["Alam Sutera", 3.05465, 101.65654], ["Ampang", 3.15051, 101.76016], ["Awan Besar", 3.06201, 101.67065], ["Bandar Puteri", 3.01693, 101.61299], ["Bandar Tasik Selatan", 3.07607, 101.71131], ["Bandar Tun Razak", 3.08963, 101.71243], ["Bandaraya", 3.15555, 101.69445], ["Bukit Jalil", 3.05813, 101.69220], ["Cahaya", 3.14066, 101.75660], ["Cempaka", 3.13850, 101.75304], ["Chan Sow Lin", 3.12775, 101.71566], ["Cheras", 3.11274, 101.71432], ["Hang Tuah", 3.13987, 101.70616], ["IOI Puchong Jaya", 3.04805, 101.62106], ["Kinrara BK5", 3.05045, 101.64426], ["Maluri", 3.12329, 101.72693], ["Masjid Jamek (AG SP)", 3.14947, 101.69641], ["Miharja", 3.12096, 101.71787], ["Muhibbah", 3.06192, 101.66260], ["PWTC", 3.16656, 101.69359], ["Pandan Indah", 3.13479, 101.74667], ["Pandan Jaya", 3.13026, 101.73899], ["Plaza Rakyat", 3.14455, 101.70179], ["Puchong Perdana", 3.00781, 101.60528], ["Puchong Prima", 2.99988, 101.59682], ["Pudu", 3.13495, 101.71205], ["Pusat Bandar Puchong", 3.03324, 101.61611], ["Putra Heights", 2.99596, 101.57554], ["Salak Selatan", 3.10207, 101.70632], ["Sentul", 3.17859, 101.69551], ["Sentul Timur", 3.18583, 101.69533], ["Sri Petaling", 3.06150, 101.68709], ["Sultan Ismail", 3.16118, 101.69413], ["Sungai Besi", 3.06393, 101.70805], ["Taman Perindustrian Puchong", 3.02271, 101.61355], ["Titiwangsa", 3.17359, 101.69526]],
    "Kajang": [["Bandar Tun Hussein Onn", 3.04837, 101.77504], ["Bandar Utama", 3.14671, 101.61878], ["Bukit Bintang (KG)", 3.14650, 101.71098], ["Bukit Dukung", 3.02645, 101.77113], ["Cheras 11 Miles", 3.04132, 101.77340], ["Cochrane", 3.13238, 101.72315], ["Kajang (KG)", 2.98315, 101.79039], ["Kota Damansara", 3.15023, 101.57870], ["Kwasa Damansara", 3.17645, 101.57240], ["Kwasa Sentral", 3.16986, 101.56487], ["Maluri", 3.12467, 101.72724], ["Merdeka", 3.14218, 101.70227], ["Mutiara Damansara", 3.15521, 101.60873], ["Muzium Negara", 3.13719, 101.68736], ["Pasar Seni", 3.14249, 101.69636], ["Phileo Damansara", 3.12933, 101.64295], ["Pusat Bandar Damansara", 3.14330, 101.66233], ["Semantan", 3.15098, 101.66531], ["Sri Raya", 3.06219, 101.77299], ["Stadium Kajang", 2.99410, 101.78626], ["Sungai Jernih", 3.00082, 101.78413], ["Surian", 3.14967, 101.59366], ["Taman Connaught", 3.07921, 101.74514], ["Taman Midah", 3.10437, 101.73229], ["Taman Mutiara", 3.09139, 101.74035], ["Taman Pertama", 3.11265, 101.72934], ["Taman Suntex", 3.07166, 101.76355], ["Taman Tun Dr Ismail", 3.13608, 101.63080], ["Tun Razak Exchange", 3.14286, 101.71988]],
    "Kelana Jaya": [["Abdullah Hukum", 3.11875, 101.67295], ["Alam Megah", 3.02307, 101.57210], ["Ampang Park", 3.16001, 101.71914], ["Ara Damansara", 3.10839, 101.58672], ["Asia Jaya", 3.10430, 101.63776], ["Bangsar", 3.12754, 101.67910], ["Damai", 3.16441, 101.72437], ["Dang Wangi", 3.15685, 101.70196], ["Dato' Keramat", 3.16503, 101.73187], ["Glenmarie", 3.09596, 101.59049], ["Gombak", 3.23122, 101.72436], ["Jelatek", 3.16732, 101.73533], ["KL Sentral (KJ)", 3.13410, 101.68653], ["KLCC", 3.15916, 101.71336], ["Kampung Baru", 3.16127, 101.70680], ["Kelana Jaya", 3.11239, 101.60448], ["Kerinchi", 3.11545, 101.66851], ["Lembah Subang", 3.11193, 101.59132], ["Masjid Jamek", 3.14991, 101.69700], ["Pasar Seni", 3.14252, 101.69537], ["Putra Heights", 2.99612, 101.57562], ["SS15", 3.07569, 101.58622], ["SS18", 3.06712, 101.58623], ["Setiawangsa", 3.17573, 101.73595], ["Sri Rampai", 3.19914, 101.73731], ["Subang Alam", 3.00970, 101.57219], ["Subang Jaya (LRT)", 3.08483, 101.58730], ["Taipan", 3.04782, 101.59021], ["Taman Bahagia", 3.11068, 101.61271], ["Taman Jaya", 3.10404, 101.64530], ["Taman Melati", 3.21955, 101.72190], ["Taman Paramount", 3.10468, 101.62316], ["USJ21", 3.02971, 101.58179], ["USJ7", 3.05484, 101.59206], ["Universiti", 3.11449, 101.66171], ["Wangsa Maju", 3.20583, 101.73192], ["Wawasan", 3.03503, 101.58814]],
    "Monorriel": [["Bukit Bintang (Monorail)", 3.14607, 101.71149], ["Bukit Nanas", 3.15614, 101.70483], ["Chow Kit", 3.16739, 101.69838], ["Hang Tuah", 3.14069, 101.70602], ["Imbi", 3.14281, 101.70945], ["KL Sentral (Monorail)", 3.13268, 101.68790], ["Maharajalela", 3.13895, 101.69920], ["Medan Tuanku", 3.15925, 101.69890], ["Raja Chulan", 3.15083, 101.71042], ["Titiwangsa", 3.17323, 101.69595], ["Tun Sambanthan", 3.13145, 101.69086]],
    "Putrajaya": [["16 Sierra", 2.96525, 101.65480], ["Ampang Park", 3.16174, 101.71801], ["Chan Sow Lin", 3.12837, 101.71649], ["Conlay", 3.15062, 101.71836], ["Cyberjaya City Centre", 2.93885, 101.66560], ["Cyberjaya Utara", 2.94921, 101.65743], ["Damansara Damai", 3.19983, 101.59292], ["Damansara Damai MRT Station", 3.19969, 101.59289], ["Equine Park", 2.98941, 101.67254], ["Hospital Kuala Lumpur", 3.17389, 101.70170], ["Jalan Ipoh", 3.18939, 101.68104], ["Jinjang", 3.20948, 101.65592], ["Kampung Batu (PY)", 3.20579, 101.67521], ["Kampung Selamat", 3.19715, 101.57845], ["Kentonmen", 3.19533, 101.67962], ["Kepong Baru", 3.21162, 101.64814], ["Kuchai", 3.08959, 101.69401], ["Kwasa Damansara", 3.17628, 101.57239], ["Metro Prima", 3.21445, 101.64040], ["Persiaran KLCC", 3.15680, 101.71822], ["Putra Permai", 2.98318, 101.66055], ["Putrajaya Sentral", 2.93140, 101.67138], ["Raja Uda", 3.16780, 101.71093], ["Raja UdaRaja Uda", 3.16794, 101.71093], ["Sentul Barat", 3.17871, 101.68517], ["Serdang Jaya", 3.02154, 101.70888], ["Serdang Raya South", 3.02843, 101.70745], ["Serdang Raya Utara", 3.04172, 101.70486], ["Sri Damansara Barat", 3.19816, 101.60841], ["Sri Damansara Sentral", 3.19854, 101.62115], ["Sri Damansara Timur", 3.20759, 101.62868], ["Sri Delima", 3.20712, 101.66556], ["Sungai Besi", 3.06384, 101.70838], ["Sungai Buloh (PY)", 3.20623, 101.58172], ["Taman Naga Emas", 3.07770, 101.69948], ["Titiwangsa (MRT)", 3.17456, 101.69643], ["Tun Razak Exchange", 3.14291, 101.72003], ["UPM", 3.00858, 101.70539]]
  }
};
