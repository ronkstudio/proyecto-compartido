/* Datos complementarios de Praga (tarjeta #312): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.praga = {
  tz: "Europe/Prague",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏰", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "🕯️", name: "Cien torres", desc: "3 iglesias o sinagogas", n: 3, sub: "Iglesias y sinagogas" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "checa", icon: "🥟", name: "Mesa checa", desc: "2 lugares de cocina checa", n: 2, sub: "Cocina checa" },
    { id: "cerveza", icon: "🍺", name: "Na zdraví", desc: "2 cervecerías o tabernas", n: 2, sub: "Cervecerías y tabernas" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇨🇿", name: "Praguense honorario", desc: "20 lugares visitados", n: 20 }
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
      "Pasaporte o documento vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo E (230 V)",
      "Reservar con anticipación las salas de conciertos que no querés perderte",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: colectivo y metro, o taxi",
      "Comprar un pase de transporte si vas a moverte mucho",
      "Llevar calzado cómodo para los adoquines"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏰", filter: { q: "imperdible" }, cover: "castillo-de-praga" },
    { name: "Iglesias y sinagogas", icon: "🕯️", filter: { cat: "ver", sub: "Iglesias y sinagogas" }, cover: "catedral-de-san-vito" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "museo-nacional" },
    { name: "Cocina checa", icon: "🥟", filter: { cat: "comer", sub: "Cocina checa" } },
    { name: "Cafés históricos", icon: "☕", filter: { cat: "comer", sub: "Cafés y dulces" } },
    { name: "Cervecerías", icon: "🍺", filter: { cat: "noche", sub: "Cervecerías y tabernas" } },
    { name: "Praga gratis", icon: "💸", filter: { prices: [0] }, cover: "puente-de-carlos" },
    { name: "Excursiones de un día", icon: "🌲", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Staré Město y Josefov", barrios: ["Staré Město y Josefov"] },
    { name: "Hradčany", barrios: ["Hradčany"] },
    { name: "Malá Strana", barrios: ["Malá Strana"] },
    { name: "Nové Město y Vyšehrad", barrios: ["Nové Město y Vyšehrad"] },
    { name: "Holešovice y Letná", barrios: ["Holešovice y Letná"] },
    { name: "Vinohrady", barrios: ["Vinohrady"] },
    { name: "Žižkov", barrios: ["Žižkov"] },
    { name: "Smíchov", barrios: ["Smíchov"] },
    { name: "Karlín", barrios: ["Karlín"] }
  ],
  zonasDosDias: [["Castillo y Malá Strana", [1, 2]], ["Ciudad Vieja y Nueva", [0, 3]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", birra: "cerveza", pivo: "cerveza", cervezas: "cerveza", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    heladeria: "helado", gelato: "helado", kiosco: "kiosco", trafika: "kiosco", vecerka: "almacén", potraviny: "almacén", supermercado: "supermercado",
    museos: "museo", hockey: "hockey", futbol: "fútbol"
  },

  /* Calendario: fechas en docs/fuentes-praga.md. */
  events: [
    { m: [3, 4], when: "Marzo o abril", icon: "🥚", name: "Lunes de Pascua", desc: "Es feriado: los supermercados y negocios grandes suelen cerrar." },
    { m: [5], when: "1 de mayo", icon: "💐", name: "Primero de mayo en Petřín", desc: "Según la tradición, las parejas se besan bajo un árbol en flor, junto a la estatua del poeta Mácha." },
    { m: [5, 6], when: "Mayo y junio", icon: "🎼", name: "Primavera de Praga", desc: "El gran festival de música clásica de la ciudad." },
    { m: [9], when: "28 de septiembre", icon: "🇨🇿", name: "Día de San Wenceslao", desc: "Feriado nacional en honor al patrono del país." },
    { m: [10], when: "Un fin de semana de octubre", icon: "💡", name: "Signal Festival", desc: "Proyecciones e instalaciones de luz en edificios del centro, Vinohrady y Karlín." },
    { m: [11], when: "17 de noviembre", icon: "🕯️", name: "Revolución de Terciopelo", desc: "Se recuerda 1989 con actos y velas en la avenida Národní." },
    { m: [12], when: "Diciembre", icon: "🎄", name: "Mercados de Navidad", desc: "El gran árbol y los puestos en la plaza de la Ciudad Vieja y en Wenceslao." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Vchod · Východ", d: "Entrada y salida." },
      { t: "Otevřeno · Zavřeno", d: "Abierto y cerrado." },
      { t: "Nástupiště", d: "Andén." },
      { t: "Potraviny · Večerka · Trafika", d: "Almacén, almacén que cierra tarde y kiosco." },
      { t: "Lékárna", d: "Farmacia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 155." },
      { t: "Farmacias", d: "Buscá el cartel Lékárna. De noche solo abren algunas." },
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
    "loreta-de-praga": "f/f9/Hradčany_Loreta_3.jpg",
    "isla-de-kampa": "3/36/Kampa5.jpg",
    "museo-franz-kafka": "0/04/Kafka_Museum_-_panoramio.jpg",
    "colina-de-petrin": "4/4b/Petrin_Praha.jpg",
    "torre-mirador-de-petrin": "d/d2/Petřín.jpg",
    "rudolfinum": "d/d6/Rudolfinum_Prague.jpg",
    "fortaleza-de-vysehrad": "f/f1/Parník_Vyšehrad_pod_Vyšehradem.jpg",
    "cementerio-de-vysehrad": "e/e6/Praha_2,_Pevnost_Vyšehrad_20170808_014.jpg",
    "torre-de-television-de-zizkov": "c/c6/Žižkov_tv_tower.jpg",
    "monumento-nacional-en-vitkov": "2/21/Vítkov.jpg",
    "riegrovy-sady": "a/a6/Riegrovy_sady3.jpg",
    "havlickovy-sady": "d/d8/Vinohrady_Gröbovka_park_1.jpg",
    "parque-stromovka": "5/54/Praha,_Bubeneč,_pohled_na_jezírko_ve_Stromovce.jpg",
    "villa-muller": "1/13/Střešovice_Müllerova_vila_1.jpg",
    "u-medvidku": "c/ca/Praha_Stare_Mesto_Na_Perstyne_5_U_medvidku.jpg",
    "u-pinkasu": "4/40/U_Pinkasu_-_zazahradka_-_2009.jpg",
    "la-degustation-boheme-bourgeoise": "9/9e/La_Degustation.jpg",
    "salabka": "e/eb/Salabka,_shora.jpg",
    "cafe-imperial": "1/11/Cafe_Imperial_in_Prague_interior.jpg",
    "cafe-louvre": "d/d3/Praha_Café_Louvre.JPG",
    "cafe-slavia": "9/9e/Palác_Lažanských_celek.JPG",
    "kavarna-obecni-dum": "6/67/Casa_municipal,_Praga,_República_Checa,_2022-07-02,_DD_09.jpg",
    "u-zlateho-tygra": "2/22/Městský_dům_U_zlatého_tygra_(Staré_Město),_Praha_1,_Husova_17,_Staré_Město.jpg",
    "u-fleku": "9/90/Praha_2005-09-19_U_Fleku-00.jpg",
    "vinohradsky-pivovar": "9/94/Praha_Vinohrady_Korunni_106_Vinohradsky_pivovar.jpg",
    "lost-found-bar": "f/fc/Lost_&_Found_Bar_Prague_bar_counter.jpg",
    "cross-club": "5/59/Cross_Club_(1).jpg",
    "palac-akropolis": "2/22/Palác_Akropolis_Praha.JPG",
    "roxy": "8/83/Roxy_Prague_2007_01.jpg",
    "mirador-de-letna-al-anochecer": "8/85/Praha_Letná_1.jpg",
    "funicular-de-petrin": "1/10/Petrin_Funicular_2026_2.jpg",
    "osario-de-sedlec-en-kutna-hora": "2/24/Sedlec_(KH),_karner.jpg",
    "catedral-de-santa-barbara-en-kutna-hora": "5/55/Church_of_Saint_Barbara,_North_Facade,_Kurna_Hora.jpg",
    "castillo-de-karlstejn": "c/c9/Burg_Karlstein_-_Karlštejn_-_panoramio.jpg",
    "castillo-de-konopiste": "6/61/Konopiště,_2021_(73).jpg",
    "memorial-de-terezin": "6/62/World_War_II_memorial_in_Terezín_03.jpg",
    "cesky-krumlov-en-el-dia": "c/c5/Český_Krumlov,_historické_jádro.jpg",
    "karlovy-vary": "d/d8/Karlovy_Vary_Czech.jpg",
    "lidice": "7/7a/Lidice-nove_namesti.jpg",
    "castillo-de-cesky-sternberk": "8/8a/Řeka_Sázava_Český_Šternberk_-_podhradí_u_řeky_07.jpg",
    "excursion-guiada-a-cesky-krumlov": "c/c5/Český_Krumlov,_historické_jádro.jpg",
    "excursion-guiada-a-karlovy-vary": "d/d8/Karlovy_Vary_Czech.jpg",
    "czech-inn": "e/e4/Praha_Vinohrady_Francouzska_76_Czech_Inn.jpg",
    "sir-toby-s-hostel": "8/8a/Praha_Holesovice_Delnicka_24_Sir_Toby_s.jpg",
    "mosaic-house": "4/4d/Praha_Nove_Mesto_Odboru_4_Mosaic_House_a.jpg",
    "botel-admiral": "3/34/Botel_Admirál.jpg",
    "hotel-anna": "c/c9/Hotel_Anna_Prague_02.jpg",
    "hotel-u-medvidku": "0/0a/Na_Perštýně_5,_U_Medvídků_(02).jpg",
    "hotel-sax": "a/a0/Vintage_Design_Hotel_Sax,_Malá_Strana,_Prague_(49347713388).jpg",
    "four-seasons-hotel-prague": "f/f3/Praha_Four_Seasons_1.jpg",
    "alchymist-grand-hotel-and-spa": "6/6f/Alchymist_Grand_Hotel_and_Spa.jpg",
    "hotel-pariz": "c/ca/Praha,_hotel_Paříž_-_panoramio.jpg",
    "hilton-prague": "2/23/Hilton_Praha_exteriér.jpg",
    "palladium": "4/4d/Praha,_Nové_město,_Náměstí_republiky,_býv._kasárny_EX.JPG",
    "novy-smichov": "7/70/Praha_Novy_Smichov.jpg",
    "oc-flora": "2/20/Palác_Flora_zepředu.JPG",
    "fortuna-arena-partido-del-slavia": "b/bd/Synot_Tip_Arena_-_Viktoria_Plzen_-_FC_Barcelona_0-4.jpg",
    "koupaliste-petynka": "0/0d/Koupaliště_Petynka.jpg",
    "parque-de-stromovka-para-correr": "5/54/Praha,_Bubeneč,_pohled_na_jezírko_ve_Stromovce.jpg",
    "divoka-sarka": "6/6d/23.06.2012_Divoka_Sarka_Czech_(29).JPG",
    "golf-club-praha": "c/ce/Klubovna_Golf_Club_Praha_(2026)_01.jpg",
    "kino-lucerna": "0/05/Kino-Lucerne-Prague-2012.jpg",
    "bio-oko": "0/07/Bio_Oko.jpg",
    "castillo-de-praga": "5/5e/Karlův_most_Praha,_Staré_Město_20170810_007.jpg",
    "catedral-de-san-vito": "f/f4/PragueCathedral03.jpg",
    "callejon-del-oro": "1/10/Prague_-_Zlata_ulicka.jpg",
    "monasterio-de-strahov": "2/26/Praha,_Hradcany_-_Strahovsky_klaster_(pohled_z_ulice_Uvoz).jpg",
    "palacio-lobkowicz": "9/9a/Lobkovický_palác_(Pražský_hrad)_03.JPG",
    "puente-de-carlos": "2/22/Prague_07-2016_view_from_Lesser_Town_Tower_of_Charles_Bridge_img3.jpg",
    "iglesia-de-san-nicolas-de-mala-strana": "f/f7/Praag,_Tsjechië_Aug_17,_2019_05-12-38_PM.jpeg",
    "nino-jesus-de-praga": "e/e7/Kostel_PM_Vítězné_a_sv._Ant_Jezulátko_1.jpg",
    "muro-de-john-lennon": "a/a5/Lennon_Wall,_August_2014.jpg",
    "jardin-wallenstein": "7/76/Valdstejnsky_Palace_garden_autumn.jpg",
    "plaza-de-la-ciudad-vieja": "4/44/Prague_07-2016_View_from_Old_Town_Hall_Tower_img3.jpg",
    "reloj-astronomico": "3/37/Astronomical_Clock_(8341899828).jpg",
    "iglesia-de-tyn": "e/e9/Prague_07-2016_View_from_Old_Town_Hall_Tower_img2.jpg",
    "casa-municipal": "d/d6/Jugendstil_Prag_Gemeindehaus_1.jpg",
    "torre-de-la-polvora": "4/47/Prag_Pulverturm.jpg",
    "klementinum": "8/89/Klementinum_z_Mariánského_nám_4.jpg",
    "convento-de-santa-ines": "3/37/Anežský_klášter_sv._Salvátor_a_sv._František_1.jpg",
    "sinagoga-vieja-nueva": "0/01/Prague_Praha_2014_Holmstad_Den_gammelnye_synagogen.JPG",
    "cementerio-judio-viejo": "e/e6/Old_Jewish_Cemetery,_Prague_047.jpg",
    "sinagoga-del-jubileo": "e/e1/Prag_Jerusalemer-Synagoge_Feb-2014_IMG_2162.JPG",
    "plaza-wenceslao": "2/21/Prague_Praha_2014_Holmstad_Vaclavplassen_i_nybyen_Nove_Mesto_flott.jpg",
    "museo-nacional": "f/fe/Museo_Nacional,_Praga,_República_Checa,_2022-07-02,_DD_265-267_HDR.jpg",
    "casa-danzante": "9/97/Tanzendes_Haus_2023.jpg",
    "basilica-de-san-pedro-y-san-pablo": "6/69/Pevnost_Vyšehrad.jpg",
    "iglesia-del-sagrado-corazon": "8/83/Prag_Joze_Plecnik_Kirche.jpg",
    "parque-letna-y-el-metronomo": "1/10/Czech-03836_-_Metronome_(32638405050).jpg",
    "museo-tecnico-nacional": "3/3f/Budova_Národního_technického_muzea_na_Letné.jpg",
    "zoologico-de-praga": "2/28/Prague_Zoo_main_entrance.JPG",
    "palacio-de-troja": "9/9c/Trojský_zámek,_pohled_ze_zahrady.JPG",
    "nuevo-cementerio-judio": "3/39/Praha,_Vinohrady,_Židovské_hřbitovy.JPG",
    "teatro-estatal": "4/4f/Stavovské_divadlo_vstup_2.jpg",
    "estadio-de-strahov": "b/b0/Praha_Strahovsky_stadion.jpg"
  },
  stations: {
    "A": [["Bořislavka", 50.09837, 14.36359], ["Dejvická", 50.10044, 14.39382], ["Depo Hostivař", 50.07462, 14.51503], ["Flora", 50.07815, 14.46170], ["Hradčanská", 50.09721, 14.40375], ["Jiřího z Poděbrad", 50.07779, 14.45146], ["Malostranská", 50.09106, 14.40940], ["Muzeum", 50.07912, 14.43193], ["Můstek", 50.08321, 14.42482], ["Nemocnice Motol", 50.07548, 14.34186], ["Nádraží Veleslavín", 50.09612, 14.34910], ["Náměstí Míru", 50.07522, 14.44054], ["Petřiny", 50.08718, 14.34482], ["Skalka", 50.06841, 14.50863], ["Staroměstská", 50.08797, 14.41814], ["Strašnická", 50.07281, 14.49087], ["Želivského", 50.07795, 14.47633]],
    "B": [["Anděl", 50.06951, 14.40364], ["Florenc", 50.09055, 14.43692], ["Hloubětín", 50.10683, 14.53592], ["Hůrka", 50.05002, 14.34216], ["Invalidovna", 50.09672, 14.46270], ["Jinonice", 50.05410, 14.36911], ["Karlovo náměstí", 50.07435, 14.41629], ["Kolbenova", 50.11046, 14.51570], ["Křižíkova", 50.09244, 14.45057], ["Luka", 50.04597, 14.32090], ["Lužiny", 50.04448, 14.32977], ["Můstek", 50.08323, 14.42278], ["Nové Butovice", 50.05084, 14.35145], ["Náměstí Republiky", 50.08866, 14.42986], ["Národní třída", 50.07947, 14.42013], ["Palmovka", 50.10370, 14.47381], ["Radlická", 50.05830, 14.38715], ["Rajská zahrada", 50.10678, 14.55985], ["Smíchovské nádraží", 50.06073, 14.40908], ["Stodůlky", 50.04668, 14.30538], ["Vysočanská", 50.10998, 14.50055], ["Zličín", 50.05370, 14.29082], ["Černý Most", 50.10885, 14.57598], ["Českomoravská", 50.10601, 14.49096]],
    "C": [["Budějovická", 50.04404, 14.44925], ["Chodov", 50.03129, 14.49161], ["Florenc", 50.08963, 14.43888], ["Hlavní nádraží", 50.08317, 14.43386], ["Háje", 50.03087, 14.52797], ["I. P. Pavlova", 50.07387, 14.43028], ["Kačerov", 50.04169, 14.45994], ["Kobylisy", 50.12395, 14.45336], ["Letňany", 50.12421, 14.51610], ["Ládví", 50.12663, 14.46873], ["Muzeum", 50.07994, 14.43063], ["Nádraží Holešovice", 50.10856, 14.44036], ["Opatov", 50.02791, 14.50979], ["Pankrác", 50.05060, 14.43990], ["Pražského povstání", 50.05651, 14.43376], ["Prosek", 50.11920, 14.49874], ["Roztyly", 50.03732, 14.47763], ["Střížkov", 50.12651, 14.48914], ["Vltavská", 50.09975, 14.43842], ["Vyšehrad", 50.06268, 14.43051]]
  }
};
