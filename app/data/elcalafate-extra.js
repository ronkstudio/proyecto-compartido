/* Datos complementarios de Salta (tarjeta #484): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.elcalafate = {
  tz: "America/Argentina/Salta",

  /* Pasaporte de Salta: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛪", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "casco", icon: "🏛️", name: "Casco histórico", desc: "3 lugares del casco histórico e iglesias", n: 3, sub: "Casco histórico e iglesias" },
    { id: "cerro", icon: "🚠", name: "Arriba del cerro", desc: "2 lugares del cerro San Bernardo", n: 2, sub: "Cerro San Bernardo" },
    { id: "museos", icon: "🖼️", name: "Ruta de museos", desc: "3 museos de la ciudad", n: 3, sub: "Museos" },
    { id: "penas", icon: "🪕", name: "Noche de folclore", desc: "Un lugar de peñas y música", n: 1, sub: "Peñas y música" },
    { id: "mesa", icon: "🥟", name: "Mesa salteña", desc: "2 lugares de cocina del norte o parrilla", n: 2, sub: "Cocina del norte y parrillas" },
    { id: "valles", icon: "🍷", name: "Valles Calchaquíes", desc: "Una excursión a los valles", n: 1, sub: "Valles Calchaquíes" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇦🇷", name: "Salteño honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["plaza-9-de-julio", "catedral-basilica-de-elcalafate", "cabildo-de-elcalafate-y-museo-historico-del-norte", "iglesia-san-francisco",
      "cerro-san-bernardo", "teleferico-elcalafate-estacion-parque-san-martin", "museo-de-arqueologia-de-alta-montana-maam",
      "tren-a-las-nubes", "quebrada-de-las-conchas", "mercado-artesanal", "cerro-de-los-siete-colores-purmamarca"],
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
      "Seguro de viaje con cobertura médica",
      "Ropa de abrigo para las noches y para las excursiones a la altura",
      "Protector solar, lentes de sol y gorro",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Reservar con anticipación el Tren a las Nubes y las excursiones a Cafayate y Cachi",
      "Tomar agua y moverse despacio los primeros días si vas a subir a la altura",
      "Llevar efectivo en pesos para ferias, kioscos y comercios chicos",
      "Llevar una botella de agua y algo para comer en las excursiones largas",
      "Mirar el pronóstico: en verano son frecuentes las tormentas"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Casco histórico", icon: "⛪", filter: { cat: "ver", sub: "Casco histórico e iglesias" }, cover: "catedral-basilica-de-elcalafate" },
    { name: "Clásicos de Salta", icon: "🏔️", filter: { q: "imperdible" }, cover: "plaza-9-de-julio" },
    { name: "Salta gratis", icon: "💸", filter: { prices: [0] }, cover: "cerro-san-bernardo" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "museo-de-arqueologia-de-alta-montana-maam" },
    { name: "Valles Calchaquíes", icon: "🍷", filter: { cat: "escapadas", sub: "Valles Calchaquíes" }, cover: "quebrada-de-las-conchas" },
    { name: "Mesa salteña", icon: "🥟", filter: { cat: "comer", sub: "Cocina del norte y parrillas" }, cover: "la-posta" },
    { name: "Con chicos y con lluvia", icon: "🧒", filter: { cat: "ocio" }, cover: "museo-de-ciencias-naturales" },
    { name: "Noche en Salta", icon: "🪕", filter: { cat: "noche" }, cover: "boliche-balderrama" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "quebrada-de-las-conchas" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro histórico", barrios: ["Centro histórico"] },
    { name: "Calle Balcarce y zona de peñas", barrios: ["Calle Balcarce y zona de peñas"] },
    { name: "Parque San Martín y teleférico", barrios: ["Parque San Martín y teleférico"] },
    { name: "Zona sur y Tres Cerritos", barrios: ["Zona sur y Tres Cerritos"] },
    { name: "Cerro San Bernardo y alrededores", barrios: ["Cerro San Bernardo y alrededores"] },
    { name: "Valles Calchaquíes y Quebrada", barrios: ["Valles Calchaquíes y Quebrada"] }
  ],
  zonasDosDias: [["Cerro y parque", [4, 2]], ["Centro y Balcarce", [0, 1]]],
  zonaChicos: 2,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", cabana: "cabanas", cabanas: "cabanas",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "boliches", discoteca: "boliches", bailar: "boliches", birra: "cerveza", cervecerias: "cerveza",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos",
    folklore: "folclore", pena: "penas", musica: "folclore", tren: "tren a las nubes", vino: "bodega", vinos: "bodega",
    asado: "parrilla", carne: "parrilla", kiosko: "kiosco", almacen: "kiosco", despensa: "kiosco", minimarket: "kiosco"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Verano", desc: "Días cálidos, con noches templadas y tormentas frecuentes en la tarde. Es época de vacaciones: conviene reservar hospedaje y excursiones con anticipación." },
    { m: [6, 7, 8], when: "Invierno", icon: "🧥", name: "Invierno seco", desc: "Días templados y secos, con noches frías. Es muy buena época para las excursiones a los valles y a la Quebrada." },
    { m: [3, 4], when: "Marzo o abril", icon: "🕊️", name: "Semana Santa", desc: "Feriado nacional con la ciudad llena de visitantes: reservá hotel y excursiones con tiempo." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [4], when: "2 de abril", icon: "🇦🇷", name: "Día del Veterano y de los Caídos en la Guerra de Malvinas", desc: "Feriado nacional." },
    { m: [5], when: "25 de mayo", icon: "🇦🇷", name: "Día de la Revolución de Mayo", desc: "Feriado nacional." },
    { m: [6], when: "17 de junio", icon: "🐎", name: "Homenaje al general Güemes", desc: "Se recuerda al héroe gaucho con cabalgatas, desfiles, guitarreadas y serenatas." },
    { m: [7], when: "9 de julio", icon: "🇦🇷", name: "Día de la Independencia", desc: "Feriado nacional, en plena temporada de vacaciones de invierno." },
    { m: [9], when: "15 de septiembre", icon: "⛪", name: "Procesión del Señor y la Virgen del Milagro", desc: "Procesión multitudinaria en honor a los santos protectores de la provincia: la ciudad se llena de fieles y de visitantes." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Kiosco y despensa", d: "Negocios chicos donde se compran agua, golosinas y recargas. La despensa es un almacén de barrio." },
      { t: "Colectivo y remís", d: "El colectivo es el bus urbano; el remís, un auto con chofer que se pide por teléfono." },
      { t: "Peña", d: "Local donde se come y se escucha música folclórica en vivo, con guitarras y baile." },
      { t: "Empanada salteña", d: "La empanada típica de la zona, chica, jugosa y casi siempre horneada." },
      { t: "Humita y tamal", d: "Platos de maíz típicos del norte, envueltos en chala." },
      { t: "Locro", d: "Guiso de maíz y carne, plato clásico de las fechas patrias." },
      { t: "Peso argentino (ARS)", d: "La moneda del país: mirá la cotización del momento antes de cambiar." },
      { t: "Aeropuerto SLA", d: "El Aeropuerto Internacional Martín Miguel de Güemes." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911 o al 107 para una ambulancia. La ciudad tiene hospitales públicos con guardia y clínicas privadas." },
      { t: "Altura", d: "En las excursiones a la Puna se llega a más de 4.000 m: tomá agua, comé liviano y andá despacio." },
      { t: "Seguro de viaje", d: "Muy recomendable: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-elcalafate.md). Todavía no se cargaron. */
  stations: {
    "Terminales": [["Aeropuerto Martín Miguel de Güemes", -24.8599, -65.48], ["Terminal de Ómnibus de Salta", -24.79545, -65.39861]]
  },
  photos: {
    "plaza-9-de-julio": "a/a9/Salta_-_Plaza_9_de_Julio.jpg",
    "catedral-basilica-de-elcalafate": "8/8e/Catedral_de_Salta_1.jpg",
    "cabildo-de-elcalafate-y-museo-historico-del-norte": "2/23/Salta-Cabildo1.jpg",
    "iglesia-san-francisco": "6/67/Salta_-_Convento_de_San_Francisco_-_Nocturno.jpg",
    "convento-san-bernardo": "c/c1/Convento_de_San_Bernardo.jpeg",
    "iglesia-nuestra-senora-de-la-candelaria-de-la-vina": "7/75/Iglesia_La_Viña,_provincia_de_Salta._Argentina.jpg",
    "monumento-a-guemes": "a/ae/Monumento_a_güemes.JPG",
    "museo-de-arqueologia-de-alta-montana-maam": "4/40/Salta_-_Museo_de_Arqueología_de_Alta_Montaña.jpg",
    "museo-de-bellas-artes": "2/2c/Museo_de_bellas_artes_de_Salta.jpg",
    "museo-de-arte-contemporaneo": "8/86/Museo_de_Arte_Contemporáneo(MAC),_Ciudad_de_Salta..jpg",
    "museo-pajarito-velarde": "5/5f/SaltaVelardeMuseum.jpg",
    "museo-de-la-ciudad-casa-de-hernandez": "2/25/Muse_Casa_de_Hernandez.JPG",
    "museo-casa-de-uriburu": "f/f5/Casa_de_los_Uriburu_I.jpg",
    "cafayate-museo-de-la-vid-y-el-vino": "f/fa/Museo_de_la_vid_y_el_vino_de_Salta.jpg",
    "tastil": "3/3a/RUINAS_DE_TASTIL.JPG",
    "cerro-de-los-siete-colores-purmamarca": "0/0a/Cerro_de_los_siete_colores.jpg",
    "estadio-el-gigante-del-norte": "c/c5/Estadio_gigante_del_norte_2011.jpg",
    "teatro-provincial": "0/06/Teatro_de_Salta.jpg",
    "centro-cultural-america": "4/43/Salta_-_America_Cultural_Center_01.jpg",
    "estadio-padre-ernesto-martearena": "9/92/Estadio_Padre_Ernestro_Martearena_de_Salta.jpg",
  }
};
