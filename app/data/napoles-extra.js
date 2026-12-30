/* Datos complementarios de Nápoles (tarjeta #480): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.napoles = {
  tz: "Europe/Rome",

  /* Pasaporte napolitano: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "castillos", icon: "🏰", name: "Castillos y palacios", desc: "3 monumentos o palacios", n: 3, sub: "Monumentos y palacios" },
    { id: "iglesias", icon: "⛪", name: "Iglesias y capillas", desc: "3 iglesias o capillas", n: 3, sub: "Iglesias y capillas" },
    { id: "subsuelo", icon: "🕯️", name: "Nápoles subterránea", desc: "Un recorrido bajo la ciudad", n: 1, sub: "Subsuelo y catacumbas" },
    { id: "museos", icon: "🖼️", name: "Arte y memoria", desc: "2 museos", n: 2, sub: "Museos" },
    { id: "pizza", icon: "🍕", name: "Pizzaiolo", desc: "3 pizzerías clásicas", n: 3, sub: "Pizzerías clásicas" },
    { id: "dulce", icon: "🥐", name: "Dulce napolitano", desc: "2 pastelerías o cafés", n: 2, sub: "Pastelería y cafés" },
    { id: "escapada", icon: "⛴️", name: "Escapada", desc: "Una excursión fuera de la ciudad", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 4 barrios distintos", n: 4, barrios: true },
    { id: "napolitano", icon: "🌋", name: "Napolitano honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["palacio-real-de-napoles", "castel-nuovo-maschio-angioino", "castel-dell-ovo", "castel-sant-elmo", "catedral-de-napoles-duomo",
      "capilla-sansevero", "napoli-sotterranea", "museo-arqueologico-nacional-mann", "palacio-y-bosque-de-capodimonte",
      "plaza-del-plebiscito", "spaccanapoli", "l-antica-pizzeria-da-michele", "pizzeria-starita", "gran-caffe-gambrinus",
      "pompeya-excavaciones", "herculano-excavaciones", "vesubio-crater", "capri", "reggia-de-caserta", "estacion-toledo-metro-del-arte"],
    2: ["galleria-umberto-i", "real-teatro-de-san-carlos", "gesu-nuovo", "basilica-de-santa-chiara-y-claustro", "galleria-borbonica",
      "catacumbas-de-san-genaro", "cementerio-de-las-fontanelle", "certosa-y-museo-de-san-martino", "villa-comunale", "borgo-marinari",
      "calle-de-los-belenes-san-gregorio-armeno", "gino-sorbillo", "pizzeria-brandi", "sfogliatelle-attanasio", "il-cuoppo",
      "mercado-de-la-pignasecca", "estadio-diego-armando-maradona", "grand-hotel-vesuvio", "ischia-castillo-aragones", "positano"],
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
      "Revisar si tu nacionalidad necesita algún trámite de entrada a Italia",
      "Seguro de viaje con cobertura médica",
      "Reservar con anticipación la Capilla Sansevero, el Museo Arqueológico y Pompeya",
      "Calzado cómodo para calles de adoquines y escalinatas",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Cuidar el celular y la cartera en la estación Centrale, la Circumvesuviana y las calles muy concurridas",
      "Comprar el boleto de transporte en una tabaquería o estación antes de subir",
      "Llevar efectivo en euros para cafés, puestos y mercados",
      "Guardar los teléfonos de emergencia (112)",
      "Si vas a Pompeya o al Vesubio, llevar agua, sombrero y calzado cerrado"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Nápoles", icon: "🏛️", filter: { q: "imperdible" }, cover: "castel-dell-ovo" },
    { name: "Nápoles gratis", icon: "💸", filter: { prices: [0] }, cover: "plaza-del-plebiscito" },
    { name: "Castillos y palacios", icon: "🏰", filter: { cat: "ver", sub: "Monumentos y palacios" }, cover: "castel-nuovo-maschio-angioino" },
    { name: "Pizza y fritos", icon: "🍕", filter: { cat: "comer", sub: "Pizzerías clásicas" }, cover: "l-antica-pizzeria-da-michele" },
    { name: "Nápoles subterránea", icon: "🕯️", filter: { cat: "ver", sub: "Subsuelo y catacumbas" }, cover: "napoli-sotterranea" },
    { name: "Iglesias y capillas", icon: "⛪", filter: { cat: "ver", sub: "Iglesias y capillas" }, cover: "capilla-sansevero" },
    { name: "Con chicos y con calor", icon: "🧒", filter: { cat: "ocio" }, cover: "acuario-anton-dohrn" },
    { name: "Excursiones de un día", icon: "⛴️", filter: { cat: "escapadas" }, cover: "pompeya-excavaciones" },
    { name: "Belenes y artesanía", icon: "🛍️", filter: { cat: "compras", sub: "Mercados y artesanía" }, cover: "mercado-de-la-pignasecca" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Plaza Municipio y Puerto", barrios: ["Plaza Municipio y Puerto"] },
    { name: "Quartieri Spagnoli y Toledo", barrios: ["Quartieri Spagnoli y Toledo"] },
    { name: "Lungomare y Santa Lucia", barrios: ["Lungomare y Santa Lucia"] },
    { name: "Chiaia", barrios: ["Chiaia"] },
    { name: "Vomero", barrios: ["Vomero"] },
    { name: "Mergellina y Posillipo", barrios: ["Mergellina y Posillipo"] },
    { name: "Capodimonte y Sanità", barrios: ["Capodimonte y Sanità"] },
    { name: "Alrededores y excursiones", barrios: ["Alrededores y excursiones"] }
  ],
  zonasDosDias: [["Centro Histórico y Municipio", [0, 1]], ["Bahía, Chiaia y Vomero", [3, 4]]],
  zonaChicos: 4,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe", sfogliatella: "pasticceria", dulces: "pasticceria",
    hotel: "hotel", hoteles: "hotel", dormir: "hotel", alojamiento: "hotel", hostal: "b&b", albergue: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", cana: "bar", cerveceria: "bar", cervezas: "bar", boliche: "bar", vino: "enoteca",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "regalos", presepe: "belenes",
    mercado: "mercados", supermercado: "supermercados", kiosko: "kiosco", almacen: "alimentari", ultramarinos: "alimentari", bodega: "alimentari"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1], when: "Diciembre y comienzos de enero", icon: "🎄", name: "Belenes de San Gregorio Armeno", desc: "La calle de los talleres de belenes se llena de gente y de figuras nuevas: conviene ir temprano y cuidar la cartera." },
    { m: [3, 4], when: "Semana anterior a Pascua y lunes siguiente", icon: "🕯️", name: "Semana Santa y Pascua", desc: "Procesiones y misas en las iglesias del centro; muchos negocios cierran el lunes de Pascua y se prueba la pastiera, el dulce típico." },
    { m: [5], when: "Sábado anterior al primer domingo de mayo", icon: "🙏", name: "Milagro de San Genaro", desc: "Ceremonia en la catedral en la que se espera que la sangre del santo se licúe; se repite el 19 de septiembre y el 16 de diciembre." },
    { m: [9], when: "19 de septiembre", icon: "⛪", name: "Fiesta de San Genaro", desc: "Fiesta del santo patrono de la ciudad, con procesión y ceremonia en la catedral." },
    { m: [7, 8], when: "Julio y agosto", icon: "☀️", name: "Calor fuerte", desc: "Es la época de más calor y más gente en las islas y la costa: visitá lo de afuera temprano y reservá los barcos." },
    { m: [8], when: "15 de agosto", icon: "🙏", name: "Ferragosto", desc: "Feriado nacional en pleno verano: muchos comercios y restaurantes cierran por vacaciones." },
    { m: [1], when: "1 y 6 de enero", icon: "🎆", name: "Año Nuevo y Epifanía", desc: "Feriados nacionales: muchos comercios y servicios funcionan distinto." },
    { m: [4], when: "25 de abril", icon: "🇮🇹", name: "Día de la Liberación", desc: "Feriado nacional, con actos en la ciudad." },
    { m: [5], when: "1 de mayo", icon: "🛠️", name: "Día del Trabajo", desc: "Feriado nacional." },
    { m: [6], when: "2 de junio", icon: "🇮🇹", name: "Fiesta de la República", desc: "Feriado nacional." },
    { m: [11], when: "1 de noviembre", icon: "🕯️", name: "Todos los Santos", desc: "Feriado nacional: se visitan los cementerios." },
    { m: [12], when: "8, 25 y 26 de diciembre", icon: "⛪", name: "Inmaculada, Navidad y San Esteban", desc: "Feriados nacionales; la ciudad se llena de luces y de belenes." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Pizza margherita y marinara", d: "Las dos pizzas clásicas: la margherita lleva tomate, mozzarella y albahaca; la marinara, tomate, ajo y orégano." },
      { t: "Coperto", d: "Un cargo por persona por el pan y el cubierto que muchos restaurantes cobran aparte." },
      { t: "Cuoppo", d: "Un cono de papel con fritos variados: croquetas, pasta frita, calamares y verduras." },
      { t: "Sfogliatella y babà", d: "Dos dulces típicos: la sfogliatella es un hojaldre relleno de ricota; el babà, un bizcocho bañado en ron." },
      { t: "Caffè sospeso", d: "Costumbre napolitana de pagar un café de más para que lo tome alguien que no puede pagarlo." },
      { t: "Alimentari", d: "Almacén de barrio con fiambres, quesos, pan y bebidas." },
      { t: "Tabaccheria", d: "Negocio con una T blanca sobre fondo negro, donde se compran boletos de transporte, estampillas y tabaco." },
      { t: "Spaccanapoli", d: "La calle larga y recta que corta en dos el centro histórico." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 para cualquier emergencia, o al 118 para una ambulancia. Si sos turista de la Unión Europea, llevá tu tarjeta sanitaria; el resto, un seguro de viaje." },
      { t: "Calor", d: "En verano tomá agua seguido, usá sombrero y evitá caminar al mediodía: en Pompeya y en el Vesubio no hay mucha sombra." },
      { t: "Farmacias", d: "Se reconocen por una cruz verde; hay turnos de guardia que figuran en la puerta de cada una." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Estaciones de metro y tren urbano de OpenStreetMap: sirven para mostrar la estación más cercana a cada lugar. */
  stations: {
    "Línea 1 del metro": [["Garibaldi", 40.85189, 14.27004], ["Università", 40.84359, 14.25552], ["Municipio", 40.83939, 14.25284], ["Toledo", 40.84244, 14.24887], ["Dante", 40.84894, 14.25012], ["Museo", 40.85342, 14.25170], ["Materdei", 40.85506, 14.24231], ["Salvator Rosa", 40.85144, 14.23686], ["Quattro Giornate", 40.84634, 14.22513], ["Vanvitelli", 40.84392, 14.23175], ["Medaglie d'Oro", 40.85056, 14.23081], ["Montedonzelli", 40.85595, 14.22503], ["Rione Alto", 40.86117, 14.22023], ["Policlinico", 40.86524, 14.22135], ["Colli Aminei", 40.86981, 14.22861]],
    "Línea 2 (tren urbano)": [["Napoli Piazza Garibaldi", 40.85245, 14.27047], ["Napoli Piazza Cavour", 40.85518, 14.25458], ["Napoli Montesanto", 40.84761, 14.24392], ["Napoli Piazza Amedeo", 40.83848, 14.23312], ["Napoli Mergellina", 40.83157, 14.21870], ["Napoli Campi Flegrei", 40.82218, 14.19464]],
    "Línea 6 del metro": [["Municipio", 40.83968, 14.25246], ["Arco Mirelli - Repubblica", 40.83254, 14.22669], ["Mergellina", 40.82635, 14.21941], ["Lala", 40.82682, 14.20457], ["Augusto", 40.82619, 14.19832], ["Mostra", 40.82434, 14.19366]]
  },

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-napoles.md). Todavía no se cargaron. */
  photos: {
    "palacio-real-de-napoles": "2/2b/Palazzo_Reale_di_Napoli.jpg",
    "castel-nuovo-maschio-angioino": "e/e7/Naples-Castel_Nuovo.jpg",
    "castel-dell-ovo": "a/a3/Castel_dell'_Ovo.jpg",
    "castel-sant-elmo": "9/93/Napoli_s_Elmo_da_Castel_dell'Ovo_1040688.JPG",
    "real-teatro-de-san-carlos": "1/1f/Teatro_de_San_Carlos,_Nápoles,_Italia,_2023-03-25,_DD_184-186_HDR.jpg",
    "castel-capuano": "0/01/Napoli_-_Castel_Capuano.jpg",
    "porta-capuana": "2/20/Porta_Capuana_2025.jpg",
    "palazzo-zevallos-stigliano": "9/91/Napoli_-_Palazzo_Colonna_di_Stigliano.jpg",
    "villa-pignatelli": "0/0a/Napoli_-_Villa_Pignatelli9.jpg",
    "capilla-sansevero": "e/ea/Immagine_d'insieme_2,_Cappella_Sansevero.jpg",
    "gesu-nuovo": "a/a8/Facciata_della_chiesa_del_Gesù_Nuovo_(Napoli)_-_BW_2013-05-16.jpg",
    "basilica-de-santa-chiara-y-claustro": "d/d5/Monastero_di_SantaChiaraNaples.jpg",
    "basilica-de-san-lorenzo-maggiore": "2/2c/San_Lorenzo_facciata.jpg",
    "basilica-de-san-domenico-maggiore": "c/c6/SanDomenicoMaggioreNaples.jpg",
    "basilica-de-san-francisco-de-paula": "6/6d/San_Francesco_di_Paola_(Naples)_exterior.jpg",
    "napoli-sotterranea": "d/d8/Napoli_sotterranea_(cunicolo).jpg",
    "galleria-borbonica": "b/ba/Galleria_borbonica_-_War_refuge_(Naples).jpg",
    "catacumbas-de-san-gaudioso": "7/75/Basilica_di_Santa_Maria_della_Sanità_8.JPG",
    "cementerio-de-las-fontanelle": "7/72/Napoli_-_Fontanelle_crocevia_1030852.JPG",
    "teatro-romano-de-neapolis": "e/e3/CaveaAnticaglia.jpg",
    "museo-arqueologico-nacional-mann": "0/01/Museo_Archeologico_Nazionale_di_Napoli_-_panoramio_(1).jpg",
    "palacio-y-bosque-de-capodimonte": "3/3d/Reggia_di_Capodimonte_1.JPG",
    "certosa-y-museo-de-san-martino": "9/9a/Certosa_di_San_Martino_from_Sant'Elmo.jpg",
    "madre-arte-contemporaneo": "6/65/Museo_Madre,.jpg",
    "museo-nacional-de-la-ceramica-duca-di-martina": "b/b0/Villa_floridiana02.jpg",
    "museo-civico-filangieri": "f/fe/Museo_civico_Gaetano_Filangieri.jpg",
    "museo-nacional-ferroviario-de-pietrarsa": "8/86/Haupthalle_Eisenbahnmuseum_Pietrarsa.jpg",
    "plaza-del-plebiscito": "c/c2/Basilica_reale_pontificia_di_San_Francesco_di_Paola_Piazza_del_Plebiscito_Napoli_Neapel_Italy_Foto_Wolfgang_Pehlemann_P1070687.jpg",
    "villa-comunale": "4/40/Interno_della_Villa_Nazionale.jpg",
    "borgo-marinari": "b/bf/Borgo_Marinari.jpg",
    "monte-echia": "3/3d/Pizzofalcone.jpg",
    "jardin-botanico-de-napoles": "c/cb/Napoli_-_Real_orto_botanico.jpg",
    "palazzo-petrucci": "1/19/Palazzo_Petrucci_(Napoli).JPG",
    "gran-caffe-gambrinus": "c/c0/Napoli_-_Il_Bar_Gambrinus.jpg",
    "herculano-excavaciones": "d/d9/Antigua_ciudad_de_Herculano,_Italia,_2023-03-27,_DD_141.jpg",
    "anfiteatro-flavio-de-pozzuoli": "3/31/Rive,_Roberto_(18..-1889)_-_n._107_-_Anfiteatro_di_Pozzuoli.jpg",
    "parque-arqueologico-de-cumas": "c/c2/Cumae_acropolis_seen_from_lower_city_AvL.JPG",
    "paestum-templos-griegos": "d/db/Aerial_image_of_Paestum_(view_from_the_south).jpg",
    "vesubio-crater": "5/5e/Il_cratere_del_Vulcano_-_panoramio.jpg",
    "ischia-castillo-aragones": "0/08/Ischia_castello_Aragonese.JPG",
    "positano": "9/9b/Positano_Sunset.JPG",
    "amalfi-y-su-duomo": "5/51/Amalfi_-_Duomo_di_Sant'Andrea.jpg",
    "ravello-y-villa-rufolo": "2/21/Ravello_Villa_Rufolo.JPG",
    "sorrento": "f/f7/View_of_Sorrento.jpg",
    "reggia-de-caserta": "1/12/Aerial_image_of_the_Palace_of_Caserta_(view_from_the_south).jpg",
    "parque-sumergido-de-gaiola": "2/2a/Parco_della_Gaiola.jpg",
    "estadio-diego-armando-maradona": "7/71/Stadio_Maradona_Serie_A.jpg",
    "acuario-anton-dohrn": "a/ab/StazionezoologicaAntonDohrnNapoli19-12-10_1512.jpg",
    "teatro-bellini": "7/7d/Napoli_-_Teatro_Bellini.jpg",
    "teatro-augusteo": "1/11/TeatroAugusteoNaples1.jpg",
    "teatro-sannazaro": "3/35/Napoli_-_Teatro_Sannazzaro.jpg",
    "teatro-mercadante": "3/3b/Napoli_-_Teatro_Mercadante.jpg",
    "villa-floridiana-parque": "b/b0/Villa_floridiana02.jpg",
    "giardini-del-molosiglio": "8/84/Napoli_-_Giardini_del_Molosiglio_7058.jpg",
    "parco-del-poggio": "3/38/ParcoPoggioNaples2.jpg",
    "san-gregorio-armeno": "7/70/Iglesia_de_San_Gregorio_Armeno,_Nápoles,_Italia,_2023-03-25,_DD_86-88_HDR.jpg",
    "calle-de-los-belenes-san-gregorio-armeno": "a/aa/Napoli_-_Via_San_Gregorio_Armeno.JPG",
  }
};
