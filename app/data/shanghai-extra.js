/* Datos complementarios de Shanghái (tarjeta #399): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.shanghai = {
  tz: "Asia/Shanghai",

  /* Pasaporte de Shanghái: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏙️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "templos", icon: "🛕", name: "Peregrino", desc: "3 templos", n: 3, sub: "Templos e iglesias" },
    { id: "bocaditos", icon: "🥟", name: "Paladar de Shanghái", desc: "3 casas de xiaolongbao y bocados", n: 3, sub: "Xiaolongbao y bocados" },
    { id: "alta", icon: "⭐", name: "Alta cocina", desc: "1 mesa de alta cocina", n: 1, sub: "Alta cocina" },
    { id: "canales", icon: "🛶", name: "Navegante", desc: "Un pueblo de agua", n: 1, sub: "Pueblos de agua" },
    { id: "museos", icon: "🏺", name: "Historiador", desc: "2 museos", n: 2, sub: "Museos" },
    { id: "miradores", icon: "🔭", name: "Desde arriba", desc: "3 miradores", n: 3, sub: "Miradores y rascacielos" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇨🇳", name: "Shanghainés honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/shanghai-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["torre-jinmao", "lao-zheng-xing", "ren-he-guan", "da-dong", "wuzhen"],
    1: ["tunel-turistico-del-bund", "haidilao"]
  },
  awards: {
  },

  /* Dietas: solo con fuente. Todavía no hay ninguna cargada. */
  diet: {
  },
  dietFull: [],

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte con al menos 6 meses de vigencia y una copia en el celular",
      "Revisar si tu pasaporte entra sin visa o si necesitás tramitarla",
      "Completar la tarjeta de llegada por internet en la web de inmigración de China",
      "Seguro de viaje con cobertura médica",
      "Instalar Alipay y WeChat y cargarles tu tarjeta",
      "Instalar DiDi, un mapa que funcione en China y un traductor",
      "Comprar una eSIM de viaje o activar el roaming",
      "Reservar con el pasaporte los museos y las atracciones que lo piden",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Comprar un chip o activar la eSIM en el aeropuerto",
      "Probar un pago chico con Alipay o WeChat",
      "Sacar algo de efectivo en billetes chicos",
      "Mirar la calidad del aire del día antes de salir"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Shanghái", icon: "🏙️", filter: { q: "clásico" }, cover: "el-bund-waitan" },
    { name: "Miradores y rascacielos", icon: "🔭", filter: { cat: "ver", sub: "Miradores y rascacielos" }, cover: "torre-de-shanghai" },
    { name: "Templos", icon: "🛕", filter: { cat: "ver", sub: "Templos e iglesias" }, cover: "templo-jing-an" },
    { name: "Museos", icon: "🏺", filter: { cat: "ver", sub: "Museos" }, cover: "museo-de-shanghai" },
    { name: "Jardines y parques", icon: "🌳", filter: { cat: "ver", sub: "Jardines y parques" }, cover: "jardin-yu-yuyuan" },
    { name: "Xiaolongbao", icon: "🥟", filter: { q: "xiaolongbao" }, cover: "nanxiang-steamed-bun-restaurant" },
    { name: "Cocina de Shanghái", icon: "🍲", filter: { cat: "comer", sub: "Cocina de Shanghái" }, cover: "lu-bo-lang" },
    { name: "Pueblos de agua", icon: "🛶", filter: { cat: "escapadas", sub: "Pueblos de agua" }, cover: "zhujiajiao" },
    { name: "Shanghái gratis", icon: "💸", filter: { prices: [0] }, cover: "pasarela-circular-de-lujiazui" },
    { name: "Terrazas con vista", icon: "🍸", filter: { cat: "noche", sub: "Bares con vista" }, cover: "bar-rouge" },
    { name: "Jazz y música", icon: "🎷", filter: { cat: "noche", sub: "Música en vivo y boliches" }, cover: "jz-club" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "acuario-oceanico-de-shanghai" },
    { name: "Excursiones de un día", icon: "🚄", filter: { cat: "escapadas" }, cover: "lago-del-oeste-hangzhou" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "El Bund y la Ciudad Vieja", barrios: ["El Bund y Nanjing Road", "Ciudad Vieja y Yuyuan", "Plaza del Pueblo"] },
    { name: "Concesión Francesa", barrios: ["Concesión Francesa", "Xintiandi y Tianzifang"] },
    { name: "Lujiazui y Pudong", barrios: ["Lujiazui", "Pudong y el este"] },
    { name: "Jing'an y el oeste", barrios: ["Jing'an", "Changning y Putuo"] },
    { name: "West Bund y Xujiahui", barrios: ["Xujiahui y West Bund"] },
    { name: "Hongkou", barrios: ["Hongkou"] }
  ],
  zonasDosDias: [["El Bund, la Ciudad Vieja y la Concesión Francesa", [0, 1]], ["Lujiazui y Jing'an", [2, 3]]],
  zonaChicos: 2,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "desayuno", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", discoteca: "boliche", fiesta: "boliche",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos", regalos: "recuerdos",
    vista: "mirador", vistas: "mirador", templo: "templo", templos: "templo", temple: "templo", iglesia: "iglesia",
    dumplings: "xiaolongbao", empanaditas: "xiaolongbao", fideos: "fideos", noodles: "fideos",
    hotpot: "hot pot", fondue: "hot pot", disney: "disney", acrobacias: "acrobacia", te: "té", tea: "té",
    panda: "pandas", pandas: "pandas", jardin: "jardín", jardines: "jardín"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1, 2], when: "Enero o febrero", icon: "🧧", name: "Año Nuevo chino", desc: "La fiesta más grande de China: faroles rojos y mucha gente viajando; algunos comercios cierran." },
    { m: [2, 3], when: "Febrero o marzo", icon: "🏮", name: "Fiesta de los Faroles", desc: "El final del Año Nuevo chino, con faroles en el jardín Yu y bolitas de arroz dulces." },
    { m: [3, 4], when: "Marzo y abril", icon: "🌸", name: "Flor de duraznero en Nanhui", desc: "En Pudong sur florecen los durazneros y hay una fiesta para verlos." },
    { m: [5], when: "Primeros días de mayo", icon: "🧳", name: "Feriado del Día del Trabajo", desc: "Varios días de feriado en todo el país: las atracciones se llenan y las entradas se agotan." },
    { m: [5, 6], when: "Mayo o junio", icon: "🐉", name: "Fiesta del Bote del Dragón", desc: "Se comen zongzi, bolitas de arroz envueltas en hojas." },
    { m: [9, 10], when: "Septiembre u octubre", icon: "🥮", name: "Fiesta del Medio Otoño", desc: "La fiesta de la luna llena: se regalan y se comen tortas de luna." },
    { m: [10], when: "1 al 7 de octubre", icon: "🇨🇳", name: "Semana Dorada", desc: "El feriado nacional más largo: el Bund y la calle Nanjing se llenan. Evitá esas fechas si podés." },
    { m: [10, 11], when: "Octubre y noviembre", icon: "🦀", name: "Temporada de cangrejo", desc: "El cangrejo de pelo llega a las mesas de Shanghái." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🥢", title: "Comer en China", items: [
      { t: "Cartas con fotos", d: "Muchos restaurantes tienen la carta con fotos o un código QR para pedir desde el celular: señalar está bien." },
      { t: "Para compartir", d: "Los platos se piden para el centro de la mesa. Con uno por persona y un arroz alcanza." },
      { t: "Picante", d: "Si no querés picante, decí \"bú yào là\" (sin picante)." },
      { t: "Sin propina", d: "No se deja propina. Se paga en la caja o escaneando el código de la mesa." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Ambulancia: 120. Las líneas de emergencia tienen intérpretes gratis." },
      { t: "Hospitales", d: "Los hospitales grandes tienen sectores internacionales con atención en inglés. En Info > Ayuda están en el mapa." },
      { t: "Farmacias", d: "Buscá el cartel 药店 (farmacia). Llevá los remedios que tomás con la receta y la caja original." },
      { t: "Seguro de viaje", d: "Muy recomendable: en los hospitales para extranjeros la atención es cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos. En China funciona con el roaming de tu país o una eSIM de viaje." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-shanghai.md). */
  photos: {
    "j-hotel-shanghai-tower": "1/12/Shanghai_Tower_view_2016_3.jpg",
    "luces-del-bund-de-noche": "e/e4/A_night_at_the_Bund_in_Shanghai.jpg",
    "el-bund-waitan": "e/e0/Promenade_du_Bund.jpg",
    "xintiandi": "!1/16/Xintiandi6.jpg",
    "torre-perla-oriental": "f/fc/Oriental_Pearl_Tower_2012.jpg",
    "1933-old-millfun": "0/0b/Shanghai_Municipal_Council_Abattoir.jpg",
    "jardin-botanico-de-shanghai": "7/72/Pinelinepenjing.JPG",
    "wuzhen": "7/7a/Bridge_in_Wuzhen_03.JPG",
    "xitang": "a/ad/Xitang_photo_by_Dror_Allon.jpg",
    "tongli": "!4/4f/Tongli-m.jpg",
    "fengjing": "5/5e/A_picture_from_China_every_day_075.jpg",
    "templo-lingyin-hangzhou": "7/76/Lingyin_si.JPG",
    "the-peninsula-shanghai": "2/28/The_Peninsula_Shanghai.JPG",
    "waldorf-astoria-shanghai-on-the-bund": "8/8d/上海總會.JPG",
    "show-de-acrobacia-del-shanghai-centre": "6/64/Shanghai_Centre_-_The_Portman_Ritz-Carlton,_Shanghai_in_202002.jpg",
    "happy-valley-shanghai": "1/15/Mega-Lite_-_Happy_Valley_Shanghai_1.jpg",
    "legoland-shanghai": "9/95/Legoland_Shanghai_Entrance_20260322.jpg",
    "calle-wukang": "3/39/Street_View_of_Wukang_Road.JPG",
    "pueblo-antiguo-de-qibao": "2/2e/Qibao_temple_13.jpg",
    "centro-financiero-mundial-de-shanghai": "d/d9/上海国际金融中心.jpg",
    "edificio-wukang": "a/aa/Wukang_Mansion_(20191114161507).jpg",
    "zhouzhuang": "e/e2/Zhouzhuang_2.jpg",
    "nanxun": "6/61/Nanxun_-_Ancient_water_town_-_0159.jpg",
    "calle-pingjiang-suzhou": "6/6c/Suzhou_Pingjiang_Road.jpg",
    "lago-del-oeste-hangzhou": "f/f8/2014.11.21.112047_Three_Pools_Mirroring_the_Moon_Xihu_Hangzhou.jpg",
    "plantaciones-de-te-longjing-hangzhou": "2/25/十八棵御茶.jpg",
    "jardin-guyi": "e/ef/Guyiyuan.JPG",
    "bazar-de-yuyuan": "a/a1/2024-Apr_Shanghai_Yu_Yuan_Garden_豫园_-_img_20.jpg",
    "costanera-de-lujiazui": "d/df/Pudong_Shanghai_November_2017_panorama.jpg",
    "circo-mundo-de-shanghai": "a/a5/Shanghai_Circus_World.jpg",
    "sendero-de-west-bund": "f/f9/West_Bund_Museum,_Shanghai,_Jun_2020.jpg",
    "hengdian-world-studios": "5/57/Hengdian_World_Studios_011.jpg",
    "estadio-de-tenis-de-qizhong": "5/5c/Qizhong_Stadium.jpg",
    "parque-changfeng": "b/b1/Changfeng_Park,_Shanghai.JPG",
    "parque-gucun": "c/c8/林水间.jpg",
    "ferry-del-rio-huangpu": "c/c2/Huangpu_River_Ferry_(25778030187).jpg",
    "metro-museum-de-shanghai": "0/08/Metro_Museum_in_Shanghai.jpeg",
    "calle-nanjing": "3/34/The_Line_2_Platform_of_East_Nanjing_Road_Station_in_Shanghai_2025.jpg",
    "tianzifang": "a/a6/Tianzifangbyday.jpg",
    "torre-de-shanghai": "e/ed/Shanghai_Tower_in_2015_(2).jpg",
    "museo-de-shanghai": "3/3e/Shanghai_Museum_exterior_1.jpg",
    "museo-de-historia-de-shanghai": "4/40/Shanghai_Art_Museum.jpg",
    "museo-de-arte-de-china": "5/55/China_Art_Museum,_Shanghai.jpg",
    "estacion-electrica-del-arte": "0/02/Nanshi_Power_Plant.JPG",
    "museo-long-west-bund": "6/6a/257-Long-Museum-1.jpg",
    "museo-de-ciencia-y-tecnologia-de-shanghai": "7/7b/Shanghai_-_Shanghai_Science_and_Technology_Museum_Exterior_Photo.jpg",
    "casa-de-sun-yat-sen": "2/21/Shanghai_Zhongshan_Guju.JPG",
    "templo-del-buda-de-jade": "1/14/2014.11.17.101441_Jade_Buddha_Temple_Shanghai.jpg",
    "templo-jing-an": "f/f6/2024-Apr_Jing-an_Temple_静安寺_Shanghai_04.jpg",
    "templo-del-dios-de-la-ciudad": "5/57/2024-Apr_Shanghai_City_God_Temple_上海城隍廟_-_img_01.jpg",
    "templo-longhua": "1/16/Longhua_Pagoda.JPG",
    "catedral-de-san-ignacio-de-xujiahui": "9/91/St._Ignatius_Cathedral,_Shanghai_2.jpg",
    "jardin-yu-yuyuan": "a/a1/2024-Apr_Shanghai_Yu_Yuan_Garden_豫园_-_img_20.jpg",
    "parque-del-pueblo": "d/d2/View_over_People's_Park_from_the_Shanghai_Urban_Planning_Exhibition_Center.jpg",
    "parque-fuxing": "6/6c/Fuxing_Park,_Shanghai.JPG",
    "parque-del-siglo": "4/4c/Century_Park_002.JPG",
    "parque-lu-xun": "c/c8/Lu_Xun_Mausoleum.JPG",
    "nanxiang-steamed-bun-restaurant": "5/52/Nanxiang_mantou_dian_by_Matt's_Life.jpg",
    "zhujiajiao": "e/ea/Zhujiajiao_canal_4.JPG",
    "jardin-del-administrador-humilde-suzhou": "3/3d/Flying_Rainbow_Bridge_(6399173931).jpg",
    "museo-de-suzhou": "9/9c/Suzhou_Museum_-_new_buildings.jpg",
    "colina-del-tigre-suzhou": "8/8c/2024-Apr_Suzhou_-_Tiger_Hill_Pagoda_虎丘塔_(Huqiu_Ta)_-_img_04.jpg",
    "humedales-de-xixi-hangzhou": "2/20/Xixi_Wetland_Park,_Hangzhou,_China.jpg",
    "sheshan": "6/67/She_Shan_Basilica_1.jpg",
    "radisson-blu-new-world": "9/9b/Shanghai,_China,_December_2015_-_007.JPG",
    "fairmont-peace-hotel": "e/ec/Sasson_House_The_Bund.JPG",
    "park-hotel": "d/d1/Shanghai_Park_Hotel_2007.jpg",
    "pacific-hotel": "c/cb/Pacific_Hotel_Shanghai.JPG",
    "broadway-mansions": "2/20/20112-Shanghai,_Broadway_Mansions.jpg",
    "ifc-mall": "1/16/Night_Shanghai_IFC.JPG",
    "plaza-66": "4/4e/Plaza_66_2008.jpg",
    "super-brand-mall": "a/a3/Super_Brand_Mall_Shanghai_20130617_IMG_1187_by_Emha.jpg",
    "iapm": "1/12/CNY_at_IAPM_Shanghai.jpg",
    "distrito-de-arte-m50": "0/0e/201703_M50_Creative_Park.jpg",
    "estadio-de-hongkou": "7/7d/上海虹口足球场全貌.jpg",
    "estadio-de-shanghai": "d/de/Shanghai_Stadium_2008.JPG",
    "estadio-pudong-de-futbol": "c/ca/Pudong_Football_Stadium_(1)-20230520.jpg",
    "circuito-internacional-de-shanghai": "c/cd/Shanghai_F1_Circui_01.jpg",
    "parque-zhongshan": "f/fd/Shanghai13.JPG",
    "parque-gongqing": "9/9c/The_lawn_on_Gongqing_Forest_Park.jpg",
    "gran-teatro-de-shanghai": "b/b4/Shanghai_Grand_Theatre_2013.jpg",
    "centro-de-arte-oriental": "b/b1/2011_Shanghai_Oriental_Art_Center1.JPG",
    "shanghai-disneyland": "b/b9/上海迪士尼乐园奇幻童话城堡正面.jpg",
    "disneytown": "4/42/Shanghai_Disney_Resort_Disney_Town.jpg",
    "acuario-oceanico-de-shanghai": "9/93/Shanghai_Ocean_Aquarium.jpg",
    "zoologico-de-shanghai": "4/4c/Shanghai_Zoo_ticket_office.JPG",
    "jinjiang-action-park": "e/e8/Shanghai_Ferris_Wheel_-_2007.JPG",
  },

  /* Estaciones por línea, de OpenStreetMap (11/12/2026). */
  stations: {
    "Línea 1": [["Bao'an Highway", 31.37062, 121.42642], ["Caobao Road", 31.17007, 121.43026], ["Changshu Road", 31.21519, 121.44647], ["Fujin Road", 31.39336, 121.42004], ["Gongfu Xincun", 31.35612, 121.42948], ["Gongkang Road", 31.32169, 121.44199], ["Hanzhong Road", 31.24375, 121.45371], ["Hengshan Road", 31.20646, 121.44191], ["Hulan Road", 31.34079, 121.43338], ["Jinjiang Park", 31.14410, 121.40948], ["Lianhua Road", 31.13288, 121.39825], ["North Zhongshan Road", 31.26149, 121.45443], ["Pengpu Xincun", 31.30750, 121.44390], ["People's Square", 31.23407, 121.47090], ["Shanghai Circus World", 31.28181, 121.44723], ["Shanghai Indoor Stadium", 31.18387, 121.43172], ["Shanghai Railway", 31.24911, 121.45121], ["Shanghai South Railway", 31.15660, 121.42548], ["Site of the First CPC National Congress·South Huangpi Road", 31.22496, 121.46933], ["South Shaanxi Road", 31.21892, 121.45525], ["Tonghe Xincun", 31.33243, 121.43707], ["Waihuanlu", 31.12281, 121.38836], ["Wenshui Road", 31.29450, 121.44556], ["West Youyi Road", 31.38225, 121.42346], ["Xinzha Road", 31.24054, 121.46364], ["Xinzhuang", 31.11236, 121.38029], ["Xujiahui", 31.19508, 121.43388], ["Yanchang Road", 31.27327, 121.45066]],
    "Línea 2": [["Beixinjing", 31.21846, 121.36910], ["Century Avenue", 31.23071, 121.52292], ["Century Park", 31.21202, 121.54650], ["Chuansha", 31.18878, 121.69368], ["East Huaxia Road", 31.19886, 121.67673], ["East Nanjing Road", 31.23915, 121.47922], ["Guanglan Road", 31.21314, 121.61688], ["Haitiansan Road", 31.17114, 121.79229], ["Hongqiao Airport Terminal 2", 31.19651, 121.32091], ["Hongqiao Railway", 31.19622, 121.31322], ["Jiangsu Road", 31.22146, 121.42701], ["Jing'an Temple", 31.22534, 121.44220], ["Jinke Road", 31.20642, 121.59783], ["Lingkong Road", 31.19485, 121.71950], ["Longyang Road", 31.20531, 121.55344], ["Loushanguan Road", 31.21313, 121.39919], ["Lujiazui", 31.24018, 121.49814], ["Middle Chuangxin Road", 31.21555, 121.66983], ["National Exhibiation and Convention Center", 31.19123, 121.29649], ["National Exhibition and Convention Center", 31.19112, 121.29659], ["Panxiang Road · Shanghai National Accounting Institute", 31.18355, 121.28172], ["People's Square", 31.23570, 121.46928], ["Pudong Airport Terminal 1&2", 31.15249, 121.80191], ["Shanghai Science and Technology Museum", 31.22191, 121.53868], ["Songhong Road", 31.22005, 121.35583], ["South Pudong Road", 31.23546, 121.51112], ["Tangzhen", 31.21640, 121.65186], ["Weining Road", 31.21685, 121.38268], ["West Nanjing Road", 31.23185, 121.45601], ["Yuandong Avenue", 31.20144, 121.75031], ["Zhangjiang Hi-Tech Park", 31.20401, 121.58335], ["Zhongshan Park", 31.21992, 121.41172]],
    "Línea 3": [["Baoshan Road", 31.25308, 121.47116], ["Baoyang Road", 31.39663, 121.47530], ["Caoxi Road", 31.17817, 121.43442], ["Caoyang Road", 31.24069, 121.41246], ["Chifeng Road", 31.28250, 121.47785], ["Dabaishu", 31.29073, 121.47859], ["Dongbaoxing Road", 31.26121, 121.47576], ["Hongkou Football Stadium", 31.27256, 121.47480], ["Hongqiao Road", 31.19868, 121.41639], ["Jiangwan Town", 31.30682, 121.48052], ["Jinshajiang Road", 31.23344, 121.40837], ["Longcao Road", 31.17071, 121.43996], ["North Jiangyang Road", 31.40960, 121.43594], ["Shanghai Railway", 31.25206, 121.45239], ["Shanghai South Railway", 31.15496, 121.42599], ["Shilong Road", 31.15962, 121.43789], ["Shuichan Road", 31.38273, 121.48401], ["Songbin Road", 31.37246, 121.48847], ["Songfa Road", 31.34663, 121.49561], ["South Changjiang Road", 31.33352, 121.48665], ["Tieli Road", 31.41011, 121.45763], ["West Yan'an Road", 31.21076, 121.41232], ["West Yingao Road", 31.32133, 121.48042], ["Yishan Road", 31.18795, 121.42299], ["Youyi Road", 31.40535, 121.47160], ["Zhanghuabang", 31.35942, 121.49443], ["Zhenping Road", 31.24781, 121.42451], ["Zhongshan Park", 31.21911, 121.41137], ["Zhongtan Road", 31.25634, 121.43563]],
    "Línea 4": [["Baoshan Road", 31.25378, 121.47248], ["Caoyang Road", 31.24150, 121.41371], ["Century Avenue", 31.23098, 121.52275], ["Dalian Road", 31.25947, 121.50894], ["Damuqiao Road", 31.19605, 121.45908], ["Dong'an Road", 31.19260, 121.45017], ["Hailun Road", 31.26090, 121.48535], ["Hongqiao Road", 31.19999, 121.41593], ["Jinshajiang Road", 31.23471, 121.40887], ["Lancun Road", 31.21398, 121.52386], ["Linping Road", 31.26288, 121.49626], ["Luban Road", 31.20113, 121.47064], ["Nanpu Bridge", 31.21044, 121.49508], ["Pudong Avenue", 31.24147, 121.51513], ["Shanghai Indoor Stadium", 31.18477, 121.43289], ["Shanghai Railway", 31.25130, 121.45400], ["Shanghai Stadium", 31.18741, 121.43910], ["South Xizang Road", 31.20351, 121.48460], ["Tangqiao", 31.21196, 121.51433], ["West Yan'an Road", 31.21207, 121.41255], ["Xiangcheng Road", 31.22436, 121.52787], ["Yangshupu Road", 31.25362, 121.51276], ["Yishan Road", 31.18910, 121.42253], ["Zhenping Road", 31.24862, 121.42580], ["Zhongshan Park", 31.22053, 121.41083], ["Zhongtan Road", 31.25654, 121.43720]],
    "Línea 6": [["Beiyangjing Road", 31.24115, 121.54781], ["Boxing Road", 31.26613, 121.58267], ["Century Avenue", 31.23071, 121.52272], ["Deping Road", 31.24770, 121.56027], ["Dongjing Road", 31.29319, 121.58467], ["Dongming Road", 31.17480, 121.50660], ["Gangcheng Road", 31.35514, 121.56999], ["Gaoqing Road", 31.16150, 121.51132], ["Hangjin Road", 31.33782, 121.58964], ["Jinqiao Road", 31.25931, 121.57761], ["Jufeng Road", 31.28313, 121.58432], ["Lancun Road", 31.21413, 121.52371], ["Linyi Xincun", 31.19579, 121.51317], ["Minsheng Road", 31.23829, 121.54027], ["North Waigaoqiao Free Trade Zone", 31.35028, 121.58260], ["Oriental Sports Center", 31.15537, 121.47604], ["Pudian Road", 31.22269, 121.52446], ["Shanghai Children's Medical Center", 31.20614, 121.51957], ["Shangnan Road", 31.15118, 121.50200], ["South Lingyan Road", 31.15075, 121.49081], ["South Waigaoqiao Free Trade Zone", 31.32409, 121.59758], ["West Gaoke Road", 31.18756, 121.50565], ["West Huaxia Road", 31.15197, 121.51032], ["Wulian Road", 31.27448, 121.58380], ["Wuzhou Avenue", 31.30507, 121.58515], ["Yuanshen Sports Centre", 31.23502, 121.52990], ["Yunshan Road", 31.25210, 121.56779], ["Zhouhai Road", 31.31476, 121.58523]],
    "Línea 7": [["Changping Road", 31.23501, 121.43847], ["Changqing Road", 31.17715, 121.48241], ["Changshou Road", 31.24181, 121.43366], ["Changshu Road", 31.21476, 121.44477], ["Changzhong Road", 31.30505, 121.40863], ["Dachang Town", 31.29490, 121.41176], ["Dahuasan Road", 31.27562, 121.41837], ["Dong'an Road", 31.19254, 121.45040], ["Fanghua Road", 31.19570, 121.54556], ["Gucun Park", 31.34564, 121.36899], ["Houtan", 31.17393, 121.46948], ["Huamu Road", 31.21378, 121.55850], ["Jing'an Temple", 31.22521, 121.44381], ["Jinxiu Road", 31.18975, 121.53644], ["Lan'gao Road", 31.25726, 121.41725], ["Liuhang", 31.35928, 121.35820], ["Longyang Road", 31.20559, 121.55363], ["Luonan Xincun", 31.38995, 121.35297], ["Meilan Lake", 31.40323, 121.34586], ["Middle Longhua Road", 31.18566, 121.45277], ["Nanchen Road", 31.32357, 121.39423], ["Panguang Road", 31.36545, 121.35183], ["Qihua Road", 31.32355, 121.36906], ["Shangda Road", 31.31638, 121.40408], ["Shanghai University", 31.32247, 121.38466], ["South Yanggao Road", 31.18959, 121.52079], ["West Gaoke Road", 31.18790, 121.50600], ["Xincun Road", 31.26570, 121.41795], ["Xingzhi Road", 31.28525, 121.41754], ["Yaohua Road", 31.18065, 121.49069], ["Yuntai Road", 31.18464, 121.49635], ["Zhaojiabang Road", 31.20114, 121.44583], ["Zhenping Road", 31.24837, 121.42719]],
    "Línea 8": [["Anshan Xincun", 31.27522, 121.50517], ["Chengshan Road", 31.17276, 121.49181], ["China Art Museum", 31.18710, 121.48942], ["Dashijie", 31.22916, 121.47496], ["Hongkou Football Stadium", 31.27184, 121.47472], ["Huangxing Park", 31.29787, 121.52885], ["Huangxing Road", 31.28094, 121.52410], ["Jiangpu Road", 31.27697, 121.51420], ["Jiangyue Road", 31.08634, 121.50428], ["Laoximen", 31.22082, 121.47848], ["Lianhang Road", 31.07567, 121.50628], ["Lingzhao Xincun", 31.14326, 121.48487], ["Luheng Road", 31.12022, 121.49385], ["Lujiabang Road", 31.21392, 121.48147], ["Middle Yanji Road", 31.29073, 121.53065], ["Nenjiang Road", 31.31676, 121.52757], ["North Xizang Road", 31.26555, 121.46460], ["Oriental Sports Center", 31.15537, 121.47591], ["People's Square", 31.23416, 121.47114], ["Pujiang Town", 31.09863, 121.50196], ["Qufu Road", 31.24420, 121.46699], ["Quyang Road", 31.27851, 121.48579], ["Shendu Highway", 31.06346, 121.50798], ["Shiguang Road", 31.32479, 121.52766], ["Siping Road", 31.27682, 121.49711], ["South Xizang Road", 31.20373, 121.48515], ["Xiangyin Road", 31.30711, 121.52761], ["Yangsi", 31.16300, 121.48904], ["Yaohua Road", 31.18056, 121.49021], ["Zhongxing Road", 31.25510, 121.46437]],
    "Línea 9": [["Caohejing Hi-Tech Park", 31.17245, 121.39328], ["Caolu", 31.27326, 121.67853], ["Century Avenue", 31.23062, 121.52260], ["Dapuqiao", 31.20822, 121.46401], ["Dongjing", 31.08709, 121.22611], ["Fangdian Road", 31.23438, 121.55443], ["Guilin Road", 31.17676, 121.41416], ["Gutang Road", 31.26824, 121.65228], ["Hechuan Road", 31.16838, 121.38015], ["Jiashan Road", 31.20461, 121.45638], ["Jinhai Road", 31.26641, 121.63512], ["Jinqiao", 31.26310, 121.60723], ["Jiuting", 31.13932, 121.31505], ["Lantian Road", 31.24320, 121.57365], ["Lujiabang Road", 31.21379, 121.48115], ["Madang Road", 31.21126, 121.47203], ["Middle Yanggao Road", 31.22939, 121.54378], ["Minlei Road", 31.27043, 121.66381], ["Qibao", 31.15739, 121.34519], ["Shangcheng Road", 31.23231, 121.51186], ["Shanghai Songjiang Railway", 30.98644, 121.22662], ["Sheshan", 31.10680, 121.22534], ["Sijing", 31.12044, 121.25656], ["Songjiang Sports Center", 31.01799, 121.22628], ["Songjiang University Town", 31.05677, 121.22822], ["Songjiang Xincheng", 31.03221, 121.22630], ["Taierzhuang Road", 31.25466, 121.59295], ["Xiaonanmen", 31.21901, 121.49409], ["Xingzhong Road", 31.15994, 121.36407], ["Xujiahui", 31.19747, 121.43237], ["Yishan Road", 31.18623, 121.42276], ["Zhaojiabang Road", 31.20136, 121.44588], ["Zhongchun Road", 31.15132, 121.33334], ["Zuibaichi Park", 31.00284, 121.22453]],
    "Línea 10": [["East Nanjing Road", 31.24026, 121.48018], ["East Yingao Road", 31.32380, 121.50246], ["Gangcheng Road", 31.35538, 121.57142], ["Gaoqiao", 31.35477, 121.55941], ["Guofan Road", 31.34214, 121.50907], ["Guoquan Road", 31.29125, 121.50562], ["Hailun Road", 31.26113, 121.48435], ["Hangzhong Road", 31.16713, 121.34916], ["Hongqiao Airport Terminal 1", 31.19330, 121.34334], ["Hongqiao Airport Terminal 2", 31.19610, 121.32250], ["Hongqiao Railway", 31.19583, 121.31432], ["Hongqiao Road", 31.19855, 121.41751], ["Jiangwan Stadium", 31.30506, 121.51000], ["Jiao Tong University", 31.20402, 121.43048], ["Jilong Road", 31.35319, 121.58661], ["Laoximen", 31.22091, 121.47902], ["Longbai Xincun", 31.17932, 121.36596], ["Longxi Road", 31.19641, 121.37586], ["North Sichuan Road", 31.25370, 121.47949], ["Sanmen Road", 31.31531, 121.50395], ["Shanghai Library", 31.20993, 121.43981], ["Shanghai Zoo", 31.19208, 121.36341], ["Shuangjiang Road", 31.35552, 121.53579], ["Shuicheng Road", 31.20122, 121.38762], ["Siping Road", 31.27684, 121.49701], ["Site of the First CPC National Congress·Xintiandi", 31.21808, 121.46995], ["Songyuan Road", 31.19832, 121.40790], ["South Shaanxi Road", 31.21680, 121.45404], ["Tiantong Road", 31.24576, 121.47783], ["Tongji University", 31.28441, 121.50209], ["West Gaoqiao", 31.35359, 121.54565], ["Wujiaochang", 31.29973, 121.51009], ["Xinjiangwancheng", 31.33078, 121.50238], ["Yili Road", 31.20109, 121.39801], ["Youdian Xincun", 31.27040, 121.48983], ["Yuyuan Garden", 31.22992, 121.48290], ["Ziteng Road", 31.17180, 121.36112]],
    "Línea 11": [["Anting", 31.29043, 121.15677], ["Baiyin Road", 31.34778, 121.24059], ["Caoyang Road", 31.24032, 121.41223], ["Chenxiang Highway", 31.30897, 121.30188], ["Disney Resort", 31.14317, 121.66309], ["East Changji Road", 31.29512, 121.19531], ["East Sanlin", 31.14867, 121.51887], ["Fengqiao Road", 31.24436, 121.40574], ["Guangming Road", 31.29829, 121.11191], ["Huaqiao", 31.30068, 121.09894], ["Jiading Xincheng", 31.33264, 121.24956], ["Jiangsu Road", 31.22155, 121.42628], ["Jiao Tong University", 31.20413, 121.43070], ["Kangheng Road", 31.15646, 121.54929], ["Kangxin Highway", 31.13271, 121.61293], ["Liziyuan", 31.27089, 121.38536], ["Longde Road", 31.23242, 121.41899], ["Longhua", 31.17487, 121.44869], ["Longyao Road", 31.16151, 121.45520], ["Luoshan Road", 31.15606, 121.58888], ["Malu", 31.32142, 121.27169], ["Nanxiang", 31.29906, 121.31797], ["North Jiading", 31.39389, 121.23369], ["Oriental Sports Center", 31.15557, 121.47599], ["Pusan Road", 31.15322, 121.53505], ["Qilianshan Road", 31.27346, 121.37223], ["Sanlin", 31.14542, 121.50792], ["Shanghai Automobile City", 31.28747, 121.17557], ["Shanghai Circuit", 31.33388, 121.22166], ["Shanghai Swimming Center", 31.18130, 121.43678], ["Shanghai West Railway", 31.26468, 121.39581], ["Taopu Xincun", 31.28351, 121.34508], ["West Jiading", 31.37964, 121.22342], ["Wuwei Road", 31.27892, 121.35973], ["Xiuyan Road", 31.14097, 121.59399], ["Xujiahui", 31.19632, 121.43140], ["Yunjin Road", 31.16950, 121.45390], ["Yuqiao", 31.16058, 121.56742], ["Zhaofeng Road", 31.29111, 121.14495], ["Zhenru", 31.25272, 121.40268]],
    "Línea 12": [["Aiguo Road", 31.28196, 121.54829], ["Caobao Road", 31.17043, 121.42908], ["Dalian Road", 31.25994, 121.50858], ["Damuqiao Road", 31.19606, 121.45918], ["Donglan Road", 31.15771, 121.38717], ["Donglu Road", 31.28466, 121.57465], ["Fuxing Island", 31.28300, 121.55697], ["Gudai Road", 31.14296, 121.38753], ["Guilin Park", 31.16898, 121.41496], ["Hanzhong Road", 31.24260, 121.45441], ["Hongcao Road", 31.16624, 121.40611], ["Hongmei Road", 31.16224, 121.39270], ["Hongxin Road", 31.13955, 121.37583], ["International Cruise Terminal", 31.25212, 121.49398], ["Jiangpu Park", 31.26653, 121.51934], ["Jiashan Road", 31.20429, 121.45642], ["Jinhai Road", 31.26520, 121.63438], ["Jinjing Road", 31.28185, 121.61079], ["Jufeng Road", 31.28228, 121.58514], ["Longcao Road", 31.17204, 121.43896], ["Longchang Road", 31.27761, 121.54073], ["Longhua", 31.17664, 121.44820], ["Middle Longhua Road", 31.18653, 121.45186], ["Ningguo Road", 31.27066, 121.52832], ["North Yanggao Road", 31.28219, 121.59871], ["Qixin Road", 31.13371, 121.35857], ["Qufu Road", 31.24439, 121.46726], ["Shenjiang Road", 31.28229, 121.62261], ["South Shaanxi Road", 31.21779, 121.45472], ["Tiantong Road", 31.24576, 121.47797], ["Tilanqiao", 31.25535, 121.50229], ["West Nanjing Road", 31.22944, 121.45482]],
    "Línea 13": [["Beicai", 31.18216, 121.54724], ["Changqing Road", 31.17625, 121.48383], ["Changshou Road", 31.24257, 121.43358], ["Chenchun Road", 31.17733, 121.55380], ["Chengshan Road", 31.17348, 121.49264], ["Daduhe Road", 31.23366, 121.38962], ["Dongming Road", 31.17480, 121.50703], ["Fengzhuang", 31.24430, 121.35072], ["Hanzhong Road", 31.24258, 121.45430], ["Huapeng Road", 31.17829, 121.52189], ["Jiangning Road", 31.24616, 121.43984], ["Jinshajiang Road", 31.23315, 121.40722], ["Jinyun Road", 31.24291, 121.31662], ["Lianxi Road", 31.17115, 121.56187], ["Longde Road", 31.23230, 121.41889], ["Madang Road", 31.21168, 121.47178], ["Middle Huaihai Road", 31.22186, 121.45986], ["Middle Huaxia Road", 31.17671, 121.57670], ["Shanghai Natural History Museum", 31.23826, 121.45787], ["Shibo Avenue", 31.18466, 121.47992], ["Site of the First CPC National Congress·Xintiandi", 31.21795, 121.46984], ["South Qilianshan Road", 31.23951, 121.36271], ["West Jinshajiang Road", 31.24309, 121.33066], ["West Nanjing Road", 31.23047, 121.45798], ["World Expo Museum", 31.19925, 121.47713], ["Wuning Road", 31.23635, 121.42606], ["Xianan Road", 31.18140, 121.53573], ["Xuelin Road", 31.18533, 121.60964], ["Zhangjiang Road", 31.19139, 121.62520], ["Zhenbei Road", 31.23406, 121.37756], ["Zhongke Road", 31.18103, 121.59691]],
    "Línea 14": [["Caoyang Road", 31.24170, 121.41707], ["Changyi Road", 31.24610, 121.53577], ["Dashijie", 31.22868, 121.47516], ["Dingbian Road", 31.25833, 121.35771], ["Huangyang Road", 31.23603, 121.58626], ["Jiayi Road", 31.26134, 121.34075], ["Jing'an Temple", 31.22377, 121.44084], ["Jinyue Road", 31.24437, 121.62475], ["Lantian Road", 31.24298, 121.57395], ["Lexiu Road", 31.26735, 121.30926], ["Lintao Road", 31.26507, 121.32635], ["Longju Road", 31.25952, 121.55466], ["Lujiazui", 31.23696, 121.49788], ["Pudong Avenue", 31.24250, 121.51495], ["Pudong Football Stadium", 31.24376, 121.61073], ["Site of the First CPC National Congress·South Huangpi Road", 31.22570, 121.46794], ["South Pudong Road", 31.24074, 121.50826], ["Tongchuan Road", 31.25264, 121.39229], ["Wuding Road", 31.22894, 121.43183], ["Wuning Road", 31.23481, 121.42655], ["Xiepu Road", 31.25269, 121.54699], ["Yuanshen Road", 31.24342, 121.52649], ["Yunshan Road", 31.25326, 121.56695], ["Yunshun Road", 31.23934, 121.59642], ["Yuyuan Garden", 31.23151, 121.48422], ["Zhenguang Road", 31.25510, 121.37972], ["Zhenru", 31.25253, 121.40190], ["Zhenxin Xincun", 31.25730, 121.36746], ["Zhongning Road", 31.24697, 121.41005]]
  }
};
