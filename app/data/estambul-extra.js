/* Datos complementarios de Estambul (tarjeta #274): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.estambul = {
  tz: "Europe/Istanbul",

  /* Pasaporte de Estambul: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🕌", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museo" },
    { id: "mezquitas", icon: "🕌", name: "Cúpulas y minaretes", desc: "3 mezquitas", n: 3, sub: "Mezquita" },
    { id: "hammam", icon: "♨️", name: "Baño turco", desc: "Un hammam", n: 1, sub: "Hammam" },
    { id: "bazar", icon: "🛍️", name: "Entre bazares", desc: "2 bazares o mercados", n: 2, sub: "Bazares y mercados" },
    { id: "barco", icon: "⛴️", name: "Por el agua", desc: "Un paseo en barco o ferry", n: 1, sub: "Paseos en barco y cruceros" },
    { id: "pescado", icon: "🐟", name: "Pescado del Bósforo", desc: "Un restaurante de pescado", n: 1, sub: "Pescados y mariscos" },
    { id: "desayuno", icon: "🍳", name: "Desayuno a la turca", desc: "2 cafés y desayunos", n: 2, sub: "Cafés y desayunos" },
    { id: "islas", icon: "🏝️", name: "Islas de los Príncipes", desc: "Una isla", n: 1, sub: "Islas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇹🇷", name: "Estambulita honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/estambul-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["santa-sofia", "mezquita-azul", "palacio-de-topkap", "cisterna-basilica", "gran-bazar", "mezquita-de-suleymaniye"],
    1: ["capitol-avm", "kidzania-estambul", "cine-atlas"]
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
      "Revisar en la web oficial del gobierno turco (evisa.gov.tr) si necesitás visa según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Instalar un traductor y la app del transporte",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Adaptador de enchufe (en Turquía se usa el enchufe europeo de dos patas redondas)",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Cubrirte hombros y rodillas para entrar a las mezquitas, y llevar algo para el pelo si sos mujer",
      "Tener a mano algo de efectivo para puestos chicos",
      "Mirar el pronóstico: en invierno hace frío y llueve"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Estambul", icon: "🕌", filter: { q: "clásico" }, cover: "santa-sofia" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museo" }, cover: "museos-arqueologicos-de-estambul" },
    { name: "Mezquitas", icon: "🕌", filter: { cat: "ver", sub: "Mezquita" }, cover: "mezquita-azul" },
    { name: "Hammams", icon: "♨️", filter: { cat: "tours", sub: "Hammam" }, cover: "hammam-de-cagaloglu" },
    { name: "Bazares y mercados", icon: "🛍️", filter: { cat: "compras", sub: "Bazares y mercados" }, cover: "bazar-de-las-especias" },
    { name: "Cocina turca", icon: "🥙", filter: { cat: "comer", sub: "Cocina turca" }, cover: "ciya-sofras" },
    { name: "Pescados y mariscos", icon: "🐟", filter: { cat: "comer", sub: "Pescados y mariscos" } },
    { name: "Estambul gratis", icon: "💸", filter: { prices: [0] }, cover: "mezquita-azul" },
    { name: "Por el agua", icon: "⛴️", filter: { cat: "tours", sub: "Paseos en barco y cruceros" }, cover: "paseo-en-barco-por-el-bosforo" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" } },
    { name: "Excursiones de un día", icon: "🌲", filter: { cat: "escapadas" }, cover: "isla-buyukada" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Sultanahmet", barrios: ["Sultanahmet"] },
    { name: "Bazares y Cuerno de Oro", barrios: ["Eminönü y Fatih", "Balat y Fener"] },
    { name: "Gálata y Beyoğlu", barrios: ["Karaköy y Gálata", "Beyoğlu y Taksim"] },
    { name: "Bósforo", barrios: ["Beşiktaş y Ortaköy", "Bósforo y alrededores"] },
    { name: "Lado asiático", barrios: ["Kadıköy y Moda", "Üsküdar"] },
    { name: "Islas de los Príncipes", barrios: ["Islas de los Príncipes"] }
  ],
  zonasDosDias: [["Sultanahmet y bazares", [0, 1]], ["Gálata, Bósforo y lado asiático", [2, 3, 4]]],
  zonaChicos: 3,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos", regalos: "regalos",
    lluvia: "lluvia", llueve: "lluvia", guia: "tours", guias: "tours", visita: "tours",
    kebab: "cocina turca", kebabs: "cocina turca", doner: "pides", donner: "pides", baklava: "dulces", te: "çay",
    banos: "hammam", bano: "hammam", turco: "hammam", mezquita: "mezquita", mezquitas: "mezquita", museo: "museo", museos: "museo",
    ferry: "barco", barco: "barco", crucero: "barco", puente: "puente", playa: "playa", bazar: "bazar", bazares: "bazar",
    kiosco: "bakkal", almacen: "bakkal", supermercado: "supermercado"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [4], when: "Abril", icon: "🌷", name: "Festival de los Tulipanes", desc: "Millones de tulipanes florecen en los parques de la ciudad, como Emirgan, junto al Bósforo." },
    { m: [5], when: "5 y 6 de mayo", icon: "🌸", name: "Hıdırellez", desc: "Fiesta popular turca que empieza la noche del 5 de mayo y termina el 6." },
    { m: [7], when: "Julio", icon: "🎷", name: "Festival de Jazz de Estambul", desc: "Un festival que se hace todos los julios, con artistas de todo el mundo." },
    { m: [10], when: "28 y 29 de octubre", icon: "🇹🇷", name: "Día de la República", desc: "Feriado nacional por la proclamación de la República el 29 de octubre de 1923, con festejos desde la tarde del día 28." },
    { m: [11], when: "Noviembre", icon: "🏃", name: "Maratón de Estambul", desc: "El único maratón del mundo cuyo recorrido pasa por dos continentes. Habrá cortes de calles." },
    { m: [3, 5], when: "Fecha cambia cada año (en 2027, marzo y mayo)", icon: "🌙", name: "Fiestas religiosas (Bayram)", desc: "Las fiestas del calendario islámico, como la Fiesta del Sacrificio (Kurban Bayramı), cambian de fecha cada año: la ciudad se llena de gente y muchos comercios cierran. Consultá el calendario oficial antes de viajar." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🥙", title: "Comer en Estambul", items: [
      { t: "Desayuno turco", d: "Un desayuno de varios platitos con queso, aceitunas, huevos y pan, siempre con té." },
      { t: "Lokantas", d: "Son comedores simples donde los platos del día están en una vitrina: señalás lo que querés." },
      { t: "Pescado en el puerto", d: "Cerca del puente de Gálata y en los muelles se venden sándwiches de pescado y pescado a la parrilla." },
      { t: "Propina", d: "En restaurantes sentados es habitual dejar algo; confirmá en la cuenta si el servicio ya está incluido." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Llamá al 112 para ambulancia, policía o bomberos." },
      { t: "Farmacias (eczane)", d: "En turco se llaman eczane: buscalas en el mapa con ese nombre." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-estambul.md). */
  photos: {
    "santa-sofia": "2/22/Hagia_Sophia_Mars_2013.jpg",
    "mezquita-azul": "1/12/Exterior_of_Sultan_Ahmed_I_Mosque_in_Istanbul,_Turkey_002.jpg",
    "palacio-de-topkap": "a/ac/Topkapi_Palace_Seen_From_Harem.JPG",
    "cisterna-basilica": "a/ae/Cisterna_Basílica,_Estambul,_Turquía,_2024-09-28,_DD_58-60_HDR.jpg",
    "palacio-de-dolmabahce": "a/a7/Palacio_de_Dolmabahçe,_Estambul,_Turquía,_2024-09-29,_DD_24.jpg",
    "torre-de-galata": "f/f7/Istanbul_asv2020-02_img48_Galata_Tower.jpg",
    "gran-bazar": "1/1a/Ворота_Beyazıt_.jpg",
    "bazar-de-las-especias": "6/68/Spice_Bazaar_Istanbul_Feb_2020,_img_2.jpg",
    "mezquita-de-suleymaniye": "3/38/SüleymaniyeMosqueIstanbul_(cropped).jpg",
    "torre-de-la-doncella": "6/62/Istanbul_asv2020-02_img53_Maiden's_Tower.jpg",
    "iglesia-de-san-salvador-en-chora": "e/e0/Chora_Church_2024.jpg",
    "mezquita-nueva": "7/79/Mezquita_Nueva,_Estambul,_Turquía,_2024-09-29,_DD_39-41_HDR.jpg",
    "mezquita-de-rustem-pasha": "4/44/Rüstem_Pasha_Mosque_in_2024_5321.jpg",
    "mezquita-sehzade": "f/fd/Princova_mešita.jpg",
    "mezquita-de-ortakoy": "2/23/Istanbul_asv2020-02_img61_Ortaköy_Mosque.jpg",
    "mezquita-de-nusretiye": "8/8d/Nusretiye_Mosque_-_March_2022.jpg",
    "mezquita-de-yeni-valide": "1/12/Istanbul_asv2021-11_img09_Yeni_Valide_Mosque.jpg",
    "mezquita-de-zeyrek": "0/09/Molla_Zeyrek_Camii.jpg",
    "mezquita-yavuz-selim": "7/79/Yavuz_Selim_Mosque_DSCF6829.jpg",
    "iglesia-de-santa-irene": "1/13/Hagia_Eirene,_Topkapi_Palace.JPG",
    "pequena-santa-sofia": "d/df/Sergius_and_Bacchus.jpg",
    "iglesia-de-pammakaristos": "1/13/2014_Pammakaristos_Church_(1).jpg",
    "hipodromo-de-constantinopla": "d/d4/Sultanahmet_Square_(Hippodrome),_Istanbul.jpg",
    "obelisco-de-teodosio": "b/bc/Obelisco_de_Teodosio,_Estambul,_Turquía,_2024-09-28,_DD_129.jpg",
    "columna-de-constantino": "9/9d/Gurlitt_Constantine_column_with_statue.jpg",
    "acueducto-de-valente": "7/75/Unkapanı_-İstanbul_-_panoramio.jpg",
    "cisterna-de-teodosio": "a/ad/Theodosius_cistern_08.jpg",
    "fortaleza-de-anadoluhisar": "d/d4/Anadolu_Hisarı_in_2024_(cropped).jpg",
    "palacio-de-beylerbeyi": "1/13/Bosfor_B17-35.jpg",
    "palacio-de-y-ld-z": "b/b5/İstanbul_5716.jpg",
    "pabellon-de-kucuksu": "7/7b/Exterior_view_of_Küçüksu_Palace_(1).jpg",
    "palacio-de-c-ragan": "5/54/Istanbul_asv2020-02_img59_Çırağan_Palace.jpg",
    "palacio-de-ihlamur": "a/a8/Ihlamur_Palace_Ceremonial_House_01.jpg",
    "palacio-de-ibrahim-pasha": "c/c0/Turkish_and_Islamic_Arts_Museum_01.jpg",
    "fuente-de-ahmed-iii": "f/f1/Brunnen_Sultan_Ahmet_III.JPG",
    "estacion-de-sirkeci": "2/22/Bahnhofsfront-Istanbul-Sirkeci_retouched.jpg",
    "estacion-de-haydarpasa": "d/d4/Haydarpasa_train_station.jpg",
    "puente-de-galata": "f/f7/Galata_Bridge_From_Tower.JPG",
    "torre-del-reloj-de-y-ld-z": "0/00/Istanbul_asv2021-10_img13_Yıldız_Clock_Tower.jpg",
    "sinagoga-ahrida": "a/a2/Ahrida_Sinagogu_2026-02-16_12.07.01_1790963496.jpg",
    "sinagoga-neve-shalom": "8/8d/Neve_Şalom,_Istanbul.jpg",
    "plaza-taksim": "e/ef/Istanbul_Taksim.png",
    "avenida-istiklal": "1/15/Istanbul,_İstiklâl_Caddesi,_2023.jpg",
    "balat": "1/15/Balat_houses.jpg",
    "fener": "1/1d/A_street_in_Phanar_-_P1030378.JPG",
    "cengelkoy": "e/ee/Çengelköy.jpg",
    "arnavutkoy": "6/60/Arnavutkoy-SA400006.jpg",
    "bebek": "6/6a/İstanbul_-_Bebek,_Beşiktaş_r3_-_Şub_2013.JPG",
    "emirgan": "d/df/İstanbul_-_Emirgan,_Sarıyer_2_-_Şub_2013.JPG",
    "cihangir": "0/04/View_from_Cihangir.jpg",
    "nisantas": "3/32/Nişantaşı_2010-11_Yılbaşı_Süslemeleri.jpg",
    "moda": "8/86/Kadiköymodadtrassenbahn.jpg",
    "karakoy": "7/7f/T1_Karaköy,_20220623_(3).jpg",
    "cukurcuma": "2/2a/Çukurcuma_Caddesi_with_Galata_tower.jpg",
    "sirkeci": "6/62/Sirkeci_3.jpg",
    "parque-gulhane": "d/d6/Topkapi2.JPG",
    "torre-de-caml-ca": "f/fa/Camlica_Tower.jpg",
    "museo-de-arte-turco-e-islamico": "c/c0/Turkish_and_Islamic_Arts_Museum_01.jpg",
    "museo-de-los-mosaicos-del-gran-palacio": "4/41/Mosaic_museum_Istanbul_2007_021.jpg",
    "museo-pera": "0/0e/Istanbul_Beyoglu_Pera_museum.jpg",
    "museo-de-la-inocencia": "2/23/The_Museum_of_Innocence.jpg",
    "istanbul-modern": "e/ec/Outside_view_of_the_Istanbul_Modern,_2022.jpg",
    "museo-rahmi-m-koc": "5/5b/Istanbul_asv2021-11_img15_Rahmi_Koç_Museum.jpg",
    "panorama-1453": "2/24/Panorama_1453_History_Museum.JPG",
    "museo-sak-p-sabanc": "5/56/Dali-at-Sabanci-museum.jpg",
    "museo-naval": "6/6a/IstanbulNavalMuseum01.JPG",
    "museo-del-juguete": "7/75/MuzeumhracekIstanbul_budova.JPG",
    "pudding-shop": "0/0a/Pudding_Shop,_Istanbul.jpg",
    "hammam-de-cagaloglu": "2/21/Cağaloğlu_Hamam.jpg",
    "hammam-de-suleymaniye": "2/2e/Süleymaniye_Hammam_from_outside,_2024.jpg",
    "hammam-de-mahmut-pasha": "6/68/Mahmut_Pasha_Hamam_DSCF1319.jpg",
    "hammam-de-tahtakale": "c/ca/Tahtakale_hamam_DSCF1601.jpg",
    "isla-buyukada": "8/81/Büyükada.JPG",
    "parque-natural-de-buyukada": "1/1b/Büyükada_Nature_Park.jpg",
    "faro-de-sile": "9/9d/Şile_6921.jpg",
    "monte-uludag": "a/ab/Uludag.JPG",
    "parque-nacional-lago-abant": "d/d0/Abant_Panorama.JPG",
    "pera-palace-hotel": "8/8f/Istanbul_asv2020-02_img39_Pera_Palace_Hotel.jpg",
    "swissotel-the-bosphorus": "c/cf/Swissotel_Istanbul.jpg",
    "hilton-istanbul-bosphorus": "b/b8/Istanbul_Hilton.JPG",
    "crowne-plaza-istanbul-old-city": "e/ef/Istanbul_asv2020-02_img05_Crowne_Plaza_Old_City.jpg",
    "kanyon": "f/fc/Istanbul_Kanyon.jpg",
    "zorlu-center": "7/7d/ZorluCanterTowers.JPG",
    "istinye-park": "1/13/İstinye_Park.jpg",
    "istanbul-cevahir": "2/2f/Cevahir_Shopping_Mall_in_Istanbul.jpg",
    "akmerkez": "7/7f/Istanbul_Akmerkez_3.jpg",
    "bazar-arasta": "f/f1/2013-01-03_Istanbul_11.jpg",
    "estadio-sukru-saracoglu": "6/67/Sukrusaracoglu.jpg",
    "estadio-recep-tayyip-erdogan": "5/55/Stadion_Kasimpasa.JPG",
    "marina-de-kalam-s-setur": "0/06/Kalamış_sahilden_yat_limanı_01.jpg",
    "sala-de-conciertos-cemal-resit-rey": "0/09/Cemal_Reşit_Rey_Concert_Hall_02.jpg",
    "centro-cultural-ataturk": "3/34/Istanbul_asv2021-10_img08_Taksim_AKM.jpg",
    "parque-emirgan-emirgan-korusu": "f/fa/Emirgan_04325.jpg",
    "parque-macka": "a/ac/Istanbul_asv2020-02_img71_Maçka_Gondola.jpg",
    "parque-y-ld-z": "7/71/Yildiz_Park_02.jpg",
    "parque-tematico-isfanbul-vialand": "9/94/Vialand_Theme_Park,_İstanbul_p3.jpg",
  },

  /* Estaciones: todavía no están (son opcionales). */
  stations: {
  }
};
