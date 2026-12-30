/* Datos complementarios de Sevilla (tarjeta #475): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.sevilla = {
  tz: "Europe/Madrid",

  /* Pasaporte sevillano: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏰", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "palacios", icon: "👑", name: "Palacios y patios", desc: "3 monumentos o palacios", n: 3, sub: "Monumentos y palacios" },
    { id: "museos", icon: "🖼️", name: "Arte y memoria", desc: "2 museos o casas históricas", n: 2, sub: "Museos y casas históricas" },
    { id: "plazas", icon: "🌳", name: "Plazas y parques", desc: "3 plazas, parques o miradores", n: 3, sub: "Plazas, parques y miradores" },
    { id: "tapas", icon: "🍤", name: "Tapeo", desc: "3 bares de tapas", n: 3, sub: "Tapas y bares clásicos" },
    { id: "flamenco", icon: "💃", name: "Noche de flamenco", desc: "Un espectáculo o peña de flamenco", n: 1, sub: "Flamenco y música" },
    { id: "escapada", icon: "🚆", name: "Escapada", desc: "Una excursión fuera de la ciudad", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 4 barrios distintos", n: 4, barrios: true },
    { id: "sevillano", icon: "🌹", name: "Sevillano honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["catedral-de-sevilla-y-giralda", "real-alcazar-de-sevilla", "plaza-de-espana", "torre-del-oro", "casa-de-pilatos",
      "archivo-general-de-indias", "parque-de-maria-luisa", "barrio-de-santa-cruz", "barrio-de-triana", "setas-de-sevilla",
      "el-rinconcillo", "museo-del-baile-flamenco", "plaza-de-toros-de-la-maestranza"],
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
      "Pasaporte vigente, y una copia en el celular",
      "Revisar si tu nacionalidad necesita algún trámite de entrada a España",
      "Seguro de viaje con cobertura médica",
      "Reservar con anticipación las entradas del Alcázar y la Catedral",
      "Ropa liviana, sombrero y protector solar si viajás en primavera o verano",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Cambiar el calzado por uno cómodo: las calles del casco antiguo son de adoquín",
      "Llevar agua y dejar los paseos largos para la mañana o el atardecer si hace calor",
      "Llevar efectivo en euros para bares chicos y mercados",
      "Reservar con tiempo el espectáculo de flamenco",
      "Guardar los teléfonos de emergencia (112)"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Sevilla", icon: "🏰", filter: { q: "imperdible" }, cover: "real-alcazar-de-sevilla" },
    { name: "Sevilla gratis", icon: "💸", filter: { prices: [0] }, cover: "plaza-de-espana" },
    { name: "Palacios y patios", icon: "👑", filter: { cat: "ver", sub: "Monumentos y palacios" }, cover: "casa-de-pilatos" },
    { name: "Ruta de tapas", icon: "🍤", filter: { cat: "comer", sub: "Tapas y bares clásicos" }, cover: "el-rinconcillo" },
    { name: "Flamenco", icon: "💃", filter: { cat: "noche", sub: "Flamenco y música" }, cover: "museo-del-baile-flamenco" },
    { name: "Triana y el río", icon: "🌉", filter: { q: "triana" }, cover: "puente-de-triana" },
    { name: "Con chicos y con calor", icon: "🧒", filter: { cat: "ocio" }, cover: "isla-magica" },
    { name: "Excursiones de un día", icon: "🚆", filter: { cat: "escapadas" }, cover: "cordoba" },
    { name: "Compras y cerámica", icon: "🛍️", filter: { cat: "compras", sub: "Cerámica, flamenco y regalos" }, cover: "de-triana" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Santa Cruz y Catedral", barrios: ["Santa Cruz y Catedral"] },
    { name: "Centro y Arenal", barrios: ["Centro y Arenal"] },
    { name: "Triana", barrios: ["Triana"] },
    { name: "Parque de María Luisa y El Prado", barrios: ["Parque de María Luisa y El Prado"] },
    { name: "Alfalfa y Alameda", barrios: ["Alfalfa y Alameda"] },
    { name: "La Macarena", barrios: ["La Macarena"] },
    { name: "Isla de la Cartuja", barrios: ["Isla de la Cartuja"] },
    { name: "Nervión y Los Remedios", barrios: ["Nervión y Los Remedios"] },
    { name: "Alrededores y excursiones", barrios: ["Alrededores y excursiones"] }
  ],
  zonasDosDias: [["Santa Cruz y Centro", [0, 1]], ["Triana y el parque", [2, 3]]],
  zonaChicos: 3,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe", churros: "churreria",
    hotel: "hotel", hoteles: "hotel", dormir: "hotel", alojamiento: "hotel", hostal: "hostal", albergue: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", cana: "bar", cerveceria: "bar", cervezas: "bar", boliche: "bar", tablao: "flamenco", baile: "flamenco",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos", ceramica: "azulejos",
    mercado: "mercados", supermercado: "supermercados", kiosko: "kiosco", almacen: "kiosco", ultramarinos: "kiosco", bodega: "tapas"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [3, 4], when: "Semana anterior a Pascua", icon: "🕯️", name: "Semana Santa", desc: "Procesiones de cofradías por las calles del centro, con mucha gente: conviene reservar hospedaje con meses de anticipación y contar con calles cortadas." },
    { m: [4, 5], when: "Abril o mayo, dos semanas después de Pascua", icon: "💃", name: "Feria de Abril", desc: "Una semana de casetas, trajes de flamenca, caballos y baile en el recinto de Los Remedios. Es de las fechas más pedidas del año." },
    { m: [6, 7], when: "Junio o julio", icon: "☀️", name: "Calor fuerte", desc: "Es la época de más calor: planificá las visitas para la mañana temprano o el atardecer y llevá agua." },
    { m: [9, 10], when: "Septiembre y octubre de los años pares", icon: "🎶", name: "Bienal de Flamenco", desc: "Festival de flamenco con espectáculos en teatros y sitios históricos; se celebra cada dos años." },
    { m: [1], when: "5 de enero", icon: "👑", name: "Cabalgata de Reyes Magos", desc: "Desfile con carrozas y caramelos por las calles del centro, la víspera del feriado del 6 de enero." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [2], when: "28 de febrero", icon: "🟢", name: "Día de Andalucía", desc: "Feriado de la región, con actos y fiestas." },
    { m: [5], when: "1 de mayo", icon: "🛠️", name: "Día del Trabajo", desc: "Feriado nacional." },
    { m: [8], when: "15 de agosto", icon: "🙏", name: "Asunción de la Virgen", desc: "Feriado nacional, en plena época de vacaciones." },
    { m: [10], when: "12 de octubre", icon: "🇪🇸", name: "Fiesta Nacional de España", desc: "Feriado nacional." },
    { m: [12], when: "8 de diciembre", icon: "⛪", name: "Inmaculada Concepción", desc: "Feriado nacional, con celebraciones religiosas en la Catedral." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional; la ciudad se llena de luces en el centro." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Tapa y ración", d: "La tapa es un plato chico para picar; la ración, una porción más grande para compartir." },
      { t: "Pescaíto frito", d: "Pescado y mariscos fritos, un clásico andaluz que se pide en las freidurías y bares." },
      { t: "Salmorejo", d: "Crema fría de tomate y pan con jamón y huevo, típica de la región." },
      { t: "Tinto de verano", d: "Vino tinto con gaseosa y hielo, muy común en verano." },
      { t: "Caña", d: "Cerveza tirada chica." },
      { t: "Tablao", d: "Local con espectáculo de flamenco en vivo." },
      { t: "Patio", d: "Los patios con fuentes y macetas son una marca de las casas andaluzas." },
      { t: "Estanco", d: "Negocio donde se compran tarjetas de transporte, estampillas y tabaco." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 para cualquier emergencia. Si sos turista de la Unión Europea, llevá tu tarjeta sanitaria; el resto, un seguro de viaje." },
      { t: "Calor", d: "En verano tomá agua seguido, usá sombrero y evitá caminar al mediodía: las temperaturas pueden ser muy altas." },
      { t: "Farmacias", d: "Se reconocen por una cruz verde; hay turnos de guardia que figuran en la puerta de cada una." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Estaciones de la línea 1 del metro de OpenStreetMap: sirven para mostrar la estación más cercana a cada lugar. */
  stations: {
    "Línea 1 del metro": [["1º de Mayo", 37.38074, -5.95569], ["Amate", 37.37582, -5.95266], ["Blas Infante", 37.37322, -6.01046], ["Cavaleri", 37.35303, -6.04678], ["Cocheras", 37.36777, -5.95041], ["Condequinto", 37.34650, -5.93631], ["Europa", 37.33758, -5.93520], ["Gran Plaza", 37.38166, -5.96674], ["Jardines de Hércules", 37.33292, -5.96400], ["La Plata", 37.37155, -5.95180], ["Montequinto", 37.34212, -5.93461], ["Nervión", 37.38299, -5.97399], ["Pablo de Olavide", 37.35400, -5.94367], ["Parque de los Príncipes", 37.37649, -6.00476], ["Plaza de Cuba", 37.37925, -5.99937], ["Prado San Sebastián", 37.38077, -5.98719], ["Puerta de Jerez", 37.38178, -5.99436], ["San Bernardo", 37.37821, -5.97911], ["San Juan Alto", 37.36170, -6.03857], ["San Juan Bajo", 37.36702, -6.02515]]
  },

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-sevilla.md). Todavía no se cargaron. */
  photos: {
    "catedral-de-sevilla-y-giralda": "2/2c/Giralda_de_Sevilla_(3).jpg",
    "real-alcazar-de-sevilla": "d/dc/Sevilla2005Julio_021.jpg",
    "archivo-general-de-indias": "4/49/Sevilla_-_Archivo_General_de_Indias_K01.jpg",
    "torre-del-oro": "e/e3/Torre_del_oro_laurels_Seville_Andalusia_Spain.jpg",
    "plaza-de-espana": "b/b6/Plaza_de_España_(Sevilla)_-_01.jpg",
    "casa-de-pilatos": "7/73/Casa_pilatos_2018002.jpg",
    "palacio-de-las-duenas": "b/bb/Entrada_al_Palacio_de_las_Dueñas,_Sevilla.jpg",
    "palacio-de-la-condesa-de-lebrija": "6/64/SevillaPalacioDeLebrija01.JPG",
    "hospital-de-los-venerables": "4/46/Hospital_Venerables_001.jpg",
    "hospital-de-la-santa-caridad": "b/b3/Fachada_del_Hospital_de_la_Caridad.jpg",
    "real-fabrica-de-tabacos": "b/ba/Rectorado_universidad_de_sevilla_2024An001.jpg",
    "palacio-de-san-telmo": "c/c8/Palacio_de_San_Telmo,_Sevilla,_España,_2015-12-06,_DD_74.JPG",
    "monasterio-de-la-cartuja": "b/b5/Monasterio_de_la_Cartuja,_Sevilla.jpg",
    "plaza-de-toros-de-la-maestranza": "7/72/La_Maestranza_-_Seville.JPG",
    "museo-de-bellas-artes-de-sevilla": "5/51/Fachada_Museo.jpg",
    "museo-arqueologico-de-sevilla": "4/41/020-Museo_Arqueológico_Provincial-Sevilla(RI-51-0001402).jpg",
    "museo-del-baile-flamenco": "a/a6/Museo_del_baile_flamenco,_sevilla.jpg",
    "casa-de-murillo": "4/47/Casa_de_Murillo_(Sevilla).jpg",
    "pabellon-de-la-navegacion": "d/dd/Pabellon_navegacion_e2012003.jpg",
    "parque-de-maria-luisa": "4/48/Parque_de_Maria_Luisa,_Sevilla.jpg",
    "plaza-de-america": "1/1a/Pabellón_Mudéjar_001.jpg",
    "jardines-de-murillo": "e/e2/Jardines_de_Murillo_1.JPG",
    "alameda-de-hercules": "b/bd/Alameda_de_Hércules_-_March_2011.jpg",
    "torre-de-los-perdigones": "0/0f/SevillaTorreDeLosPerdigones01.JPG",
    "torre-schindler": "9/97/Sevilla2005July_050.jpg",
    "barrio-de-santa-cruz": "5/54/Santa_Cruz_(1).jpg",
    "basilica-de-la-macarena": "4/4b/Entrada_de_la_Macarena.JPG",
    "iglesia-del-salvador": "6/66/Iglesia_del_Salvador_006.jpg",
    "real-fabrica-de-ceramica-de-triana": "4/4b/Museo_de_la_Cerámica_de_Triana_3.jpg",
    "italica": "3/34/Amphitheatre_Italica,_Spain.jpg",
    "carmona": "0/06/Saint_Peter_Church_Carmona_Andalucia_Spain.JPG",
    "malaga": "b/bf/Málaga-Catedral-La_Manquita.jpg",
    "sanlucar-de-barrameda": "e/ed/Vista_barrio_alto_sanlúcar_barrameda.jpg",
    "estadio-ramon-sanchez-pizjuan": "f/fe/2022-10-25_1_Estadio_Ramón_Sánchez_Pizjuán_(Sevilla_FC).jpg",
    "parque-del-alamillo": "0/0c/Avenida_alamillo.JPG",
    "jardines-de-la-buhaira": "5/5a/Jardines_de_la_Buhaira.jpg",
    "parque-de-los-principes": "9/99/Isla_artificial_en_el_parque_de_los_Príncipes_2.JPG",
    "teatro-de-la-maestranza": "6/6b/Teatro_de_la_Maestranza,_Guadalquivir.jpg",
    "teatro-central": "9/9f/Teatro_Central_1.JPG",
    "caixaforum-sevilla": "8/82/Sevilla_-_CaixaForum_Sevilla_16.jpg",
    "casa-de-la-ciencia-de-sevilla": "1/17/Pavillon_du_Pérou_(Séville).JPG",
    "museo-historico-militar": "1/15/Museo_Plaza_España.jpg",
    "auditorio-rocio-jurado": "0/07/Auditorio_de_Sevilla_Rocío_Jurado.jpg",
    "isla-magica": "b/b3/Entrada_a_Isla_Mágica.JPG",
    "foro-de-la-biodiversidad": "7/7f/Fachada_Foro_de_la_Biodiversidad.jpg",
  }
};
