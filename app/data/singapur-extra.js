/* Datos complementarios de Singapur (tarjeta #280): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.singapur = {
  tz: "Asia/Singapore",

  /* Pasaporte de Singapur: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🌆", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "templos", icon: "🛕", name: "Templos y mezquitas", desc: "2 templos o mezquitas", n: 2, sub: "Templos y mezquitas" },
    { id: "jardines", icon: "🌳", name: "Ciudad jardín", desc: "2 jardines o parques", n: 2, sub: "Jardines y parques" },
    { id: "hawker", icon: "🍜", name: "Mesa compartida", desc: "3 hawker centres", n: 3, sub: "Hawker centres" },
    { id: "miradores", icon: "🌃", name: "Cerca del cielo", desc: "2 miradores", n: 2, sub: "Miradores y rascacielos" },
    { id: "centros", icon: "🛒", name: "Mall con todo", desc: "2 centros comerciales", n: 2, sub: "Centros comerciales" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇸🇬", name: "Singapurense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/singapur-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: [],
    1: []
  },
  awards: {
  },

  /* Dietas: sin datos con fuente todavía (no se cargan de memoria). */
  diet: {
  },
  dietFull: [],

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Revisar en la web oficial del gobierno (ICA) si necesitás visa o permiso de entrada según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Revisar las normas sobre drogas, vapeadores y medicamentos en la web oficial del gobierno y de tu embajada",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Llevar paraguas y ropa liviana: hace calor y humedad todo el año",
      "Activar el pago del transporte con una tarjeta sin contacto o comprar una tarjeta de transporte",
      "Tomar agua seguido y usar protector solar"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Singapur", icon: "🌆", filter: { q: "imperdible" }, cover: "gardens-by-the-bay" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" } },
    { name: "Templos y mezquitas", icon: "🛕", filter: { cat: "ver", sub: "Templos y mezquitas" }, cover: "mezquita-del-sultan" },
    { name: "Jardines y parques", icon: "🌳", filter: { cat: "ver", sub: "Jardines y parques" }, cover: "jardin-botanico-de-singapur" },
    { name: "Hawker centres", icon: "🍜", filter: { cat: "comer", sub: "Hawker centres" }, cover: "maxwell-food-centre" },
    { name: "Singapur gratis", icon: "💸", filter: { prices: [0] }, cover: "chinatown" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "zoo-de-singapur" },
    { name: "Centros comerciales", icon: "🛒", filter: { cat: "compras", sub: "Centros comerciales" } },
    { name: "Excursiones de un día", icon: "🏝️", filter: { cat: "escapadas" } }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Chinatown, Clarke Quay y el río", barrios: ["Chinatown", "Clarke Quay y el río"] },
    { name: "Marina Bay", barrios: ["Marina Bay"] },
    { name: "Little India y Kampong Glam", barrios: ["Little India", "Kampong Glam"] },
    { name: "Orchard Road", barrios: ["Orchard Road"] },
    { name: "Sentosa", barrios: ["Sentosa"] },
    { name: "Fuera del centro", barrios: ["Fuera del centro"] }
  ],
  zonasDosDias: [["Chinatown, Marina Bay y el río", [0, 1]], ["Barrios, Orchard y Sentosa", [2, 3, 4]]],
  zonaChicos: 1,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", hawker: "hawker centres", templo: "templo", templos: "templo",
    kiosco: "minimarket", almacen: "minimarket", supermercado: "supermercado", museo: "museo", museos: "museo", jardin: "jardines", jardines: "jardines"
  },

  /* Calendario: fechas en docs/fuentes-singapur.md. Las fiestas de calendario lunar o religioso cambian cada año. */
  events: [
    { m: [1, 2], when: "Enero o febrero (cambia cada año)", icon: "🧧", name: "Año Nuevo chino", desc: "La fiesta más grande del año: Chinatown se llena de luces, puestos y adornos, y en los días de feriado algunos comercios cierran." },
    { m: [1, 2], when: "Durante el Año Nuevo chino", icon: "🎉", name: "Chingay", desc: "Un desfile nocturno de carrozas, música y bailes de todas las comunidades de Singapur." },
    { m: [5, 6], when: "Mayo o junio (cambia cada año)", icon: "🪷", name: "Vesak", desc: "El día de Buda: los templos budistas se llenan de fieles, faroles y ofrendas. Es feriado." },
    { m: [3, 4], when: "Fecha cambia cada año", icon: "🌙", name: "Hari Raya Puasa", desc: "El fin del Ramadán: el barrio de Geylang Serai se llena de luces y de un gran mercado. Es feriado." },
    { m: [8], when: "9 de agosto", icon: "🇸🇬", name: "Día Nacional", desc: "El aniversario de la independencia, con un gran desfile, aviones y fuegos artificiales sobre Marina Bay." },
    { m: [9, 10], when: "Septiembre u octubre", icon: "🏎️", name: "Gran Premio de Fórmula 1", desc: "Una carrera nocturna por las calles de Marina Bay: algunas calles se cierran y los hoteles se llenan." },
    { m: [9, 10], when: "Septiembre u octubre (cambia cada año)", icon: "🏮", name: "Fiesta de Medio Otoño", desc: "Faroles en Chinatown y en los jardines, y los clásicos pasteles de luna." },
    { m: [10, 11], when: "Octubre o noviembre (cambia cada año)", icon: "🪔", name: "Deepavali", desc: "La fiesta hindú de las luces: Little India se llena de luces, puestos y flores. Es feriado." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Policía 999, bomberos y ambulancia de emergencia 995, ambulancia sin emergencia 1777." },
      { t: "Medicamentos", d: "Hay reglas estrictas para ciertos medicamentos: consultá la web oficial del gobierno y de tu embajada antes de viajar." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  /* Fotos de Wikimedia Commons con licencia libre (Wikidata P18): se cargan después. */
  photos: {
    "chinatown": "0/08/Pagoda_Street_Chinatown_Singapore.jpg",
    "little-india": "1/13/Singapore_Little_India.jpg",
    "kampong-glam": "6/6b/Kampong_Glam_aerial_shot_-_20250628_-_RSKY.jpg",
    "templo-thian-hock-keng": "0/03/Thian_Hock_Keng_Temple_3,_Dec_05.JPG",
    "templo-sri-mariamman": "2/21/00_1545_Sri_Mariamman_temple_in_Singapore.jpg",
    "templo-sri-veeramakaliamman": "0/0c/Sri_Veerama_Kaliamman_Temple,_Sep_06.JPG",
    "templo-sri-srinivasa-perumal": "5/54/Little_India_SG_-_Sri_Nivasa_Perumal_Temple_Singapore_ஸ்ரீ_ஸ்ரீநிவாசப்பெருமாள்_கோவில_(2025)_-_img_20.jpg",
    "monasterio-kong-meng-san-phor-kark-see": "a/ad/Kong_Meng_San_Phor_Kark_See_Temple_45.JPG",
    "catedral-de-san-andres": "a/a2/St_Andrew's_Cathedral,_Singapore_2012.JPG",
    "iglesia-armenia": "6/6a/Armenian_Church_9,_Singapore,_Jan_06.JPG",
    "iglesia-de-los-santos-pedro-y-pablo": "b/b3/Church_of_Saints_Peter_and_Paul,_Singapore.jpg",
    "jardin-botanico-de-singapur": "e/e2/Singapore_Botanic_Gardens_Palm_Valley.jpg",
    "gardens-by-the-bay": "5/5d/Supertree_Grove,_Gardens_by_the_Bay,_Singapore_-_20120712-02.jpg",
    "reserva-natural-labrador": "1/11/Labrador_Park_Old_Fort.jpg",
    "marina-barrage": "3/36/Wiki_marina_barrage.jpg",
    "merlion-park": "8/81/Singapore_Merlion_BCT.jpg",
    "marina-bay-sands": "3/33/Marina_Bay_Sands_Hotel_3_(31345110894).jpg",
    "singapore-flyer": "5/53/Dikaiosp_210819_6963.jpg",
    "puente-helix": "e/ee/Puente_Helix,_Marina_Bay,_Singapur,_2023-08-16,_DD_144-146_HDR.jpg",
    "cavenagh-bridge": "8/8c/Cavenagh_Bridge_3,_Dec_05.JPG",
    "rio-singapur": "2/2d/Singapore_River_where_it_all_begins.jpg",
    "raffles-place": "e/e6/Singapore_Skyline_at_Night_with_Black_Sky.JPG",
    "galeria-nacional-de-singapur": "d/d3/Padang_Atrium,_National_Gallery_Singapore_-_20151127-03.jpg",
    "museo-artscience": "8/81/Singapore_ArtScience_Museum_1.jpg",
    "museo-nacional-de-singapur": "d/dc/National_Museum_of_Singapore_2,_Aug_06.JPG",
    "museo-de-las-civilizaciones-asiaticas": "5/56/Asian_Civilisations_Museum,_Empress_Place_2.JPG",
    "museo-peranakan": "d/db/Asian_Civilisations_Museum,_Armenian_Street_3,_Jan_06.JPG",
    "galeria-de-la-ciudad-de-singapur": "6/64/Singapore_City_Gallery_\"Central_Area_Model\"_(2025)_-_img_02.jpg",
    "villa-haw-par": "e/e3/A_walk_in_Haw_Par_Villa_Singapore_(2025)_-_img_15.jpg",
    "cementerio-de-bukit-brown": "4/49/Bukit_Brown_Cemetery,_Singapore_-_20111210-04.JPG",
    "tiong-bahru": "8/8e/19_Tiong_Bahru_Road_-_2022-08-14.jpg",
    "katong": "2/21/East_Coast_Road,_Singapore_(2025)_-_img_05.jpg",
    "nus-baba-house": "f/f7/141_Neil_Road_20240725_181725.jpg",
    "sun-yat-sen-nanyang-memorial-hall": "0/04/Sun_Yat_Sen_Nanyang_Memorial_Hall_5,_Aug_06.JPG",
    "lau-pa-sat": "a/a8/Telok_Ayer_Market_Above,_June_2015.JPG",
    "tekka-centre": "a/a4/Fish_on_sale_in_the_wet_market_at_Tekka_Centre.jpg",
    "newton-food-centre": "1/12/Newton_Food_Centre_3,_Aug_06.JPG",
    "amoy-street-food-centre": "f/f2/MND_Building,_Annexe_B,_Amoy_Street_Food_Centre,_Dec_05.JPG",
    "esplanade-theatres-on-the-bay": "6/61/Theatre_and_Concert_Hall,_Esplanade_–_Theatres_on_the_Bay,_Singapore_-_20110528.jpg",
    "teatro-y-sala-de-conciertos-victoria": "f/fd/Teatro_Victoria,_Marina_Bay,_Singapur,_2023-08-16,_DD_74-76_HDR.jpg",
    "clarke-quay": "f/fb/Clarke_Quay_9,_Feb_06.JPG",
    "boat-quay": "4/42/Boat_quay_night_2009n.JPG",
    "merlion-park-de-noche": "8/81/Singapore_Merlion_BCT.jpg",
    "boat-quay-de-noche": "4/42/Boat_quay_night_2009n.JPG",
    "puente-helix-de-noche": "e/ee/Puente_Helix,_Marina_Bay,_Singapur,_2023-08-16,_DD_144-146_HDR.jpg",
    "marina-barrage-de-noche": "3/36/Wiki_marina_barrage.jpg",
    "caminata-por-el-rio-singapur": "2/2d/Singapore_River_where_it_all_begins.jpg",
    "caminata-por-chinatown": "0/08/Pagoda_Street_Chinatown_Singapore.jpg",
    "crucero-desde-marina-bay-cruise-centre": "7/72/Costa_Victoria_docked_at_MBCCS.JPG",
    "raffles-marina": "5/5d/Raffles_Marina_-_Johor_Lighthouse.jpg",
    "reserva-natural-bukit-timah": "a/a5/A_hike_to_the_Bukit_Timah_Summit_(2025)_-_img_11.jpg",
    "reserva-de-humedales-sungei-buloh": "8/8e/Sungei_Buloh_Wetland_Reserve_Interior_1.jpg",
    "reservorio-macritchie": "e/ee/Info_Board_MacRitchie_Reservoir_Singapore_Feb23_D72_25337.jpg",
    "pulau-ubin": "b/bb/House_near_the_northern_coast_of_Pulau_Ubin,_Singapore_-_20050803.jpg",
    "isla-kusu": "a/a0/Kusu_Island,_Singapore_SF0001.jpg",
    "isla-lazarus": "e/e6/Lazarus_Island_lagoon_2023.jpg",
    "isla-de-sentosa": "1/10/Sentosa_viewed_from_the_Carlsberg_Sky_Tower,_Singapore_-_20060716-03.jpg",
    "johor-bahru": "e/e9/Johor_Bahru_city_in_2015.jpg",
    "batam": "1/1a/Vue_de_batam2.jpg",
    "legoland-malaysia-resort": "a/af/Entrance_Legoland_Malaysia.jpg",
    "isla-tioman": "0/0b/Tioman_island.jpg",
    "islas-de-las-hermanas": "8/8e/Sisters_Islands,_Singapore_SF0001.jpg",
    "hotel-raffles": "2/23/RafflesHotel-Singapore-20041025.jpg",
    "hotel-fullerton": "e/ef/Aerial_photographs_of_The_Fullerton_Hotel_of_Singapore_at_night.jpg",
    "swissotel-the-stamford": "d/d5/Swissôtel_The_Stamford,_Singapur,_2023-08-18,_DD_18.jpg",
    "mandarin-oriental-singapore": "3/38/Singapore_Mandarin-Oriental-01.jpg",
    "the-ritz-carlton-millenia-singapore": "6/69/The_Ritz-Carlton_Millenia_Singapore_-_20050505.jpg",
    "the-scarlet-hotel": "c/ca/The_Scarlet_Singapore_(Art_Deco_Building).jpg",
    "jayleen-1918-hotel": "3/31/2011-12-17_Singapore_08.JPG",
    "parkroyal-collection-pickering-singapore": "4/4b/Parkroyal_on_Pickering_(8579805153).crop.jpg",
    "goodwood-park-hotel": "9/91/Goodwood_Park_Hotel,_Feb_06.JPG",
    "rendezvous-hotel-singapore": "1/1f/Rendezvous_Grand_Hotel_(8645381320).jpg",
    "capella-singapore": "a/a8/Capella_Singapore_aerial_view.jpg",
    "east-coast-park": "c/c6/Beach_at_East_Coast_Park,_Singapore_-_20050809-01.jpg",
    "pasir-ris-park": "1/14/Pasir_ris_beach.jpg",
    "changi-beach-park": "8/8a/Changi_Beach_Park_5,_Jul_06.JPG",
    "sengkang-sports-complex": "c/cc/Anchorvale_CC_and_Sengkang_Sports_Centre,_16_Dec_2021_-_2.jpg",
    "centro-de-ciencias-de-singapur": "0/06/Singapore_Science_Centre.jpg",
    "bird-paradise": "3/3f/Bird_Paradise_entrance.jpg",
    "universal-studios-singapore": "4/47/Universal_Studios_lake_(6952709373).jpg",
    "singapore-oceanarium": "a/a5/Singapore_Oceanarium_Entrance,_2025-08-28.jpg",
    "night-safari": "a/a4/Night_Safari_entrance_2016.jpg",
    "punggol-waterway-park": "a/a9/Punggol_Waterway_Park_2013.jpg",
    "museo-y-capilla-de-changi": "1/15/POW_chapel_at_Changi_Prison.jpg",
    "gran-premio-de-singapur": "a/af/Formula_One_Grand_Prix_Singapore_2013_-_Ferrari_3.jpg",
    "madame-tussauds-singapur": "b/b4/Madame_Tussauds_Singapore_facade_12.29.15.JPG",
    "memorial-de-guerra-de-kranji": "6/62/Kranji_War_Memorial_03.jpg"
  },

  /* Estaciones: todavía no están (son opcionales). */
  stations: {
  }
};
