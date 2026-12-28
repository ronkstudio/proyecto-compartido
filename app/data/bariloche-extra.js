/* Datos complementarios de Bariloche (tarjeta #428): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.bariloche = {
  tz: "America/Argentina/Buenos_Aires",

  /* Pasaporte de Bariloche: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏔️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "miradores", icon: "🔭", name: "Con vista", desc: "3 miradores", n: 3, sub: "Miradores y cerros" },
    { id: "lagos", icon: "🏞️", name: "Cazador de lagos", desc: "3 lagos o parques", n: 3, sub: "Lagos y parques" },
    { id: "chocolate", icon: "🍫", name: "Dulce de la Patagonia", desc: "3 lugares de chocolate", n: 3, tag: ["chocolate"] },
    { id: "cerveza", icon: "🍺", name: "Cervecero", desc: "2 cervecerías", n: 2, tag: ["cerveza"] },
    { id: "cordero", icon: "🥩", name: "Parrilla patagónica", desc: "2 parrillas o cocina patagónica", n: 2, sub: "Parrillas y cocina patagónica" },
    { id: "trekking", icon: "🥾", name: "A pie", desc: "2 salidas de trekking", n: 2, tag: ["trekking"] },
    { id: "esqui", icon: "⛷️", name: "Nieve", desc: "Un plan de esquí o montaña", n: 1, sub: "Esquí y montaña" },
    { id: "escapada", icon: "🚌", name: "Escapada", desc: "Una excursión fuera de Bariloche", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇦🇷", name: "Patagónico honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["cerro-campanario", "cerro-catedral", "circuito-chico", "isla-victoria-y-bosque-de-arrayanes", "lago-nahuel-huapi-y-costanera",
      "peninsula-de-llao-llao", "cerro-otto", "centro-civico", "camino-de-los-siete-lagos", "villa-la-angostura", "el-bolson"],
    1: []
  },
  awards: {
  },

  /* Dietas: sin fuente, no se marca ninguna. */
  diet: {
  },
  dietFull: [],

  /* Días que abren o cierran (0 = domingo … 6 = sábado): sin fuente leída, no se marca ninguno. */
  only: {
  },
  closed: {
  },

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Documento o pasaporte vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica, sobre todo si vas a esquiar o hacer trekking",
      "Reservar con anticipación si viajás en vacaciones de invierno o en verano",
      "Ropa por capas, impermeable y calzado cómodo: el clima de montaña cambia rápido",
      "Protector solar y gorro, también en invierno",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Cargar la tarjeta SUBE o tener una tarjeta sin contacto para el colectivo",
      "Sacar efectivo en el Centro antes de subir a los cerros",
      "Mirar el pronóstico y el estado de las rutas antes de salir",
      "Preguntar en cada excursión si lleva entrada del Parque Nacional"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Miradores", icon: "🔭", filter: { cat: "ver", sub: "Miradores y cerros" }, cover: "cerro-campanario" },
    { name: "Clásicos de Bariloche", icon: "🏔️", filter: { q: "imperdible" }, cover: "cerro-catedral" },
    { name: "Bariloche gratis", icon: "💸", filter: { prices: [0] }, cover: "lago-nahuel-huapi-y-costanera" },
    { name: "Chocolate", icon: "🍫", filter: { q: "chocolate" }, cover: "museo-del-chocolate" },
    { name: "Cervecerías", icon: "🍺", filter: { q: "cerveza" }, cover: "antares" },
    { name: "Esquí y montaña", icon: "⛷️", filter: { cat: "deporte", sub: "Esquí y montaña" }, cover: "catedral-alta-patagonia" },
    { name: "Con chicos", icon: "🧒", filter: { q: "familias" }, cover: "museo-del-chocolate" },
    { name: "Noche en Bariloche", icon: "🍻", filter: { cat: "noche" }, cover: "cerveceria-bachmann" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "villa-la-angostura" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro", barrios: ["Centro"] },
    { name: "Avenida Bustillo y Circuito Chico", barrios: ["Avenida Bustillo y Circuito Chico"] },
    { name: "Cerro Catedral y Cerro Otto", barrios: ["Cerros Catedral y Otto"] },
    { name: "Excursiones fuera de Bariloche", barrios: ["Fuera de Bariloche"] }
  ],
  zonasDosDias: [["Centro y Circuito Chico", [0, 1]], ["Cerros y excursiones", [2, 3]]],
  zonaChicos: 0,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", cabana: "cabanas", cabanas: "cabanas",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "boliches", discoteca: "boliches", bailar: "boliches", birra: "cerveza", cervecerias: "cerveza",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos",
    nieve: "esqui", ski: "esqui", snowboard: "esqui", senderismo: "trekking", caminata: "trekking",
    cordero: "parrilla", asado: "parrilla", kiosko: "kiosco", almacen: "kiosco", minimarket: "kiosco"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Temporada de verano", desc: "Es temporada alta de lagos y trekking, con muchos viajeros argentinos. Conviene reservar con anticipación." },
    { m: [6, 7, 8, 9], when: "Junio a septiembre", icon: "⛷️", name: "Temporada de nieve", desc: "El centro de esquí abre cuando hay nieve suficiente: las fechas cambian cada año y se confirman con el centro de esquí. Las vacaciones de julio son la más cara y llena." },
    { m: [3, 4], when: "Marzo o abril", icon: "🍫", name: "Semana Santa", desc: "Feriado nacional con la ciudad llena de visitantes y la tradición de los huevos de Pascua de chocolate." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [5], when: "25 de mayo", icon: "🇦🇷", name: "Día de la Revolución de Mayo", desc: "Feriado nacional." },
    { m: [7], when: "9 de julio", icon: "🇦🇷", name: "Día de la Independencia", desc: "Feriado nacional, en plena temporada de nieve." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras argentinas que vas a ver", items: [
      { t: "Kiosco", d: "Negocio chico donde se compran agua, golosinas, cigarrillos y recargas de la tarjeta SUBE." },
      { t: "Autoservicio", d: "Almacén o minimercado de barrio, abierto hasta tarde." },
      { t: "Colectivo", d: "El bus urbano." },
      { t: "Cabaña", d: "Casa de madera para alquilar por días, muy común en Bariloche." },
      { t: "Refugio", d: "Alojamiento de montaña con camas y comida simple, al que se llega caminando." },
      { t: "Ahumados", d: "Trucha, ciervo y jabalí ahumados: una especialidad patagónica." },
      { t: "Peso argentino (ARS)", d: "La moneda del país: mirá la cotización del momento antes de cambiar." },
      { t: "Aeropuerto BRC", d: "El aeropuerto internacional de Bariloche." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911 o al 107 para una ambulancia. La ciudad tiene un hospital público y varias clínicas privadas." },
      { t: "Frío y altura", d: "En la montaña hace frío y el viento engaña: abrigate y llevá agua." },
      { t: "Sol", d: "El sol de montaña quema, también en invierno con nieve: protector y gafas." },
      { t: "Seguro de viaje", d: "Muy recomendable, sobre todo si vas a esquiar: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-bariloche.md). Todavía no se cargaron. */
  stations: {
    "Terminales": [["Aeropuerto Internacional de Bariloche", -41.15256, -71.15456]]
  },
  photos: {
    "villa-la-angostura": "5/5b/Lago_Correntoso,_Villa_La_Angostura.jpg",
    "paseo-villa-la-angostura": "!9/9b/Villa_La_Angostura_-_Centro.jpg",
    "dina-huapi": "f/fa/Dina_Huapi_24.jpg",
    "refugio-frey": "6/6e/Refugio_Frey_-_panoramio_-_Estany3.jpg",
    "galeria-de-arte-cerro-otto": "4/4f/Cerro_otto_teleferico.jpg",
    "lago-nahuel-huapi-y-costanera": "5/52/Lago_Nahuel_Huapi_-_Bariloche_-_panoramio_-_bullit_(1).jpg",
    "san-martin-de-los-andes": "5/51/SAN_MARTIN_DE_LOS_ANDES_LACAR.JPG",
    "parque-nacional-los-arrayanes": "b/bb/Parque_Nacional_Los_Arrayanes.jpg",
    "lago-puelo": "b/b9/Lago_Puelo_desde_la_playa.jpg",
    "cerro-piltriquitron": "9/95/Piltriquitron_desde_El_Bolsón.jpg",
    "cerro-campanario": "d/dd/Panorama_from_Cerro_Campanario_-_Bariloche_-_panoramio.jpg",
    "puerto-panuelo": "5/55/Puerto_Pañuelo_-_Liao_Liao_-_panoramio.jpg",
    "camping-hostel-los-coihues": "8/80/Camping_en_Los_Cohiues,_Bariloche_-_panoramio.jpg",
    "cerro-lopez": "f/fc/Vista_desde_el_refugio_del_Cerro_López.jpg",
    "cerro-catedral": "d/d0/Cerro_Catedral_(Bariloche).JPG",
    "circuito-chico": "c/c7/Bariloche_circuito_chico_-_panoramio.jpg",
    "excursion-circuito-chico": "d/d6/Argentina_Bariloche_CircuitoChico.jpg",
    "bici-en-el-circuito-chico": "1/1e/Argentina_-_Bariloche_020_-_biking_the_Circuito_Chico_around_Lago_Perito_Moreno_(6797336635).jpg",
    "peninsula-de-llao-llao": "d/d9/Llao_Llao_Peninsula.jpg",
    "lago-gutierrez": "f/f2/Lago_Gutiérrez_en_calma_(Bariloche).jpg",
    "playa-bonita": "b/b5/Playa_Bonita,_Lago_Nahuel_Huapi,_Bariloche.JPG",
    "turisur": "b/bb/Isla_Victoria_Lago_Nahuel_Huapi_(2408).jpg",
    "catedral-alta-patagonia": "4/47/Bariloche_-_Cerro_Catedral_-_Esquí.JPG",
    "escuela-de-esqui": "3/3d/Escuela_de_Esquí_La_Base_(Cerro_Catedral).JPG",
    "sendero-de-los-arrayanes": "8/83/Bosque_de_arrayanes_(29463403005).jpg",
    "lago-mascardi": "2/2d/Lago_Mascardi.jpg",
    "cerro-otto": "4/4f/Cerro_otto_teleferico.jpg",
    "cerro-tronador-y-ventisquero-negro": "8/82/Cerro_tronador_desde_lago_mascardi_01b.jpg",
    "capilla-san-eduardo": "6/62/Capilla_San_Eduardo.jpg",
    "isla-victoria-y-bosque-de-arrayanes": "f/f9/Isla_Victoria-_retamas.jpg",
    "centro-civico": "2/25/CENTRO_CIVICO_10.JPG",
    "museo-de-la-patagonia": "2/29/Museo_de_la_Patagonia_(edited).jpg",
    "excursion-al-cerro-tronador": "8/82/Cerro_tronador_desde_lago_mascardi_01b.jpg",
    "camino-de-los-siete-lagos": "a/ae/CAMINO_DE_LOS_SIETE_LAGOS.JPG",
    "el-bolson": "d/d4/Plaza_pagano_-_El_Bolzon.jpg",
    "hotel-llao-llao": "4/47/Hotel_Llao_Llao,_Bariloche.jpg",
    "cerro-bayo": "a/a4/VillaLaAngostura185.JPG",
  }
};
