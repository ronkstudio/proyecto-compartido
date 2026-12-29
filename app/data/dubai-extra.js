/* Datos complementarios de Dubái (tarjeta #278): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.dubai = {
  tz: "Asia/Dubai",

  /* Pasaporte de Dubái: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏙️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "zocos", icon: "🛍️", name: "Entre zocos", desc: "3 zocos o barrios históricos", n: 3, sub: "Zocos y barrio histórico" },
    { id: "mezquitas", icon: "🕌", name: "Cúpulas y minaretes", desc: "Una mezquita", n: 1, sub: "Mezquitas y templos" },
    { id: "rascacielos", icon: "🏙️", name: "Cerca del cielo", desc: "2 rascacielos o miradores", n: 2, sub: "Rascacielos y miradores" },
    { id: "playas", icon: "🏖️", name: "Pies en la arena", desc: "Una playa o paseo de la costa", n: 1, sub: "Playas y costa" },
    { id: "abra", icon: "⛵", name: "En abra", desc: "Un paseo en abra por el Creek", n: 1, sub: "Barcos, abras y buses acuáticos" },
    { id: "centros", icon: "🛒", name: "Mall con todo", desc: "2 centros comerciales", n: 2, sub: "Centros comerciales" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇦🇪", name: "Dubaiota honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/dubai-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["burj-khalifa", "fuente-de-dubai", "barrio-historico-de-al-fahidi", "zoco-del-oro", "zoco-de-las-especias"],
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
      "Pasaporte vigente (con al menos 6 meses de vigencia) y una copia en el celular",
      "Revisar en la web oficial del gobierno de Emiratos (u.ae) si necesitás visa según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Revisar las normas sobre alcohol, drogas y medicamentos en la web oficial del gobierno y de tu embajada",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Llevar ropa que cubra hombros y rodillas para mezquitas, zocos y centros comerciales",
      "Comprar la tarjeta Nol para el metro y el tranvía",
      "Tomar agua seguido y usar protector solar"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Dubái", icon: "🏙️", filter: { q: "imperdible" }, cover: "burj-khalifa" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-de-dubai" },
    { name: "Zocos y barrios históricos", icon: "🛍️", filter: { cat: "ver", sub: "Zocos y barrio histórico" }, cover: "zoco-del-oro" },
    { name: "Rascacielos y miradores", icon: "🌆", filter: { cat: "ver", sub: "Rascacielos y miradores" }, cover: "burj-khalifa" },
    { name: "Playas y costa", icon: "🏖️", filter: { cat: "ver", sub: "Playas y costa" }, cover: "playa-de-jumeirah" },
    { name: "Dubái gratis", icon: "💸", filter: { prices: [0] }, cover: "barrio-historico-de-al-fahidi" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "acuario-de-dubai" },
    { name: "Centros comerciales", icon: "🛒", filter: { cat: "compras", sub: "Centros comerciales" }, cover: "dubai-mall" },
    { name: "Excursiones de un día", icon: "🏜️", filter: { cat: "escapadas" } }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Dubái antiguo: Bur Dubai y Deira", barrios: ["Bur Dubai y Al Fahidi", "Deira"] },
    { name: "Downtown y Business Bay", barrios: ["Downtown Dubai", "Business Bay y el Canal"] },
    { name: "Jumeirah", barrios: ["Jumeirah"] },
    { name: "Marina y Palm", barrios: ["Dubai Marina y JBR", "Palm Jumeirah"] },
    { name: "Fuera de Dubái", barrios: ["Fuera de Dubái"] }
  ],
  zonasDosDias: [["Dubái antiguo y Downtown", [0, 1]], ["Jumeirah, Marina y Palm", [2, 3]]],
  zonaChicos: 1,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", souk: "zoco", souq: "zoco", zocos: "zoco",
    abra: "barco", barco: "barco", crucero: "barco", playa: "playa", mezquita: "mezquita", mezquitas: "mezquita", museo: "museo", museos: "museo",
    kiosco: "bakala", almacen: "bakala", supermercado: "supermercado", shawarma: "cocina árabe", desierto: "excursiones"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1, 12], when: "De mediados de diciembre a fines de enero", icon: "🛍️", name: "Dubai Shopping Festival", desc: "Más de un mes de descuentos en tiendas y centros comerciales, con fuegos artificiales, recitales y sorteos." },
    { m: [2, 3], when: "Fecha cambia cada año (en 2027, febrero y marzo)", icon: "🌙", name: "Ramadán", desc: "Durante el Ramadán se come y se bebe con más discreción en la calle durante el día y cambian los horarios de muchos locales. Las fechas varían cada año: confirmalas antes de viajar." },
    { m: [3, 5], when: "Fecha cambia cada año (en 2027, marzo y mayo)", icon: "🕌", name: "Eid al-Fitr y Eid al-Adha", desc: "Las dos grandes fiestas musulmanas, con feriados, luces y fuegos artificiales. Muchos comercios cambian sus horarios." },
    { m: [3, 4], when: "Fines de marzo o principios de abril", icon: "🏇", name: "Dubai World Cup", desc: "Una de las carreras de caballos más importantes del mundo, en el hipódromo de Meydan." },
    { m: [10, 11], when: "De fines de octubre a fines de noviembre", icon: "🏃", name: "Dubai Fitness Challenge", desc: "Un mes de actividades deportivas gratis en toda la ciudad, con días en que se corre o se pedalea por la autopista Sheikh Zayed Road." },
    { m: [12], when: "2 de diciembre", icon: "🇦🇪", name: "Día Nacional", desc: "El aniversario de la unión de los Emiratos, con feriado, banderas, desfiles y fuegos artificiales." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🥙", title: "Comer en Dubái", items: [
      { t: "Cocina árabe", d: "Shawarma, platos de carne y arroz, harees (un guiso de trigo y carne) y dátiles son típicos de la región." },
      { t: "Cocinas del mundo", d: "Por la cantidad de residentes de todo el mundo, hay restaurantes de casi todas las cocinas." },
      { t: "Propina", d: "En restaurantes sentados es habitual dejar algo; confirmá en la cuenta si el servicio ya está incluido." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Policía 999, ambulancia 998 y bomberos 997." },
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

  /* Fotos de Wikimedia Commons con licencia libre (Wikidata P18). */
  photos: {
    "dubai-mall": "8/85/13_Dubai_Mall_night_view_exterior.jpg",
    "paseo-de-dubai-marina": "e/e5/UAE_Dubai_Marina_img1_asv2018-01.jpg",
    "bus-acuatico-por-dubai-marina": "e/e5/UAE_Dubai_Marina_img1_asv2018-01.jpg",
    "jebel-hafeet": "!5/55/Jabal_hafeet_shahin.jpg",
    "sharjah": "9/96/Sharjah_Fort_(Al_Hisn).JPG",
    "ras-al-khaimah": "f/f9/Ras_al-Khaimah_December_2015_by_Vincent_Eisfeld.jpg",
    "circuito-de-yas-marina": "2/2d/YasMarina1.jpeg",
    "jw-marriott-marquis-dubai": "!5/54/Зимний_Дубаи_-_panoramio.jpg",
    "fairmont-the-palm": "b/b0/Fairmont_The_Palm_(11535875834)_(cropped).jpg",
    "four-points-by-sheraton-sheikh-zayed-road": "f/f4/Dubai_-_Downtown_Dubai_-_Sheikh_Zayed_Road_-_Union_Tower_-_Four_Points_by_Sheraton_-_Saeed_Tower_2_-_وسط_مدينة_دبي_-_شارع_الشيخ_زايد_-_برج_الاتحاد_-_فور_بوينتس_باي_ش_-_panoramio.jpg",
    "al-seef-heritage-hotel-dubai-curio-collection-by-hilton": "b/bb/Wind_Tower_House,_Al_Seef,_Dubai.jpg",
    "jumeirah-emirates-office-tower": "1/10/Dub-emtow.jpg",
    "jw-marriott-marquis-hotel": "!5/54/Зимний_Дубаи_-_panoramio.jpg",
    "waterfront-market": "c/c0/Waterfront_Market_20230128_140454.jpg",
    "dubai-sports-city": "!c/cc/Dubai_Sports_City.jpg",
    "al-seef": "b/bb/Wind_Tower_House,_Al_Seef,_Dubai.jpg",
    "marco-de-dubai": "f/fb/DONIS_Dubai_Frame_Nighttime.jpg",
    "museo-etihad": "!d/d9/Etihad_Museum_2.jpg",
    "club-de-golf-y-yates-del-creek": "9/9f/From_Al_Garhoud_Bridge,_Dubai_UAE.jpg",
    "parque-safa": "8/8a/Downtown_Burj_Dubai_and_Business_Bay,_seen_from_Safa_Park.jpg",
    "citymax-hotel-bur-duabi": "6/64/Отель_Citymax_Bur_Dubai_-_panoramio.jpg",
    "the-palace-downtown-dubai": "4/45/The_Palace_Downtown_Dubai_-_panoramio.jpg",
    "al-ghurair-centre": "d/d7/Dining_District,_Al_Ghurair_Center_^1_-_Flickr_-_Abubakr_Saeed.jpg",
    "playa-kite-beach": "3/39/Sunset_on_the_Kite_Beach,_Dubai_-_December_2023.jpg",
    "opera-de-dubai": "4/48/Inside_the_Dubai_Opera.jpg",
    "templo-hindu-de-dubai": "2/2e/Jebel_Ali_Hindu_temple,_Dubai.jpg",
    "burjuman": "f/f6/Burjuman_Mall_Entrance.jpg",
    "burj-khalifa": "4/43/Dubai_skyline_2015_(crop).jpg",
    "museo-del-futuro": "c/cf/Museum_of_the_Future.jpg",
    "burj-al-arab": "e/eb/Burj_Al-Arab_(13996844503).jpg",
    "mezquita-de-jumeirah": "f/f0/Jumeirah_Mosque.jpg",
    "gran-mezquita-de-dubai": "3/34/Grand_Mosque_of_Bur_Dubai.jpg",
    "museo-de-dubai": "d/d3/Al_Fahidi_Fort.jpg",
    "torre-del-reloj-de-deira": "5/55/Deira_Clocktower.jpg",
    "madinat-jumeirah": "d/d0/Madinat_Jumeirah-Dubai3303.JPG",
    "souk-al-bahar": "c/c0/Souk_Al_Bahar_@_Downtown_Dubai_(15691824350).jpg",
    "palm-jumeirah": "3/30/Artificial_Archipelagos,_Dubai,_United_Arab_Emirates_ISS022-E-024940_lrg_(cropped).jpg",
    "ain-dubai": "e/e7/Ferris_Wheel_Ain_Dubai_in_Dubai_02.jpg",
    "bluewaters-island": "7/72/The_Ain_Dubai.jpg",
    "dubai-marina": "e/e5/UAE_Dubai_Marina_img1_asv2018-01.jpg",
    "jbr-y-the-walk": "4/47/The_Walk_at_JBR,_Dubai_Marina,_Dubai_(9710295611).jpg",
    "alserkal-avenue": "8/88/Alserkal-avenue-oma-uae_dezeen_sq_(32090643942).jpg",
    "museo-del-cafe-de-dubai": "2/28/Dubai_Coffee_Museum1.jpg",
    "casa-del-jeque-saeed-al-maktoum": "5/58/Saeed_Al_Maktoum_House.jpg",
    "iglesia-de-santa-maria": "8/86/Ground_view_of_St._Mary's_Catholic_Church.jpg",
    "puente-flotante-de-dubai": "d/d1/Al_Maktoum_Bridge_and_Floating_Bridge_on_8_May_2008.jpg",
    "creek-de-dubai": "b/b1/Cityscape_of_Dubai_Creek.jpg",
    "al-shindagha": "8/84/UAE_Dubai_Shindagha_village_img1_asv2018-01.jpg",
    "museo-al-shindagha": "1/17/Shindagha_Museum-_Dubai.jpg",
    "at-mosphere": "0/01/At.mosphere_at_the_Burj_Khalifa_(6934714069).jpg",
    "the-green-planet-cafe": "5/5a/Green_Planet_Dubai.jpg",
    "coca-cola-arena": "3/35/Coca-Cola_Arena_-_15_Nov_2019_.jpg",
    "hatta": "4/4c/Hatta_Heritage_Village.jpg",
    "jebel-jais": "5/57/Jabel_Jais_-_Summit_--.jpg",
    "gran-mezquita-sheikh-zayed": "0/01/Sheikh_Zayed_Mosque_Silhouette.jpg",
    "ajman": "7/71/Ajman_Museum,_2007_(03).jpg",
    "museo-de-arte-de-sharjah": "2/21/Sharjah_Art_Museum.jpg",
    "al-ain": "b/ba/Qasr_Al_Muwaiji_1.jpg",
    "fujairah": "a/ad/Ciudad_de_Fuyaira,_protegida_por_el_relieve_montañoso_de_la_cordillera_Hajar_(cropped).jpg",
    "louvre-abu-dabi": "a/aa/LouvreAD_tree.jpg",
    "ferrari-world-abu-dabi": "4/45/Il_museo_Ferrari_-_Abu_Dhabi_-_panoramio.jpg",
    "qasr-al-watan": "0/0d/Qasr_Al_Watan_13.jpg",
    "yas-waterworld": "1/15/Yas_Waterworld_Abu_Dhabi_3.jpg",
    "atlantis-the-royal": "5/56/Atlantis_The_Royal,_Dubai_1.jpg",
    "waldorf-astoria-dubai-palm-jumeirah": "7/7a/Waldorf_Astoria_Dubai_Palm_Jumeirah_(16200920908).jpg",
    "grand-hyatt-dubai": "d/d7/Grand_Hyatt_Dubai.jpg",
    "jumeirah-zabeel-saray": "0/03/Jumeirah_Zabeel_Saray_-_panoramio.jpg",
    "dusit-thani-dubai": "c/c3/Dusit_Thani_Dubai_-_panoramio.jpg",
    "intercontinental-dubai-festival-city": "4/41/Dubai_Festival_City_entrance.jpg",
    "jumeirah-emirates-towers": "1/10/Dub-emtow.jpg",
    "emirates-palace": "b/b2/Emirates_palace_from_top_view.jpg",
    "zoco-del-oro": "4/43/Dubai_Gold_Souk_on_31_May_2007_Pict_1.jpg",
    "zoco-de-las-especias": "9/9a/UAE_Dubai_Spice_Souq_img1_asv2018-01.jpg",
    "city-walk": "0/04/City_Walk_Dubai.jpg",
    "mall-of-the-emirates": "3/30/Mall_of_the_Emirates_(3679338750).jpg",
    "dubai-marina-mall": "6/61/Dubai_Marina_Mall_interior_view,_Dubai.jpg",
    "city-centre-deira": "5/50/Deira_City_Centre_on_6_June_2007_Pict_1.jpg",
    "wafi-mall": "8/8a/Wafi_Mall_Dubai_courtyard.JPG",
    "dubai-festival-city-mall": "5/5c/Dubai_Festival_City_Mall_from_the_marina,_Dubai.jpg",
    "dubai-hills-mall": "c/c5/Dubai_Hills_Mall_Arcade.jpg",
    "emirates-golf-club": "0/02/EGC2001.jpg",
    "hipodromo-de-meydan": "0/04/Jaguar_Style_Stakes_-_Dubai_World_Cup_2013_(8609387342).jpg",
    "autodromo-de-dubai": "4/4e/Finish_line_Dubai_Autodrome.jpg",
    "dubai-miracle-garden": "6/6a/Path_of_Umbrellas.jpg",
    "jardin-de-mariposas-de-dubai": "7/73/VAE-dubai-butterfl-01.jpg",
    "parque-zabeel": "f/fc/Zabeel_Park.jpg",
    "wild-wadi-water-park": "e/ee/Wild-wadi.jpg",
    "dolphinarium-de-dubai": "c/c1/Dubai_Children's_City,_Dolphinarium_-_panoramio.jpg",
    "the-green-planet": "5/5a/Green_Planet_Dubai.jpg",
    "global-village": "c/cb/Inside_the_Global_Village_in_Dubai_February_2019.jpg",
    "dubai-parks-and-resorts": "3/34/Dubai_Parks_and_Resort.jpg",
    "motiongate-dubai": "3/38/Chinese_New_Year_at_MOTIONGATE_Dubai.jpg",
    "legoland-dubai": "c/c7/Legoland_Dubai_1.jpg",
    "safari-park-de-dubai": "c/ca/Dubai_Safari_Park_-_Giraffes_at_the_feeding_platform.jpg",
    "ski-dubai": "e/ef/SkiDubai.JPG",
    "dubai-garden-glow": "1/19/Glow_Garden,_Dubai.jpg",
    "parque-mushrif": "3/33/Beautiful_Flowers_of_Dubai.jpg"
  },

  /* Estaciones: todavía no están (son opcionales). */
  stations: {
    "Línea Roja": [["ADCB", 25.24461, 55.29823], ["Airport Terminal 1", 25.24850, 55.35235], ["Airport Terminal 3", 25.24524, 55.35915], ["Al Fardan Exchange", 25.08896, 55.15814], ["Al Furjan", 25.03046, 55.15222], ["Al Garhoud", 25.24949, 55.33997], ["Al Rigga", 25.26336, 55.32389], ["BurJuman", 25.25442, 55.30406], ["Burj Khalifa / Dubai Mall", 25.20144, 55.26958], ["Business Bay", 25.19099, 55.26009], ["Centrepoint", 25.23034, 55.39098], ["DMCC", 25.07089, 55.13869], ["Danube", 25.00129, 55.09572], ["Deira City Centre", 25.25468, 55.33028], ["Discovery Gardens", 25.03524, 55.14540], ["Dubai Internet City", 25.10221, 55.17387], ["Dubai Investment Park", 25.00512, 55.15559], ["Emirates", 25.24107, 55.36568], ["Emirates Towers", 25.21686, 55.27960], ["Energy", 25.02631, 55.10130], ["Equiti", 25.12669, 55.20792], ["Expo City Dubai", 24.96359, 55.14595], ["Financial Center", 25.21092, 55.27548], ["Garmin", 25.15565, 55.22850], ["Ibn Battuta", 25.04666, 55.11750], ["InsuranceMarket", 25.11479, 55.19088], ["Life Pharmacy", 24.97786, 55.09119], ["Mall of the Emirates", 25.12123, 55.20043], ["National Paints", 25.05785, 55.12742], ["Sobha Realty", 25.07996, 55.14759], ["The Gardens", 25.04349, 55.13501], ["Union", 25.26615, 55.31376], ["World Trade Centre", 25.22487, 55.28505], ["max", 25.23336, 55.29204]],
    "Línea Verde": [["Abu Baker Al Siddique", 25.27090, 55.33275], ["Abu Hail", 25.27543, 55.34643], ["Al Ghubaiba", 25.26504, 55.28893], ["Al Jadaf", 25.22488, 55.33370], ["Al Nahda", 25.27322, 55.36949], ["Al Qiyadah", 25.27759, 55.35260], ["Al Qusais", 25.26276, 55.38728], ["Al Ras", 25.26879, 55.29361], ["Baniyas Square", 25.26918, 55.30766], ["BurJuman", 25.25498, 55.30394], ["Creek", 25.21884, 55.33905], ["Dubai Airport Free Zone", 25.26984, 55.37517], ["Dubai Healthcare City", 25.23094, 55.32262], ["Gold Souq", 25.27618, 55.30165], ["Oud Metha", 25.24393, 55.31588], ["Salah Al Din", 25.27032, 55.32083], ["Sharaf DG", 25.25821, 55.29748], ["Stadium", 25.27794, 55.36148], ["Union", 25.26626, 55.31373], ["e&", 25.25477, 55.40133]],
    "Tranvía de Dubái": [["Al Sufouh", 25.10799, 55.16500], ["Dubai Marina", 25.08073, 55.14680], ["Dubai Marina Mall", 25.07630, 55.14205], ["Dubai Media City", 25.09440, 55.15188], ["Dubai Trolley Station 1", 25.19332, 55.27986], ["Dubai Trolley Station 2", 25.19153, 55.27718], ["Dubai Trolley Station 3", 25.19071, 55.27458], ["Jumeirah Beach Residence 1", 25.07974, 55.13824], ["Jumeirah Beach Residence 2", 25.07385, 55.13223], ["Jumeirah Lakes Towers", 25.07152, 55.13784], ["Knowledge Village", 25.10414, 55.16152], ["Marina Towers", 25.08648, 55.15016], ["Mina Seyahi", 25.09095, 55.14848], ["Palm Jumeirah", 25.09824, 55.15556]]
  }
};
