/* Datos complementarios de Osaka (tarjeta #381): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.osaka = {
  tz: "Asia/Tokyo",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏯", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "miradores", icon: "🌇", name: "Con vista", desc: "2 miradores", n: 2, sub: "Miradores y torres" },
    { id: "takoyaki", icon: "🐙", name: "Rey del takoyaki", desc: "3 lugares de takoyaki u okonomiyaki", n: 3, sub: "Takoyaki y okonomiyaki" },
    { id: "ramen", icon: "🍜", name: "Fan del ramen", desc: "2 ramen", n: 2, sub: "Ramen" },
    { id: "sushi", icon: "🍣", name: "Sushi", desc: "2 lugares de sushi", n: 2, sub: "Sushi" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🐙", name: "Osakense honorario", desc: "20 lugares visitados", n: 20 }
  ],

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

  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo A (100 V): revisá que tus cargadores acepten 100 V",
      "Llevar algo de efectivo en yenes",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o alquilar un wifi de bolsillo",
      "Descargar la app Safety tips, con alertas de terremotos",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: tren directo a la ciudad",
      "Conseguir una tarjeta ICOCA o usar la tarjeta del banco en el metro",
      "Llevar una bolsita para la basura: casi no hay tachos en la calle"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏯", filter: { q: "imperdible" }, cover: "castillo-de-osaka" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "museo-de-historia-de-osaka" },
    { name: "Takoyaki y okonomiyaki", icon: "🐙", filter: { cat: "comer", sub: "Takoyaki y okonomiyaki" } },
    { name: "Ramen", icon: "🍜", filter: { cat: "comer", sub: "Ramen" } },
    { name: "Miradores", icon: "🌇", filter: { cat: "ver", sub: "Miradores y torres" }, cover: "abeno-harukas-300" },
    { name: "Osaka gratis", icon: "💸", filter: { prices: [0] }, cover: "dotonbori" },
    { name: "Excursiones de un día", icon: "⛩️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Umeda (Kita)", barrios: ["Umeda (Kita)"] },
    { name: "Namba y Dotonbori", barrios: ["Namba y Dotonbori"] },
    { name: "Shinsaibashi y Horie", barrios: ["Shinsaibashi y Horie"] },
    { name: "Nakanoshima y el castillo", barrios: ["Nakanoshima y Nishi", "Castillo de Osaka"] },
    { name: "Tennoji y Shinsekai", barrios: ["Tennoji y Shinsekai"] },
    { name: "Bahía de Osaka", barrios: ["Bahía de Osaka"] }
  ],
  zonasDosDias: [["Namba, Shinsaibashi y Tennoji", [1, 2, 4]], ["Umeda, Nakanoshima, el castillo y la bahía", [0, 3, 5]]],
  zonaChicos: 5,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    kiosco: "kioscos", konbini: "kioscos", almacen: "almacenes", supermercado: "supermercado", pulpo: "takoyaki", panqueque: "okonomiyaki", anime: "animé", castillo: "castillo"
  },

  /* Calendario: fechas leídas en Wikivoyage y Wikipedia el 8/12/2026 (docs/fuentes-osaka.md). */
  events: [
    { m: [3], when: "A mediados de marzo", icon: "🤼", name: "Torneo de sumo de primavera", desc: "Se hace en el gimnasio de la prefectura de Osaka, cerca de Namba." },
    { m: [1], when: "9 y 10 de enero", icon: "🎍", name: "Toka-Ebisu", desc: "Fiesta en el santuario Imamiya Ebisu, para pedir un buen año de negocios." },
    { m: [3, 4], when: "Fines de marzo y principios de abril", icon: "🌸", name: "Cerezos en flor", desc: "Un clásico: el túnel de cerezos de la Casa de Moneda y el parque del castillo." },
    { m: [6, 7], when: "Del 30 de junio al 2 de julio", icon: "🏮", name: "Aizen Matsuri", desc: "Festival del templo Shoman-in." },
    { m: [7], when: "24 y 25 de julio", icon: "⛵", name: "Tenjin Matsuri", desc: "Uno de los grandes festivales de Osaka: una procesión de barcos con faroles sobre el río." },
    { m: [7, 8], when: "Del 30 de julio al 1 de agosto", icon: "⛩️", name: "Sumiyoshi Matsuri", desc: "Festival del santuario Sumiyoshi Taisha." },
    { m: [9, 10], when: "Septiembre y octubre", icon: "🏮", name: "Kishiwada Danjiri", desc: "Carros gigantes arrastrados por las calles de Kishiwada, cerca de Osaka." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "入口 · 出口", d: "Entrada y salida." },
      { t: "駅", d: "Estación." },
      { t: "コンビニ", d: "Konbini: el kiosco de todo el día." },
      { t: "スーパー", d: "Supermercado." },
      { t: "薬局", d: "Farmacia." },
      { t: "トイレ", d: "Baño." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 119." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  photos: {
    "dotonbori": "5/5f/Dōtonbori_canal_at_sunset,_in_Osaka;_October_2018.jpg",
    "super-nintendo-world": "3/33/USJ_Super_Nintendo_World_overview.jpg",
    "observatorio-cosmo-tower": "d/db/WTC01s3200.jpg",
    "mirador-del-cosmo-tower": "d/db/WTC01s3200.jpg",
    "palacio-de-heijo": "7/7e/復元された第一次大極殿.jpg",
    "puente-togetsukyo": "d/df/Togetsukyo_in_Kyoto_Arashiyama.jpg",
    "santuario-yasaka": "2/25/Kyoto_Yasaka-jinja_Bühne_&_Nebentor_2.jpg",
    "kuromon-ichiba-market": "4/42/黒門市場_2024(1).jpg",
    "mercado-kuromon": "d/d6/KUROMON_MARKET_OSAKA_(54676620980).jpg",
    "edion-arena-osaka": "b/b9/Osaka_Prefectural_Gymnasium_20191129.jpg",
    "kids-plaza-osaka": "f/f9/Kansai_Telecasting_Corporation_headquarters_in_201909_001.jpg",
    "hirakata-park": "4/4a/Hirakata_Park.jpg",
    "janjan-yokocho": "7/7a/North_entrance_of_Janjan-Yokocho_Shopping_Street.jpg",
    "the-bar-del-ritz-carlton-osaka": "e/e6/Umeda01s3200.jpg",
    "the-st-regis-bar": "2/28/St._Regis_Hotel_Osaka_Japan01.jpg",
    "nhk-osaka-bk-plaza": "4/47/NHK_Osaka_in_201406.jpg",
    "cupnoodles-museum-osaka-ikeda": "1/10/240810_Cupnoodles_Museum_Osaka_Ikeda_Ikeda_Osaka_pref_Japan01s3.jpg",
    "gion-corner": "d/d0/雅樂“蘭陵王”_Gagaku_\"_Prince_of_Lan_Ling\"_-_panoramio.jpg",
    "parque-tsurumi-ryokuchi": "f/fb/Tsurumi-ryokuchi1-R.jpg",
    "museo-de-la-paz-de-osaka": "4/4c/Peace-osaka.jpg",
    "museo-de-arte-de-osaka": "2/2e/Osaka_municipal_museum_of_art01s3200.jpg",
    "museo-de-vivienda-y-vida-de-osaka": "e/e1/Osaka_Museum_of_Housing_and_Living_in_2013.jpg",
    "legoland-discovery-center-osaka": "f/f5/Legoland_Discovery_Center_Osaka_(40962263592).jpg",
    "museo-de-ciencia-y-tecnologia-de-osaka": "6/60/OSTEC_Exhibition_Hall_Osaka_Japan01-r.jpg",
    "teatro-shiki-de-osaka": "e/e0/Osaka_Shiki_Theatre.JPG",
    "tombori-river-cruise": "7/7b/Dotomborigawa_River_from_Dazaemonbashi_Bridge_at_night.JPG",
    "jardin-sorakuen": "1/10/Sorakuen09n3200.jpg",
    "bosque-de-bambu-de-arashiyama": "9/97/2021_Sagano_Bamboo_forest_in_Arashiyama,_Kyoto,_Japan.jpg",
    "museo-del-sake-kiku-masamune": "c/ca/Kikumasamune_Kobe_Japan01-r.jpg",
    "cascadas-nunobiki": "2/21/Odaki,_from_the_Nunobiki_Falls.jpg",
    "descenso-en-barco-por-el-rio-hozu": "c/cd/Hozugawa-Kudari_201126b.jpg",
    "waldorf-astoria-osaka": "4/43/Waldorf_Astoria_Osaka_Entrance.jpg",
    "osaka-central-fish-market": "e/e3/Osakacity-market-central.jpg",
    "hankyu-san-bangai": "9/9e/Hankyu_17-bangai_-_panoramio.jpg",
    "shinsaibashi-suji": "c/c7/Shinsaibashi-suji_201408.JPG",
    "parque-del-palacio-de-naniwa": "4/47/Naniwa-no-miya-ato,_zenkei-2.jpg",
    "panasonic-museum": "9/97/PanasonicKonosukeMatsushitaMuseum.png",
    "destileria-suntory-yamazaki": "7/77/Suntory_Yamazaki_Distillery01.jpg",
    "templo-del-musgo-saiho-ji": "8/88/Saihouji-kokedera01.jpg",
    "herbis-plaza": "0/02/Herbis-Osaka-01.jpg",
    "hilton-plaza-east-y-west": "4/43/Hilton_Osaka_20120429-001.jpg",
    "teatro-nacional-de-bunraku": "e/eb/National_Bunraku_Theatre_in_201408.JPG",
    "hozenji-yokocho": "9/91/Hozenji_Yokocho_2023-11.jpg",
    "calle-nakazakicho": "d/d7/Nakazakicho_-_panoramio.jpg",
    "ichiran-dotonbori": "3/34/Ichiran_ramenin_in_Dotonbori,_Osaka.JPG",
    "shangri-la-osaka": "d/d7/Shangri-La,_Umeda,_Osaka_2013-03-24.jpg",
    "teatro-minamiza": "6/61/Minamiza_theatre,_Kyoto,_evening.jpg",
    "parque-kema-sakuranomiya": "a/a6/Kema-Sakuranomiya_Park_2016-04-06_(26899268512).jpg",
    "castillo-de-osaka": "e/e4/Osaka_Castle_02bs3200.jpg",
    "museo-de-historia-de-osaka": "4/4f/140923_Osaka_Museum_of_History_Osaka_Japan02s3.jpg",
    "shinsekai": "d/da/Shinsekai_(49251920793).jpg",
    "zoologico-de-tennoji": "f/f6/Tennoji-Zoo1.jpg",
    "abeno-harukas-300": "6/6d/Abeno_Harukas_SKY_GARDEN_300.jpg",
    "museo-abeno-harukas": "2/26/Abeno_Harukas_Osaka_Japan01-r.jpg",
    "edificio-umeda-sky": "f/f9/2018_Umeda_Sky_Building.jpg",
    "santuario-sumiyoshi-taisha": "f/f2/Sumiyoshi-taisha,_keidai.jpg",
    "calle-shinsaibashi-suji": "c/c7/Shinsaibashi-suji_201408.JPG",
    "amerikamura": "a/ad/Americamura.JPG",
    "kaiyukan-el-acuario-de-osaka": "4/4e/Osaka_Kaiyukan01s3872.jpg",
    "noria-de-tempozan": "4/43/Tempozan_giant_wheel02s2048.jpg",
    "universal-studios-japan": "e/e5/Harry_Potter_and_the_Forbidden_Journey_USJ.JPG",
    "museo-de-ceramica-oriental": "2/21/The_Museum_of_Oriental_Ceramics,_Osaka_20250831.jpg",
    "museo-fujita": "3/35/260411_Fujita_Museum_Osaka_Japan02s3.jpg",
    "teatro-namba-grand-kagetsu": "a/ac/Namba_Grand_Kagetsu_(2014.02.16)_2.jpg",
    "teatro-yoshimoto-manzai": "6/63/YES-NAMBAbldg.JPG",
    "festival-hall-de-osaka": "c/c0/Nakanoshima_Festival_Tower_Osaka_Japan01.jpg",
    "parque-de-nara": "6/69/Five-storied_Pagoda,_Kofuku-ji_-_Nara,_Japan_-_DSC07497.jpg",
    "templo-todai-ji": "c/cd/Daibutsu-den_in_Todaiji_Nara02bs3200.jpg",
    "templo-kofuku-ji": "7/77/Kofukuji12st5s3200.jpg",
    "santuario-kasuga-taisha": "b/b7/Kasuga-taisha,_chumon-3.jpg",
    "naramachi": "7/7f/Naramachii01n3200.jpg",
    "templo-yakushi-ji": "d/d5/Yakushiji_Nara03s3s4350.jpg",
    "castillo-de-himeji": "c/c1/Himeji_castle_in_may_2015.jpg",
    "jardin-koko-en": "1/12/Himeji_Koukoen32n4592.jpg",
    "templo-engyo-ji": "6/6d/Engyoji05s4592.jpg",
    "parque-meriken": "6/62/Kobe_Meriken_Park01bs3200.jpg",
    "torre-del-puerto-de-kobe": "b/be/Kobe_port_tower12s3200.jpg",
    "templo-tenryu-ji": "4/42/Tenryuji_Kyoto.jpg",
    "parque-de-los-monos-de-iwatayama": "c/c1/Iwatayama_Monkey_Park.jpg",
    "templo-kiyomizu-dera": "a/ae/Kiyomizu-dera,_Kyoto,_November_2016_-02.jpg",
    "templo-ginkaku-ji": "f/fb/Silver_Pavilion_(Ginkaku)_20260921.jpg",
    "templo-nanzen-ji": "2/2c/251213_Nanzen-ji_Kyoto_Japan01s3.jpg",
    "santuario-heian": "3/36/Heian-jingu,_keidai-1.jpg",
    "sanjusangen-do": "f/f0/Sanjusangendo_temple01s1408.jpg",
    "estudios-toei-kyoto": "d/d4/Toei_Kyoto_Studio_Park_from_above.jpg",
    "museo-del-sake-hakutsuru": "c/cd/Hakuturu-sake-museum.jpg",
    "teleferico-y-jardin-de-hierbas-nunobiki": "b/bc/Kobe_Nunobiki_Herb_Garden05n4272.jpg",
    "museo-de-carpinteria-takenaka": "3/39/160312_Takenaka_Carpentry_Tools_Museum_Kobe_Japan03s3.jpg",
    "cross-hotel-osaka": "4/47/Cross_Hotel_Osaka_20100418-001.jpg",
    "hotel-nikko-osaka": "6/69/Hotel_Nikko_Osaka_20110328-001.jpg",
    "hotel-monterey-osaka": "e/e3/JAP_Osaka_Hotel_Monterey.jpg",
    "the-ritz-carlton-osaka": "e/e6/Umeda01s3200.jpg",
    "conrad-osaka": "e/e5/Conrad_Osaka_Japan01-r.jpg",
    "the-westin-osaka": "b/bf/Westin_Osaka_20110129-003.jpg",
    "swissotel-nankai-osaka": "4/4f/Swissotel_Nankai_Osaka_20051210-001.jpg",
    "namba-city": "e/ef/Nanba_City_2020,10.jpg",
    "hankyu-umeda-main-store": "5/56/Umeda_Hankyu_Department_Store.JPG",
    "kyocera-dome-osaka": "4/4d/Kyocera_Dome_Osaka1.jpg",
    "yanmar-stadium-nagai": "a/a4/Yammar_Stadium_Nagai.jpg",
    "parque-nagai": "3/30/Nagai_Botanical_Garden,_Oike_Pond_and_Bridge_001.jpg",
    "utsubo-tennis-center": "9/95/UtsuboPark-Tennis-20080726.jpg",
    "cine-namba-parks": "0/0a/150328_Namba_Parks_Osaka_Japan01bs3.jpg",
    "cine-nouveau": "9/9d/Osaka_Kujo_Cine_Nouveau_2011-05.JPG",
    "parque-de-tennoji": "9/94/Tennoji_park01s3200.jpg",
    "teamlab-botanical-garden-osaka": "7/74/Nagai_Botanical_Garden,_Nemophila_flowers_001.jpg",
    "harukas-300": "6/6d/Abeno_Harukas_SKY_GARDEN_300.jpg",
    "jardin-flotante-del-umeda-sky-building": "f/f9/2018_Umeda_Sky_Building.jpg",
  },

  stations: {
    "Chuo": [["Asashiobashi", 34.66086, 135.44881], ["Awaza", 34.68136, 135.48809], ["Bentencho", 34.66843, 135.46209], ["Cosmo Square", 34.64258, 135.41221], ["Fukaebashi", 34.67911, 135.55745], ["Hommachi", 34.68202, 135.49872], ["Kujo", 34.67531, 135.47353], ["Midoribashi", 34.68066, 135.54574], ["Morinomiya", 34.68148, 135.53203], ["Nagata", 34.67876, 135.59106], ["Sakaisuji-Hommachi", 34.68188, 135.50693], ["Takaida", 34.67838, 135.57192], ["Tanimachi 4-chome", 34.68145, 135.51747], ["Yumeshima", 34.65295, 135.39052], ["Osakako", 34.65393, 135.43441]],
    "Imazatosuji": [["Daido-Toyosato", 34.74393, 135.54454], ["Gamo 4-chome", 34.70154, 135.54627], ["Itakano", 34.76000, 135.54726], ["Midoribashi", 34.68144, 135.54462], ["Sekime-Seiiku", 34.71310, 135.54645], ["Shigino", 34.69303, 135.54617], ["Shimizu", 34.72227, 135.56081], ["Shimmori-Furuichi", 34.71526, 135.55830], ["Taishibashi-Imaichi", 34.73178, 135.55571], ["Zuiko 4-chome", 34.75221, 135.54455]],
    "Midosuji": [["Abiko", 34.59908, 135.51279], ["Daikokucho", 34.65624, 135.49787], ["Dobutsuen-mae", 34.64879, 135.50455], ["Esaka", 34.75887, 135.49710], ["Higashi-Mikuni", 34.74115, 135.49851], ["Hommachi", 34.68354, 135.50067], ["Kita-Hanada", 34.58228, 135.51641], ["Momoyamadai", 34.79311, 135.49732], ["Nagai", 34.60902, 135.51369], ["Nakamozu", 34.55630, 135.50624], ["Nakatsu", 34.71104, 135.49683], ["Namba", 34.66616, 135.50027], ["Nishi-Tanabe", 34.62155, 135.51516], ["Nishinakajima-Minamigata", 34.72664, 135.49860], ["Senri-Chuo", 34.80988, 135.49505], ["Shin-Kanaoka", 34.56849, 135.51537], ["Shin-Osaka", 34.73290, 135.49854], ["Shinsaibashi", 34.67452, 135.50036], ["Showacho", 34.63313, 135.51693], ["Tennoji", 34.64608, 135.51527], ["Umeda", 34.70341, 135.49759], ["Yodoyabashi", 34.69164, 135.50095]],
    "Nagahori Tsurumi-ryokuchi": [["Dome-mae Chiyozaki", 34.67145, 135.47949], ["Gamo 4-chome", 34.70056, 135.54848], ["Imafuku-Tsurumi", 34.70197, 135.55989], ["Kadoma-Minami", 34.71707, 135.59311], ["Kyobashi", 34.69756, 135.53052], ["Matsuyamachi", 34.67542, 135.51222], ["Morinomiya", 34.68219, 135.53338], ["Nishi-Nagahori", 34.67571, 135.48691], ["Nishiohashi", 34.67549, 135.49447], ["Osaka Business Park", 34.69241, 135.52948], ["Shinsaibashi", 34.67535, 135.49920], ["Tamatsukuri", 34.67461, 135.53048], ["Tanimachi 6-chome", 34.67602, 135.51813], ["Tsurumi-ryokuchi", 34.71095, 135.58068], ["Yokozutsumi", 34.70363, 135.57341]],
    "Nankō Port Town": [["Cosmo Square", 34.64258, 135.41221]],
    "Sakaisuji": [["Ebisucho", 34.65560, 135.50566], ["Sakaisuji-Hommachi", 34.68262, 135.50646], ["Tengachaya", 34.63768, 135.49713], ["Tenjinbashisuji-rokuchome", 34.70981, 135.51078]],
    "Sennichimae": [["Awaza", 34.68163, 135.48625], ["Imazato", 34.66872, 135.54400], ["Kita-Tatsumi", 34.65350, 135.55504], ["Minami-Tatsumi", 34.64250, 135.55311], ["Namba", 34.66725, 135.49972], ["Nippombashi", 34.66713, 135.50641], ["Nishi-Nagahori", 34.67389, 135.48701], ["Nodahanshin", 34.69437, 135.47487], ["Sakuragawa", 34.66831, 135.49027], ["Shin-Fukae", 34.66818, 135.55430], ["Shoji", 34.66143, 135.55628], ["Tamagawa", 34.68955, 135.47620], ["Tanimachi 9-chome", 34.66656, 135.51700], ["Tsuruhashi", 34.66598, 135.52906]],
    "Tanimachi": [["Fuminosato", 34.63616, 135.51800], ["Hirano", 34.62130, 135.54864], ["Minamimorimachi", 34.69758, 135.51100], ["Noe-Uchindai", 34.70939, 135.53857], ["Sekime-Takadono", 34.71534, 135.54582], ["Sembayashi-Omiya", 34.72422, 135.54925], ["Taishibashi-Imaichi", 34.73123, 135.55469], ["Tanimachi 4-chome", 34.68236, 135.51732], ["Tanimachi 9-chome", 34.66709, 135.51584], ["Tenjinbashisuji 6-chome", 34.71065, 135.51185]],
    "Yotsubashi": [["Daikokucho", 34.65624, 135.49787], ["Hanazonocho", 34.64428, 135.49658], ["Higobashi", 34.69150, 135.49634], ["Hommachi", 34.68277, 135.49690], ["Kitakagaya", 34.62131, 135.47941], ["Namba", 34.66633, 135.49760], ["Nishi-Umeda", 34.69948, 135.49565], ["Suminoekoen", 34.60874, 135.47310], ["Tamade", 34.62378, 135.49040], ["Yotsubashi", 34.67404, 135.49675]]
  }
};
