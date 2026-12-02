/* Datos complementarios de Nueva York (tarjeta #272): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.nuevayork = {
  tz: "America/New_York",

  /* Pasaporte de Nueva York: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🗽", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museo" },
    { id: "pizza", icon: "🍕", name: "Pizza neoyorquina", desc: "3 pizzerías", n: 3, sub: "Pizza" },
    { id: "deli", icon: "🥪", name: "Pastrami y bagels", desc: "2 delis clásicos", n: 2, sub: "Delis y sándwiches" },
    { id: "jazz", icon: "🎷", name: "Noche de jazz", desc: "Un club de jazz", n: 1, sub: "Jazz" },
    { id: "broadway", icon: "🎭", name: "Luces de Broadway", desc: "Un espectáculo", n: 1, sub: "Espectáculos" },
    { id: "barco", icon: "⛴️", name: "Por el agua", desc: "Un paseo en barco o ferry", n: 1, sub: "En barco" },
    { id: "alturas", icon: "🏙️", name: "En las alturas", desc: "2 miradores o terrazas", n: 2, tag: ["mirador"] },
    { id: "parques", icon: "🌳", name: "Respirando verde", desc: "4 parques", n: 4, sub: "Parques y miradores" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇺🇸", name: "Neoyorquino honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/nuevayork-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["katz-s-delicatessen", "russ-daughters", "village-vanguard", "the-cloisters", "brooklyn-heights-promenade", "tenement-museum",
      "museo-americano-de-historia-natural", "museo-guggenheim", "the-frick-collection", "le-bernardin", "di-fara-pizza", "biblioteca-publica-de-nueva-york"],
    1: ["madame-tussauds", "duane-reade-times-square", "cvs-union-square", "canal-street", "lucky-strike-hudson-yards", "moxy-nyc-times-square"]
  },
  awards: {},

  /* Dietas: sin datos con fuente todavía (no se cargan de memoria). */
  diet: {},
  dietFull: [],

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Visa de turista o autorización ESTA, según tu pasaporte (solo en webs .gov)",
      "Seguro de viaje con cobertura médica: la atención en Estados Unidos es muy cara",
      "Reservar las entradas con horario (Estatua de la Libertad, miradores, Broadway)",
      "Instalar Uber o Lyft, la app del subte y un traductor",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Adaptador de enchufe para 120 V",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Probar que tu tarjeta sin contacto funcione en el molinete del subte",
      "Tener a mano algo de efectivo para propinas y puestos chicos",
      "Mirar el pronóstico: el clima cambia mucho de un día al otro"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Nueva York", icon: "🗽", filter: { q: "clásico" }, cover: "estatua-de-la-libertad" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museo" }, cover: "museo-metropolitano-de-arte-the-met" },
    { name: "Miradores", icon: "🏙️", filter: { q: "mirador" }, cover: "top-of-the-rock" },
    { name: "Parques", icon: "🌳", filter: { cat: "ver", sub: "Parques y miradores" }, cover: "central-park" },
    { name: "Pizza", icon: "🍕", filter: { cat: "comer", sub: "Pizza" }, cover: "joe-s-pizza" },
    { name: "Delis y bagels", icon: "🥯", filter: { cat: "comer", sub: "Delis y sándwiches" }, cover: "katz-s-delicatessen" },
    { name: "Broadway y shows", icon: "🎭", filter: { cat: "ocio", sub: "Espectáculos" }, cover: "radio-city-music-hall" },
    { name: "Jazz", icon: "🎷", filter: { cat: "noche", sub: "Jazz" }, cover: "village-vanguard" },
    { name: "Brooklyn", icon: "🌉", filter: { barrio: "Brooklyn" }, cover: "puente-de-brooklyn" },
    { name: "Alta cocina", icon: "🍽️", filter: { cat: "comer", sub: "Alta cocina" }, cover: "le-bernardin" },
    { name: "Nueva York gratis", icon: "💸", filter: { prices: [0] }, cover: "the-high-line" },
    { name: "Por el agua", icon: "⛴️", filter: { cat: "tours", sub: "En barco" }, cover: "ferry-a-staten-island" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "museo-americano-de-historia-natural" },
    { name: "Excursiones de un día", icon: "🌲", filter: { cat: "escapadas" }, cover: "storm-king-art-center" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Midtown y Central Park", barrios: ["Midtown", "Central Park"] },
    { name: "Bajo Manhattan", barrios: ["Bajo Manhattan", "SoHo y Chinatown"] },
    { name: "Upper East y Upper West", barrios: ["Upper East Side", "Upper West Side"] },
    { name: "El Village y Chelsea", barrios: ["Greenwich Village y Chelsea", "East Village y Lower East Side"] },
    { name: "Brooklyn", barrios: ["Brooklyn"] },
    { name: "Harlem, Queens y el Bronx", barrios: ["Harlem y el norte", "Queens", "El Bronx"] }
  ],
  zonasDosDias: [["Midtown y Central Park", [0]], ["Bajo Manhattan y Brooklyn", [1, 4]]],
  zonaChicos: 2,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", vegano: "vegetariano",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", rooftop: "mirador", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos", regalos: "regalos",
    lluvia: "lluvia", llueve: "lluvia", guia: "tours", guias: "tours", visita: "tours",
    musical: "broadway", musicales: "broadway", teatro: "broadway", obra: "broadway", show: "broadway",
    bagel: "bagel", bagels: "bagel", pastrami: "deli", sandwich: "deli", sanguche: "deli", pizza: "pizza", pizzeria: "pizza",
    museo: "museo", museos: "museo", arte: "arte", jazz: "jazz", beisbol: "béisbol", baseball: "béisbol", basquet: "básquet", nba: "básquet",
    ferry: "barco", barco: "barco", crucero: "barco", helicoptero: "helicóptero", puente: "puente", playa: "playa",
    kiosco: "bodega", almacen: "bodega", deli: "deli", supermercado: "supermercado"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1, 2], when: "Enero o febrero", icon: "🧧", name: "Año Nuevo lunar", desc: "Desfiles, dragones y petardos en Chinatown y en Flushing, Queens." },
    { m: [3], when: "17 de marzo", icon: "☘️", name: "Desfile de San Patricio", desc: "El desfile más viejo de la ciudad recorre la Quinta Avenida, y los pubs se llenan de verde." },
    { m: [4], when: "Domingo de Pascua", icon: "🐣", name: "Desfile de los sombreros de Pascua", desc: "La gente pasea por la Quinta Avenida, frente a San Patricio, con sombreros llamativos." },
    { m: [6], when: "Junio", icon: "🏳️‍🌈", name: "Marcha del Orgullo", desc: "Una de las marchas más grandes del mundo, con eventos durante todo el mes." },
    { m: [6, 7, 8], when: "Verano", icon: "🎶", name: "Conciertos gratis en los parques", desc: "Shakespeare en el Parque, SummerStage y cine al aire libre en Bryant Park y otros parques." },
    { m: [7], when: "4 de julio", icon: "🎆", name: "Día de la Independencia", desc: "Fuegos artificiales sobre el río y el famoso concurso de comer panchos en Coney Island." },
    { m: [8, 9], when: "Fines de agosto y septiembre", icon: "🎾", name: "US Open de tenis", desc: "El último gran torneo del año, en Flushing Meadows, Queens." },
    { m: [10], when: "31 de octubre", icon: "🎃", name: "Desfile de Halloween del Village", desc: "Miles de personas disfrazadas desfilan por la Sexta Avenida; cualquiera puede sumarse disfrazado." },
    { m: [11], when: "Primer domingo de noviembre", icon: "🏃", name: "Maratón de Nueva York", desc: "Recorre los cinco distritos y termina en Central Park: alentar en la calle es una fiesta." },
    { m: [11], when: "Cuarto jueves de noviembre", icon: "🎈", name: "Desfile de Acción de Gracias de Macy's", desc: "Globos gigantes por el Upper West Side y Midtown. La noche anterior se ven inflando junto al Museo de Historia Natural." },
    { m: [11, 12], when: "Fines de noviembre y diciembre", icon: "🎄", name: "Navidad en Nueva York", desc: "El árbol del Rockefeller Center, las vidrieras de la Quinta Avenida, las pistas de patinaje y los mercados navideños." },
    { m: [12], when: "31 de diciembre", icon: "🎉", name: "Fin de año en Times Square", desc: "Baja la bola de luces a la medianoche. Para verla hay que llegar muy temprano y no se puede salir del corral." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🍕", title: "Comer en Nueva York", items: [
      { t: "Pizza al corte", d: "La porción grande y finita que se dobla al medio es la comida rápida de la ciudad." },
      { t: "Propina y impuesto", d: "Al precio del menú se suman el impuesto y la propina: la cuenta termina bastante más alta." },
      { t: "Reservas", d: "Los restaurantes de moda se llenan: reservá por su web o app. En los más simples se hace fila." },
      { t: "Comida del mundo", d: "Queens y Brooklyn tienen cocinas de casi todos los países, muchas veces más baratas que en Manhattan." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Llamá al 911 para ambulancia, policía o bomberos." },
      { t: "Muy cara", d: "La atención médica en Estados Unidos es carísima: viajá con un seguro que la cubra." },
      { t: "Urgencias menores", d: "Para algo leve, los centros de atención inmediata (urgent care) son más rápidos y baratos que la guardia de un hospital." },
      { t: "Farmacias", d: "CVS, Walgreens y Duane Reade están en todos lados y venden remedios de venta libre." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-nuevayork.md). */
  photos: {},

  /* Estaciones de subte por línea: [nombre, latitud, longitud]. Fuente: OpenStreetMap. */
  stations: {}
};
