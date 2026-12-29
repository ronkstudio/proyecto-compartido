/* Datos complementarios de Ushuaia (tarjeta #442): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.ushuaia = {
  tz: "America/Argentina/Ushuaia",

  /* Pasaporte del Fin del Mundo: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏔️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "parque", icon: "🌲", name: "Bosque austral", desc: "3 lugares del Parque Nacional", n: 3, sub: "Parque Nacional y canal" },
    { id: "montana", icon: "🥾", name: "Cumbre y glaciar", desc: "2 lugares de montaña", n: 2, sub: "Montaña" },
    { id: "canal", icon: "⛴️", name: "Canal Beagle", desc: "Una navegación por el canal", n: 1, sub: "Navegaciones y fauna" },
    { id: "ciudad", icon: "🏛️", name: "Ciudad del fin del mundo", desc: "3 lugares de la ciudad", n: 3, sub: "Ciudad" },
    { id: "mesa", icon: "🦀", name: "Mesa fueguina", desc: "2 lugares de parrilla, regional o mariscos", n: 2, sub: "Parrilla, regional y mariscos" },
    { id: "escapada", icon: "🚌", name: "Escapada", desc: "Una excursión fuera de la ciudad", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇦🇷", name: "Fueguino honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["parque-nacional-tierra-del-fuego", "bahia-lapataia", "tren-del-fin-del-mundo", "museo-del-fin-del-mundo",
      "glaciar-martial", "laguna-esmeralda", "navegacion-por-el-canal-beagle", "pinguinera-de-isla-martillo",
      "faro-les-eclaireurs", "estancia-harberton", "kaupe", "cerro-castor"],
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
      "Si vas a cruzar a Chile, revisar qué documento pide cada país para tu nacionalidad",
      "Seguro de viaje con cobertura médica",
      "Ropa en capas, campera impermeable, gorro y guantes, aunque sea verano",
      "Protector solar y lentes de sol",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Reservar con anticipación las navegaciones y las excursiones en temporada alta",
      "Comprar la entrada al Parque Nacional en la web oficial o en la boletería",
      "Mirar el pronóstico y el estado de los senderos antes de salir",
      "Llevar efectivo en pesos para combis, kioscos y comercios chicos",
      "Llevar una botella de agua y algo para comer a la montaña"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "El Parque Nacional", icon: "🌲", filter: { cat: "ver", sub: "Parque Nacional y canal" }, cover: "bahia-lapataia" },
    { name: "Clásicos del fin del mundo", icon: "🏔️", filter: { q: "imperdible" }, cover: "parque-nacional-tierra-del-fuego" },
    { name: "Ushuaia gratis", icon: "💸", filter: { prices: [0] }, cover: "glaciar-martial" },
    { name: "Navegaciones y fauna", icon: "🐧", filter: { cat: "tours", sub: "Navegaciones y fauna" }, cover: "pinguinera-de-isla-martillo" },
    { name: "Trekking y montaña", icon: "🥾", filter: { cat: "ver", sub: "Montaña" }, cover: "laguna-esmeralda" },
    { name: "Mesa fueguina", icon: "🦀", filter: { cat: "comer", sub: "Parrilla, regional y mariscos" }, cover: "kaupe" },
    { name: "Con chicos y con lluvia", icon: "🧒", filter: { cat: "ocio" }, cover: "parque-centenario" },
    { name: "Noche en Ushuaia", icon: "🍻", filter: { cat: "noche" }, cover: "ice-bar" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "estancia-harberton" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro y costanera", barrios: ["Centro y costanera"] },
    { name: "Puerto y muelle", barrios: ["Puerto y muelle"] },
    { name: "Zona oeste y aeropuerto", barrios: ["Zona oeste y aeropuerto"] },
    { name: "Glaciar Martial y montaña", barrios: ["Glaciar Martial y montaña"] },
    { name: "Parque Nacional Tierra del Fuego", barrios: ["Parque Nacional Tierra del Fuego"] },
    { name: "Canal Beagle y alrededores", barrios: ["Canal Beagle y alrededores"] }
  ],
  zonasDosDias: [["Parque Nacional y montaña", [4, 3]], ["Centro y puerto", [0, 1]]],
  zonaChicos: 0,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", cabana: "cabanas", cabanas: "cabanas",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "boliches", discoteca: "boliches", bailar: "boliches", birra: "cerveza", cervecerias: "cerveza",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos",
    pinguinos: "pinguinera", barco: "navegacion", crucero: "navegacion", catamaran: "navegacion", glaciar: "glaciar", nieve: "esqui",
    asado: "parrilla", carne: "parrilla", kiosko: "kiosco", almacen: "kiosco", despensa: "kiosco", minimarket: "kiosco"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Temporada de verano", desc: "Es temporada alta, con días muy largos, viento y frío suave. Conviene reservar hospedaje, navegaciones y excursiones con anticipación." },
    { m: [6, 7, 8], when: "Invierno", icon: "⛷️", name: "Temporada de esquí", desc: "Con nieve, días cortos y mucho frío: es la época del esquí, los trineos con perros y las caminatas con raquetas. También es temporada alta en las vacaciones de invierno." },
    { m: [3, 4], when: "Marzo o abril", icon: "🕊️", name: "Semana Santa", desc: "Feriado nacional con la ciudad llena de visitantes: reservá hotel y excursiones con tiempo." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [4], when: "2 de abril", icon: "🇦🇷", name: "Día del Veterano y de los Caídos en la Guerra de Malvinas", desc: "Feriado nacional; en Ushuaia se recuerda con actos y con el museo dedicado a las islas." },
    { m: [5], when: "25 de mayo", icon: "🇦🇷", name: "Día de la Revolución de Mayo", desc: "Feriado nacional." },
    { m: [7], when: "9 de julio", icon: "🇦🇷", name: "Día de la Independencia", desc: "Feriado nacional, en plena temporada de vacaciones de invierno." },
    { m: [10], when: "12 de octubre", icon: "🎉", name: "Aniversario de la ciudad", desc: "La ciudad celebra su fundación: puede haber actos en la plaza y comercios con otro horario." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Kiosco y despensa", d: "Negocios chicos donde se compran agua, golosinas y recargas. La despensa es un almacén de barrio." },
      { t: "Colectivo y remís", d: "El colectivo es el bus urbano; el remís, un auto con chofer que se pide por teléfono." },
      { t: "Combi", d: "Minibús que lleva a las atracciones: al Parque Nacional, al Glaciar Martial y a otros paseos." },
      { t: "Centolla", d: "Cangrejo grande del sur, el plato más famoso de la zona." },
      { t: "Cordero fueguino", d: "Cordero asado de la región, muy común en las parrillas." },
      { t: "Lenga", d: "El árbol más común de los bosques del sur; en otoño se vuelve rojo y dorado." },
      { t: "Peso argentino (ARS)", d: "La moneda del país: mirá la cotización del momento antes de cambiar." },
      { t: "Aeropuerto USH", d: "El Aeropuerto Internacional Malvinas Argentinas." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911 o al 107 para una ambulancia. La ciudad tiene un hospital público con guardia y un sanatorio privado." },
      { t: "Frío", d: "Abrigate en capas y cubrí manos y orejas: con viento, la sensación de frío es mucho mayor que la temperatura." },
      { t: "Seguro de viaje", d: "Muy recomendable: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-ushuaia.md). Todavía no se cargaron. */
  stations: {
    "Terminales": [["Aeropuerto Malvinas Argentinas", -54.84166, -68.29584], ["Muelle Turístico", -54.80792, -68.30213]]
  },
  photos: {
    "bahia-ensenada-zaratiegui": "3/3d/Bahia_Ensenada_Tierra_del_Fuego.JPG",
    "faro-les-eclaireurs": "7/71/Les_Eclaireurs_Lighthouse.jpg",
    "museo-del-fin-del-mundo": "9/9e/Museo_del_Fin_del_Mundo_-_Sede_Fundacional.jpg",
    "museo-maritimo-de-ushuaia": "3/30/Ushuaia-museu-maritimo.jpg",
    "plaza-islas-malvinas": "b/b9/Mural_escultórico_Héroes_de_Malvinas.jpg",
    "cerro-castor": "e/e8/Cerro_Castor.jpg",
    "reserva-natural-bahia-encerrada": "a/a7/Bahia_Encerrada_(15772924690).jpg",
  }
};
