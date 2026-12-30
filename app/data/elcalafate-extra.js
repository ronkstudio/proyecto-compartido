/* Datos complementarios de El Calafate (tarjeta #490): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.elcalafate = {
  tz: "America/Argentina/Rio_Gallegos",

  /* Pasaporte de El Calafate: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🧊", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "glaciares", icon: "🏔️", name: "Reino del hielo", desc: "2 lugares de glaciares y naturaleza", n: 2, sub: "Glaciares y naturaleza" },
    { id: "historia", icon: "🏛️", name: "Historia y cultura", desc: "3 lugares de historia y cultura", n: 3, sub: "Historia y cultura" },
    { id: "pueblo", icon: "🦩", name: "Aves del lago", desc: "Un lugar de naturaleza en el pueblo", n: 1, sub: "Naturaleza en el pueblo" },
    { id: "cordero", icon: "🍖", name: "Cordero patagónico", desc: "2 parrillas", n: 2, sub: "Parrillas y cordero patagónico" },
    { id: "cerveza", icon: "🍺", name: "Cerveza del fin del mundo", desc: "Un lugar de cervecerías y bares", n: 1, sub: "Cervecerías y bares" },
    { id: "chalten", icon: "⛰️", name: "Al pie del Fitz Roy", desc: "Una excursión a El Chaltén", n: 1, sub: "El Chaltén y el Fitz Roy" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇦🇷", name: "Calafate honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["glaciar-perito-moreno", "pasarelas-del-perito-moreno", "glaciarium", "reserva-ecologica-municipal-laguna-nimez",
      "navegacion-safari-azul", "minitrekking-sobre-el-hielo", "el-chalten", "parque-nacional-torres-del-paine", "glaciar-upsala"],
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
      "Campera cortaviento, gorro, guantes y ropa en capas",
      "Protector solar, lentes de sol y calzado cómodo",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Reservar con anticipación las excursiones al glaciar y las navegaciones",
      "Comprar en el pueblo la comida de los días de excursión: en el parque casi no hay",
      "Llevar efectivo en pesos para ferias y comercios chicos",
      "Comprar el pasaje de salida apenas llegás en temporada alta",
      "Mirar el pronóstico: con viento fuerte las navegaciones pueden cambiar"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Glaciares y naturaleza", icon: "🧊", filter: { cat: "ver", sub: "Glaciares y naturaleza" }, cover: "glaciar-perito-moreno" },
    { name: "Clásicos de El Calafate", icon: "🏔️", filter: { q: "imperdible" }, cover: "pasarelas-del-perito-moreno" },
    { name: "El Calafate gratis", icon: "💸", filter: { prices: [0] }, cover: "paseo-del-bosque" },
    { name: "Historia y cultura", icon: "🏛️", filter: { cat: "ver", sub: "Historia y cultura" }, cover: "centro-de-interpretacion-historica-calafate" },
    { name: "El Chaltén y el Fitz Roy", icon: "⛰️", filter: { cat: "escapadas", sub: "El Chaltén y el Fitz Roy" }, cover: "mirador-fitz-roy" },
    { name: "Cordero y parrilla", icon: "🍖", filter: { cat: "comer", sub: "Parrillas y cordero patagónico" }, cover: "don-pinchon" },
    { name: "Con chicos y con viento", icon: "🧒", filter: { cat: "ocio" }, cover: "museo-argentino-del-juguete" },
    { name: "Noche en El Calafate", icon: "🍺", filter: { cat: "noche" }, cover: "yeti-ice-bar" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "glaciar-upsala" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro y Avenida del Libertador", barrios: ["Centro y Avenida del Libertador"] },
    { name: "Costanera y Laguna Nimez", barrios: ["Costanera y Laguna Nimez"] },
    { name: "Alto Calafate y cerros", barrios: ["Alto Calafate y cerros"] },
    { name: "Ruta al glaciar y estancias", barrios: ["Ruta al glaciar y estancias"] },
    { name: "Parque Nacional Los Glaciares", barrios: ["Parque Nacional Los Glaciares"] },
    { name: "Excursiones lejanas", barrios: ["Excursiones lejanas"] }
  ],
  zonasDosDias: [["Parque Nacional y ruta", [4, 3]], ["Centro y costanera", [0, 1]]],
  zonaChicos: 0,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", cabana: "cabanas", cabanas: "cabanas",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "boliches", discoteca: "boliches", bailar: "boliches", birra: "cerveza", cervecerias: "cerveza",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos",
    hielo: "glaciar", glaciares: "glaciar", moreno: "glaciar", chalten: "el chalten", fitzroy: "fitz roy", torres: "torres del paine",
    asado: "parrilla", carne: "parrilla", cordero: "parrilla", kiosko: "kiosco", almacen: "kiosco", despensa: "kiosco", minimarket: "kiosco"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Verano", desc: "Días largos, frescos y ventosos, y la época con más visitantes. Conviene reservar hospedaje y excursiones con anticipación." },
    { m: [9, 10, 11, 3], when: "Septiembre a noviembre y marzo", icon: "🌷", name: "Primavera y fin del verano", desc: "Según las guías, de septiembre a marzo es la mejor temporada para visitar el pueblo." },
    { m: [5, 6, 7, 8], when: "Invierno", icon: "❄️", name: "Invierno", desc: "Frío, con nieve de mayo a septiembre. El glaciar se puede visitar todo el año, pero algunos servicios reducen su oferta." },
    { m: [3, 4], when: "Marzo o abril", icon: "🕊️", name: "Semana Santa", desc: "Feriado nacional con muchos viajeros: reservá hotel y excursiones con tiempo." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [4], when: "2 de abril", icon: "🇦🇷", name: "Día del Veterano y de los Caídos en la Guerra de Malvinas", desc: "Feriado nacional." },
    { m: [5], when: "25 de mayo", icon: "🇦🇷", name: "Día de la Revolución de Mayo", desc: "Feriado nacional." },
    { m: [7], when: "9 de julio", icon: "🇦🇷", name: "Día de la Independencia", desc: "Feriado nacional, en plena temporada de vacaciones de invierno." },
    { m: [12], when: "7 de diciembre", icon: "🎂", name: "Aniversario de El Calafate", desc: "El pueblo fue fundado el 7 de diciembre de 1927." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Kiosco y despensa", d: "Negocios chicos donde se compran agua, golosinas y recargas. La despensa es un almacén de barrio." },
      { t: "Colectivo y remís", d: "El remís es un auto con chofer que se pide por teléfono o en una agencia." },
      { t: "Cordero patagónico", d: "El plato típico de la zona, asado a la parrilla o al asador." },
      { t: "Calafate", d: "Arbusto patagónico con frutos azules que da nombre al pueblo; se prueba en helados y dulces." },
      { t: "Estancia", d: "Campo grande de la Patagonia, muchas veces con visitas, cabalgatas y almuerzo de asado." },
      { t: "Minitrekking", d: "Caminata guiada sobre el hielo del glaciar con crampones." },
      { t: "Peso argentino (ARS)", d: "La moneda del país: mirá la cotización del momento antes de cambiar." },
      { t: "Aeropuerto FTE", d: "El Aeropuerto Internacional Comandante Armando Tola." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911 o al 107 para una ambulancia. El pueblo tiene un hospital público con guardia y centros de salud." },
      { t: "Frío y viento", d: "Si hacés excursiones largas, llevá abrigo y agua: la sensación térmica baja mucho." },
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
    "Terminales": [["Aeropuerto Comandante Armando Tola", -50.28084, -72.05131], ["Terminal de Ómnibus de El Calafate", -50.33737, -72.24537]]
  },
  photos: {
    "glaciarium": "4/41/Glaciarium.jpg",
    "glaciobar-bar-de-hielo-del-glaciarium": "4/41/Glaciarium.jpg",
    "glaciar-perito-moreno": "c/c8/Glaciar-Perito-Moreno-01.jpg"
  }
};
