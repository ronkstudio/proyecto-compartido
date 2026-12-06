/* Datos complementarios de Atenas (tarjeta #374): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.atenas = {
  tz: "Europe/Athens",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "ruinas", icon: "🏺", name: "Entre columnas", desc: "3 sitios arqueológicos", n: 3, sub: "Sitios arqueológicos" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "tabernas", icon: "🍽️", name: "De taberna en taberna", desc: "3 tabernas", n: 3, sub: "Tabernas y mezze" },
    { id: "souvlaki", icon: "🥙", name: "Souvlaki", desc: "2 puestos de souvlaki", n: 2, sub: "Souvlaki y al paso" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🦉", name: "Ateniense honorario", desc: "20 lugares visitados", n: 20 }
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
      "Adaptador de enchufe tipo C o F (230 V)",
      "Reservar con anticipación la entrada de la Acrópolis",
      "Calzado con buena suela para caminar sobre mármol",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: metro, bus o taxi",
      "Comprar el boleto o el pase de transporte y validarlo",
      "Llevar agua y protector solar a los sitios arqueológicos"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "acropolis-de-atenas" },
    { name: "Sitios arqueológicos", icon: "🏺", filter: { cat: "ver", sub: "Sitios arqueológicos" }, cover: "partenon" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "museo-de-la-acropolis" },
    { name: "Tabernas y mezze", icon: "🍽️", filter: { cat: "comer", sub: "Tabernas y mezze" } },
    { name: "Souvlaki y al paso", icon: "🥙", filter: { cat: "comer", sub: "Souvlaki y al paso" } },
    { name: "Miradores", icon: "🌇", filter: { cat: "ver", sub: "Miradores" }, cover: "monte-licabeto" },
    { name: "Atenas gratis", icon: "💸", filter: { prices: [0] }, cover: "areopago" },
    { name: "Excursiones de un día", icon: "⛴️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Plaka y Monastiraki", barrios: ["Plaka", "Monastiraki y Psiri"] },
    { name: "Syntagma y Kolonaki", barrios: ["Syntagma y centro", "Kolonaki"] },
    { name: "Koukaki y Makrigianni", barrios: ["Koukaki y Makrigianni"] },
    { name: "Gazi, Kerameikos y Thiseio", barrios: ["Gazi, Kerameikos y Thiseio"] },
    { name: "Exarchia y Omonia", barrios: ["Exarchia y Omonia"] },
    { name: "Pireo y la costa", barrios: ["Pireo y la costa"] }
  ],
  zonasDosDias: [["Plaka, Monastiraki y la Acrópolis", [0, 2, 3]], ["Syntagma, Kolonaki y Exarchia", [1, 4]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    kiosco: "kioscos", periptero: "kioscos", almacen: "almacenes", supermercado: "supermercado", taberna: "tabernas", gyros: "souvlaki", ruinas: "arqueológicos", barco: "islas"
  },

  /* Calendario: fechas en docs/fuentes-atenas.md. */
  events: [
    { m: [2, 3], when: "Antes de la Cuaresma", icon: "🎭", name: "Carnaval (Apokries)", desc: "Disfraces y desfiles antes de la Cuaresma ortodoxa." },
    { m: [2, 3], when: "Primer día de la Cuaresma ortodoxa", icon: "🪁", name: "Lunes Limpio", desc: "Feriado que abre la Cuaresma." },
    { m: [3], when: "25 de marzo", icon: "🇬🇷", name: "Día de la Independencia", desc: "Desfile militar en Atenas." },
    { m: [4, 5], when: "Pascua ortodoxa", icon: "🕯️", name: "Pascua griega", desc: "Procesiones con velas y fuegos artificiales a la medianoche del sábado." },
    { m: [5], when: "Durante mayo", icon: "🎉", name: "This is Athens City Festival", desc: "Actividades gratuitas por toda la ciudad." },
    { m: [5, 6, 7, 8, 9, 10], when: "De mayo a octubre", icon: "🎼", name: "Festival de Atenas y Epidauro", desc: "Un festival con muchos espectáculos, también en el teatro antiguo de Epidauro." },
    { m: [8], when: "15 de agosto", icon: "⛪", name: "Dormición de la Virgen", desc: "Una de las fiestas más importantes del año." },
    { m: [10], when: "28 de octubre", icon: "🎖️", name: "Día del \"No\"", desc: "Feriado que recuerda el rechazo al ultimátum de 1940." },
    { m: [11], when: "A comienzos de noviembre", icon: "🏃", name: "Maratón de Atenas", desc: "La carrera inspirada en el recorrido desde Maratón." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Είσοδος · Έξοδος", d: "Entrada y salida." },
      { t: "Πλατεία · Οδός", d: "Plaza y calle." },
      { t: "Περίπτερο", d: "El kiosco de vereda." },
      { t: "Σούπερ μάρκετ", d: "Supermercado." },
      { t: "Φαρμακείο", d: "Farmacia." },
      { t: "Μετρό · Στάση", d: "Metro y parada." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 166." },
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
    "M1": [["Agios Eleftherios", 38.02034, 23.73194], ["Agios Nikolaos", 38.00699, 23.72773], ["Ano Patisia", 38.02414, 23.73652], ["Attiki", 37.99953, 23.72285], ["Eirini", 38.04299, 23.78379], ["Faliro", 37.94503, 23.66529], ["Irakleio", 38.04601, 23.76656], ["KAT", 38.06636, 23.80424], ["Kallithea", 37.96054, 23.69741], ["Kato Patisia", 38.01192, 23.72866], ["Kifissia", 38.07340, 23.80822], ["Marousi", 38.05653, 23.80551], ["Monastiraki", 37.97634, 23.72583], ["Moschato", 37.95527, 23.68049], ["Nea Ionia", 38.04162, 23.75541], ["Nerantziotissa", 38.04553, 23.79342], ["Omonia", 37.98450, 23.72818], ["Pefkakia", 38.03741, 23.75051], ["Perissos", 38.03320, 23.74507], ["Petralona", 37.96896, 23.70941], ["Piraeus", 37.94802, 23.64325], ["Tavros-Eleftherios Venizelos", 37.96251, 23.70371], ["Thiseio", 37.97669, 23.72054], ["Victoria", 37.99349, 23.73040]],
    "M2": [["Agios Antonios", 38.00611, 23.69974], ["Agios Dimitrios", 37.94070, 23.74054], ["Agios Ioannis", 37.95644, 23.73469], ["Akropoli", 37.96885, 23.72959], ["Alimos", 37.91890, 23.74412], ["Anthoupoli", 38.01715, 23.69092], ["Argyroupoli", 37.90317, 23.74550], ["Attiki", 37.99953, 23.72273], ["Dafni", 37.94956, 23.73725], ["Elliniko", 37.89260, 23.74715], ["Ilioupoli", 37.92985, 23.74480], ["Metaxourgeio", 37.98586, 23.72140], ["Neos Kosmos", 37.95769, 23.72838], ["Omonia", 37.98408, 23.72799], ["Panepistimio", 37.98036, 23.73304], ["Peristeri", 38.01290, 23.69579], ["Sepolia", 38.00263, 23.71404], ["Stathmos Larisis", 37.99228, 23.72074], ["Syngrou-Fix", 37.96461, 23.72683], ["Syntagma", 37.97550, 23.73569]],
    "M3": [["Agia Marina", 37.99681, 23.66777], ["Agia Paraskevi", 38.01712, 23.81250], ["Agia Varvara", 37.98996, 23.65935], ["Ambelokipi", 37.98719, 23.75770], ["Athens Airport (AIA)", 37.93688, 23.94473], ["Chalandri", 38.02170, 23.82076], ["Cholargos", 38.00490, 23.79472], ["Dimotiko Theatro", 37.94292, 23.64759], ["Doukissis Plakentias", 38.02398, 23.83256], ["Egaleo", 37.99138, 23.68180], ["Eleonas", 37.98775, 23.69336], ["Ethniki Amyna", 37.99917, 23.78449], ["Evangelismos", 37.97611, 23.74711], ["Katechaki", 37.99374, 23.77676], ["Kerameikos", 37.97852, 23.71153], ["Koropi", 37.91254, 23.89608], ["Korydallos", 37.97704, 23.65042], ["Maniatika", 37.96006, 23.63979], ["Megaro Mousikis", 37.97902, 23.75302], ["Monastiraki", 37.97666, 23.72632], ["Nikaia", 37.96608, 23.64784], ["Nomismatokopio", 38.00909, 23.80579], ["Pallini", 38.00458, 23.86995], ["Panormou", 37.99320, 23.76358], ["Peania-Kantza", 37.98494, 23.87007], ["Piraeus", 37.94862, 23.64233], ["Syntagma", 37.97485, 23.73571]]
  }
};
