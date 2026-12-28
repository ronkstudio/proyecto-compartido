/* Datos complementarios de Mendoza (tarjeta #433): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.mendoza = {
  tz: "America/Argentina/Buenos_Aires",

  /* Pasaporte de Mendoza: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "plazas", icon: "🌳", name: "Paseo de plazas", desc: "3 plazas o parques", n: 3, sub: "Plazas y parques" },
    { id: "museos", icon: "🖼️", name: "Museos y ciudad", desc: "3 museos", n: 3, sub: "Museos y ciudad" },
    { id: "bodegas", icon: "🍇", name: "Bodeguero", desc: "3 bodegas", n: 3, tag: ["bodega"] },
    { id: "malbec", icon: "🍷", name: "Copa de Malbec", desc: "2 lugares de vino", n: 2, tag: ["vino"] },
    { id: "parrilla", icon: "🥩", name: "Parrillero", desc: "2 parrillas o cocina mendocina", n: 2, sub: "Parrillas y cocina mendocina" },
    { id: "helado", icon: "🍦", name: "Heladero", desc: "2 heladerías", n: 2, tag: ["helado"] },
    { id: "montana", icon: "🏔️", name: "Alta montaña", desc: "Una excursión de montaña", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇦🇷", name: "Mendocino honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["plaza-independencia", "plaza-espana", "parque-general-san-martin", "cerro-de-la-gloria", "puente-del-inca", "mirador-aconcagua",
      "termas-de-cacheuta", "bodega-salentein", "catena-zapata", "1884-restaurante-francis-mallmann", "mercado-central"],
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
      "Seguro de viaje con cobertura médica, sobre todo si vas a hacer rafting, trekking o esquí",
      "Reservar las bodegas con anticipación: casi todas piden reserva",
      "Ropa liviana para el calor, abrigo para la montaña y para las noches",
      "Protector solar, gorro y una botella de agua",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Sacar la tarjeta de transporte para el colectivo y el tranvía",
      "Sacar efectivo en el centro antes de salir a las bodegas o a la montaña",
      "Mirar el pronóstico y el estado del paso a Chile antes de viajar por la cordillera",
      "Si vas a probar vinos, ponerse de acuerdo en quién maneja"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Plazas y parques", icon: "🌳", filter: { cat: "ver", sub: "Plazas y parques" }, cover: "plaza-independencia" },
    { name: "Clásicos de Mendoza", icon: "🏛️", filter: { q: "imperdible" }, cover: "parque-general-san-martin" },
    { name: "Mendoza gratis", icon: "💸", filter: { prices: [0] }, cover: "plaza-espana" },
    { name: "Bodegas", icon: "🍇", filter: { q: "bodega" }, cover: "bodega-salentein" },
    { name: "Vinotecas y copas", icon: "🍷", filter: { q: "vinoteca" }, cover: "mi-bandoneon-vineria" },
    { name: "Parrillas", icon: "🥩", filter: { cat: "comer", sub: "Parrillas y cocina mendocina" }, cover: "estancia-la-florencia" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y ciudad" }, cover: "museo-del-area-fundacional" },
    { name: "Noche en Mendoza", icon: "🍻", filter: { cat: "noche" }, cover: "antares" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "termas-de-cacheuta" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro", barrios: ["Centro"] },
    { name: "Parque San Martín y Arístides", barrios: ["Parque San Martín y Arístides"] },
    { name: "Bodegas de Maipú y Luján de Cuyo", barrios: ["Maipú", "Luján de Cuyo"] },
    { name: "Valle de Uco y cordillera", barrios: ["Valle de Uco", "Cordillera"] }
  ],
  zonasDosDias: [["Centro y parque", [0, 1]], ["Bodegas y excursiones", [2, 3]]],
  zonaChicos: 0,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", cabana: "hospedaje",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "boliches", discoteca: "boliches", bailar: "boliches", birra: "cerveza", cervecerias: "cerveza",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos",
    nieve: "esqui", ski: "esqui", senderismo: "trekking", caminata: "trekking",
    vino: "bodega", vinos: "bodega", malbec: "bodega", degustacion: "bodega", vinedo: "bodega",
    asado: "parrilla", carne: "parrilla", kiosko: "kiosco", almacen: "kiosco", minimarket: "kiosco"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Temporada de verano", desc: "Es temporada alta, con calor fuerte y seco. Conviene reservar bodegas y hospedaje con anticipación." },
    { m: [2, 3], when: "Fines de febrero o principios de marzo", icon: "🍇", name: "Fiesta Nacional de la Vendimia", desc: "La fiesta más grande de la provincia, con desfile, shows y la elección de la reina. Las fechas se confirman cada año." },
    { m: [3, 4], when: "Marzo y abril", icon: "🍷", name: "Vendimia", desc: "Es la época de la cosecha de la uva: las bodegas están en plena actividad y los viñedos cambian de color." },
    { m: [6, 7, 8, 9], when: "Junio a septiembre", icon: "⛷️", name: "Temporada de esquí", desc: "Los centros de esquí de la alta montaña abren cuando hay nieve suficiente: las fechas cambian cada año. Las vacaciones de julio son la época más cara." },
    { m: [3, 4], when: "Marzo o abril", icon: "🕊️", name: "Semana Santa", desc: "Feriado nacional, con la ciudad y las bodegas llenas de visitantes." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [5], when: "25 de mayo", icon: "🇦🇷", name: "Día de la Revolución de Mayo", desc: "Feriado nacional." },
    { m: [7], when: "9 de julio", icon: "🇦🇷", name: "Día de la Independencia", desc: "Feriado nacional, en plena temporada de esquí." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras argentinas que vas a ver", items: [
      { t: "Kiosco", d: "Negocio chico donde se compran agua, golosinas, cigarrillos y recargas de la tarjeta de transporte." },
      { t: "Autoservicio", d: "Almacén o minimercado de barrio, abierto hasta tarde." },
      { t: "Colectivo", d: "El bus urbano." },
      { t: "Bodega", d: "La fábrica de vino, que además recibe visitas y hace degustaciones." },
      { t: "Finca", d: "La parcela de viñedos o de campo." },
      { t: "Acequia", d: "El canal de riego que corre por el costado de las calles de la ciudad." },
      { t: "Zonda", d: "Viento cálido y seco que baja de la cordillera, sobre todo en invierno." },
      { t: "Peso argentino (ARS)", d: "La moneda del país: mirá la cotización del momento antes de cambiar." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911 o al 107 para una ambulancia. La ciudad tiene hospitales públicos y varias clínicas privadas." },
      { t: "Calor y altura", d: "En verano el calor es fuerte y en la montaña la altura cansa: tomá agua y andá despacio." },
      { t: "Sol", d: "El sol quema, también en la montaña con nieve: protector y gafas." },
      { t: "Seguro de viaje", d: "Muy recomendable, sobre todo para actividades de aventura: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  stations: {
    "Terminales": [["Aeropuerto El Plumerillo", -32.83113, -68.79466], ["Terminal de Ómnibus de Mendoza", -32.89492, -68.83039]]
  },
  photos: {
    "museo-del-area-fundacional": "5/5a/Plaza_Pedro_del_Castillo,_Mendoza_02.jpg",
    "paso-de-uspallata": "!4/49/Pasouspallata.JPG",
    "espacio-contemporaneo-de-arte": "3/3e/Ex-Casa_Matriz_del_Banco_de_Mendoza-Museo_de_Arte_Contemporaneo-CC-ECA.JPG",
    "potrerillos": "5/59/Potrerillos,_Mendoza_(1).jpg",
    "plaza-italia": "4/48/Plaza_Italia,_con_el_Da_Vinci_y_el_Executive_de_fondo,_Mendoza.jpg",
    "plaza-san-martin": "f/fd/Plaza_San_Martin_-_panoramio.jpg",
    "portones-del-parque-general-san-martin": "3/33/Portones_del_Parque_General_San_Martin_Mendoza_Argentina_-_panoramio.jpg",
    "cerro-de-la-gloria": "5/5b/Mendoza_-_Cerro_de_la_Gloria_-_Monumento.jpg",
    "museo-del-pasado-cuyano": "5/5c/Museo_del_Pasado_Cuyano-Antigua_casa_de_Francisco_Civit.JPG",
    "bodega-ruca-malen": "7/79/ALTURA_Argentina_Wine_Tourism_-_Bodega_Ruca_Malen_-_panoramio.jpg",
    "termas-de-cacheuta": "9/9a/Termas_de_Cacheuta.JPG",
    "dique-potrerillos": "5/54/Dique_Potrerillos_-_panoramio.jpg",
    "parque-provincial-aconcagua": "4/4d/Aconcagua_Provincial_Park_-_Entrance.jpg",
    "park-hyatt-mendoza": "8/81/ALTURA_Argentina_Wine_Tourism_-_Mendoza,_Hotel_Park-Hyatt_-_panoramio.jpg",
    "refugio-san-bernardo": "6/60/Refugio_San_Bernardo_-_panoramio.jpg",
    "estadio-feliciano-gambarte": "1/1a/Vista_General_2025.jpg",
    "estadio-general-san-martin": "9/9d/Estadio_General_San_Martín.jpg",
    "estadio-malvinas-argentinas": "d/d1/Argentina_vs._Uruguay_-_Mendoza_2016.jpg",
    "monumento-del-cristo-redentor": "b/bd/Cristo_Redentor_de_los_Andes.jpg",
    "museo-de-ciencias-naturales-y-antropologicas-juan-cornelio-moyano": "6/6b/Museo_de_Ciencias_Naturales_y_Antropológicas_Juan_Cornelio_Moyano.jpg",
    "museo-municipal-de-arte-moderno-de-mendoza-mmamm": "4/44/Museo_Municipal_De_Arte_Moderno.jpg",
    "parque-general-san-martin": "e/e9/Mendoza_-_Park_gate.jpg",
    "plaza-espana": "2/22/Plaza_españa_mendoza.jpg",
    "plaza-independencia": "6/60/Vista_aérea_de_la_Plaza_Independencia_(Mendoza)_2015.jpg",
    "plaza-pedro-del-castillo": "7/71/Mendoza_-_Plaza_Pedro_del_Castillo.JPG",
    "puente-del-inca": "e/e8/Puente-del-inca.jpg",
    "teatro-independencia": "9/9d/Teatro_Independencia_Capital_Mendoza.JPG",
  },
};
