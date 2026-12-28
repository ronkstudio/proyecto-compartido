/* Datos complementarios de Seúl (tarjeta #282): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.seul = {
  tz: "Asia/Seoul",

  /* Pasaporte de Seúl: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏯", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "palacios", icon: "👑", name: "Vida de palacio", desc: "3 palacios", n: 3, sub: "Palacios" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "templos", icon: "🛕", name: "Templos e iglesias", desc: "2 templos, mezquitas o iglesias", n: 2, sub: "Templos e iglesias" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y calles" },
    { id: "miradores", icon: "🌃", name: "Cerca del cielo", desc: "2 miradores", n: 2, sub: "Paseos y miradores" },
    { id: "coreana", icon: "🍲", name: "Mesa coreana", desc: "3 lugares de cocina coreana", n: 3, sub: "Cocina coreana" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇰🇷", name: "Seulense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/seul-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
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
      "Revisar en la web oficial del gobierno si necesitás visa, K-ETA o tarjeta de llegada según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Llevar ropa según la estación: veranos calurosos e inviernos fríos",
      "Comprar y cargar una tarjeta T-money",
      "Guardar la dirección del alojamiento escrita en coreano"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Seúl", icon: "🏯", filter: { q: "imperdible" }, cover: "palacio-gyeongbokgung" },
    { name: "Palacios", icon: "👑", filter: { cat: "ver", sub: "Palacios" }, cover: "palacio-changdeokgung" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-nacional-de-corea" },
    { name: "Templos e iglesias", icon: "🛕", filter: { cat: "ver", sub: "Templos e iglesias" }, cover: "templo-jogyesa" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y calles" }, cover: "mercado-gwangjang" },
    { name: "Cocina coreana", icon: "🍲", filter: { cat: "comer", sub: "Cocina coreana" } },
    { name: "Seúl gratis", icon: "💸", filter: { prices: [0] }, cover: "cheonggyecheon-de-noche" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "lotte-world" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Jongno e Insadong", barrios: ["Jongno e Insadong"] },
    { name: "Myeongdong y Dongdaemun", barrios: ["Myeongdong", "Dongdaemun"] },
    { name: "Itaewon y Yongsan", barrios: ["Itaewon y Yongsan"] },
    { name: "Hongdae", barrios: ["Hongdae"] },
    { name: "Gangnam y Jamsil", barrios: ["Gangnam y Jamsil"] },
    { name: "Fuera del centro", barrios: ["Fuera del centro"] }
  ],
  zonasDosDias: [["Centro histórico y Myeongdong", [0, 1]], ["Itaewon, Hongdae y Gangnam", [2, 3, 4]]],
  zonaChicos: 4,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", palace: "palacio", palacios: "palacio", templo: "templo", templos: "templo",
    kiosco: "tienda de conveniencia", almacen: "tienda de conveniencia", pyeonuijeom: "tienda de conveniencia", supermercado: "supermercado", museo: "museo", museos: "museo", jardin: "jardines", jardines: "jardines"
  },

  /* Calendario: fechas en docs/fuentes-seul.md. Las fiestas del calendario lunar cambian cada año. */
  events: [
    { m: [1, 2], when: "Enero o febrero (cambia cada año)", icon: "🧧", name: "Seollal (Año Nuevo lunar)", desc: "Tres días de feriado en que muchas familias viajan a sus pueblos: algunos comercios cierran y los trenes y micros se llenan. Los palacios suelen organizar actividades tradicionales." },
    { m: [4], when: "Principios de abril", icon: "🌸", name: "Cerezos en flor de Yeouido", desc: "Las calles junto al parlamento, en la isla de Yeouido, se llenan de cerezos en flor y de gente que sale a pasear." },
    { m: [4, 5], when: "Abril o mayo, antes del cumpleaños de Buda", icon: "🏮", name: "Festival de los Faroles de Loto", desc: "Un gran desfile nocturno de faroles por el centro y el templo Jogyesa decorado con miles de faroles de colores." },
    { m: [8], when: "15 de agosto", icon: "🇰🇷", name: "Día de la Liberación", desc: "Feriado nacional que recuerda el fin de la ocupación japonesa en 1945, con actos en el centro de la ciudad." },
    { m: [9, 10], when: "Septiembre u octubre (cambia cada año)", icon: "🌕", name: "Chuseok", desc: "La fiesta de la cosecha: tres días de feriado en que muchos viajan y algunos comercios cierran. Los palacios y museos suelen tener actividades especiales." },
    { m: [9, 10], when: "Septiembre u octubre", icon: "🎆", name: "Festival de Fuegos Artificiales de Seúl", desc: "Fuegos artificiales sobre el río Han, en el parque de Yeouido. Hay muchísima gente: llegá temprano y volvé en metro." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Policía 112, bomberos y ambulancia 119, información al turista 1330." },
      { t: "Medicamentos", d: "Antes de viajar con medicamentos, consultá la web oficial del gobierno y de tu embajada." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  /* Fotos: se cargan con meterfotos. */
  photos: {
    "isla-nami": "e/e0/Winter_Sonata_Nami_Island.jpg",
    "itaewon": "b/b6/Itaewon_bar_and_restaurant_street,_March_18,_2016.jpg",
    "parque-del-rio-han-en-yeouido": "!1/10/Yeouido_Han_River_Park_2.jpg",
    "pista-de-hielo-de-lotte-world": "7/7e/Lotte_World_ice_rink.jpg",
    "myeongdong": "a/a0/Myeongdong2.JPG",
    "63-square": "8/81/Seoul_Building63.jpg",
    "teleferico-de-namsan": "5/51/남산_케이블카.JPG",
    "lotte-hotel-seoul": "c/c9/Night_view_of_Euljiro_1-ga_intersection_and_the_Sogong-dong_Lotte_town.jpg",
    "sejong-center": "4/49/Sejong-daero,_Seoul.jpg",
    "centro-nacional-de-gugak": "1/13/National_Gugak_Center_in_Seocho-gu,_Seoul,_South_Korea.jpg",
    "mezquita-central-de-seul": "0/03/Seoul_Central_Mosque_03.jpg",
    "muralla-de-seul-hanyang-doseong": "6/61/Downtown_Seoul_and_Seoul_City_Wall.jpg",
    "isla-yeouido": "4/43/Yeouido,_Seoul_-_Yeouido2435.jpg",
    "huwon-el-jardin-de-changdeokgung": "8/84/Changdeokgung_(5433282075).jpg",
    "fortaleza-hwaseong-de-suwon": "d/d1/Hwaseong_Fortress,_Suwon,_Gyeonggi-do,_Republic_of_Korea_(2).jpg",
    "mercado-namdaemun": "e/ec/Namdaemun_Market_Alley.jpg",
    "lotte-world-mall": "5/57/Lotte_World_morning_view_8.jpg",
    "lotte-avenuel-world-tower": "5/57/Lotte_World_morning_view_8.jpg",
    "hyundai-department-store-apgujeong": "8/83/The_Hyundae_department_store.jpg",
    "museo-de-historia-natural-de-seodaemun": "d/df/서대문자연사박물관_중앙홀.jpg",
    "cafe-bbang": "6/6d/Zzzaam_in_Club_Bbang,_2025.jpg",
    "hangang-bus-barco-por-el-rio": "b/ba/여의도에서_서울의_스카이_라인_Seoul_Skyline_from_Hangang_Park_-_panoramio.jpg",
    "hamilton-hotel": "8/8c/Hamilton_Hotel_in_Itaewon,_Seoul,_March_18,_2016.jpg",
    "kukkiwon": "3/32/Kukkiwon_(2019).jpg",
    "palacio-gyeongbokgung": "b/bf/Jagyeongjeon.JPG",
    "palacio-changdeokgung": "d/d4/창덕궁_전경_(2012).jpg",
    "palacio-changgyeonggung": "9/90/창경궁_옥천교_01.jpg",
    "palacio-deoksugung": "f/f6/덕수궁_전경_(2013).jpg",
    "palacio-gyeonghuigung": "b/b6/Korea-Gyeonghuigung-01.jpg",
    "santuario-jongmyo": "2/2f/Jongmyo-Jeongjeon.jpg",
    "pueblo-hanok-de-bukchon": "4/4e/Bukchon_Village_Seoul.jpg",
    "insadong": "5/57/Insa-dong.jpg",
    "samcheong-dong": "5/5d/Samcheong-dong.jpg",
    "ikseon-dong": "f/f5/Ikseon-dong_익선동_October_1_2020_5.jpg",
    "hongdae": "7/79/Eoulmadangro_z.jpg",
    "templo-jogyesa": "7/7b/Jogyesa_Temple_(1509839597).jpg",
    "templo-bongeunsa": "d/da/20170930_홍정희_봉은사선불당_02.jpg",
    "catedral-de-myeongdong": "c/c1/Myeongdong_Cathedral_6.jpg",
    "templo-bongwonsa": "a/a9/Korea-Seoul-Bongwon_Temple-01.jpg",
    "museo-nacional-de-corea": "3/32/Front_view_of_national_museum_of_korea.jpg",
    "museo-folclorico-nacional-de-corea": "9/9c/Seoul,_Jongno_District,_National_Folk_Museum_of_Korea.jpg",
    "museo-de-arte-leeum": "c/c4/Leeum,_Samsung_Museum_of_Art.jpg",
    "museo-de-historia-de-seul": "7/78/서울역사박물관.jpg",
    "museo-de-arte-de-seul": "6/6d/Seoul_Museum_of_Art_(2014).jpg",
    "prision-de-seodaemun": "7/78/Overview_of_the_Old_Seodaemun_Prison_(구서대문형무소).jpg",
    "plaza-gwanghwamun": "6/6c/Nightview_of_the_Gwanghwamun_Square_2024.jpg",
    "puerta-sungnyemun-namdaemun": "8/81/Sungnyemun_Gate,_front,_2013.jpg",
    "puerta-heunginjimun-dongdaemun": "d/da/Korea-Seoul-Dongdaemun_gate.jpg",
    "dongdaemun-design-plaza": "8/8f/Dongdaemun_Design_Plaza_at_night,_Seoul,_Korea.jpg",
    "puestos-de-comida-del-mercado-gwangjang": "9/94/Gwangjang_Market,_Seoul_01.jpg",
    "calles-de-hongdae-de-noche": "7/79/Eoulmadangro_z.jpg",
    "cheonggyecheon-de-noche": "6/67/Cheonggyecheon_evening_2.jpg",
    "fuente-del-puente-banpo-de-noche": "7/73/Han_River,_Banpo_Bridge_(36).jpg",
    "dongdaemun-design-plaza-de-noche": "8/8f/Dongdaemun_Design_Plaza_at_night,_Seoul,_Korea.jpg",
    "monte-namsan": "7/7a/S7300388.JPG",
    "seoul-sky-lotte-world-tower": "5/57/Lotte_World_morning_view_8.jpg",
    "parque-naksan": "b/b2/Naksan_Park_2.jpg",
    "puente-banpo-y-su-fuente": "7/73/Han_River,_Banpo_Bridge_(36).jpg",
    "monte-inwangsan": "e/ef/Mount_Inwang.jpg",
    "korean-folk-village": "b/b8/Farmer_dance.jpg",
    "area-de-seguridad-conjunta-jsa": "6/62/DMZ_12.JPG",
    "songdo": "2/24/South_Korea,_Incheon,_Songdo,_the_Sharp_Central_Park_Towers.jpg",
    "fortaleza-namhansanseong": "7/79/Khitai5.jpg",
    "parque-nacional-bukhansan": "c/c3/Bukhansan_National_Park_2006-03-28.JPG",
    "estacion-dorasan-y-tren-de-la-paz": "e/e6/Dorasan_station.JPG",
    "isla-ganghwa": "0/07/Ganghwa1.jpg",
    "everland-excursion": "b/b7/Korea-Yongin-Everland-04.jpg",
    "grand-hyatt-seoul": "b/b8/Grand_Hyatt_Seoul.jpg",
    "mercado-gwangjang": "9/94/Gwangjang_Market,_Seoul_01.jpg",
    "mercado-de-pescado-de-noryangjin": "7/7c/Korea-Seoul-Noryangjin_Fish_Market-03.jpg",
    "starfield-coex-mall": "6/68/COEX_Mall_Megabox_Cinema_Lobby_2016.jpg",
    "seoul-forest": "f/ff/Seoulforest_path01.jpg",
    "parque-olimpico": "b/be/Seoul-Olympic.Park-04.jpg",
    "estadio-de-beisbol-de-jamsil": "2/2d/Jamsil_Baseball_Stadium_Seoul.jpg",
    "gocheok-sky-dome": "d/dd/Gocheok_Sky_Dome_interior.jpg",
    "estadio-mundialista-de-seul": "2/2a/서울월드컵경기장.jpg",
    "yongpyong-resort": "6/6f/Winter_2014_Candidate_City-_PyeongChang_Dragon_Valley_ski_resort.jpg",
    "alpensia-resort": "f/f2/Alpensia.jpg",
    "lotte-world": "9/9a/Lotte_World.jpg",
    "seoul-land": "e/e9/Seoul_Land.jpg",
    "zoologico-de-seoul-grand-park": "f/f3/Seoul_Grand_Park.jpg",
    "acuario-de-coex": "6/61/COEX_Aqurium_2016.jpg",
    "seoul-arts-center": "1/1f/Seoul_Arts_Center_20.JPG",
    "museo-nacional-de-ciencia-de-gwacheon": "9/9c/2015년_3월_29일_국립과학과천관228.jpg"
  },

  /* Estaciones: todavia no estan (son opcionales). */
  stations: {
    "AREX (tren del aeropuerto)": [["Cheongna Int'l City", 37.55650, 126.62467], ["Geomam", 37.56916, 126.67368], ["Gimpo Int'l Airport", 37.56179, 126.80155], ["Gongdeok", 37.54242, 126.95225], ["Gyeyang", 37.57179, 126.73635], ["Hongik Univ.", 37.55764, 126.92645], ["Incheon Airport Terminal 2", 37.46889, 126.43350], ["Incheon Int'l Airport Terminal 1", 37.44726, 126.45270], ["Incheon International Airport Cargo Terminal", 37.45891, 126.47763], ["Magongnaru", 37.56570, 126.82760], ["Seoul", 37.55411, 126.96981], ["Unseo", 37.49284, 126.49371], ["Yeongjong", 37.51202, 126.52486]],
    "Línea 1": [["Anyang", 37.40067, 126.92383], ["Asan", 36.79178, 127.10355], ["Baebang", 36.77715, 127.05192], ["Baegun", 37.48240, 126.70639], ["Banghak", 37.66653, 127.04443], ["Bongmyeong", 36.80095, 127.13527], ["Bosan", 37.91330, 127.05733], ["Bucheon", 37.48419, 126.78132], ["Bugae", 37.48842, 126.73984], ["Bupyeong", 37.48933, 126.72451], ["Byeongjeom", 37.20652, 127.03351], ["Chang-Dong", 37.65222, 127.04819], ["Cheonan", 36.81066, 127.14670], ["Cheongnyangni", 37.57958, 127.04362], ["Cheongsan", 37.99433, 127.07368], ["City Hall", 37.56478, 126.97715], ["Daebang", 37.51341, 126.92541], ["Dangjeong", 37.34245, 126.94844], ["Deokgye", 37.81796, 127.05640], ["Deokjeong", 37.84242, 127.06168], ["Dobong", 37.67818, 127.04539], ["Dobongsan", 37.68879, 127.04619], ["Dohwa", 37.46610, 126.66741], ["Doksan", 37.46688, 126.88904], ["Dongam", 37.46991, 126.70298], ["Dongdaemun", 37.57150, 127.00996], ["Dongducheon", 37.92669, 127.05502], ["Dongducheonjungang", 37.90086, 127.05649], ["Dongincheon", 37.47562, 126.63231], ["Dongmyo", 37.57313, 127.01615], ["Dowon", 37.46906, 126.64160], ["Dujeong", 36.83328, 127.14921], ["Gaebong", 37.49458, 126.85816], ["Ganeung", 37.74766, 127.04470], ["Ganseok", 37.46457, 126.69248], ["Gasan Digital Complex", 37.48238, 126.88216], ["Geumcheon-gu Office", 37.45640, 126.89348], ["Geumjeong", 37.37156, 126.94383], ["Guil", 37.49572, 126.86892], ["Gunpo", 37.35343, 126.94860], ["Guro", 37.50335, 126.88237], ["Gwanak", 37.41912, 126.90901], ["Gwangmyeong", 37.41699, 126.88470], ["Hankuk University of Foreign Studies", 37.59563, 127.06337], ["Hoegi", 37.58909, 127.05680], ["Hoeryong", 37.72308, 127.04724], ["Hwaseo", 37.28334, 126.99010], ["Incheon", 37.47642, 126.61702], ["Jegidong", 37.57831, 127.03355], ["Jemulpo", 37.46670, 126.65659], ["Jeongok", 38.02378, 127.07241], ["Jihaeng", 37.89153, 127.05578], ["Jiksan", 36.87019, 127.14433], ["Jinwi", 37.10931, 127.06239], ["Jonggak", 37.57012, 126.98211], ["Jongno 3(sam)-ga", 37.57034, 126.99083], ["Jongno 5(o)-ga", 37.57093, 127.00118], ["Juan", 37.46508, 126.67843], ["Jung-dong", 37.48674, 126.76308], ["Kwangwoon University", 37.62320, 127.06207], ["Mangwolsa", 37.70940, 127.04759], ["Myeonghak", 37.38375, 126.93601], ["Namyeong", 37.53957, 126.97141], ["Nogyang", 37.75850, 127.04232], ["Nokcheon", 37.64398, 127.05169], ["Noryangjin", 37.51403, 126.94019], ["Onsu", 37.49199, 126.82296], ["Onyangoncheon", 36.78068, 127.00218], ["Oryu-dong", 37.49399, 126.84344], ["Osan", 37.14387, 127.06667], ["Osan College", 37.16873, 127.06334], ["Pyeongtaek", 36.98992, 127.08637], ["Pyeongtaek Jije", 37.01820, 127.07058], ["Sema", 37.18647, 127.04397], ["Seodongtan", 37.19567, 127.05182], ["Seojeong-ri", 37.05568, 127.05290], ["Seokgye", 37.61418, 127.06615], ["Seoksu", 37.43454, 126.90256], ["Seonghwan", 36.91538, 127.12706], ["Seoul", 37.55482, 126.97222], ["Seryu", 37.24331, 127.01424], ["Sinchang", 36.76942, 126.95079], ["Sindorim", 37.50987, 126.89362], ["Singil", 37.51704, 126.91784], ["Sinimun", 37.60093, 127.06698], ["Sinseol-dong", 37.57565, 127.02349], ["Songnae", 37.48760, 126.75163], ["Songtan", 37.07561, 127.05442], ["Sosa", 37.48262, 126.79464], ["Soyosan", 37.94716, 127.06072], ["Ssangyong", 36.79333, 127.12058], ["Sungkyunkwan Univ", 37.30031, 126.97212], ["Sungkyunkwan University", 37.30032, 126.96979], ["Suwon", 37.26537, 127.00060], ["Tangjeong", 36.78789, 127.08353], ["Uijeongbu", 37.73664, 127.04643], ["Uiwang", 37.31940, 126.94829], ["Wolgye", 37.63232, 127.05886], ["Yangju", 37.77332, 127.04470], ["Yeokgok", 37.48485, 126.81111], ["Yeoncheon", 38.10046, 127.07386], ["Yeongdeungpo", 37.51545, 126.90729], ["Yongsan", 37.52873, 126.96335]],
    "Línea 2": [["Ahyeon", 37.55745, 126.95613], ["Bangbae", 37.48144, 126.99768], ["Bongcheon", 37.48235, 126.94198], ["Chungjeongno", 37.55936, 126.96367], ["City Hall", 37.56309, 126.97396], ["Daerim", 37.49328, 126.89496], ["Dangsan", 37.53413, 126.90207], ["Dongdaemun History & Culture Park", 37.56590, 127.00818], ["Dorimcheon", 37.51450, 126.88263], ["Euljiro 1", 37.56598, 126.98261], ["Euljiro 3(sam)-ga", 37.56631, 126.99120], ["Euljiro 4(sa)-ga", 37.56667, 126.99800], ["Ewha Womans University", 37.55679, 126.94584], ["Gangbyeon", 37.53433, 127.09526], ["Gangnam", 37.49790, 127.02761], ["Guro Digital Complex", 37.48503, 126.90259], ["Guui", 37.53690, 127.08510], ["Hanyang University", 37.55573, 127.04368], ["Hapjeong", 37.55008, 126.91464], ["Hongik University", 37.55668, 126.92346], ["Jamsil", 37.51369, 127.10167], ["Jamsillaru", 37.51988, 127.10430], ["Jamsilsaenae", 37.51155, 127.08643], ["Kkachisan", 37.53137, 126.84670], ["Konkuk University", 37.54079, 127.06817], ["Mullae", 37.51841, 126.89484], ["Nakseongdae", 37.47703, 126.96354], ["Sadang", 37.47648, 126.98255], ["Samseong", 37.50911, 127.06425], ["Sangwangsimni", 37.56443, 127.02921], ["Seocho", 37.49181, 127.00764], ["Seolleung", 37.50444, 127.04891], ["Seongsu", 37.54490, 127.05506], ["Seoul Nat'l Univ. of Education", 37.49394, 127.01460], ["Seoul Nat'l University", 37.48119, 126.95275], ["Sillim", 37.48422, 126.92970], ["Sinchon", 37.55518, 126.93691], ["Sindaebang", 37.48760, 126.91343], ["Sindang", 37.56565, 127.01981], ["Sindap", 37.56928, 127.04742], ["Sindorim", 37.50895, 126.89119], ["Sinjeongnegeori", 37.52002, 126.85306], ["Sinseol-dong", 37.57410, 127.02633], ["Sports Complex", 37.51128, 127.07532], ["Ttukseom", 37.54759, 127.04640], ["Wangsimni", 37.56122, 127.03714], ["Yangcheon-gu Office", 37.51230, 126.86591], ["Yeoksam", 37.50079, 127.03692], ["Yeongdeungpo-gu Office", 37.52532, 126.89654], ["Yongdap", 37.56172, 127.05101], ["Yongdu", 37.57387, 127.03870]],
    "Línea 3": [["Anguk", 37.57683, 126.98623], ["Apgujeong", 37.52614, 127.02847], ["Baekseok", 37.64306, 126.78795], ["Bulgwang", 37.60988, 126.93040], ["Chungmuro", 37.56065, 126.99481], ["Daecheong", 37.49365, 127.07951], ["Daechi", 37.49445, 127.06322], ["Daegok", 37.63184, 126.80968], ["Daehwa", 37.67615, 126.74746], ["Dogok", 37.49088, 127.05549], ["Dongguk Univ.", 37.55902, 127.00577], ["Dongnimmun", 37.57451, 126.95782], ["Euljiro 3(sam)-ga", 37.56636, 126.99259], ["Express Bus Terminal", 37.50504, 127.00490], ["Garak Market", 37.49225, 127.11770], ["Geumho", 37.54802, 127.01586], ["Gupabal", 37.63685, 126.91877], ["Gyeongbokgung", 37.57576, 126.97357], ["Hangnyeoul", 37.49648, 127.06991], ["Hongje", 37.58867, 126.94420], ["Hwajeong", 37.63460, 126.83262], ["Irwon", 37.48377, 127.08418], ["Jamwon", 37.51275, 127.01109], ["Jeongbalsan", 37.65971, 126.77322], ["Jichuk", 37.64793, 126.91491], ["Jongno 3(sam)-ga", 37.57202, 126.99169], ["Juyeop", 37.67011, 126.76123], ["Madu", 37.65200, 126.77772], ["Maebong", 37.48704, 127.04699], ["Muakjae", 37.58231, 126.95031], ["Nambu Bus Terminal", 37.48497, 127.01629], ["Nat'l Police Hospital", 37.49531, 127.12383], ["Nokbeon", 37.60094, 126.93572], ["Ogeum", 37.50214, 127.12835], ["Oksu", 37.54088, 127.01785], ["Samsong", 37.65310, 126.89547], ["Seoul Nat'l Univ. of Education", 37.49288, 127.01381], ["Sinsa", 37.51617, 127.01963], ["Suseo", 37.48743, 127.10197], ["Wondang", 37.65383, 126.84340], ["Wonheung", 37.65049, 126.87374], ["Yaksu", 37.55483, 127.01055], ["Yangjae", 37.48454, 127.03432], ["Yeonsinnae", 37.61945, 126.92086]],
    "Línea 4": [["Ansan", 37.32741, 126.78796], ["Ansan Line", 37.42643, 126.98975], ["Banwol", 37.31167, 126.90323], ["Beomgye", 37.38989, 126.95092], ["Buramsan", 37.66958, 127.07844], ["Byeollaebyeolgaram", 37.66809, 127.11695], ["Chang-dong", 37.65296, 127.04666], ["Changdong", 37.65344, 127.04882], ["Choji", 37.32116, 126.80490], ["Chongsin Univ.", 37.48703, 126.98220], ["Chungmuro", 37.56107, 126.99260], ["Daeyami", 37.32722, 126.91629], ["Dongdaemun", 37.57076, 127.00937], ["Dongdaemun History & Culture Park", 37.56520, 127.00805], ["Dongjak", 37.50212, 126.98083], ["Geumjeong", 37.37159, 126.94395], ["Gireum", 37.60242, 127.02441], ["Gojan", 37.31690, 126.82209], ["Gwacheon", 37.43303, 126.99684], ["Hansung Univ.", 37.58820, 127.00532], ["Hanyang University at Ansan", 37.31045, 126.85289], ["Hoehyeon", 37.55876, 126.97844], ["Hyehwa", 37.58214, 127.00193], ["Ichon", 37.52262, 126.97361], ["Indeogwon", 37.40136, 126.97699], ["Jeongwang", 37.35205, 126.74199], ["Jinjeop", 37.72120, 127.20316], ["Jungang", 37.31606, 126.83746], ["Mia", 37.62543, 127.02649], ["Miasageori", 37.61316, 127.03007], ["Myeong-dong", 37.56092, 126.98629], ["Namtaeryeong", 37.46397, 126.98892], ["Nowon", 37.65612, 127.06236], ["Oido", 37.36280, 126.73872], ["Onam", 37.70573, 127.19235], ["Pyeongchon", 37.39427, 126.96389], ["Sadang", 37.47626, 126.98158], ["Samgakji", 37.53446, 126.97290], ["Sanbon", 37.35754, 126.93216], ["Sanggye", 37.65999, 127.07267], ["Sangnoksu", 37.30287, 126.86567], ["Seonbawi", 37.45074, 127.00306], ["Seoul", 37.55258, 126.97245], ["Seoul Grand park", 37.43509, 127.00618], ["Seoul Racecourse park", 37.44383, 127.00791], ["Singiloncheon", 37.33810, 126.76619], ["Sinyongsan", 37.52916, 126.96781], ["Sookmyung Women's Univ.", 37.54514, 126.97192], ["Ssangmun", 37.64842, 127.03455], ["Sungshin Women's Univ.", 37.59266, 127.01641], ["Sungshin Women's University", 37.59263, 127.01642], ["Surisan", 37.34982, 126.92540], ["Suyu", 37.63799, 127.02569]],
    "Línea 5": [["Achasan", 37.55170, 127.08982], ["Aeogae", 37.55345, 126.95667], ["Balsan", 37.55846, 126.83751], ["Banghwa", 37.57738, 126.81277], ["Bangi", 37.50862, 127.12607], ["Cheonggu", 37.56030, 127.01371], ["Cheonho", 37.53861, 127.12343], ["Chungjeongno", 37.55950, 126.96212], ["Dapsipri", 37.56685, 127.05271], ["Dongdaemun History & Culture Park", 37.56426, 127.00729], ["Dunchon-dong", 37.52779, 127.13628], ["Euljiro 4(sa)-ga", 37.56694, 126.99813], ["Gaehwasan", 37.57284, 126.80817], ["Gaerong", 37.49811, 127.13485], ["Gangdong", 37.53586, 127.13264], ["Gangil", 37.55759, 127.17609], ["Geoyeo", 37.49338, 127.14377], ["Gil-dong", 37.53836, 127.14016], ["Gimpo Int'l Airport", 37.56213, 126.80135], ["Godeok", 37.55500, 127.15379], ["Gongdeok", 37.54367, 126.95078], ["Gubeundari", 37.54566, 127.14293], ["Gunja", 37.55717, 127.07957], ["Gwanghwamun", 37.57163, 126.97691], ["Gwangnaru", 37.54533, 127.10352], ["Haengdang", 37.55760, 127.02995], ["Hanam City Hall", 37.54169, 127.20703], ["Hanam Geomdansan", 37.53971, 127.22370], ["Hanam Pungsan", 37.55280, 127.20433], ["Hwagok", 37.54171, 126.84040], ["Janghanpyeong", 37.56151, 127.06460], ["Jongno 3(sam)-ga", 37.57258, 126.99080], ["Kkachisan", 37.53211, 126.84655], ["Macheon", 37.49499, 127.15275], ["Magok", 37.56027, 126.82474], ["Majang", 37.56612, 127.04289], ["Mapo", 37.53964, 126.94596], ["Misa", 37.56306, 127.19277], ["Mok-dong", 37.52614, 126.86451], ["Myeongil", 37.55192, 127.14405], ["Ogeum", 37.50223, 127.12784], ["Olympic Park", 37.51613, 127.13096], ["Omokgyo", 37.52458, 126.87516], ["Sangil-dong", 37.55666, 127.16509], ["Seodaemun", 37.56581, 126.96661], ["Singeumho", 37.55446, 127.02027], ["Singil", 37.51757, 126.91660], ["Sinjeong", 37.52507, 126.85594], ["Songjeong", 37.56129, 126.81200], ["Ujangsan", 37.54887, 126.83634], ["Wangsimni", 37.56185, 127.03692], ["Yangpyeong", 37.52565, 126.88613], ["Yeongdeungpo Market", 37.52272, 126.90513], ["Yeongdeungpo-gu Office", 37.52405, 126.89642], ["Yeouido", 37.52127, 126.92352], ["Yeouinaru", 37.52687, 126.93251]],
    "Línea 6": [["Anam", 37.58628, 127.02933], ["Beotigogae", 37.54823, 127.00668], ["Bomun", 37.58526, 127.01933], ["Bonghwasan", 37.61739, 127.09107], ["Bulgwang", 37.61074, 126.92922], ["Changsin", 37.57979, 127.01527], ["Cheonggu", 37.56029, 127.01385], ["Daeheung", 37.54769, 126.94232], ["Digital Media City", 37.57622, 126.90144], ["Dokbawi", 37.61845, 126.93306], ["Dolgoji", 37.61053, 127.05649], ["Dongmyo", 37.57141, 127.01580], ["Eungam", 37.59877, 126.91570], ["Gongdeok", 37.54364, 126.95152], ["Gusan", 37.61104, 126.91710], ["Gwangheungchang", 37.54745, 126.93200], ["Hangangjin", 37.53982, 127.00176], ["Hapjeong", 37.54921, 126.91346], ["Hwarangdae", 37.61976, 127.08372], ["Hyochang Park", 37.53931, 126.96135], ["Itaewon", 37.53448, 126.99439], ["Jeungsan", 37.58413, 126.90986], ["Korea Univ.", 37.58975, 127.03594], ["Mangwon", 37.55598, 126.91012], ["Mapo-gu Office", 37.56352, 126.90337], ["Noksapyeong", 37.53473, 126.98650], ["Saejeol", 37.59109, 126.91348], ["Samgakji", 37.53559, 126.97390], ["Sangsu", 37.54774, 126.92292], ["Sangwolgok", 37.60621, 127.04826], ["Seokgye", 37.61488, 127.06577], ["Sindang", 37.56640, 127.01622], ["Sinnae", 37.61240, 127.10465], ["Taereung", 37.61722, 127.07453], ["Wolgok", 37.60192, 127.04149], ["World Cup Stadium", 37.57016, 126.89929], ["Yaksu", 37.55416, 127.01040], ["Yeokchon", 37.60605, 126.92280], ["Yeonsinnae", 37.61863, 126.92053]],
    "Línea 7": [["Banpo", 37.50819, 127.01162], ["Boramae", 37.49998, 126.91978], ["Bucheon Stadium", 37.50547, 126.79725], ["Bupyeong-gu Office", 37.50757, 126.71986], ["Cheolsan", 37.47606, 126.86776], ["Cheongdam", 37.51886, 127.05004], ["Cheonwang", 37.48635, 126.83895], ["Children's Grand Park", 37.54763, 127.07439], ["Chunui", 37.50374, 126.78718], ["Daerim", 37.49252, 126.89625], ["Dobongsan", 37.68881, 127.04674], ["Express Bus Terminal", 37.50383, 127.00531], ["Gangnam-gu Office", 37.51720, 127.04130], ["Gasan Digital Complex", 37.48010, 126.88161], ["Gongneung", 37.62561, 127.07299], ["Gulpocheon", 37.50704, 126.73132], ["Gunja", 37.55722, 127.07952], ["Gwangmyeongsageori", 37.47962, 126.85381], ["Hagye", 37.63598, 127.06821], ["Hak-dong", 37.51397, 127.03073], ["Isu", 37.48534, 126.98196], ["Jangam", 37.70018, 127.05308], ["Jangseungbaegi", 37.50499, 126.93920], ["Jayang", 37.53087, 127.06641], ["Junggok", 37.56630, 127.08449], ["Junggye", 37.64552, 127.06385], ["Junghwa", 37.60163, 127.07945], ["Kkachiul", 37.50626, 126.81138], ["Konkuk Univ.", 37.54014, 127.07071], ["Madeul", 37.66474, 127.05776], ["Meokgol", 37.61144, 127.07759], ["Myeonmok", 37.58838, 127.08755], ["Naebang", 37.48724, 126.99212], ["Namguro", 37.48540, 126.88667], ["Namseong", 37.48438, 126.97188], ["Nonhyeon", 37.51113, 127.02148], ["Nowon", 37.65352, 127.06074], ["Onsu", 37.49220, 126.82320], ["Sagajeong", 37.58072, 127.08839], ["Samsan Gymnasium", 37.50652, 126.74231], ["Sang-dong", 37.50585, 126.75317], ["Sangbong", 37.59584, 127.08563], ["Sangdo", 37.50321, 126.94769], ["Sangok", 37.50862, 126.70368], ["Seongnam", 37.50640, 126.67318], ["Sindaebangsamgeori", 37.49972, 126.92821], ["Sinjung-dong", 37.50306, 126.77622], ["Sinpung", 37.50015, 126.90894], ["Soongsil Univ.", 37.49566, 126.95414], ["Suraksan", 37.67701, 127.05527], ["Taereung", 37.61812, 127.07546], ["Yongmasan", 37.57390, 127.08649]],
    "Línea 8": [["Amsa", 37.54900, 127.12707], ["Amsa History Park", 37.55690, 127.13651], ["Bokjeong", 37.47016, 127.12661], ["Byeollae", 37.64180, 127.12802], ["Cheonho", 37.53807, 127.12320], ["Dandaeogeori", 37.44509, 127.15676], ["Dasan", 37.62375, 127.14962], ["Donggureung", 37.61017, 127.13813], ["Gangdong-gu Office", 37.53068, 127.12060], ["Garak Market", 37.49319, 127.11815], ["Guri", 37.60164, 127.14102], ["Jamsil", 37.51432, 127.10350], ["Jangja Lake Park", 37.58649, 127.13785], ["Jangji", 37.47889, 127.12604], ["Mongchontoseong", 37.51755, 127.11265], ["Moran", 37.43403, 127.13032], ["Munjeong", 37.48585, 127.12248], ["Namhansanseong", 37.45158, 127.15980], ["Namwirye", 37.46247, 127.13980], ["Sanseong", 37.45685, 127.14991], ["Seokchon", 37.50530, 127.10709], ["Sinheung", 37.44101, 127.14763], ["Songpa", 37.49962, 127.11225], ["Sujin", 37.43746, 127.14066]],
    "Línea 9": [["Airport Market", 37.56342, 126.81042], ["Bongeunsa", 37.51415, 127.06018], ["Dangsan", 37.53291, 126.90378], ["Deungchon", 37.55119, 126.86457], ["Dongjak", 37.50260, 126.97887], ["Dunchon Oryun", 37.51985, 127.13833], ["Eonju", 37.50737, 127.03412], ["Express Bus Terminal", 37.50607, 127.00474], ["Gaehwa", 37.57843, 126.79682], ["Gayang", 37.56113, 126.85506], ["Gimpo Int'l Airport", 37.56197, 126.80154], ["Gubanpo", 37.50127, 126.98679], ["Hanseong Baekje", 37.51671, 127.11628], ["Heukseok", 37.50837, 126.96393], ["Jeungmi", 37.55742, 126.86193], ["Magongnaru", 37.56667, 126.82771], ["National Assembly", 37.52744, 126.91843], ["Nodeul", 37.51295, 126.95358], ["Noryangjin", 37.51361, 126.94187], ["Olympic Park", 37.51608, 127.13030], ["Saetgang", 37.51728, 126.92840], ["Samjeon", 37.50448, 127.08719], ["Samseong Jungang", 37.51307, 127.05371], ["Sapyeong", 37.50411, 127.01538], ["Seokchon", 37.50505, 127.10686], ["Seokchon Gobun", 37.50242, 127.09657], ["Seonjeongneung", 37.51035, 127.04425], ["Seonyudo", 37.53786, 126.89386], ["Sinbanghwa", 37.56741, 126.81783], ["Sinbanpo", 37.50358, 126.99643], ["Sinmokdong", 37.54423, 126.88319], ["Sinnonhyeon", 37.50455, 127.02487], ["Songpanaru", 37.51123, 127.11288], ["Sports Complex", 37.51112, 127.07675], ["VHS Medical Center", 37.52827, 127.14829], ["Yangcheon Hyanggyo", 37.56848, 126.84120], ["Yeomchang", 37.54701, 126.87544], ["Yeouido", 37.52171, 126.92411]],
    "Línea Gyeongui–Jungang": [["Asin", 37.51417, 127.44215], ["Baengma", 37.65760, 126.79492], ["Cheongnyangni", 37.58064, 127.04822], ["Daegok", 37.63254, 126.80932], ["Deokso", 37.58752, 127.20766], ["Digital Media City", 37.57784, 126.89967], ["Donong", 37.60878, 127.16122], ["Dosim", 37.57988, 127.22176], ["Eungbong", 37.54955, 127.03426], ["Gajwa", 37.56885, 126.91415], ["Gangmae", 37.61214, 126.84428], ["Geumchon", 37.76660, 126.77536], ["Geumneung", 37.75189, 126.76503], ["Goksan", 37.64638, 126.80141], ["Gongdeok", 37.54300, 126.95107], ["Guri", 37.60298, 127.14243], ["Haengsin", 37.61199, 126.83419], ["Hannam", 37.52915, 127.00853], ["Hoegi", 37.58917, 127.05730], ["Hongik Univ.", 37.55805, 126.92602], ["Hyochang Park", 37.53880, 126.96150], ["Ichon", 37.52259, 126.97279], ["Ilsan", 37.68201, 126.76985], ["Jungnang", 37.59470, 127.07535], ["Korea Aerospace University", 37.60323, 126.86776], ["Mangu", 37.59897, 127.09157], ["Neunggok", 37.61935, 126.81975], ["Oksu", 37.53993, 127.01790], ["Paldang", 37.54812, 127.24298], ["Pungsan", 37.67287, 126.78592], ["Sangbong", 37.59656, 127.08431], ["Seobinggo", 37.51952, 126.98728], ["Seoul", 37.55726, 126.97124], ["Sinchon", 37.55987, 126.94290], ["Sogang Univ.", 37.55299, 126.93427], ["Susaek", 37.58097, 126.89502], ["Tanhyeon", 37.69469, 126.76101], ["Unjeong", 37.72624, 126.76744], ["Wangsimni", 37.56133, 127.03858], ["Wollong", 37.79743, 126.79303], ["Yadang", 37.71326, 126.76161], ["Yangjeong", 37.60468, 127.19412], ["Yangpyeong", 37.49346, 127.49127], ["Yangwon", 37.60642, 127.10723], ["Yongmun", 37.48205, 127.59479], ["Yongsan", 37.53056, 126.96637]],
    "Línea Sinbundang": [["Cheonggyesan", 37.44839, 127.05457], ["Dongcheon", 37.33788, 127.10285], ["Gangnam", 37.49712, 127.02799], ["Gwanggyo", 37.30248, 127.04352], ["Gwanggyo Jungang", 37.28855, 127.05150], ["Jeongja", 37.36737, 127.10843], ["Migeum", 37.34999, 127.10891], ["Nonhyeon", 37.51062, 127.02160], ["Pangyo", 37.39436, 127.11119], ["Sanghyeon", 37.29741, 127.06934], ["Seongbok", 37.31341, 127.08031], ["Sinnonhyeon", 37.50357, 127.02492], ["Sinsa", 37.51575, 127.01966], ["Suji-gu Office", 37.32249, 127.09476], ["Yangjae", 37.48382, 127.03469], ["Yangjae Citizen's Forest", 37.47014, 127.03836]],
    "Línea Suin–Bundang": [["Ansan", 37.32741, 126.78796], ["Apgujungrodeo", 37.52782, 127.04068], ["Bojeong", 37.31235, 127.10830], ["Bokjeong", 37.47164, 127.12668], ["Cheongnyangni", 37.58086, 127.04792], ["Choji", 37.32116, 126.80490], ["Daemosan", 37.49137, 127.07276], ["Darwol", 37.38071, 126.74588], ["Dogok", 37.49062, 127.05544], ["Eocheon", 37.25037, 126.90818], ["Gachon Univ.", 37.44870, 127.12670], ["Gaepo-dong", 37.48908, 127.06605], ["Gangnam-gu Office", 37.51678, 127.04141], ["Giheung", 37.27551, 127.11599], ["Gojan", 37.31690, 126.82209], ["Gosaek", 37.24983, 126.98039], ["Guryong", 37.48691, 127.05945], ["Hanti", 37.49627, 127.05284], ["Hanyang University at Ansan", 37.31038, 126.85278], ["Hogupo", 37.40210, 126.70775], ["Imae", 37.39525, 127.12821], ["Incheon", 37.47697, 126.61733], ["Incheon Nonhyeon", 37.40048, 126.72153], ["Inha University", 37.44899, 126.64938], ["Jeongja", 37.36539, 127.10809], ["Jeongwang", 37.35205, 126.74199], ["Jukjeon", 37.32456, 127.10738], ["Jungang", 37.31606, 126.83746], ["Migeum", 37.35000, 127.10897], ["Moran", 37.43218, 127.12906], ["Namdong Induspark", 37.40825, 126.69440], ["Oido", 37.36235, 126.73864], ["Omokcheon", 37.24310, 126.96348], ["Ori", 37.34064, 127.10889], ["Sari", 37.29155, 126.85733], ["Seohyeon", 37.38493, 127.12332], ["Seolleung", 37.50562, 127.04847], ["Seonjeongneung", 37.51067, 127.04370], ["Seoul-forest", 37.54362, 127.04472], ["Singiloncheon", 37.33810, 126.76619], ["Sinpo", 37.46893, 126.62368], ["Songdo", 37.43030, 126.65387], ["Soraepogu", 37.40130, 126.73255], ["Sunae", 37.37842, 127.11423], ["Sungui", 37.46124, 126.63708], ["Suseo", 37.48708, 127.10185], ["Suwon", 37.26666, 127.00135], ["Suwon City Hall", 37.26176, 127.03190], ["Taepyeong", 37.43971, 127.12772], ["Wangsimni", 37.56196, 127.03852], ["Wolgot", 37.39216, 126.74232], ["Woninjae", 37.41368, 126.68567], ["Yamok", 37.26163, 126.88336], ["Yatap", 37.41128, 127.12869], ["Yeonsu", 37.41837, 126.67795]]
  }
};
