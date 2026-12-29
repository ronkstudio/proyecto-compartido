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
    "chinatown-complex": "a/a5/Chinatown_Complex_Market_and_Food_Centre,_exterior.jpg",
    "bugis-street": "7/70/Bugis_Street_Market_Singapore.jpg",
    "jardines-de-jurong-lake": "4/42/Jurong_Lake_Gardens,_Lotus_Pond_&_Stoneboat_5_April_2025.jpg",
    "jewel-changi-airport": "0/07/Project_Jewel_Photo_1.jpg",
    "paseo-en-barco-por-el-rio-singapur": "2/2d/Singapore_River_where_it_all_begins.jpg",
    "battlebox": "6/6a/The_Battle_Box_ticketing_office,_Fort_Canning_Park,_Singapore_-_20051104.jpg",
    "desaru": "d/d5/Desaru_Beach.jpg",
    "robertson-quay-hotel": "6/6a/Singapore-RobertsonsQuay-Warehouses.jpg",
    "jayleen-clarke-quay-hotel": "3/31/2011-12-17_Singapore_08.JPG",
    "orchard-road": "1/15/Orchard_Road_11-11-2023(1).jpg",
    "ion-orchard": "6/67/ION_orchard_Singapore_final.jpg",
    "ngee-ann-city": "0/06/Ngee_Ann_City_(2023-06-05)_IMG_05.jpg",
    "vivocity": "2/2d/VivoCity_Main_Entry.jpg",
    "suntec-city": "a/a6/Suntec_City.jpg",
    "the-shoppes-at-marina-bay-sands": "6/66/The_Shoppes_at_Marina_Bay_Sands,_2014_(01).JPG",
    "bugis-junction": "b/bc/Bugis_Junction_Singapore.jpg",
    "mustafa-centre": "1/11/Mustafa_Centre,_Sep_06.JPG",
    "people-s-park-complex": "d/d0/.00_3556_People's_Park_Complex_in_Singapore.jpg",
    "haji-lane": "1/10/The_Amazing_Haji_Lane.jpg",
    "arab-street": "3/3e/Arab_Street,_Jan_06.JPG",
    "coney-island": "8/8e/Entrance_to_Pulau_Serangoon_from_Punggol_Promenade_Nature_Walk.jpg",
    "river-wonders": "c/cc/Madai_Wildlife_Reserve_-_River_Wonders_02-12-2024(58).jpg",
    "west-coast-park": "4/4c/Aerial_panorama_of_West_Coast_Park,_shot_2016.jpg",
    "mezquita-del-sultan": "6/6e/Masjid_Sultan,_Singapore_(2023_June)_-_img_02.jpg",
    "mezquita-abdul-gafoor": "b/b9/Masjid_Abdul_Gaffoor_6,_Sep_06.JPG",
    "fort-canning-park": "4/44/At_Fort_Canning_2023_019.jpg",
    "fuerte-siloso": "d/d6/Fort_Siloso_entrance.jpg",
    "aeropuerto-de-changi": "8/8b/Singapore_Airport,_Jewel_Changi,_20230722_(1)_(53337065497).jpg",
    "muslim-food-people-s-park": "7/71/People's_Park_Food_Centre,_exterior.jpg",
    "estadio-nacional-de-singapur": "5/5e/Seating_at_Singapore_National_Stadium.jpg",
    "zoo-de-singapur": "c/cb/Singapore_Zoo.JPG",
    "adventure-cove-waterpark": "7/74/Adventure_Cove_Waterpark_from_above_-_Sentosa_-_August_2023.jpg",
    "gv-funan": "6/65/Funan_shopping_mall.jpg",
    "shaw-theatres-lido": "c/cb/ShawHouseSG.JPG",
    "templo-y-museo-de-la-reliquia-del-diente-de-buda": "9/96/Interior_del_Templo_y_Museo_de_la_Reliquia_del_Diente_de_Buda_01.jpg",
    "southern-ridges": "9/91/Southern_Ridges,_Singapur,_2023.jpg",
    "henderson-waves": "8/8f/Henderson_Waves_(32090620946).jpg",
    "maxwell-food-centre": "8/8c/Maxwell_Food_Centre_dumplings_and_xiaolongbao_14-05-2024.jpg",
    "bumboat-a-pulau-ubin": "9/98/Bumboat_Heads_Out_(5867303196).jpg",
    "hotel-nuve-stellar": "1/1a/Hotel_NuVe_Stellar.jpg",
    "hotel-grand-pacific": "e/e9/Swimming_pool_of_Hotel_Grand_Pacific_(230816).jpg",
    "reserva-mandai-wildlife": "a/a4/Madai_Wildlife_Reserve_-_River_Wonders_02-12-2024(1).jpg",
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
    "Línea Circular": [["Bartley", 1.34277, 103.87963], ["Bayfront", 1.28196, 103.85919], ["Bishan", 1.35127, 103.84918], ["Botanic Gardens", 1.32217, 103.81526], ["Bras Basah", 1.29690, 103.85062], ["Buona Vista", 1.30627, 103.79060], ["Caldecott", 1.33759, 103.83968], ["Cantonment", 1.27304, 103.83671], ["Dakota", 1.30840, 103.88856], ["Dhoby Ghaut", 1.29889, 103.84616], ["Esplanade", 1.29331, 103.85546], ["Farrer Road", 1.31739, 103.80753], ["HarbourFront", 1.26532, 103.82154], ["Haw Par Villa", 1.28265, 103.78181], ["Holland Village", 1.31216, 103.79642], ["Kent Ridge", 1.29357, 103.78448], ["Keppel", 1.27027, 103.83045], ["Labrador Park", 1.27247, 103.80279], ["Lorong Chuan", 1.35150, 103.86401], ["MacPherson", 1.32611, 103.89028], ["Marina Bay", 1.27547, 103.85496], ["Marymount", 1.34865, 103.83951], ["Mountbatten", 1.30626, 103.88242], ["Nicoll Highway", 1.29984, 103.86365], ["Pasir Panjang", 1.27632, 103.79137], ["Paya Lebar", 1.31732, 103.89214], ["Prince Edward Road", 1.27322, 103.84723], ["Promenade", 1.29287, 103.86116], ["Serangoon", 1.35065, 103.87218], ["Stadium", 1.30293, 103.87535], ["Tai Seng", 1.33544, 103.88821], ["Telok Blangah", 1.27062, 103.80986], ["one-north", 1.29948, 103.78731]],
    "Línea Downtown": [["Bayfront", 1.28203, 103.85906], ["Beauty World", 1.34115, 103.77589], ["Bedok North", 1.33473, 103.91801], ["Bedok Reservoir", 1.33678, 103.93214], ["Bencoolen", 1.29900, 103.85035], ["Bendemeer", 1.31368, 103.86261], ["Botanic Gardens", 1.32263, 103.81621], ["Bugis", 1.29927, 103.85714], ["Bukit Panjang", 1.37870, 103.76190], ["Cashew", 1.36935, 103.76471], ["Chinatown", 1.28420, 103.84508], ["Downtown", 1.27941, 103.85282], ["Expo", 1.33559, 103.96220], ["Fort Canning", 1.29255, 103.84430], ["Geylang Bahru", 1.32162, 103.87201], ["Hillview", 1.36228, 103.76743], ["Hume", 1.35445, 103.76924], ["Jalan Besar", 1.30547, 103.85536], ["Kaki Bukit", 1.33507, 103.90864], ["King Albert Park", 1.33575, 103.78385], ["Little India", 1.30706, 103.84860], ["MacPherson", 1.32638, 103.88967], ["Mattar", 1.32690, 103.88335], ["Newton", 1.31375, 103.83812], ["Promenade", 1.29288, 103.86093], ["Rochor", 1.30400, 103.85262], ["Sixth Avenue", 1.33095, 103.79731], ["Stevens", 1.32026, 103.82591], ["Tampines", 1.35533, 103.94296], ["Tampines East", 1.35629, 103.95500], ["Tampines West", 1.34542, 103.93829], ["Tan Kah Kee", 1.32617, 103.80705], ["Telok Ayer", 1.28229, 103.84832], ["Ubi", 1.33008, 103.89932], ["Upper Changi", 1.34162, 103.96150]],
    "Línea Este–Oeste": [["Aljunied", 1.31653, 103.88289], ["Bedok", 1.32406, 103.93020], ["Boon Lay", 1.33862, 103.70578], ["Bugis", 1.30087, 103.85597], ["Buona Vista", 1.30736, 103.78987], ["Changi Airport", 1.35740, 103.98857], ["Chinese Garden", 1.34246, 103.73259], ["City Hall", 1.29297, 103.85266], ["Clementi", 1.31513, 103.76530], ["Commonwealth", 1.30249, 103.79836], ["Dover", 1.31143, 103.77862], ["Eunos", 1.31984, 103.90288], ["Expo", 1.33530, 103.96194], ["Gul Circle", 1.31968, 103.66056], ["Joo Koon", 1.32781, 103.67825], ["Jurong East", 1.33314, 103.74236], ["Kallang", 1.31153, 103.87129], ["Kembangan", 1.32110, 103.91291], ["Lakeside", 1.34431, 103.72068], ["Lavender", 1.30744, 103.86274], ["Outram Park", 1.28134, 103.83936], ["Pasir Ris", 1.37304, 103.94921], ["Paya Lebar", 1.31820, 103.89300], ["Pioneer", 1.33765, 103.69741], ["Queenstown", 1.29465, 103.80611], ["Raffles Place", 1.28439, 103.85144], ["Redhill", 1.28970, 103.81679], ["Simei", 1.34314, 103.95331], ["Tampines", 1.35359, 103.94480], ["Tanah Merah", 1.32748, 103.94642], ["Tanjong Pagar", 1.27660, 103.84579], ["Tiong Bahru", 1.28624, 103.82718], ["Tuas Crescent", 1.32122, 103.64897], ["Tuas Link", 1.34029, 103.63684], ["Tuas West Road", 1.33011, 103.63962]],
    "Línea Noreste": [["Boon Keng", 1.31955, 103.86170], ["Buangkok", 1.38306, 103.89298], ["Chinatown", 1.28451, 103.84352], ["Clarke Quay", 1.28880, 103.84657], ["Dhoby Ghaut", 1.30007, 103.84536], ["Farrer Park", 1.31249, 103.85417], ["HarbourFront", 1.26554, 103.82150], ["Hougang", 1.37166, 103.89232], ["Kovan", 1.35999, 103.88486], ["Little India", 1.30667, 103.84937], ["Outram Park", 1.27998, 103.83966], ["Potong Pasir", 1.33132, 103.86909], ["Punggol", 1.40524, 103.90235], ["Punggol Coast", 1.41495, 103.91014], ["Sengkang", 1.39146, 103.89532], ["Serangoon", 1.34981, 103.87367], ["Woodleigh", 1.33930, 103.87068]],
    "Línea Norte–Sur": [["Admiralty", 1.44056, 103.80099], ["Ang Mo Kio", 1.37000, 103.84941], ["Bishan", 1.35146, 103.84820], ["Braddell", 1.34060, 103.84679], ["Bukit Batok", 1.34902, 103.74966], ["Bukit Gombak", 1.35889, 103.75190], ["Canberra", 1.44324, 103.82957], ["Choa Chu Kang", 1.38532, 103.74439], ["City Hall", 1.29286, 103.85253], ["Dhoby Ghaut", 1.29869, 103.84602], ["Jurong East", 1.33307, 103.74223], ["Khatib", 1.41738, 103.83295], ["Kranji", 1.42514, 103.76205], ["Marina Bay", 1.27567, 103.85459], ["Marina South Pier", 1.27134, 103.86295], ["Marsiling", 1.43248, 103.77413], ["Newton", 1.31245, 103.83803], ["Novena", 1.32053, 103.84381], ["Orchard", 1.30386, 103.83211], ["Raffles Place", 1.28437, 103.85161], ["Sembawang", 1.44903, 103.82007], ["Somerset", 1.30024, 103.83900], ["Toa Payoh", 1.33232, 103.84758], ["Woodlands", 1.43690, 103.78647], ["Yew Tee", 1.39745, 103.74749], ["Yio Chu Kang", 1.38174, 103.84488], ["Yishun", 1.42938, 103.83497]],
    "Línea Thomson–Costa Este": [["Bayshore", 1.31305, 103.94184], ["Bright Hill", 1.36370, 103.83348], ["Caldecott", 1.33759, 103.84021], ["Gardens by the Bay", 1.27943, 103.86802], ["Great World", 1.29465, 103.83362], ["Havelock", 1.28809, 103.83366], ["Katong Park", 1.29790, 103.88641], ["Lentor", 1.38494, 103.83663], ["Marina Bay", 1.27452, 103.85557], ["Marine Parade", 1.30310, 103.90567], ["Marine Terrace", 1.30704, 103.91592], ["Maxwell", 1.28042, 103.84372], ["Mayflower", 1.37247, 103.83694], ["Napier", 1.30680, 103.81887], ["Orchard", 1.30297, 103.83140], ["Orchard Boulevard", 1.30256, 103.82397], ["Outram Park", 1.28158, 103.83947], ["Shenton Way", 1.27773, 103.85046], ["Siglap", 1.30978, 103.92942], ["Springleaf", 1.39822, 103.81806], ["Stevens", 1.31952, 103.82562], ["Tanjong Katong", 1.29917, 103.89742], ["Tanjong Rhu", 1.29720, 103.87354], ["Upper Thomson", 1.35462, 103.83267], ["Woodlands", 1.43625, 103.78812], ["Woodlands North", 1.44846, 103.78580], ["Woodlands South", 1.42735, 103.79375]]
  }
};
