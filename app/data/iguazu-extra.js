/* Datos complementarios de Puerto Iguazú (tarjeta #440): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.iguazu = {
  tz: "America/Argentina/Buenos_Aires",

  /* Pasaporte de Puerto Iguazú: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🌊", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "cataratas", icon: "💦", name: "Bajo la espuma", desc: "4 lugares de las Cataratas argentinas", n: 4, sub: "Cataratas argentinas" },
    { id: "frontera", icon: "🌎", name: "Tres países", desc: "3 lugares de la Triple Frontera", n: 3, sub: "Triple Frontera y Brasil" },
    { id: "lancha", icon: "🚤", name: "Al pie de los saltos", desc: "Un paseo en lancha o una excursión", n: 1, sub: "Excursiones y traslados" },
    { id: "aves", icon: "🦜", name: "Ojo de pájaro", desc: "2 lugares de aves o naturaleza", n: 2, sub: "Aves y naturaleza" },
    { id: "rio", icon: "🐟", name: "Pescado de río", desc: "2 lugares de pescado de río o cocina regional", n: 2, sub: "Pescado de río y regional" },
    { id: "brasil", icon: "🇧🇷", name: "Del otro lado", desc: "Un lugar de Brasil", n: 1, sub: "Brasil" },
    { id: "escapada", icon: "🚌", name: "Escapada", desc: "Una excursión fuera de la ciudad", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de zonas", desc: "Lugares en 3 zonas distintas", n: 3, barrios: true },
    { id: "honorario", icon: "🇦🇷", name: "Misionero honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["cataratas-del-iguazu", "garganta-del-diablo", "circuito-inferior", "circuito-superior", "hito-tres-fronteras",
      "cataratas-do-iguacu-lado-brasileno", "iguazu-jungle-explorer", "aqva", "jardin-de-los-picaflores", "gran-melia-iguazu"],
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
      "Si vas a cruzar a Brasil o a Paraguay, revisar qué documento pide cada país para tu nacionalidad",
      "Seguro de viaje con cobertura médica",
      "Repelente, protector solar y gorra",
      "Una campera impermeable liviana o poncho para las pasarelas",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Comprar la entrada al Parque Nacional en la web oficial o en la boletería",
      "Llevar efectivo en pesos para buses, kioscos y la feria",
      "Mirar el pronóstico y el estado de los senderos del parque",
      "Llevar una botella de agua y algo para comer al parque"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Las Cataratas", icon: "💦", filter: { cat: "ver", sub: "Cataratas argentinas" }, cover: "garganta-del-diablo" },
    { name: "Clásicos de Iguazú", icon: "🌊", filter: { q: "imperdible" }, cover: "cataratas-del-iguazu" },
    { name: "Iguazú gratis", icon: "💸", filter: { prices: [0] }, cover: "hito-tres-fronteras" },
    { name: "Triple Frontera", icon: "🌎", filter: { cat: "ver", sub: "Triple Frontera y Brasil" }, cover: "hito-tres-fronteras" },
    { name: "Aventura en la selva", icon: "🚤", filter: { cat: "tours" }, cover: "iguazu-jungle-explorer" },
    { name: "Pescado de río y parrilla", icon: "🍽️", filter: { cat: "comer", sub: "Pescado de río y regional" }, cover: "aqva" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "jardin-de-los-picaflores" },
    { name: "Noche en Iguazú", icon: "🍻", filter: { cat: "noche" }, cover: "humulus" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "ruinas-de-san-ignacio-mini" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro", barrios: ["Centro"] },
    { name: "Tres Fronteras y puerto", barrios: ["Tres Fronteras y puerto"] },
    { name: "Ruta 12 y la selva", barrios: ["Ruta 12 y la selva"] },
    { name: "Parque Nacional Iguazú", barrios: ["Parque Nacional Iguazú"] },
    { name: "Foz do Iguaçu (Brasil)", barrios: ["Foz do Iguaçu (Brasil)"] },
    { name: "Paraguay y misiones", barrios: ["Paraguay y misiones"] }
  ],
  zonasDosDias: [["Parque Nacional y la selva", [3, 2]], ["Centro y Tres Fronteras", [0, 1]]],
  zonaChicos: 2,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", cabana: "cabanas", cabanas: "cabanas",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "boliches", discoteca: "boliches", bailar: "boliches", birra: "cerveza", cervecerias: "cerveza",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos",
    cataratas: "cataratas", saltos: "cataratas", cascada: "cataratas", lancha: "lancha", bote: "lancha", selva: "selva",
    asado: "parrilla", carne: "parrilla", kiosko: "kiosco", almacen: "kiosco", despensa: "kiosco", minimarket: "kiosco"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Temporada de verano", desc: "Es temporada alta, con calor, humedad y tormentas fuertes. Conviene reservar con anticipación y salir temprano al Parque Nacional." },
    { m: [3, 4], when: "Marzo o abril", icon: "🕊️", name: "Semana Santa", desc: "Feriado nacional con la ciudad llena de visitantes: reservá hotel y excursiones con tiempo." },
    { m: [7], when: "Julio", icon: "🎒", name: "Vacaciones de invierno", desc: "Es temporada alta por las vacaciones escolares de Argentina y de Brasil: más gente en el Parque y precios más altos." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [5], when: "25 de mayo", icon: "🇦🇷", name: "Día de la Revolución de Mayo", desc: "Feriado nacional." },
    { m: [7], when: "9 de julio", icon: "🇦🇷", name: "Día de la Independencia", desc: "Feriado nacional, en plena temporada de vacaciones de invierno." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Kiosco y despensa", d: "Negocios chicos donde se compran agua, golosinas y recargas. La despensa es un almacén de barrio." },
      { t: "Colectivo y remis", d: "El colectivo es el bus urbano; el remis, un auto con chofer que se pide por teléfono." },
      { t: "Surubí", d: "Pescado grande del río Paraná, muy común en los restaurantes de la zona." },
      { t: "Chipá", d: "Pancito de queso y almidón de mandioca, típico de Misiones y de Paraguay." },
      { t: "Tereré", d: "Yerba mate con agua fría, muy popular en el calor." },
      { t: "Balsa", d: "El bote grande que cruza el río hacia Paraguay." },
      { t: "Peso argentino (ARS)", d: "La moneda del país: mirá la cotización del momento antes de cambiar." },
      { t: "Aeropuerto IGR", d: "El aeropuerto internacional Cataratas del Iguazú." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 911 o al 107 para una ambulancia. La ciudad tiene un hospital público con guardia y consultorios privados." },
      { t: "Mosquitos", d: "Hay mosquitos todo el año, más en verano y cerca del agua: repelente y ropa que cubra." },
      { t: "Vacunas", d: "Antes de viajar, consultá en tu país qué vacunas recomiendan para la zona y para Brasil." },
      { t: "Seguro de viaje", d: "Muy recomendable: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-iguazu.md). Todavía no se cargaron. */
  stations: {
    "Terminales": [["Aeropuerto Cataratas del Iguazú", -25.73692, -54.47437], ["Terminal de Ómnibus", -25.59846, -54.57105]]
  },
  photos: {
    "cataratas-del-iguazu": "9/91/Aerial_Foz_de_Iguaçu_26_Nov_2005.jpg",
    "posadas": "0/0c/Misiones_-_Capital_-_Posadas_-_Catedral_San_José_de_Posadas_-_frente.JPG",
    "gran-melia-iguazu": "e/e6/Sheraton_Iguazu_falls.jpg",
    "cinemark": "4/41/Cinemark_Foz_do_Iguaçu_-_3.jpg",
    "salto-san-martin": "2/26/Iguazu_Falls,_Salto_San_Martin_(15906063096).jpg",
    "cataratas-do-iguacu-lado-brasileno": "6/6d/CATARATAS_DO_IGUAÇU,_Foz_do_Iguaçu,_Paraná_(lado_brasileiro)_by_Maria_de_Lourdes_Dalcomuni_(Ude)_-_panoramio.jpg",
    "itaipu-binacional": "4/4a/Usina_Hidroelétrica_Itaipu_Binacional_-_Itaipu_Dam_(16740962093).jpg",
    "foz-do-iguacu": "3/36/SkylineFoz.JPG",
    "salto-bossetti": "3/37/Salto_Bossetti_-_2017-09-19.jpg",
    "salto-dos-hermanas": "e/e2/A_view_of_Salto_Dos_Hermanas_from_the_Lower_Circuit.jpg",
    "plaza-san-martin": "d/d9/Plaza_San_Martín_en_Puerto_Iguazú,_Provincia_de_Misiones,_Argentina.jpg",
    "tacopado": "f/fa/Tacopado,_taco_shop_sobre_Avenida_Misiones_en_Puerto_Iguazú.jpg",
    "feirinha-puerto-iguazu": "9/91/Feirinha_de_Puerto_Iguazú_sobre_Avenida_Brasil,_Provincia_de_Misiones,_Argentina.jpg",
    "minas-de-wanda": "6/6a/Establecimientos_comerciales_de_las_Minas_de_Wanda_Tierra_Colorada.jpg",
    "gran-hotel-tourbillon-cataratas": "4/44/Gran_Hotel_Tourbillon_Cataratas.jpg",
    "el-libertador": "3/39/Hotel_Libertador_-_panoramio.jpg",
    "tio-juan": "5/53/Supermercado_Tío_Juan_(Puerto_Iguazú).jpg",
    "complejo-recreativo-29-de-enero": "6/6b/Complejo_Deportivo_y_Recreativo_\"29_de_Enero\"_del_Centro_de_Empleados_de_Comercio_de_Puerto_Iguazú_(Misiones).jpg",
    "la-aripuca": "7/7b/Entrada_a_la_Aripuca_-_panoramio.jpg",
    "museo-imagenes-de-la-selva": "e/ec/Museo_Imágenes_de_la_Selva_de_Rodolfo_Allou,_visto_desde_Ruta_Nacional_12_(Puerto_Iguazú,_Misiones,_Argentina).jpg",
    "casa-de-las-botellas": "8/86/La_casa_de_la_botella,_muebles_hecho_con_botellas.jpg",
    "circuito-superior": "5/51/Circuito_Superior_-_Iguazu_(4812283568).jpg",
    "circuito-inferior": "e/eb/Circuito_Inferior_-_Iguazu_(4811650823).jpg",
    "sendero-macuco": "4/4a/Charca_en_sendero_macuco.jpg",
    "salto-arrechea": "!6/6e/Salto_Arrechea.jpg",
    "parque-nacional-do-iguacu": "8/89/00_1844_South_America_-_Iguazu_Falls_from_the_Brazilian_side.jpg",
    "macuco-safari": "5/55/Cataratas_do_Iguaçu_-_Macuco_Safari_-_06-08-2012_-_panoramio.jpg",
    "ciudad-del-este": "3/35/Ciudad_del_Este,_Paraguay,_2014-09_077.jpg",
    "museu-de-cera": "!2/24/Parte_Externa_Museu_de_Cera_DreamLand.png",
    "garganta-del-diablo": "d/db/Iguazu_Décembre_2007_-_Panorama_5.jpg",
    "isla-san-martin": "8/83/Isla_San_Martin.jpeg",
    "parque-das-aves": "b/b3/Parque_das_Aves,_Foz_do_Iguacu,_Brazil-12Feb2011.jpg",
    "ruinas-de-san-ignacio-mini": "f/fb/Ruinas-san-ignacio.jpg",
  }
};
