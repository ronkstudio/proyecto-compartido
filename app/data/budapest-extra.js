/* Datos complementarios de Budapest (tarjeta #393): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.budapest = {
  tz: "Europe/Budapest",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "termas", icon: "♨️", name: "Agua caliente", desc: "2 baños termales", n: 2, sub: "Baños termales" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos de historia", n: 3, sub: "Museos de historia" },
    { id: "cafes", icon: "☕", name: "Salón dorado", desc: "3 cafés históricos", n: 3, sub: "Cafés históricos" },
    { id: "ruinas", icon: "🍸", name: "Entre ruinas", desc: "2 bares en ruinas", n: 2, sub: "Bares en ruinas" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇭🇺", name: "Budapestino honorario", desc: "20 lugares visitados", n: 20 }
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
      "Reservar con anticipación el Parlamento y la Ópera",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: colectivo o taxi oficial",
      "Sacar el boleto o el pase de transporte y validarlo",
      "Llevar algo de forintos para puestos y mercados"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "parlamento-de-hungria" },
    { name: "Baños termales", icon: "♨️", filter: { cat: "deporte", sub: "Baños termales" }, cover: "banos-szechenyi" },
    { name: "Miradores", icon: "🌉", filter: { cat: "ver", sub: "Miradores" }, cover: "bastion-de-los-pescadores" },
    { name: "Cafés históricos", icon: "☕", filter: { cat: "comer", sub: "Cafés históricos" } },
    { name: "Bares en ruinas", icon: "🍸", filter: { cat: "noche", sub: "Bares en ruinas" } },
    { name: "Música", icon: "🎼", filter: { cat: "ocio", sub: "Ópera y música" } },
    { name: "Budapest gratis", icon: "💸", filter: { prices: [0] }, cover: "puente-de-las-cadenas" },
    { name: "Excursiones de un día", icon: "🏰", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Belváros y Lipótváros", barrios: ["Belváros y Lipótváros"] },
    { name: "Castillo y Víziváros", barrios: ["Castillo y Víziváros"] },
    { name: "Barrio judío", barrios: ["Barrio judío"] },
    { name: "Terézváros", barrios: ["Terézváros"] },
    { name: "Városliget y Zugló", barrios: ["Városliget y Zugló"] },
    { name: "Józsefváros y Ferencváros", barrios: ["Józsefváros y Ferencváros"] },
    { name: "Gellért y Újbuda", barrios: ["Gellért y Újbuda"] },
    { name: "Isla Margarita y Újlipótváros", barrios: ["Isla Margarita y Újlipótváros"] },
    { name: "Óbuda", barrios: ["Óbuda"] },
    { name: "Colinas de Buda", barrios: ["Colinas de Buda"] }
  ],
  zonasDosDias: [["Pest y el Parlamento", [0, 2]], ["Castillo y parque", [1, 4]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", birra: "cerveza", cervezas: "cerveza", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    heladeria: "helado", kiosco: "kiosco", abc: "almacén", elelmiszer: "almacén", supermarket: "supermercado",
    museos: "museo", furdo: "termas", terma: "termas", banos: "termas", goulash: "gulyás", futbol: "fútbol"
  },

  events: [
    { m: [3], when: "15 de marzo", icon: "🇭🇺", name: "Fiesta nacional de 1848", desc: "Actos y escarapelas en todo el centro; muchos museos suelen sumar actividades." },
    { m: [4], when: "Abril", icon: "🎭", name: "Festival de Primavera", desc: "Conciertos, teatro y danza en las salas de la ciudad." },
    { m: [7, 8], when: "Fin de julio o principio de agosto", icon: "🏎️", name: "Gran Premio de Hungría", desc: "La Fórmula 1 en el circuito de Hungaroring, cerca de la ciudad." },
    { m: [8], when: "Agosto", icon: "🎸", name: "Festival Sziget", desc: "Uno de los grandes festivales de música de Europa, en una isla del Danubio." },
    { m: [8], when: "20 de agosto", icon: "🎆", name: "Día de San Esteban", desc: "La fiesta más grande del año, con fuegos artificiales sobre el Danubio." },
    { m: [9], when: "Septiembre", icon: "🍷", name: "Festival del Vino", desc: "Bodegas de todo el país en el Castillo de Buda." },
    { m: [10], when: "23 de octubre", icon: "🕯️", name: "Aniversario de la revolución de 1956", desc: "Actos de memoria; puede haber calles cortadas." },
    { m: [11, 12], when: "Desde mediados de noviembre", icon: "🎄", name: "Mercados de Navidad", desc: "Puestos y luces en la plaza Vörösmarty y frente a la Basílica." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Bejárat · Kijárat", d: "Entrada y salida." },
      { t: "Nyitva · Zárva", d: "Abierto y cerrado." },
      { t: "Fürdő", d: "Baño termal." },
      { t: "Élelmiszer · ABC", d: "Almacén de barrio." },
      { t: "Gyógyszertár", d: "Farmacia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 104." },
      { t: "Farmacias", d: "Buscá el cartel Gyógyszertár. De noche hay farmacias de turno." },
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
    "M1": [["Bajcsy-Zsilinszky út", 47.50000, 19.05553], ["Bajza utca", 47.51145, 19.07268], ["Deák Ferenc tér", 47.49775, 19.05404], ["Hősök tere", 47.51426, 19.07688], ["Kodály körönd", 47.50933, 19.06948], ["Mexikói út", 47.51958, 19.09089], ["Oktogon", 47.50503, 19.06309], ["Opera", 47.50237, 19.05911], ["Széchenyi fürdő", 47.51746, 19.08148], ["Vörösmarty tér", 47.49675, 19.05054], ["Vörösmarty utca", 47.50729, 19.06645]],
    "M2": [["Astoria", 47.49479, 19.06267], ["Batthyány tér", 47.50659, 19.03838], ["Blaha Lujza tér", 47.49694, 19.07039], ["Deák Ferenc tér", 47.49785, 19.05365], ["Déli pályaudvar", 47.50120, 19.02462], ["Keleti pályaudvar", 47.49965, 19.08310], ["Kossuth Lajos tér", 47.50558, 19.04573], ["Pillangó utca", 47.50124, 19.12050], ["Puskás Ferenc Stadion", 47.50019, 19.10649], ["Széll Kálmán tér", 47.50800, 19.02694], ["Örs vezér tere", 47.50277, 19.13532]],
    "M3": [["Arany János utca", 47.50463, 19.05473], ["Corvin-negyed", 47.48563, 19.07102], ["Deák Ferenc tér", 47.49871, 19.05447], ["Dózsa György út", 47.52537, 19.06366], ["Ecseri út", 47.47113, 19.11010], ["Ferenciek tere", 47.49303, 19.05622], ["Forgách utca", 47.53967, 19.06981], ["Gyöngyösi utca", 47.54957, 19.07359], ["Göncz Árpád városközpont", 47.53327, 19.06708], ["Határ út", 47.46610, 19.12522], ["Kálvin tér", 47.49026, 19.06073], ["Kőbánya-Kispest", 47.46398, 19.14743], ["Lehel tér", 47.51882, 19.06089], ["Nagyvárad tér", 47.47907, 19.08987], ["Nyugati pályaudvar", 47.51170, 19.05698], ["Népliget", 47.47554, 19.09926], ["Pöttyös utca", 47.46848, 19.11737], ["Semmelweis Klinikák", 47.48355, 19.07709], ["Újpest-központ", 47.56020, 19.09140], ["Újpest-városkapu", 47.55953, 19.08101]],
    "M4": [["Bikás park", 47.46514, 19.03342], ["Fővám tér", 47.48626, 19.05780], ["II. János Pál pápa tér", 47.49610, 19.07777], ["Kelenföld vasútállomás", 47.46425, 19.02063], ["Keleti pályaudvar", 47.50037, 19.08174], ["Kálvin tér", 47.48923, 19.06195], ["Móricz Zsigmond körtér", 47.47725, 19.04755], ["Rákóczi tér", 47.49277, 19.07251], ["Szent Gellért tér – Műegyetem", 47.48305, 19.05498], ["Újbuda-központ", 47.47354, 19.04638]]
  }
};
