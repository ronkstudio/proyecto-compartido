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
  }
};
