/* Datos complementarios de Bangkok (tarjeta #258): sellos del pasaporte, niveles de recomendación, dietas, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.bangkok = {
  tz: "Asia/Bangkok",

  /* Pasaporte de Bangkok: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🛕", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "templos", icon: "🙏", name: "Peregrino", desc: "4 templos", n: 4, tag: ["templo"] },
    { id: "callejera", icon: "🍜", name: "Comida de la calle", desc: "3 puestos de comida callejera", n: 3, sub: "Comida callejera" },
    { id: "chinatown", icon: "🦐", name: "Noche en Yaowarat", desc: "2 casas de mariscos de Chinatown", n: 2, sub: "Mariscos de Chinatown" },
    { id: "rio", icon: "🛶", name: "Sobre el agua", desc: "Un paseo en barco", n: 1, sub: "En barco" },
    { id: "mercados", icon: "🧺", name: "Regateador", desc: "3 mercados", n: 3, tag: ["mercado"] },
    { id: "alturas", icon: "🌃", name: "En las alturas", desc: "Una terraza en un rascacielos", n: 1, sub: "Terrazas en las alturas" },
    { id: "muaythai", icon: "🥊", name: "Ring de muay thai", desc: "Una pelea o una clase de muay thai", n: 1, sub: "Muay thai" },
    { id: "masaje", icon: "💆", name: "Bien relajado", desc: "Un masaje tailandés", n: 1, sub: "Masajes y spa" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇹🇭", name: "Bangkokiano honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/bangkok-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["wat-benchamabophit", "wat-traimit", "wat-ratchanatdaram", "museo-nacional-de-bangkok", "talat-noi", "krua-apsorn",
      "thipsamai", "bamboo-bar", "saxophone-pub", "mercado-de-flores-pak-khlong-talat", "paseo-por-los-canales-de-thonburi", "co-van-kessel"],
    1: ["calle-rambuttri", "mercado-nocturno-de-patpong", "mbk-center", "mercado-de-pratunam", "safari-world", "dream-world"]
  },
  awards: {},

  /* Dietas. Solo con fuente: OpenStreetMap (diet:vegan=only), consultado el 1/12/2026. Detalle en docs/fuentes-bangkok.md. */
  diet: {},
  dietFull: [],

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte con al menos 6 meses de vigencia y una copia en el celular",
      "Revisar cuántos días podés quedarte sin visa con tu pasaporte",
      "Completar la tarjeta de llegada digital (TDAC) en los tres días antes de llegar",
      "Seguro de viaje con cobertura médica",
      "Instalar Grab y un traductor",
      "Comprar una eSIM de viaje o activar el roaming",
      "Llevar ropa liviana que tape hombros y rodillas, para los templos",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Comprar un chip para turistas en el aeropuerto, si no tenés eSIM",
      "Sacar algo de efectivo en billetes chicos",
      "Comprar la tarjeta Rabbit para el tren aéreo, si vas a usarlo mucho",
      "Mirar la calidad del aire del día antes de salir"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Bangkok", icon: "🛕", filter: { q: "clásico" }, cover: "gran-palacio-y-wat-phra-kaew" },
    { name: "Templos", icon: "🙏", filter: { q: "templo" }, cover: "wat-pho" },
    { name: "Museos", icon: "🏺", filter: { cat: "ver", sub: "Museo" }, cover: "museo-nacional-de-bangkok" },
    { name: "Comida callejera", icon: "🍜", filter: { cat: "comer", sub: "Comida callejera" }, cover: "thipsamai" },
    { name: "Chinatown", icon: "🏮", filter: { barrio: "Chinatown y Talat Noi" }, cover: "calle-yaowarat" },
    { name: "Mercados", icon: "🧺", filter: { q: "mercado" }, cover: "mercado-de-chatuchak" },
    { name: "Por el río", icon: "🛶", filter: { q: "río" }, cover: "wat-arun" },
    { name: "Terrazas en las alturas", icon: "🌃", filter: { cat: "noche", sub: "Terrazas en las alturas" }, cover: "sky-bar" },
    { name: "Alta cocina", icon: "🍽️", filter: { cat: "comer", sub: "Alta cocina" }, cover: "le-normandie" },
    { name: "Bangkok gratis", icon: "💸", filter: { prices: [0] }, cover: "parque-lumphini" },
    { name: "Miradores", icon: "🔭", filter: { q: "mirador" }, cover: "king-power-mahanakhon" },
    { name: "Masajes", icon: "💆", filter: { q: "masaje" }, cover: "escuela-de-masaje-de-wat-pho" },
    { name: "Muay thai", icon: "🥊", filter: { q: "muay thai" }, cover: "estadio-rajadamnern" },
    { name: "Joyas menos conocidas", icon: "💎", filter: { q: "joya oculta" }, cover: "wat-ratchanatdaram" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "museum-siam" },
    { name: "Días de lluvia", icon: "🌧️", filter: { q: "lluvia" }, cover: "centro-de-arte-y-cultura-de-bangkok" },
    { name: "Excursiones de un día", icon: "🏛️", filter: { cat: "escapadas" }, cover: "ayutthaya" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Rattanakosin y Banglamphu", barrios: ["Rattanakosin", "Banglamphu y Khao San"] },
    { name: "Chinatown y el río", barrios: ["Chinatown y Talat Noi", "Thonburi y la otra orilla", "Bang Rak y el río"] },
    { name: "Siam y Ratchaprasong", barrios: ["Siam", "Ratchaprasong"] },
    { name: "Silom y Sathorn", barrios: ["Silom y Sathorn"] },
    { name: "Sukhumvit, Thong Lo y Ekkamai", barrios: ["Sukhumvit", "Thong Lo y Ekkamai"] },
    { name: "Chatuchak, Ari y Dusit", barrios: ["Chatuchak y Ari", "Dusit"] }
  ],
  zonasDosDias: [["Rattanakosin y Banglamphu", [0]], ["Chinatown, el río y Siam", [1, 2]]],
  zonaChicos: 2,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "desayuno", brunch: "café", merienda: "café", cafeteria: "café", vegano: "vegetariano",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", rooftop: "mirador", terraza: "mirador", boliche: "boliche", discoteca: "boliche", fiesta: "fiesta",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos", regalos: "regalos",
    lluvia: "lluvia", llueve: "lluvia", techo: "lluvia", vista: "mirador", vistas: "mirador", guia: "tours", guias: "tours", visita: "tours",
    templo: "templo", templos: "templo", temple: "templo", wat: "templo", buda: "templo", budista: "templo", iglesia: "iglesia",
    callejera: "al paso", "street food": "al paso", puestos: "al paso", padthai: "pad thai", "pad thai": "pad thai", fideos: "fideos", noodles: "fideos",
    curry: "tradicional", mango: "dulce", mariscos: "mariscos", seafood: "mariscos", rio: "río", river: "río", barco: "barco", lancha: "barco",
    canal: "canales", canales: "canales", khlong: "canales", flotante: "mercado", market: "mercado", feria: "mercado",
    masaje: "masaje", massage: "masaje", spa: "masaje", muaythai: "muay thai", boxeo: "muay thai", "boxeo tailandes": "muay thai",
    palacio: "palacio", palacios: "palacio", rey: "palacio", seda: "compras", jazz: "jazz", cabaret: "cabaret", khon: "teatro"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1, 2], when: "Enero o febrero", icon: "🧧", name: "Año Nuevo chino", desc: "Chinatown se llena de faroles rojos, dragones, petardos y puestos de comida en la calle Yaowarat." },
    { m: [2, 3], when: "Febrero o marzo", icon: "🪁", name: "Temporada de barriletes", desc: "Con el viento de la estación seca, se remontan barriletes en los parques y en la explanada de Sanam Luang." },
    { m: [4], when: "Mediados de abril", icon: "💦", name: "Songkran", desc: "El año nuevo tailandés: tres días de guerra de agua en la calle, sobre todo en Khao San y Silom. Llevá el celular en una bolsa estanca." },
    { m: [5, 6], when: "Mayo o junio", icon: "🪷", name: "Visakha Bucha", desc: "El día más sagrado del budismo: procesiones con velas alrededor de los templos. No se vende alcohol ese día." },
    { m: [7], when: "Julio", icon: "🕯️", name: "Comienzo de la cuaresma budista", desc: "Los templos reciben velas gigantes y empieza el retiro de los monjes durante la época de lluvias. No se vende alcohol ese día." },
    { m: [9, 10], when: "Septiembre u octubre", icon: "🥬", name: "Festival vegetariano", desc: "Nueve días de comida vegetariana en Chinatown, con banderines amarillos en cada puesto que se suma." },
    { m: [11], when: "Noviembre", icon: "🏮", name: "Loy Krathong", desc: "La noche de luna llena se ponen en el río y en los lagos de los parques canastitas de hojas con velas y flores." },
    { m: [11], when: "Noviembre", icon: "🎡", name: "Feria del Monte Dorado", desc: "Una feria tradicional con luces, comida y juegos alrededor del templo." },
    { m: [12], when: "Diciembre", icon: "🎆", name: "Fin de año", desc: "Fuegos artificiales sobre el río frente a ICONSIAM y en la plaza de CentralWorld." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🍜", title: "Comer en Tailandia", items: [
      { t: "Picante", d: "Mucha comida tailandesa pica bastante. Si no querés picante, decí \"mai phet\" (sin picante)." },
      { t: "Cuchara y tenedor", d: "Se come con cuchara en la mano derecha y el tenedor para empujar la comida. Los palitos son solo para los fideos." },
      { t: "Para compartir", d: "Los platos se piden para el centro de la mesa, con arroz para cada uno." },
      { t: "Comida callejera", d: "Elegí los puestos con mucha gente y comida recién hecha. Es parte de la experiencia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Ambulancia y emergencias médicas: 1669. Policía turística: 1155." },
      { t: "Hospitales", d: "Los hospitales privados grandes atienden en inglés y son muy buenos, pero caros. En Info > Ayuda están en el mapa." },
      { t: "Farmacias", d: "Hay farmacias en todos lados, también dentro de los shoppings. Llevá los remedios que tomás con la receta y la caja original." },
      { t: "Mosquitos", d: "Usá repelente, sobre todo al atardecer y en la época de lluvias." },
      { t: "Seguro de viaje", d: "Muy recomendable: la atención en los hospitales privados es cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-bangkok.md). */
  photos: {
  },

  /* Estaciones por línea (los nombres de bangkok.js), para "la estación más cercana" en cada ficha.
     Estaciones de OpenStreetMap (1/12/2026), con su nombre en inglés. */
  stations: {
  }
};
