/* Datos complementarios de Cancún (tarjeta #378): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.cancun = {
  tz: "America/Cancun",

  /* Pasaporte de Cancún: sellos que se ganan marcando "Ya fui" en los lugares. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "mayas", icon: "🗿", name: "Huella maya", desc: "3 sitios mayas", n: 3, sub: "Sitios mayas" },
    { id: "cenotes", icon: "💧", name: "Al agua", desc: "3 playas o cenotes", n: 3, sub: "Playas y natación" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y artesanías" },
    { id: "taquero", icon: "🌮", name: "Taco a taco", desc: "3 taquerías o puestos", n: 3, sub: "Puestos y taquerías" },
    { id: "barrios", icon: "🗺️", name: "Explorador de la costa", desc: "Lugares en 4 zonas distintas", n: 4, barrios: true },
    { id: "honorario", icon: "🌴", name: "Alma caribeña", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/cancun-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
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

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Revisar en la web oficial del gobierno si necesitás visa o autorización según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Ponerte protector solar y tomar agua",
      "Mirar las banderas antes de entrar al mar",
      "Tener billetes chicos para colectivos y propinas"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Imperdibles", icon: "🏛️", filter: { q: "imperdible" }, cover: "faro-de-punta-cancun" },
    { name: "Sitios mayas", icon: "🗿", filter: { cat: "ver", sub: "Sitios mayas" }, cover: "zona-arqueologica-el-rey" },
    { name: "Cenotes", icon: "💧", filter: { q: "cenote" }, cover: "cenote-zaci" },
    { name: "Islas y pueblos", icon: "⛴️", filter: { cat: "escapadas", sub: "Islas y pueblos" }, cover: "isla-mujeres" },
    { name: "Buceo y snorkel", icon: "🤿", filter: { q: "snorkel" } },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y artesanías" }, cover: "mercado-28" },
    { name: "Cancún gratis", icon: "💸", filter: { prices: [0] } },
    { name: "Con chicos", icon: "🧒", filter: { q: "familia" } },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" }, cover: "chichen-itza" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad. */
  zones: [
    { name: "Zona Hotelera", barrios: ["Zona Hotelera"] },
    { name: "Centro", barrios: ["Centro"] },
    { name: "Isla Mujeres", barrios: ["Isla Mujeres"] },
    { name: "Puerto Morelos", barrios: ["Puerto Morelos"] },
    { name: "Fuera de Cancún", barrios: ["Fuera de Cancún"] }
  ],
  zonasDosDias: [["Zona Hotelera y Centro", [0, 1]], ["Isla Mujeres y Puerto Morelos", [2, 3]]],
  zonaChicos: 0,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", taco: "taquería", tacos: "taquería",
    kiosco: "tiendita", almacen: "tiendita", tiendita: "tiendita", abarrotes: "tiendita", supermercado: "supermercado", ruinas: "mayas", piramide: "mayas", bucear: "buceo", ferry: "isla"
  },

  /* Calendario: fechas en docs/fuentes-cancun.md. */
  events: [
    { m: [2, 3], when: "Febrero o marzo", icon: "🎭", name: "Carnaval de Cozumel", desc: "Una tradición muy antigua de la isla, con carrozas y comparsas." },
    { m: [3], when: "Marzo", icon: "🍷", name: "Festival Cancún-Riviera Maya de vino y gastronomía", desc: "Encuentros de cocina y bebidas. Confirmá la fecha en su sitio oficial." },
    { m: [5, 6, 7, 8, 9, 10], when: "De mayo a octubre", icon: "🐢", name: "Anidación de tortugas", desc: "Las tortugas marinas desovan en las playas: no uses luces ni te acerques." },
    { m: [9], when: "15 y 16 de septiembre", icon: "🇲🇽", name: "Fiestas de la Independencia", desc: "Celebraciones con el Grito la noche del 15 y actos el 16." },
    { m: [10, 11], when: "Fines de octubre y principios de noviembre", icon: "💀", name: "Día de Muertos y Festival de Vida y Muerte", desc: "Altares, música y comida; el parque Xcaret organiza su propio festival." },
    { m: [11], when: "Noviembre", icon: "🎬", name: "Festival de Cine de Cancún", desc: "Proyecciones y actividades de cine. Confirmá la fecha antes." },
    { m: [12], when: "12 de diciembre", icon: "🕯️", name: "Día de la Virgen de Guadalupe", desc: "Procesiones y celebraciones en todo México." },
    { m: [12, 1, 2, 3], when: "De diciembre a marzo", icon: "🐟", name: "Temporada de rayas águila en Cozumel", desc: "La época en que se ven rayas águila al bucear." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 911 atiende policía, bomberos y ambulancia." },
      { t: "Medicamentos", d: "Antes de viajar con medicamentos, consultá la web oficial del gobierno y de tu embajada." },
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
  stations: {
    "Ferry": [["Puerto Juárez", 21.18374, -86.80695], ["Isla Mujeres", 21.25415, -86.74674], ["El Embarcadero", 21.14451, -86.78799], ["Playa Tortugas", 21.14025, -86.76869], ["Playa Caracol", 21.13820, -86.74602]]
  },
  photos: {
    "faro-inclinado-de-puerto-morelos": "5/5b/Faro_inclinado_Pto.Morelos.jpg",
    "puerto-aventuras": "3/34/Puerto_Aventuras.jpg",
    "marina-puerto-cancun": "1/17/Puerto_Cancún_entrance.jpg",
    "super-aki-mercado-28": "5/56/Mercado_28,_Cancún_2014.jpg",
    "cenote-cristal-y-escondido": "7/75/Cenote_Cristal.jpg",
    "jardin-principal-de-puerto-morelos": "6/68/Puerto-Morelos-plaza.jpg",
    "cenotes-x-keken-y-samula": "6/65/Cenote_Dzitnup,_Yucatan_2010.jpg",
    "rio-lagartos": "9/94/Rio_Lagartos_Yucatan_Mayo_2014_03.jpg",
    "gran-cenote": "2/23/Grand_Cenote_20101006.jpg",
    "playa-delfines": "3/3b/PLAYA_DELFINES_02_-_01_ENE_2013_-_panoramio.jpg",
    "portal-maya": "0/01/Portal_Maya_(El_Cierre_del_Ciclo_de_la_Cuenta_Larga_Maya)_by_José_Arturo_Tavares..._in_morning_twilight_-_Playa_del_Carmen,_Mexico_-_August_15,_2014_03.jpg",
    "le-cafe-d-amancia": "2/28/Le_Cafe_D'Amancia_-_panoramio.jpg",
    "el-camello-jr": "0/0d/El_Camello_Jr._(35337161612).jpg",
    "coco-bongo": "a/ab/En_la_Plaza_Forum_antes_de_entrar_al_Coco_Bongo_-_panoramio.jpg",
    "la-vaquita": "3/39/Cancun,_Mexico_-_La_Vaquita.jpg",
    "senor-frog-s": "7/73/Señor_Frogs_(49611881126).jpg",
    "batey": "1/12/Batey_Mojito_&_Guarapo_Bar_(36508716926).jpg",
    "plaza-fundadores-de-noche": "a/ae/Fundadores_Park_Playa_del_Carmen,_Mexico_(29725330708).jpg",
    "kukulcan-plaza": "0/0f/Kukulcan_plaza,_Cancún._-_panoramio.jpg",
    "playa-delfines-para-nadar": "3/3b/PLAYA_DELFINES_02_-_01_ENE_2013_-_panoramio.jpg",
    "playa-ruinas": "e/e0/Ruinas_de_Tulum_y_su_cala,_Mexico_-_panoramio.jpg",
    "garrafon-reef-park": "7/7f/Garrafon_Natural_Reef_Park_(8951620807).jpg",
    "zona-arqueologica-el-rey": "f/f7/CancunRuins2002.jpg",
    "museo-maya-de-cancun-y-san-miguelito": "3/35/Museo_Maya_de_Cancun.jpg",
    "yamil-lu-um": "7/7d/Yamiluum1.JPG",
    "sitio-arqueologico-el-meco": "b/b7/El_Meco_Site_Cancun,_Mexico_(8950893633).jpg",
    "faro-de-punta-cancun": "c/c7/Punta_Cancun_-_panoramio.jpg",
    "zona-arqueologica-de-tulum": "7/76/Tulum_2006_2.jpg",
    "chichen-itza": "5/51/Chichen_Itza_3.jpg",
    "ek-balam": "0/07/Ekbalam-Wall-Round-Building.png",
    "muyil": "2/27/Muyil1.jpg",
    "isla-mujeres": "3/3f/Mexico-12-06-07_057.jpg",
    "valladolid": "6/63/Valladolid_iglesia_2.jpg",
    "izamal": "3/39/Izamal,_Yucatán_(72).jpg",
    "merida": "d/d7/Merida-cathedral.jpg",
    "akumal": "0/07/Akumal_Half-moon_Bay-27527-2.jpg",
    "xel-ha": "5/55/Xel-ha-inlet.jpg",
    "xcaret": "0/00/Xcaret_Mayan_Ruins.jpg",
    "cenote-ik-kil": "2/22/Cenote-ik-kil.png",
    "cenote-zaci": "a/a2/Cenote_Zací_03.jpg",
    "mercado-28": "5/56/Mercado_28,_Cancún_2014.jpg",
    "plaza-las-americas": "8/8c/7,_77503_Cancún,_Q.R.,_Mexico_-_panoramio_(14).jpg",
    "playa-paraiso": "9/90/Playa_Paraiso,_Tulum_QR_Oct_2023.jpg",
    "cenote-calavera": "7/7a/Cenote_Calavera.jpg",
    "casa-cenote": "5/50/Casa_Cenote_in_Mexico_(42877772324).jpg",
    "coba": "5/5a/Coba1.jpg",
    "isla-contoy": "0/00/IslaContoy-PeterMaas.JPG",
    "reserva-de-sian-ka-an": "c/c5/Biósfera_de_Sian_Kaan_Quintana_Roo.JPG",
    "holbox": "1/18/Isla_Hol-Box.jpeg",
    "museo-subacuatico-de-arte": "7/78/Dream_Collector_(13752570444).jpg",
  }
};
