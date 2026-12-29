/* Datos complementarios de Cartagena de Indias (tarjeta #409): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.cartagena = {
  tz: "America/Bogota",

  /* Pasaporte de Bogotá: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏰", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🏺", name: "De museo en museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "murallas", icon: "🛡️", name: "Guardián de las murallas", desc: "3 murallas y fuertes", n: 3, sub: "Murallas y fuertes" },
    { id: "playas", icon: "🏖️", name: "Pies en la arena", desc: "2 playas", n: 2, sub: "Playas" },
    { id: "cafe", icon: "☕", name: "Cafés y helados", desc: "2 cafés o heladerías", n: 2, sub: "Cafés y helados" },
    { id: "salsa", icon: "💃", name: "A bailar salsa", desc: "Un bar de salsa", n: 1, sub: "Salsa y música en vivo" },
    { id: "noche", icon: "🍸", name: "Trasnochador", desc: "2 salidas de noche", n: 2, cat: "noche" },
    { id: "lancha", icon: "⛵", name: "En el agua", desc: "Un paseo en lancha o barco", n: 1, sub: "En el agua" },
    { id: "escapada", icon: "🚌", name: "Escapada", desc: "Una excursión fuera de la ciudad", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇨🇴", name: "Cartagenero honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/cartagena-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["la-casa-de-socorro", "donde-olano", "restaurante-1621", "sofitel-legend-santa-clara", "santa-teresa", "museo-naval-del-caribe", "teatro-adolfo-mejia"],
    1: ["el-corral", "feria-san-andresito", "caribe-plaza"]
  },
  awards: {},

  /* Dietas. Solo con fuente: OpenStreetMap ("diet:vegan=only", 18/11/2026), que marca estos locales como 100 % veganos.
     Detalle en docs/fuentes-bogota.md. */
  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo A o B, el de patas planas (110 V)",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Reservas en temporada alta: hotel, restaurantes y paseos a las islas"
    ] },
    { title: "En la valija", items: [
      "Protector solar, gorra y lentes de sol: el sol es muy fuerte",
      "Traje de baño y ropa liviana",
      "Repelente de mosquitos",
      "Calzado cómodo para caminar sobre piedra"
    ] },
    { title: "Al llegar", items: [
      "Tomar el taxi de la fila oficial del aeropuerto, con el papel de la tarifa",
      "Comprar un chip prepago o activar la eSIM",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Murallas y fuertes", icon: "🛡️", filter: { cat: "ver", sub: "Murallas y fuertes" }, cover: "castillo-de-san-felipe-de-barajas" },
    { name: "Cartagena gratis", icon: "💸", filter: { prices: [0] }, cover: "murallas-de-cartagena" },
    { name: "Playas e islas", icon: "🏖️", filter: { q: "playa" }, cover: "playa-blanca-de-baru" },
    { name: "Museos y arte", icon: "🏺", filter: { q: "museo" }, cover: "palacio-de-la-inquisicion" },
    { name: "Atardeceres", icon: "🌇", filter: { q: "atardecer" }, cover: "cafe-del-mar" },
    { name: "Salsa y baile", icon: "💃", filter: { q: "salsa" }, cover: "cafe-havana" },
    { name: "Mariscos y ceviche", icon: "🦐", filter: { q: "mariscos" }, cover: "la-cevicheria" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "aviario-nacional-de-colombia" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "La ciudad amurallada", barrios: ["Centro amurallado", "San Diego"] },
    { name: "Getsemaní y el castillo", barrios: ["Getsemaní", "Manga y Pie de la Popa"] },
    { name: "Bocagrande y las playas", barrios: ["Bocagrande y Castillogrande", "Zona norte y La Boquilla"] },
    { name: "Las islas", barrios: ["Islas y Barú"] }
  ],
  zonasDosDias: [["La ciudad amurallada", [0]], ["Getsemaní y el castillo", [1]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "coctel", cocktail: "coctel", rooftop: "terraza", vistas: "vista",
    kiosco: "tienda", almacen: "tienda", market: "supermercado", super: "supermercado", fuerte: "murallas", barro: "volcán"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1], when: "Enero", icon: "🎻", name: "Festival Internacional de Música", desc: "Música clásica en teatros, iglesias y plazas de la ciudad vieja." },
    { m: [1, 2], when: "Enero o febrero", icon: "📚", name: "Hay Festival", desc: "Charlas y lecturas con escritores de todo el mundo." },
    { m: [2], when: "Febrero", icon: "🙏", name: "Fiestas de la Candelaria", desc: "Procesiones y subida al cerro de la Popa en honor a la patrona." },
    { m: [3, 4], when: "Marzo o abril", icon: "🎬", name: "Festival de Cine", desc: "El festival de cine de la ciudad, con funciones y estrenos." },
    { m: [4], when: "Abril", icon: "🍬", name: "Festival del Dulce", desc: "Puestos de dulces típicos de la costa." },
    { m: [11], when: "Noviembre, alrededor del 11", icon: "🎉", name: "Fiestas de la Independencia", desc: "Desfiles, música y comparsas en Getsemaní y el centro. Coincide con el concurso nacional de belleza." },
    { m: [12], when: "Diciembre", icon: "🎷", name: "Festival de Jazz bajo la Luna", desc: "Conciertos de jazz al aire libre." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🧭", title: "Cómo leer una dirección", items: [
      { t: "Calles con nombre", d: "En la ciudad vieja casi cada cuadra tiene un nombre propio: preguntá por el nombre de la calle." },
      { t: "Calles y carreras", d: "Afuera del centro las direcciones usan números de calle y de carrera." }
    ] },
    { icon: "🥵", title: "El calor", items: [
      { t: "Hidratarse", d: "Tomá mucha agua y buscá sombra al mediodía." },
      { t: "Sol", d: "El sol es muy fuerte: protector, gorra y anteojos." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 123." },
      { t: "Farmacias", d: "Se llaman \"droguerías\". Hay muchas y varias hacen envíos a domicilio." },
      { t: "Seguro de viaje", d: "Muy recomendable: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-cartagena.md). */
  photos: {
    "cienaga-de-la-virgen-y-la-boquilla": "9/91/Cienaga_de_la_virgen.jpg",
    "santa-marta": "5/52/2018_Santa_Marta_(Colombia)_-_Centro_Histórico,_Catedral_Basílica.jpg",
    "estadio-jaime-moron": "6/67/Tribuna_occidental_estadio_Jaime_Morón_León.jpg",
    "playa-de-la-boquilla": "5/51/Playa_La_Boquilla,_Cartagena.jpg",
    "plaza-de-la-trinidad": "3/3a/Iglesia_de_la_Santísima_Trinidad,_Cartagena_02.jpg",
    "plaza-de-la-trinidad-de-noche": "b/ba/Iglesia_de_la_Santísima_Trinidad,_Cartagena_01.jpg",
    "paseo-nocturno-por-la-torre-del-reloj": "f/fe/024_Torre_del_Reloj_Cartagena_Colombia.JPG",
    "lancha-a-bocachica-y-sus-fuertes": "b/b5/Fuerte_de_San_Fernando_de_Bocachica_2014-08-20_2.jpg",
    "islas-del-rosario": "!f/f9/Karibiska_havet_i_Colombia.jpg",
    "caminar-o-correr-por-las-murallas": "e/e3/Las_Murallas,_the_walls_of_Cartagena,_Colombia_(24216318379).jpg",
    "snorkel-en-las-islas": "!f/f9/Karibiska_havet_i_Colombia.jpg",
    "alma": "3/33/Alma_restaurante_Cartagena.jpg",
    "plaza-de-santo-domingo-de-noche": "a/a5/Plaza_de_Santo_Domingo_Noche.JPG",
    "murales-de-getsemani-por-tu-cuenta": "1/14/Getsemaní_(35671004).jpeg",
    "centro-de-convenciones-julio-cesar-turbay": "4/44/Centro_de_Convenciones_(Convention_centre)_and_the_Downtown_area_of_Cartagena_(4626317504).jpg",
    "baluarte-de-santo-domingo": "d/df/Baluarte_de_Santo_Domingo._Cartagena.jpg",
    "barranquilla": "5/53/Plaza_de_la_Paz_y_catedral_Barranquilla.jpg",
    "biblioteca-bartolome-calvo": "4/4e/Banco_de_la_República_-_Biblioteca_Bartolomé_Calvo.JPG",
    "cafe-del-mar": "8/86/Baluarte_de_Santo_Domingo_(Cafe_del_mar)_(cropped).jpg",
    "casa-museo-rafael-nunez": "1/18/Casa_Museo_Rafael_Núñez,_Cartagena,_Colombia_(24435974429).jpg",
    "castillo-de-san-felipe-de-barajas": "7/72/Panorama_Castillo_San_Felipe_de_Barajas_CTG_11_2019_2864.jpg",
    "catedral-de-santa-catalina-de-alejandria": "3/37/Catedral_de_Cartagena-Fachada.jpg",
    "convento-de-la-popa": "f/fd/Convento_de_Santa_Cruz_de_la_Popa_03.jpg",
    "fuerte-de-san-fernando-de-bocachica": "e/ee/San_Fernando.jpg",
    "fuerte-de-san-sebastian-del-pastelillo": "8/89/Fuerte_de_San_Sebastián_del_Pastelillo.JPG",
    "iglesia-de-la-santisima-trinidad": "3/3a/Iglesia_de_la_Santísima_Trinidad,_Cartagena_02.jpg",
    "iglesia-de-santo-domingo": "d/d3/Convento_Santo_Domingo_CTG_11_2019_2437.jpg",
    "india-catalina": "9/93/Monumento_India_Catalina.jpg",
    "isla-de-tierra-bomba": "d/df/Playa_tierra_bomba.jpg",
    "isla-mucura": "9/9f/Isla_Múcura_-_playa_-_Colombia.jpg",
    "las-bovedas": "f/f6/Colombia,_Cartagena,_Las_Bóvedas.jpg",
    "mercado-de-bazurto": "c/c1/Mercado_de_Bazurto.jpg",
    "muelle-de-los-pegasos": "2/29/Muelle_de_Los_Pegasos,_Cartagena.jpg",
    "murallas-de-cartagena": "7/75/Murallas_de_Cartagena_de_Indias_2014-08-22_1.JPG",
    "museo-de-arte-moderno-de-cartagena": "c/c9/Museo_de_Arte_Moderno_de_Cartagena.jpg",
    "museo-del-oro-zenu": "0/03/Museo_del_Oro_Zenú_0.jpg",
    "museo-naval-del-caribe": "e/ef/Vista_frontal_del_Museo_Naval_del_Caribe._Cartagena._Colombia.JPG",
    "palacio-de-la-inquisicion": "9/90/Casa_Inquisicion_CTG_11_2019_1674.jpg",
    "parque-del-centenario": "b/be/Parque_del_Centenario,_Cartagena_02.jpg",
    "parque-tayrona": "5/54/Cabo_San_Juan_de_Guía_(4167032487).jpg",
    "playa-blanca-de-baru": "4/4a/Playa_Blanca,_Barú.jpg",
    "playa-de-bocagrande": "0/0a/Playa_de_Bocagrande,_Cartagena,_Colombia.jpg",
    "plaza-de-bolivar": "2/2d/Parque_de_Bolívar.jpg",
    "plaza-de-la-aduana": "8/8d/Plaza_de_la_Aduana,_Cartagena_02.jpg",
    "plaza-de-los-coches": "2/2f/Plaza_de_los_Coches,_Carthagena.jpg",
    "plaza-de-san-diego": "9/9f/Plaza_San_Diego_in_Cartagena,_Colombia_(24210718554).jpg",
    "san-basilio-de-palenque": "0/03/Fiesta_Palenque.jpg",
    "santa-cruz-de-mompox": "3/3e/Catedraldemompox.jpg",
    "santa-cruz-del-islote": "0/0a/Santa_Cruz_del_Islote_houses.JPG",
    "santuario-de-san-pedro-claver": "9/98/Main_facade_Iglesia_San_Pedro_Claver_CTG_11_2019_2719.jpg",
    "sofitel-legend-santa-clara": "4/44/Vista_diagonal_de_la_Iglesia_y_Convento_de_Santa_Clara._Cartagena_de_Indias.JPG",
    "teatro-adolfo-mejia": "a/a4/Teatro_Adolfo_Mejia,_Cartagena,_interior_con_el_fresco_del_techo.jpg",
    "torre-del-reloj": "4/49/Puerta_del_Reloj,_Cartagena_05.jpg",
    "visita-guiada-al-castillo-de-san-felipe": "7/72/Panorama_Castillo_San_Felipe_de_Barajas_CTG_11_2019_2864.jpg",
    "volcan-del-totumo": "b/b2/Volcan_del_totumo.jpg",
  },

  stations: {
    "T": [["Chambacú", 10.42748, -75.54045], ["Lo Amador", 10.42217, -75.53138], ["Bazurto", 10.41378, -75.52406], ["El Prado", 10.40986, -75.51980], ["María Auxiliadora", 10.40900, -75.51587], ["Cuatro Vientos", 10.40648, -75.50272], ["Villa Olímpica", 10.40397, -75.49772], ["Los Ejecutivos", 10.39771, -75.49421], ["La Castellana", 10.39622, -75.48640], ["Madre Bernarda", 10.39503, -75.47889]]
  }
};
