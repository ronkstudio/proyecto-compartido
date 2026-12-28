/* Datos complementarios de Bangkok (tarjeta #258): sellos del pasaporte, niveles de recomendación, dietas, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.bangkok = {
  tz: "Asia/Bangkok",

  /* Pasaporte de Bangkok: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🛕", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "templos", icon: "🙏", name: "Peregrino", desc: "4 templos", n: 4, tag: ["templo"] },
    { id: "callejera", icon: "🍜", name: "Comida de la calle", desc: "3 puestos de comida callejera", n: 3, sub: "Comida callejera" },
    { id: "chinatown", icon: "🦐", name: "Noche en Yaowarat", desc: "2 casas de mariscos de Chinatown", n: 2, sub: "Mariscos de Chinatown" },
    { id: "rio", icon: "🛶", name: "Sobre el agua", desc: "Un paseo en barco", n: 1, sub: "En barco" },
    { id: "mercados", icon: "🧺", name: "Regateador", desc: "3 mercados", n: 3, tag: ["mercado"] },
    { id: "alturas", icon: "🌃", name: "En las alturas", desc: "Una terraza en un rascacielos", n: 1, sub: "Terrazas en las alturas" },
    { id: "muaythai", icon: "🥊", name: "Ring de muay thai", desc: "Una pelea o una clase de muay thai", n: 1, sub: "Muay thai" },
    { id: "masaje", icon: "💆", name: "Bien relajado", desc: "Un masaje tailandés", n: 1, sub: "Masajes y spa" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇹🇭", name: "Bangkokiano honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/bangkok-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["wat-benchamabophit", "wat-traimit", "wat-ratchanatdaram", "museo-nacional-de-bangkok", "talat-noi", "krua-apsorn",
      "thipsamai", "bamboo-bar", "saxophone-pub", "mercado-de-flores-pak-khlong-talat", "paseo-por-los-canales-de-thonburi", "co-van-kessel"],
    1: ["calle-rambuttri", "mercado-nocturno-de-patpong", "mbk-center", "mercado-de-pratunam", "safari-world", "dream-world"]
  },
  awards: {},

  /* Dietas. Solo con fuente: OpenStreetMap (diet:vegan=only), consultado el 1/12/2026. Detalle en docs/fuentes-bangkok.md. */
  diet: {
    "may-veggie-home": ["vegano", "vegetariano"], "goodsouls-kitchen": ["vegano", "vegetariano"], "the-vegan-table": ["vegano", "vegetariano"],
    "kem-kon": ["vegano", "vegetariano"], "so-vegan": ["vegano", "vegetariano"]
  },
  dietFull: ["may-veggie-home", "goodsouls-kitchen", "the-vegan-table", "kem-kon", "so-vegan"],

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte con al menos 6 meses de vigencia y una copia en el celular",
      "Revisar cuántos días podés quedarte sin visa con tu pasaporte",
      "Completar la tarjeta de llegada digital (TDAC) en los tres días antes de llegar",
      "Seguro de viaje con cobertura médica",
      "Instalar Grab y un traductor",
      "Comprar una eSIM de viaje o activar el roaming",
      "Llevar ropa liviana que tape hombros y rodillas, para los templos",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Comprar un chip para turistas en el aeropuerto, si no tenés eSIM",
      "Sacar algo de efectivo en billetes chicos",
      "Comprar la tarjeta Rabbit para el tren aéreo, si vas a usarlo mucho",
      "Mirar la calidad del aire del día antes de salir"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Bangkok", icon: "🛕", filter: { q: "clásico" }, cover: "gran-palacio-y-wat-phra-kaew" },
    { name: "Templos", icon: "🙏", filter: { q: "templo" }, cover: "wat-pho" },
    { name: "Museos", icon: "🏺", filter: { cat: "ver", sub: "Museo" }, cover: "museo-nacional-de-bangkok" },
    { name: "Comida callejera", icon: "🍜", filter: { cat: "comer", sub: "Comida callejera" }, cover: "thipsamai" },
    { name: "Chinatown", icon: "🏮", filter: { barrio: "Chinatown y Talat Noi" }, cover: "calle-yaowarat" },
    { name: "Mercados", icon: "🧺", filter: { q: "mercado" }, cover: "mercado-de-chatuchak" },
    { name: "Por el río", icon: "🛶", filter: { q: "río" }, cover: "wat-arun" },
    { name: "Terrazas en las alturas", icon: "🌃", filter: { cat: "noche", sub: "Terrazas en las alturas" }, cover: "sky-bar" },
    { name: "Alta cocina", icon: "🍽️", filter: { cat: "comer", sub: "Alta cocina" }, cover: "le-normandie" },
    { name: "Bangkok gratis", icon: "💸", filter: { prices: [0] }, cover: "parque-lumphini" },
    { name: "Miradores", icon: "🔭", filter: { q: "mirador" }, cover: "king-power-mahanakhon" },
    { name: "Masajes", icon: "💆", filter: { q: "masaje" }, cover: "escuela-de-masaje-de-wat-pho" },
    { name: "Muay thai", icon: "🥊", filter: { q: "muay thai" }, cover: "estadio-rajadamnern" },
    { name: "Joyas menos conocidas", icon: "💎", filter: { q: "joya oculta" }, cover: "wat-ratchanatdaram" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "museum-siam" },
    { name: "Días de lluvia", icon: "🌧️", filter: { q: "lluvia" }, cover: "centro-de-arte-y-cultura-de-bangkok" },
    { name: "Excursiones de un día", icon: "🏛️", filter: { cat: "escapadas" }, cover: "ayutthaya" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Rattanakosin y Banglamphu", barrios: ["Rattanakosin", "Banglamphu y Khao San"] },
    { name: "Chinatown y el río", barrios: ["Chinatown y Talat Noi", "Thonburi y la otra orilla", "Bang Rak y el río"] },
    { name: "Siam y Ratchaprasong", barrios: ["Siam", "Ratchaprasong"] },
    { name: "Silom y Sathorn", barrios: ["Silom y Sathorn"] },
    { name: "Sukhumvit, Thong Lo y Ekkamai", barrios: ["Sukhumvit", "Thong Lo y Ekkamai"] },
    { name: "Chatuchak, Ari y Dusit", barrios: ["Chatuchak y Ari", "Dusit"] }
  ],
  zonasDosDias: [["Rattanakosin y Banglamphu", [0]], ["Chinatown, el río y Siam", [1, 2]]],
  zonaChicos: 2,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "desayuno", brunch: "café", merienda: "café", cafeteria: "café", vegano: "vegetariano",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", rooftop: "mirador", terraza: "mirador", boliche: "boliche", discoteca: "boliche", fiesta: "fiesta",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos", regalos: "regalos",
    lluvia: "lluvia", llueve: "lluvia", techo: "lluvia", vista: "mirador", vistas: "mirador", guia: "tours", guias: "tours", visita: "tours",
    templo: "templo", templos: "templo", temple: "templo", wat: "templo", buda: "templo", budista: "templo", iglesia: "iglesia",
    callejera: "al paso", "street food": "al paso", puestos: "al paso", padthai: "pad thai", "pad thai": "pad thai", fideos: "fideos", noodles: "fideos",
    curry: "tradicional", mango: "dulce", mariscos: "mariscos", seafood: "mariscos", rio: "río", river: "río", barco: "barco", lancha: "barco",
    canal: "canales", canales: "canales", khlong: "canales", flotante: "mercado", market: "mercado", feria: "mercado",
    masaje: "masaje", massage: "masaje", spa: "masaje", muaythai: "muay thai", boxeo: "muay thai", "boxeo tailandes": "muay thai",
    palacio: "palacio", palacios: "palacio", rey: "palacio", seda: "compras", jazz: "jazz", cabaret: "cabaret", khon: "teatro"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1, 2], when: "Enero o febrero", icon: "🧧", name: "Año Nuevo chino", desc: "Chinatown se llena de faroles rojos, dragones, petardos y puestos de comida en la calle Yaowarat." },
    { m: [2, 3], when: "Febrero o marzo", icon: "🪁", name: "Temporada de barriletes", desc: "Con el viento de la estación seca, se remontan barriletes en los parques y en la explanada de Sanam Luang." },
    { m: [4], when: "Mediados de abril", icon: "💦", name: "Songkran", desc: "El año nuevo tailandés: tres días de guerra de agua en la calle, sobre todo en Khao San y Silom. Llevá el celular en una bolsa estanca." },
    { m: [5, 6], when: "Mayo o junio", icon: "🪷", name: "Visakha Bucha", desc: "El día más sagrado del budismo: procesiones con velas alrededor de los templos. No se vende alcohol ese día." },
    { m: [7], when: "Julio", icon: "🕯️", name: "Comienzo de la cuaresma budista", desc: "Los templos reciben velas gigantes y empieza el retiro de los monjes durante la época de lluvias. No se vende alcohol ese día." },
    { m: [9, 10], when: "Septiembre u octubre", icon: "🥬", name: "Festival vegetariano", desc: "Nueve días de comida vegetariana en Chinatown, con banderines amarillos en cada puesto que se suma." },
    { m: [11], when: "Noviembre", icon: "🏮", name: "Loy Krathong", desc: "La noche de luna llena se ponen en el río y en los lagos de los parques canastitas de hojas con velas y flores." },
    { m: [11], when: "Noviembre", icon: "🎡", name: "Feria del Monte Dorado", desc: "Una feria tradicional con luces, comida y juegos alrededor del templo." },
    { m: [12], when: "Diciembre", icon: "🎆", name: "Fin de año", desc: "Fuegos artificiales sobre el río frente a ICONSIAM y en la plaza de CentralWorld." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🍜", title: "Comer en Tailandia", items: [
      { t: "Picante", d: "Mucha comida tailandesa pica bastante. Si no querés picante, decí \"mai phet\" (sin picante)." },
      { t: "Cuchara y tenedor", d: "Se come con cuchara en la mano derecha y el tenedor para empujar la comida. Los palitos son solo para los fideos." },
      { t: "Para compartir", d: "Los platos se piden para el centro de la mesa, con arroz para cada uno." },
      { t: "Comida callejera", d: "Elegí los puestos con mucha gente y comida recién hecha. Es parte de la experiencia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Ambulancia y emergencias médicas: 1669. Policía turística: 1155." },
      { t: "Hospitales", d: "Los hospitales privados grandes atienden en inglés y son muy buenos, pero caros. En Info > Ayuda están en el mapa." },
      { t: "Farmacias", d: "Hay farmacias en todos lados, también dentro de los shoppings. Llevá los remedios que tomás con la receta y la caja original." },
      { t: "Mosquitos", d: "Usá repelente, sobre todo al atardecer y en la época de lluvias." },
      { t: "Seguro de viaje", d: "Muy recomendable: la atención en los hospitales privados es cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-bangkok.md). */
  photos: {
    "estacion-hua-lamphong": "e/eb/Gare_Hua_Lamphong.jpg",
    "jay-fai": "2/22/Jay_Fai,_bangkok_20180406.jpg",
    "chakrabongse-villas": "3/3a/ทางเข้าวังจักรพงษ์_(บ้านจักรพงษ์)_Chakrabongse_Villas_entrance_&_River_Books_Shop.jpg",
    "novotel-bangkok-on-siam-square": "7/70/Novotel_Bangkok_on_Siam_Square.jpg",
    "mercado-de-pratunam": "!b/ba/Pratunam_market_day.jpg",
    "central-embassy": "6/64/Dec_2021_-_Central_Embassy.jpg",
    "gaysorn-village": "0/00/Gaysorn_Plaza_(I).jpg",
    "emporium": "e/e8/Emporium_bangkok.jpg",
    "platinum-fashion-mall": "1/1d/Platinum_Fashion_Mall.jpg",
    "terminal-21": "1/1b/Terminal_21.JPG",
    "emquartier": "1/17/Emquartier_1-4-2015.JPG",
    "sea-life-bangkok-ocean-world": "0/07/Siam_Ocean_World.JPG",
    "dream-world": "!9/9c/Dream_World,_Thailand.jpg",
    "casa-kamthieng": "0/03/Kamthieng.jpg",
    "calle-phra-athit": "1/12/Peeping_into_a_Prince's_Palace_-_panoramio.jpg",
    "calle-song-wat": "e/e3/ตึกแขกถนนทรงวาด_2.jpg",
    "the-oriental-spa": "6/6c/MO_Bangkok_exterior.jpg",
    "thipsamai": "6/64/Pad_Thai_Thipsamai_at_Pratu_Phi_(2019)_03.jpg",
    "octave": "6/61/Bangkok_City_as_viewed_from_Octave_Rooftop_Bar_and_Lounge.jpg",
    "vertigo": "c/c1/Lascar_Bangkok_at_night_from_Moon_Bar_at_Vertigo_(4509100955).jpg",
    "asiatique": "f/f8/Asiatique_the_Riverfront_-_panoramio_(1).jpg",
    "calypso-cabaret": "b/bf/Asiatique_The_Riverfront_-_Calypso_Show01.jpg",
    "estadio-lumpinee": "!4/45/Stamp_Fairtex_-_Lumpinee_Jan_2023.jpg",
    "talat-noi": "6/65/Sunset_View_of_Chao_Phraya_River_from_Talat_Noi,_Bangkok,_Thailand.jpg",
    "antigua-aduana": "7/70/Old_Customs_House,_Bang_Rak.jpg",
    "ayutthaya": "5/5d/01-วัดพระราม.jpg",
    "calle-khao-san": "b/b0/Kohsan_Road_Bangkok.JPG",
    "calle-rambuttri": "f/f9/Rambutri_Lukas_Bergstrom.jpg",
    "calle-yaowarat": "6/64/Yaowarat_at_night_(32455695783).jpg",
    "casa-de-jim-thompson": "c/c0/Main_House_of_Jim_Thompson_photo_Don_Ramey_Logan.jpg",
    "cascadas-de-erawan": "8/87/Erawan_waterfall.JPG",
    "centralworld": "9/9b/CentralWorld-2015.jpg",
    "centro-cultural-de-tailandia": "7/7e/Thailand_Cultural_Centre_1.JPG",
    "centro-de-arte-y-cultura-de-bangkok": "!7/76/Bangkok_Art_and_Culture_Centre_building.jpg",
    "ciudad-antigua-muang-boran": "!1/1a/Ancient-City-1.jpg",
    "columpio-gigante-y-wat-suthat": "!d/d2/Wat_Suthat_Giant_Swing.jpg",
    "estadio-nacional-suphachalasai": "d/dd/Hotel_Holiday_Inn_Bangkok_Siam_6.jpg",
    "estadio-pat-port-fc": "7/79/Thai_Port_Stadium.jpg",
    "estadio-rajadamnern": "6/6c/RajInfront.jpg",
    "estadio-rajamangala": "3/32/Rajamangala_Stadium_in_Bangkok.jpg",
    "gran-palacio-y-wat-phra-kaew": "e/e8/วัดพระศรีรัตนศาสดาราม_วัดพระแก้ว_กรุงเทพมหานคร_-_Wat_Phra_Kaew,_Temple_of_Emerald_Buddha,_Bangkok,_Thailand.jpg",
    "granja-de-serpientes-de-la-cruz-roja": "2/2e/Queen_Saovabha_Memorial_Institute_main_building.jpg",
    "iconsiam": "3/33/Iconsiam_at_Night.jpg",
    "iglesia-de-la-asuncion": "1/1f/Assumption_Cathedral_Bangkok_2023-10_อาสนวิหารอัสสัมชัญ.jpg",
    "iglesia-de-santa-cruz": "3/30/Tampak_Depan_Gereja_Santa_Cruz_Kudi_Chin_(2026)_02.jpg",
    "kanchanaburi-y-el-puente-sobre-el-rio-kwai": "a/a2/Bridge_of_the_River_Kwai.JPG",
    "king-power-mahanakhon": "2/29/Bangkok_-_King_Power_Mahanakhon_คิง_เพาเวอร์_มหานคร_2021_May.jpg",
    "ko-kret": "b/b2/Kho-kret-Thailand.JPG",
    "ko-samet": "5/53/Beach_Sea_Breeze_Koh_Samet.jpg",
    "mandarin-oriental": "6/6c/MO_Bangkok_exterior.jpg",
    "mbk-center": "1/19/MBK_Bangkok_1.jpg",
    "mercado-de-chatuchak": "e/e9/Рынок_Чатучак_(20250329152435).jpg",
    "mercado-de-flores-pak-khlong-talat": "f/f9/Pakklongtalad.JPG",
    "mercado-de-khlong-toei": "c/cc/Klong_Toey_Market_Bangkok.jpg",
    "mercado-de-sam-yan": "1/1d/ตลาดสามย่าน.jpg",
    "mercado-de-wang-lang": "7/7c/Rear_Palace_Sushi_-_2017-02-25_(001).jpg",
    "mercado-del-tren-de-maeklong": "7/78/Talad_Rom_Hoop_(I).jpg",
    "mercado-flotante-de-amphawa": "!0/01/Amphawa_Market.jpg",
    "mercado-flotante-de-damnoen-saduak": "!d/d8/Ratchaburi_Damnoen_Saduak_Floating_Market_1.jpg",
    "moca-bangkok": "1/13/Museum_of_Contemporary_Art_(MOCA),_Bangkok,_Thailand_-_20161201-05.jpg",
    "monte-dorado": "1/1d/005-วัดสระเกศราชวรมหาวิหาร_(ภูเขาทอง).jpg",
    "monumento-a-la-democracia": "9/9e/010-Democracy_Monument.jpg",
    "museo-de-textiles-de-la-reina-sirikit": "9/96/Queen_Sirikit_Museum_of_Textiles_2.jpg",
    "museo-nacional-de-bangkok": "0/02/Bangkok_National_Museum.jpg",
    "museum-siam": "b/b5/มิวเซียมสยาม_พิพิธภัณฑ์การเรียนรู้_3.jpg",
    "palacio-de-bang-pa-in": "7/7a/Bang_Pa-in_-_Ishavaraya_Divya_Asna_Hall_พระที่นั่งไอศวรรย์ทิพยอาสน์_(2025)_-_img_02.jpg",
    "palacio-suan-pakkad": "c/c4/Bkkwangsuanpakkardlp03.jpg",
    "parque-benjakitti": "9/94/Benjakitti_Forest_Park_(I).jpg",
    "parque-chatuchak": "7/78/Chatuchak_park.jpg",
    "parque-del-tren-rot-fai": "2/2d/สวนวชิรเบญจทัศ_(สวนรถไฟ)_IMG_7315.jpg",
    "parque-lumphini": "4/48/Lumphini_Park_as_seen_from_Dusit_Arun_(2025)_-_img_01.jpg",
    "plaza-real-de-dusit": "!a/a5/King_Rama_V_Equestrian_Monument.jpg",
    "river-city-bangkok": "7/7c/River_City_Aerial_02.jpg",
    "rosewood-bangkok": "c/ca/Rosewood_Bangkok_2021.jpg",
    "safari-world": "0/00/Safari_World.jpg",
    "sala-chalermkrung": "0/04/ศาลาเฉลิมกรุง_April2021_Sala_Chaloem_Krung_Theatre_Bangkok.jpg",
    "salon-del-trono-ananta-samakhom": "f/fd/Ananta_Samakhom_Throne_Hall_P1120854.JPG",
    "sampeng-lane": "!3/35/Stand_de_poissons_séchés_du_marché_Sampeng_(8784368070).jpg",
    "santuario-de-erawan": "4/4b/Bangkok_ErawanShrine2.jpg",
    "shanghai-mansion": "f/f8/Shanghai_Mansion_Bangkok.jpg",
    "siam-discovery": "4/4c/Siam_Discovery_06.23.jpg",
    "siam-paragon": "4/4d/Siam_Paragon_06.23.jpg",
    "sky-bar": "5/5a/Lebua_at_State_Tower_IMG_1402_01.jpg",
    "templo-de-erawan-elefante-de-tres-cabezas": "c/ce/Erawan_museum-001.jpg",
    "the-peninsula-bangkok": "6/63/The_Peninsula_Bangkok.JPG",
    "wat-arun": "b/bd/Wat_Arun_from_Chao_Phraya_River.jpg",
    "wat-benchamabophit": "!6/6a/Wat_Benchamabophit_face.jpg",
    "wat-bowonniwet": "4/48/Bkkwatboworn05a.jpg",
    "wat-intharawihan": "a/a1/Wat_Intharawihan_-_Temple_2.jpg",
    "wat-kalayanamit": "f/f6/(2022)_วัดกัลยาณมิตรวรมหาวิหาร_เขตธนบุรี_กรุงเทพมหานคร_(6).jpg",
    "wat-mangkon-kamalawat": "e/ee/วัดมังกรกมลาวาส_ตุลาคม_2563.jpg",
    "wat-pho": "f/fc/Reclining_Buddha_statue_of_Wat_Pho9.jpg",
    "wat-prayoon": "6/64/Wat_Prayurawongsawat_in_Bangkok_(2026)_03.jpg",
    "wat-ratchanatdaram": "d/d5/(2019)_วัดราชนัดดารามวรวิหาร_เขตพระนคร_กรุงเทพมหานคร_(2).jpg",
    "wat-saket": "!b/bb/Golden_Mount3.jpg",
    "wat-traimit": "7/79/0005387_-_Wat_Traimitr_Withayaram_003.jpg",
  },

  /* Estaciones por línea (los nombres de bangkok.js), para "la estación más cercana" en cada ficha.
     Estaciones de OpenStreetMap (1/12/2026), con su nombre en inglés. */
  stations: {
    "BTS Sukhumvit": [["11th Infantry Regiment", 13.86757, 100.59199], ["Ari", 13.77971, 100.54464], ["Asok", 13.73707, 100.56036], ["Bang Bua", 13.85604, 100.58520], ["Bang Chak", 13.69677, 100.60536], ["Bang Na", 13.66814, 100.60468], ["Bearing", 13.66118, 100.60183], ["Bhumibol Adulyadej Hospital", 13.91071, 100.61742], ["Chang Erawan", 13.62154, 100.59016], ["Chit Lom", 13.74412, 100.54307], ["Ekkamai", 13.71955, 100.58513], ["Ha Yaek Lat Phrao", 13.81663, 100.56213], ["Kasetsart University", 13.84230, 100.57712], ["Kheha", 13.56771, 100.60773], ["Khu Khot", 13.93235, 100.64652], ["Mo Chit", 13.80262, 100.55378], ["Nana", 13.74055, 100.55544], ["On Nut", 13.70563, 100.60102], ["Pak Nam", 13.60210, 100.59714], ["Phahonyothin 24", 13.82411, 100.56644], ["Phahonyothin 59", 13.88244, 100.60075], ["Phaya Thai", 13.75697, 100.53385], ["Phloen Chit", 13.74309, 100.54898], ["Phra Khanong", 13.71519, 100.59125], ["Phraek Sa", 13.58423, 100.60786], ["Phrom Phong", 13.73045, 100.56972], ["Pu Chao", 13.63727, 100.59203], ["Punnawithi", 13.68929, 100.60901], ["Ratchathewi", 13.75188, 100.53157], ["Ratchayothin", 13.82974, 100.56974], ["Royal Forest Department", 13.85032, 100.58183], ["Royal Thai Air Force Museum", 13.91796, 100.62171], ["Royal Thai Naval Academy", 13.60843, 100.59494], ["Sai Luat", 13.57787, 100.60547], ["Sai Yud", 13.88844, 100.60429], ["Samrong", 13.64647, 100.59585], ["Sanam Pao", 13.77261, 100.54209], ["Saphan Khwai", 13.79382, 100.54972], ["Saphan Mai", 13.89660, 100.60910], ["Sena Nikhom", 13.83639, 100.57365], ["Siam", 13.74570, 100.53423], ["Srinagarindra", 13.59202, 100.60898], ["Thong Lo", 13.72426, 100.57853], ["Udom Suk", 13.67987, 100.60949], ["Victory Monument", 13.76275, 100.53707], ["Wat Phra Sri Mahathat", 13.87522, 100.59682], ["Yaek Kor Por Aor", 13.92500, 100.62585]],
    "BTS Silom": [["Bang Wa", 13.72080, 100.45781], ["Chong Nonsi", 13.72380, 100.52933], ["Krung Thon Buri", 13.72093, 100.50272], ["National Stadium", 13.74653, 100.52909], ["Pho Nimit", 13.71924, 100.48597], ["Ratchadamri", 13.73947, 100.53945], ["Saint Louis", 13.72082, 100.52669], ["Sala Daeng", 13.72857, 100.53434], ["Saphan Taksin", 13.71881, 100.51422], ["Siam", 13.74556, 100.53421], ["Surasak", 13.71927, 100.52146], ["Talat Phlu", 13.71422, 100.47669], ["Wongwian Yai", 13.72108, 100.49516], ["Wutthakat", 13.71302, 100.46890]],
    "BTS Gold": [["Charoen Nakhon", 13.72646, 100.50905], ["Khlong San", 13.73033, 100.50773], ["Krung Thon Buri", 13.72117, 100.50371]],
    "MRT Azul": [["Bang Khae", 13.71192, 100.42234], ["Bang Khun Non", 13.76334, 100.47327], ["Bang O", 13.79900, 100.50976], ["Bang Phai", 13.72461, 100.46509], ["Bang Phlat", 13.79242, 100.50486], ["Bang Pho", 13.80645, 100.52103], ["Bang Sue", 13.80243, 100.54106], ["Bang Wa", 13.72026, 100.45704], ["Bang Yi Khan", 13.77741, 100.48523], ["Chatuchak Park", 13.80296, 100.55328], ["Fai Chai", 13.75580, 100.46930], ["Hua Lamphong", 13.73741, 100.51705], ["Huai Khwang", 13.77869, 100.57357], ["Itsaraphap", 13.73833, 100.48570], ["Kamphaeng Phet", 13.79795, 100.54788], ["Khlong Toei", 13.72205, 100.55431], ["Lak Song", 13.71086, 100.40949], ["Lat Phrao", 13.80650, 100.57287], ["Lumphini", 13.72559, 100.54572], ["Phahon Yothin", 13.81288, 100.56146], ["Phasi Charoen", 13.71290, 100.43433], ["Phetchaburi", 13.74918, 100.56348], ["Phetkasem 48", 13.71554, 100.44545], ["Phra Ram 9", 13.75782, 100.56528], ["Queen Sirikit National Convention Centre", 13.72262, 100.56007], ["Ratchadaphisek", 13.79897, 100.57455], ["Sam Yan", 13.73205, 100.53011], ["Sam Yot", 13.74698, 100.50230], ["Sanam Chai", 13.74433, 100.49469], ["Si Lom", 13.72917, 100.53707], ["Sirindhorn", 13.78389, 100.49331], ["Sukhumvit", 13.73747, 100.56161], ["Sutthisan", 13.78949, 100.57408], ["Tao Poon", 13.80620, 100.53078], ["Tha Phra", 13.72961, 100.47397], ["Thailand Cultural Centre", 13.76610, 100.57019], ["Wat Mangkon", 13.74220, 100.50990], ["จรัญฯ 13", 13.74018, 100.47069]],
    "MRT Púrpura": [["Bang Krasor", 13.86171, 100.50467], ["Bang Phlu", 13.87582, 100.43380], ["Bang Rak Noi Tha It", 13.87487, 100.45600], ["Bang Rak Yai", 13.87667, 100.44493], ["Bang Son", 13.82009, 100.53252], ["Khlong Bang Phai", 13.89244, 100.40828], ["Ministry of Public Health", 13.84850, 100.51478], ["Nonthaburi Civic Center", 13.86023, 100.51307], ["Phra Nang Klao Bridge", 13.87035, 100.48013], ["Sai Ma", 13.87057, 100.46671], ["Sam Yaek Bang Yai", 13.87474, 100.41936], ["Talad Bang Yai", 13.88102, 100.40935], ["Tao Poon", 13.80609, 100.53085], ["Wong Sawang", 13.82992, 100.52653], ["Yaek Nonthaburi 1", 13.86601, 100.49411], ["Yaek Tiwanon", 13.83957, 100.51501]],
    "MRT Amarilla": [["Bang Kapi", 13.76910, 100.63976], ["Chok Chai 4", 13.79443, 100.59447], ["Hua Mak", 13.73615, 100.64114], ["Lat Phrao", 13.80699, 100.57481], ["Lat Phrao 101", 13.77468, 100.62980], ["Lat Phrao 71", 13.78710, 100.60759], ["Lat Phrao 83", 13.78375, 100.61360], ["Mahatthai", 13.77838, 100.62319], ["Phawana", 13.80017, 100.58422], ["Samrong", 13.64504, 100.59662], ["Si Bearing", 13.64347, 100.63624], ["Si Dan", 13.63312, 100.63010], ["Si Iam", 13.66766, 100.64508], ["Si Kritha", 13.75043, 100.64481], ["Si La Salle", 13.65496, 100.64214], ["Si Thepha", 13.62988, 100.62268], ["Si Udom", 13.67664, 100.64617], ["Srinagarindra 38", 13.70111, 100.64648], ["Suan Luang Rama IX", 13.69086, 100.64710], ["Thipphawan", 13.63674, 100.60992], ["Yaek Lam Sali", 13.76184, 100.64555]],
    "MRT Rosa": [["Bang Chan", 13.81270, 100.70293], ["Chaeng Watthana 14", 13.89328, 100.56014], ["Chaeng Watthana-Pak Kret 28", 13.90414, 100.52927], ["Government Complex", 13.89075, 100.56734], ["Khae Rai", 13.86264, 100.52064], ["Khu Bon", 13.84061, 100.65878], ["Lak Si", 13.88405, 100.58268], ["Lat Pla Khao", 13.86278, 100.61780], ["Maiyalap", 13.85500, 100.63221], ["Min Buri", 13.80840, 100.73267], ["Min Buri Market", 13.81249, 100.72583], ["Muang Thong Thani", 13.89740, 100.54844], ["National Telecom", 13.88756, 100.57571], ["Nonthaburi Civic Center", 13.85970, 100.51811], ["Nopparat", 13.81652, 100.68564], ["Outer Ring Road-Ram Inthra", 13.82444, 100.67719], ["Pak Kret Bypass", 13.90648, 100.51556], ["Rajabhat Phranakhon", 13.87993, 100.58928], ["Ram Inthra 3", 13.87094, 100.60260], ["Ram Inthra Kor Mor 4", 13.85829, 100.62612], ["Ram Inthra Kor Mor 6", 13.84524, 100.65023], ["Ram Inthra Kor Mor 9", 13.83377, 100.66756], ["Royal Irrigation Department", 13.89854, 100.50708], ["Samakkhi", 13.88926, 100.51056], ["Sanambin Nam", 13.87410, 100.51631], ["Setthabutbamphen", 13.81268, 100.71263], ["Si Rat", 13.90064, 100.54003], ["Vacharaphol", 13.84925, 100.64287], ["Wat Phra Sri Mahathat", 13.87446, 100.59727], ["Yaek Pak Kret", 13.90615, 100.50540]],
    "Airport Rail Link": [["Ban Thap Chang", 13.73291, 100.69082], ["Hua Mak", 13.73806, 100.64588], ["Lat Krabang", 13.72771, 100.74932], ["Makkasan", 13.75075, 100.56219], ["Phaya Thai", 13.75683, 100.53449], ["Ramkhamhaeng", 13.74297, 100.60062], ["Ratchaprarop", 13.75507, 100.54232], ["Suvarnabhumi", 13.69430, 100.75134]],
    "Línea Roja Oscura": [["Bang Khen", 13.84939, 100.56162], ["Chatuchak", 13.82665, 100.54942], ["Don Muang", 13.91475, 100.59776], ["Kan Kheha", 13.89868, 100.58882], ["Krung Thep Aphiwat", 13.80404, 100.54132], ["Lak Hok (Rangsit U.)", 13.96572, 100.60535], ["Lak Si", 13.88634, 100.58189], ["Rangsit", 13.99054, 100.60214], ["Thung Song Hong", 13.86023, 100.56748], ["Wat Samian Nari", 13.84163, 100.55745]],
    "Línea Roja Clara": [["Bang Bamru", 13.79214, 100.47746], ["Bang Son", 13.82211, 100.53421], ["Krung Thep Aphiwat", 13.80384, 100.54186], ["Taling Chan Junction", 13.78926, 100.44007]]
  }
};
