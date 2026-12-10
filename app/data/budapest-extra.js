/* Datos complementarios de Budapest (tarjeta #393): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.budapest = {
  tz: "Europe/Budapest",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "termas", icon: "♨️", name: "Agua caliente", desc: "2 baños termales", n: 2, sub: "Baños termales" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos de historia", n: 3, sub: "Museos de historia" },
    { id: "cafes", icon: "☕", name: "Salón dorado", desc: "3 cafés históricos", n: 3, sub: "Cafés históricos" },
    { id: "ruinas", icon: "🍸", name: "Entre ruinas", desc: "2 bares en ruinas", n: 2, sub: "Bares en ruinas" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇭🇺", name: "Budapestino honorario", desc: "20 lugares visitados", n: 20 }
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
      "Adaptador de enchufe tipo F (230 V)",
      "Reservar con anticipación el Parlamento y la Ópera",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: colectivo o taxi oficial",
      "Sacar el boleto o el pase de transporte y validarlo",
      "Llevar algo de forintos para puestos y mercados"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "parlamento-de-hungria" },
    { name: "Baños termales", icon: "♨️", filter: { cat: "deporte", sub: "Baños termales" }, cover: "banos-szechenyi" },
    { name: "Miradores", icon: "🌉", filter: { cat: "ver", sub: "Miradores" }, cover: "bastion-de-los-pescadores" },
    { name: "Cafés históricos", icon: "☕", filter: { cat: "comer", sub: "Cafés históricos" } },
    { name: "Bares en ruinas", icon: "🍸", filter: { cat: "noche", sub: "Bares en ruinas" } },
    { name: "Música", icon: "🎼", filter: { cat: "ocio", sub: "Ópera y música" } },
    { name: "Budapest gratis", icon: "💸", filter: { prices: [0] }, cover: "puente-de-las-cadenas" },
    { name: "Excursiones de un día", icon: "🏰", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Belváros y Lipótváros", barrios: ["Belváros y Lipótváros"] },
    { name: "Castillo y Víziváros", barrios: ["Castillo y Víziváros"] },
    { name: "Barrio judío", barrios: ["Barrio judío"] },
    { name: "Terézváros", barrios: ["Terézváros"] },
    { name: "Városliget y Zugló", barrios: ["Városliget y Zugló"] },
    { name: "Józsefváros y Ferencváros", barrios: ["Józsefváros y Ferencváros"] },
    { name: "Gellért y Újbuda", barrios: ["Gellért y Újbuda"] },
    { name: "Isla Margarita y Újlipótváros", barrios: ["Isla Margarita y Újlipótváros"] },
    { name: "Óbuda", barrios: ["Óbuda"] },
    { name: "Colinas de Buda", barrios: ["Colinas de Buda"] }
  ],
  zonasDosDias: [["Pest y el Parlamento", [0, 2]], ["Castillo y parque", [1, 4]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", birra: "cerveza", cervezas: "cerveza", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    heladeria: "helado", kiosco: "kiosco", abc: "almacén", elelmiszer: "almacén", supermarket: "supermercado",
    museos: "museo", furdo: "termas", terma: "termas", banos: "termas", goulash: "gulyás", futbol: "fútbol"
  },

  events: [
    { m: [3], when: "15 de marzo", icon: "🇭🇺", name: "Fiesta nacional de 1848", desc: "Actos y escarapelas en todo el centro; muchos museos suelen sumar actividades." },
    { m: [4], when: "Abril", icon: "🎭", name: "Festival de Primavera", desc: "Conciertos, teatro y danza en las salas de la ciudad." },
    { m: [7, 8], when: "Fin de julio o principio de agosto", icon: "🏎️", name: "Gran Premio de Hungría", desc: "La Fórmula 1 en el circuito de Hungaroring, cerca de la ciudad." },
    { m: [8], when: "Agosto", icon: "🎸", name: "Festival Sziget", desc: "Uno de los grandes festivales de música de Europa, en una isla del Danubio." },
    { m: [8], when: "20 de agosto", icon: "🎆", name: "Día de San Esteban", desc: "La fiesta más grande del año, con fuegos artificiales sobre el Danubio." },
    { m: [9], when: "Septiembre", icon: "🍷", name: "Festival del Vino", desc: "Bodegas de todo el país en el Castillo de Buda." },
    { m: [10], when: "23 de octubre", icon: "🕯️", name: "Aniversario de la revolución de 1956", desc: "Actos de memoria; puede haber calles cortadas." },
    { m: [11, 12], when: "Desde mediados de noviembre", icon: "🎄", name: "Mercados de Navidad", desc: "Puestos y luces en la plaza Vörösmarty y frente a la Basílica." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Bejárat · Kijárat", d: "Entrada y salida." },
      { t: "Nyitva · Zárva", d: "Abierto y cerrado." },
      { t: "Fürdő", d: "Baño termal." },
      { t: "Élelmiszer · ABC", d: "Almacén de barrio." },
      { t: "Gyógyszertár", d: "Farmacia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 104." },
      { t: "Farmacias", d: "Buscá el cartel Gyógyszertár. De noche hay farmacias de turno." },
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
    "basilica-de-san-esteban": "7/72/HUN-2015-Budapest-St._Stephen's_Basilica.jpg",
    "iglesia-de-matias": "1/15/Matthias_Church,_Budapest,_2017.jpg",
    "iglesia-parroquial-del-centro": "7/79/Belvarosi_plebaniatemplom_P8050103.jpg",
    "gran-sinagoga-de-la-calle-dohany": "6/6a/Synagogue-Budapest.jpg",
    "sinagoga-de-la-calle-kazinczy": "2/20/Budapest_Kazinczy_utcai_zsinagóga_2.jpg",
    "sinagoga-de-la-calle-rumbach": "9/93/Rumbach_zsinagoga.jpg",
    "parlamento-de-hungria": "6/65/Hungarian_Parliament_Building_2023-9.jpg",
    "puente-de-las-cadenas": "d/d0/Budapest_-_Chain_Bridge_-_panoramio.jpg",
    "puente-de-la-libertad": "5/5b/Budapesti_Szabadság_híd_Pestről_2014.JPG",
    "plaza-de-los-heroes": "8/81/Heroes_Square_Budapest_2010_01.jpg",
    "zapatos-a-orillas-del-danubio": "1/11/Shoes_Danube_Promenade_IMGP1297.jpg",
    "castillo-de-buda": "3/35/20190502_Zamek_w_Budapeszcie_0647_1862_DxO.jpg",
    "castillo-de-vajdahunyad": "2/22/Vajdahunyad_vára_Budapest_September_2013.jpg",
    "ciudadela-del-monte-gellert": "3/35/Bastion_of_Hungarian_Freedom_2026.jpg",
    "bastion-de-los-pescadores": "c/cb/Halászbástya_épülete_díszlépcsővel_(103._számú_műemlék)_28.jpg",
    "mirador-de-erzsebet-en-el-monte-janos": "7/73/Janoshegy.jpg",
    "estatua-de-la-libertad-del-monte-gellert": "d/d9/Budapest_Gellért_socha_svobody_1.jpg",
    "monte-de-las-rosas-y-la-tumba-de-gul-baba": "4/4e/2022-03_Budapest_-_Tomb_of_Gül_Baba_(1).jpg",
    "paseo-del-danubio-de-pest": "5/57/Danube_Sidewalk_042.jpg",
    "galeria-nacional-hungara": "5/53/Budapest,_Royal_Palace_Complex,_Hungarian_National_Gallery_"B"_Wing_from_the_Hunyadi_Courtyard_and_the_Horse_Wrangler_Statue.jpg",
    "museo-de-bellas-artes": "8/82/Budapest_Fine_Arts_Museum_R01.jpg",
    "museo-ludwig": "8/89/Palace_of_Arts.jpg",
    "casa-de-la-musica-hungara": "3/3a/House_of_Hungarian_Music_(3).jpg",
    "museo-vasarely": "3/37/Vasarely_Museum,_Budapest_01.JPG",
    "museo-nacional-de-hungria": "9/91/Magyar_Nemzeti_Múzeum.jpg",
    "museo-de-historia-de-budapest": "3/36/BTM1.jpg",
    "museo-etnografico": "3/3b/Budapest,_Néprajzi_Múzeum_2022_01.jpg",
    "museo-de-aquincum": "6/6b/AquincM1.jpg",
    "hospital-en-la-roca": "2/28/A_Múzeum_bejárata.jpg",
    "museo-de-historia-militar": "5/5b/Hadtortenelmi_intezet_P7290062.jpg",
    "centro-memorial-del-holocausto": "9/98/Holocaust_Museum,_Budapest_02.JPG",
    "museo-conmemorativo-de-liszt": "1/1b/FranzLisztPiano.jpg",
    "casa-de-houdini": "d/d6/The_House_of_Houdini.jpg",
    "memento-park": "f/fb/Main_entrance_of_the_Memento_Park_with_Lenin,_Marx_and_Engels.JPG",
    "cementerio-kerepesi": "6/64/Kerepesi_temető_főbejárat.jpg",
    "isla-margarita": "4/47/19-10-03-Margarethenbrücke_und_Margaretheninsel-RalfR.jpg",
    "parque-de-la-ciudad": "6/67/Vajdahunyad_Castle,_2011_Budapešť_0140.jpg",
    "jardin-del-rey-matyas": "3/38/Varkertbazar.JPG",
    "parque-millenaris": "f/fa/Millennariscivertanlegi1.jpg",
    "jardin-botanico-fuveszkert": "0/09/Fuveszkert6.jpg",
    "kadar-etkezde": "4/47/Kádár_étkezde.jpg",
    "gundel": "5/56/Gundel_restaurant.JPG",
    "cafe-new-york": "c/cd/New-york-kavehaz-budapest-2.jpg",
    "gerbeaud": "2/23/Gerbeaud_Budapest_2005_078.jpg",
    "ruszwurm": "7/78/Szentháromság_utca_7,_Budapest,_Будапешт_xx_01.jpg",
    "auguszt-cukraszda": "5/57/Auguszt.jpg",
    "daubner-cukraszda": "c/c3/Daubner_cukrászda_front_door.jpg",
    "szimpla-kert": "f/f7/Romkocsma_Szimpla_Kert_Budapest.jpg",
    "a38": "3/39/A38_1.jpg",
    "durer-kert": "5/52/Dürer_Kert_1.jpg",
    "gozsdu-udvar": "d/d7/Gozsdu-yard._Between_D_and_E_yard._Passageway_of_Bldg_-5._Monument_ID_840_-_Budapest_7th_district._Király_St._13_&_Dob_St._16.JPG",
    "tranvia-2-por-la-costanera": "f/fc/BKV_1340,_Vigadó_tér_tram_stop,_2006_(01).jpg",
    "funicular-de-buda": "8/89/Budapest_Funicular_R01.jpg",
    "tren-de-cremallera-de-buda": "8/88/Városmajori_fogaskerekű_vasút_végállomás.jpg",
    "visita-a-la-opera": "7/7e/Hungarian_State_Opera_House_in_Budapest.jpg",
    "cueva-de-palvolgy": "2/27/Pál-völgyi-barlang,_163.jpg",
    "cueva-de-szemlo-hegy": "5/52/Entrance_of_the_Szemlő-hegy_Cave.jpg",
    "vuelta-a-pie-por-el-barrio-del-castillo": "7/7e/MatyastFotoThalerTamas3796.JPG",
    "vuelta-a-pie-por-el-barrio-judio": "e/ef/Klauzál_Square,_Budapest_02.JPG",
    "vuelta-a-pie-por-la-isla-margarita": "b/be/Budapest_fontanna_muzyczna_03.jpg",
    "szentendre": "6/65/Szentendre_Fő_tér.jpg",
    "eger": "2/22/Eger_montage.JPG",
    "esztergom-y-su-basilica": "1/12/Basilica_in_Esztergom,_Hungary_01.jpg",
    "holloko": "6/68/Hollókő,_a_vár_légi_felvételen.jpg",
    "vac": "d/dc/Curia_szálló_(7540._számú_műemlék).jpg",
    "palacio-real-de-godollo": "e/e7/Grassalkovich-kastély_(7051._számú_műemlék)_7.jpg",
    "castillo-de-eger": "6/65/Eger_castle_(by_Pudelek)_01.JPG",
    "recodo-del-danubio-en-nagymaros": "8/87/Church_of_Nagymaros_01.JPG",
    "abadia-de-pannonhalma": "2/25/Pannonhalma_-_Bencés_apátság.jpg",
    "gruta-de-tapolca": "6/62/Lake_Cave,Tapolca_2.jpg",
    "museo-al-aire-libre-de-szentendre": "2/28/Villa_Rustica_Szentendre-Skanzen_-_Ansicht.jpg",
    "hilton-budapest": "c/c9/Budapest_Hilton_Hotel.jpg",
    "four-seasons-gresham-palace": "6/6c/Gresham_palota.jpg",
    "corinthia-budapest": "e/ea/Corinthia_Hotel_Budapest_.jpg",
    "mercado-central": "d/dc/Budapest_-_Központi_Vásárcsarnok_(2).jpg",
    "calle-vaci": "f/fc/Budapest_Vaci_utca.jpg",
    "mercado-lehel": "3/3f/Lehel_csarnok(2).JPG",
    "banos-szechenyi": "7/71/Budapest_Széchenyi_Baths_R01.jpg",
    "banos-rudas": "b/b5/Rudas_Fürdő.jpg",
    "banos-lukacs": "3/31/Lukacs_spa_3.jpg",
    "banos-dandar": "8/8e/Dandár_utcai_gyógyfürdő_épülete_(Budapest).jpg",
    "banos-paskal": "4/40/Paskál_strandfürdő.jpg",
    "palatinus": "a/ae/Margitsziget_-_Palatinus_Strandfürdő_-_panoramio_(1).jpg",
    "piscina-alfred-hajos": "3/34/Budapest_Hajos_Alfred_Sportuszoda_IMG_0458-1000.jpg",
    "duna-arena": "0/00/Budapest,_Duna_Aréna,_2.jpg",
    "aquaworld": "1/16/Újpestaquaworldcivertanlegi.jpg",
    "puskas-arena": "e/e5/Puskás_Aréna_05.jpg",
    "mvm-dome": "7/78/Budapesti_Multifunkcionális_Sportcsarnok_2021.12.18.jpg",
    "hidegkuti-stadion": "d/d2/MTK_stadion_-_légi_fotó.jpg",
    "senderos-de-normafa": "2/28/Winter-in-Budapest-Hungary.jpg",
    "pista-de-hielo-del-parque-de-la-ciudad": "4/4d/Műjegpalyabp.jpg",
    "opera-estatal-de-hungria": "7/7e/Hungarian_State_Opera_House_in_Budapest.jpg",
    "mupa-budapest": "3/3e/Budapest_-_Müpa_(1).jpg",
    "academia-de-musica-liszt": "9/91/Liszt_Ferenc_Zeneművészeti_Egyetem_2013-ban_felújított_homlokzata.JPG",
    "vigado": "2/2e/Pesti_Vigado_P8130129.jpg",
    "organo-en-la-basilica-de-san-esteban": "7/72/HUN-2015-Budapest-St._Stephen's_Basilica.jpg",
    "teatro-nacional": "a/a0/National_Theatre_Budapest.jpg",
    "vigszinhaz": "7/74/Budapešť_1357.jpg",
    "opereta-de-budapest": "d/df/Operett_Színház_-_2015.03.23.JPG",
    "teatro-erkel": "7/7d/ErkelFotoThalerTamas.jpg",
    "cine-corvin": "6/60/CorvinMozi.JPG",
    "zoologico-de-budapest": "0/09/Hungary_budapest_zoo_entry.jpg",
    "circo-de-la-capital": "f/f3/Budapest-varosliget-nagycirkusz.jpg",
    "tropicarium": "f/f6/Paracanthurus_hepatus_in_Tropicarium-Oceanarium_Budapest.jpg",
    "paseo-nocturno-por-el-barrio-del-castillo": "7/71/Budapest._View_to_Buda_Castle_Hill_and_Buda_Hills_from_Gellért_Hill.jpg",
  },

  stations: {
    "M1": [["Bajcsy-Zsilinszky út", 47.50000, 19.05553], ["Bajza utca", 47.51145, 19.07268], ["Deák Ferenc tér", 47.49775, 19.05404], ["Hősök tere", 47.51426, 19.07688], ["Kodály körönd", 47.50933, 19.06948], ["Mexikói út", 47.51958, 19.09089], ["Oktogon", 47.50503, 19.06309], ["Opera", 47.50237, 19.05911], ["Széchenyi fürdő", 47.51746, 19.08148], ["Vörösmarty tér", 47.49675, 19.05054], ["Vörösmarty utca", 47.50729, 19.06645]],
    "M2": [["Astoria", 47.49479, 19.06267], ["Batthyány tér", 47.50659, 19.03838], ["Blaha Lujza tér", 47.49694, 19.07039], ["Deák Ferenc tér", 47.49785, 19.05365], ["Déli pályaudvar", 47.50120, 19.02462], ["Keleti pályaudvar", 47.49965, 19.08310], ["Kossuth Lajos tér", 47.50558, 19.04573], ["Pillangó utca", 47.50124, 19.12050], ["Puskás Ferenc Stadion", 47.50019, 19.10649], ["Széll Kálmán tér", 47.50800, 19.02694], ["Örs vezér tere", 47.50277, 19.13532]],
    "M3": [["Arany János utca", 47.50463, 19.05473], ["Corvin-negyed", 47.48563, 19.07102], ["Deák Ferenc tér", 47.49871, 19.05447], ["Dózsa György út", 47.52537, 19.06366], ["Ecseri út", 47.47113, 19.11010], ["Ferenciek tere", 47.49303, 19.05622], ["Forgách utca", 47.53967, 19.06981], ["Gyöngyösi utca", 47.54957, 19.07359], ["Göncz Árpád városközpont", 47.53327, 19.06708], ["Határ út", 47.46610, 19.12522], ["Kálvin tér", 47.49026, 19.06073], ["Kőbánya-Kispest", 47.46398, 19.14743], ["Lehel tér", 47.51882, 19.06089], ["Nagyvárad tér", 47.47907, 19.08987], ["Nyugati pályaudvar", 47.51170, 19.05698], ["Népliget", 47.47554, 19.09926], ["Pöttyös utca", 47.46848, 19.11737], ["Semmelweis Klinikák", 47.48355, 19.07709], ["Újpest-központ", 47.56020, 19.09140], ["Újpest-városkapu", 47.55953, 19.08101]],
    "M4": [["Bikás park", 47.46514, 19.03342], ["Fővám tér", 47.48626, 19.05780], ["II. János Pál pápa tér", 47.49610, 19.07777], ["Kelenföld vasútállomás", 47.46425, 19.02063], ["Keleti pályaudvar", 47.50037, 19.08174], ["Kálvin tér", 47.48923, 19.06195], ["Móricz Zsigmond körtér", 47.47725, 19.04755], ["Rákóczi tér", 47.49277, 19.07251], ["Szent Gellért tér – Műegyetem", 47.48305, 19.05498], ["Újbuda-központ", 47.47354, 19.04638]]
  }
};
