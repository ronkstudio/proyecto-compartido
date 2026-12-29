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
    "columna-serpentina": "2/2d/Snake_column_Hippodrome_Constantinople_2007.jpg",
    "torre-del-reloj-de-dolmabahce": "6/6e/Palacio_de_Dolmabahçe,_Estambul,_Turquía,_2024-09-28,_DD_106.jpg",
    "ortakoy": "6/66/Ortaköy_Mosque_-_Istanbul_-_May_2025.jpg",
    "kuzguncuk": "c/c4/Kuzguncuk_İskelesi_2026-07-05_16.10.00_1783257164.jpeg",
    "kumkap": "3/3f/Kumkapı-night.JPG",
    "kad-koy": "0/09/Kadıköy_p1.JPG",
    "isla-k-nal-ada": "0/0e/Istanbul_(TR),_Kınalıada,_Hafen_--_2024_--_0452.jpg",
    "polonezkoy": "c/c2/Polonezköy_2015-1.jpg",
    "agva": "6/66/Ağva_Yeşilçay_İstanbul_Province.jpg",
    "edirne": "b/b7/Edirne_Roman_Walls_and_Macedonian_Tower_0208.jpg",
    "armagrandi-spina-hotel": "5/54/Armagrandi_Spina_Hotel-Special_Category.jpg",
    "ipek-palas-hotel": "f/f3/Hotel_Ipek_Palas.jpg",
    "avrasya-hostel": "d/d9/Avrasya_Hostel.jpg",
    "sultan-hostel": "4/45/Sultan_Hostel.jpg",
    "cheers-hostel": "b/bb/Cheers_Hostel.jpg",
    "capitol-avm": "c/c7/Capitol_AVM.jpg",
    "zorlu-psm": "7/7d/ZorluCanterTowers.JPG",
    "sinematek-kad-koy": "c/ce/Sinematek_&_Sinemaevi_iç.jpg",
    "sureyya-operas": "a/a9/Istanbul_asv2021-11_img50_Süreyya_Opera.jpg",
    "miniaturk": "8/8d/Hagia_sofia_miniaturk_02824.jpg",
    "iglesia-de-san-jorge": "0/05/Church_of_St._George,_Istanbul_(August_2010).jpg",
    "fortaleza-de-rumelihisar": "e/ed/Rumelihisarı_(8393629929).jpg",
    "fuente-del-kaiser-guillermo": "c/c2/Istanbul_asv2021-11_img36_German_Fountain.jpg",
    "pasaje-cicek": "1/13/Istanbul_Çiçek_Pasajı_-_Cité_de_Pera.jpg",
    "calle-bankalar": "0/0e/Bankalar_Caddesi_Şubat_2012.jpg",
    "museo-militar-de-estambul": "f/ff/Askeri_Müze_970.jpg",
    "museo-de-la-casa-mevlevi-de-galata": "6/6c/Galata_Mevlevihanesi_Müzesi_10.JPG",
    "museo-del-oriente-antiguo": "0/03/İstanbul_-_Sanayi-i_Nefise_Mektebi_(Mimar_Sinan_Güzel_Sanatlar_Üniversitesi)_r2_-_Mart_2013.JPG",
    "parque-de-moda": "c/cb/Moda_Pier_in_April_2026_02.jpg",
    "parque-fenerbahce": "9/9f/Fenerbahçe_Parkı_(23032026)_02.jpg",
    "calle-kadife-kad-koy": "5/54/Kadife_Sokak_Sıra_Evleri_2026-11-06_17.47.29_1793992087.jpg",
    "hammam-de-cemberlitas": "4/40/Istanbul_Alley_02.jpg",
    "hammam-de-bayezid-ii": "7/7d/Beyazit_hammam_DSCF6006.jpg",
    "ferry-eminonu-kad-koy": "a/ac/Sh-Fatih_ferry_at_the_Eminönü_ferry_pier_on_the_Bosphorus_in_Istanbul,_Turkey_001.JPG",
    "isla-heybeliada": "f/f4/Istanbul_(TR),_Burgazada,_Blick_auf_Heybeliada_--_2024_--_0623.jpg",
    "playa-de-kilyos": "b/b3/TuerkeiKilyosSchwarzeMeer.jpg",
    "lago-sapanca": "b/b0/Sapanca_Merkez_-_panoramio.jpg",
    "avenida-abdi-ipekci": "0/06/Abdi_İpekçi_Caddesi.jpg",
    "estadio-de-besiktas": "!e/e6/BJK_İnönü_Stadyumu_-_panoramio.jpg",
    "cine-atlas": "a/a7/Atlas_Sineması,_İstanbul_Sinema_Müzesi.jpg",
    "mirador-de-sapphire": "1/1a/Istanbul_Sapphire_2024_(cropped).jpg",
    "crucero-con-cena-de-nox-bosphorus": "b/b9/20180114_Bosphorus_2829_(26273920388).jpg",
    "club-de-golf-de-atasehir": "c/c4/Ataşehir_Golf_Club.jpg",
    "tower-pub": "7/79/Galata_Tower_on_a_Saturday_Night_(51963037795).jpg",
    "bazar-de-los-libreros-sahaflar-cars-s": "9/91/Sahaflar_Çarşısı_in_March_2025.jpg",
    "bazar-mahmutpasa": "1/10/Mahmutpaşa_Kapısı_2020-01-10_19.19.48_1793196028.JPG",
    "cuartel-de-selimiye": "f/fa/The_Selimiye_Barracks_(8425276098).jpg",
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
    "M11": [["Arnavutköy Hastane", 41.17912, 28.74788], ["Gayrettepe", 41.06676, 29.01051], ["Göktürk", 41.17686, 28.88364], ["Halkalı", 41.01991, 28.76835], ["Halkalı Stadı", 41.05657, 28.77489], ["Hasdal", 41.12123, 28.94674], ["Kargo Terminali", 41.25534, 28.71273], ["Kayaşehir", 41.11733, 28.76588], ["Kağıthane", 41.08002, 28.97646], ["Kemerburgaz", 41.15910, 28.91011], ["Olimpiyatköy", 41.07808, 28.76991], ["Taşoluk", 41.20710, 28.71609], ["İbn Haldun Üniversitesi", 41.13947, 28.79397], ["İhsaniye", 41.24285, 28.80883], ["İstanbul Havalimanı", 41.25585, 28.74261]],
    "M1A · M1B": [["Aksaray", 41.01207, 28.94824], ["Ataköy-Şirinevler", 40.99138, 28.84601], ["Atatürk Havalimanı", 40.97974, 28.82104], ["Bahçelievler", 40.99551, 28.86330], ["Bakırköy-İncirli", 40.99664, 28.87539], ["Bayrampaşa-Maltepe", 41.03412, 28.92032], ["Bağcılar Meydan", 41.03474, 28.85665], ["DTM-İstanbul Fuar Merkezi", 40.98665, 28.82845], ["Davutpaşa - YTÜ", 41.02053, 28.90025], ["Emniyet - Fatih", 41.01743, 28.93963], ["Esenler", 41.03755, 28.88857], ["Kirazlı", 41.03186, 28.84216], ["Kocatepe", 41.04851, 28.89546], ["Menderes", 41.04280, 28.87845], ["Merter", 41.00762, 28.89616], ["Otogar", 41.04011, 28.89462], ["Sağmalcılar", 41.04091, 28.90723], ["Terazidere", 41.03036, 28.89794], ["Topkapı Ulubatlı", 41.02388, 28.93062], ["Yenibosna", 40.98944, 28.83674], ["Yenikapı", 41.00573, 28.95057], ["Zeytinburnu", 41.00171, 28.88958], ["Üçyüzlü", 41.03676, 28.87062]],
    "M2": [["4. Levent", 41.08605, 29.00697], ["Atatürk Oto Sanayi", 41.11819, 29.02396], ["Darüşşafaka", 41.12929, 29.02487], ["Gayrettepe", 41.06913, 29.01105], ["Hacıosman", 41.13988, 29.03035], ["Haliç", 41.02265, 28.96659], ["Levent", 41.07699, 29.01357], ["Osmanbey", 41.05276, 28.98724], ["Sanayi", 41.09424, 29.00498], ["Seyrantepe", 41.10129, 28.99574], ["Taksim", 41.03809, 28.98536], ["Vezneciler", 41.01226, 28.95951], ["Yenikapı", 41.00563, 28.95152], ["İTÜ-Ayazağa", 41.10820, 29.02092], ["Şişhane", 41.02841, 28.97259], ["Şişli", 41.06461, 28.99264]],
    "M3": [["Bakırköy Sahil", 40.97356, 28.86798], ["Başak Konutları", 41.09778, 28.79146], ["Haznedar", 41.00470, 28.87190], ["Kayaşehir Merkez", 41.11903, 28.76638], ["Kirazlı", 41.03205, 28.84308], ["Mahmutbey", 41.05489, 28.83061], ["Metrokent", 41.10820, 28.80162], ["Molla Gürani", 41.02596, 28.84808], ["Onurkent", 41.11354, 28.79047], ["Siteler", 41.08828, 28.79665], ["Toplu Konutlar", 41.10774, 28.76806], ["Turgut Özal", 41.08116, 28.79763], ["Yeni Mahalle", 41.04043, 28.83612], ["Yıldıztepe", 41.01957, 28.85783], ["Özgürlük Meydanı", 40.98179, 28.87431], ["İSTOÇ", 41.06508, 28.82608], ["İkitelli Sanayi", 41.07140, 28.80382], ["İlkyuva", 41.01173, 28.86573], ["İncirli", 40.99765, 28.87532], ["Şehir Hastanesi", 41.10329, 28.77756]],
    "M4": [["Acıbadem", 41.00214, 29.04442], ["Ayrılık Çeşmesi", 41.00007, 29.03052], ["Bostancı", 40.96440, 29.10505], ["Esenkent", 40.92074, 29.16630], ["Fevzi Çakmak - Hastane", 40.88860, 29.26258], ["Göztepe", 40.99389, 29.07060], ["Gülsuyu", 40.92368, 29.15456], ["Hastane Adliye", 40.91625, 29.17805], ["Huzurevi", 40.92992, 29.14679], ["Kadıköy", 40.99038, 29.02221], ["Kartal", 40.90651, 29.21130], ["Kozyatağı", 40.97526, 29.09944], ["Kurtköy", 40.91005, 29.29600], ["Küçükyalı", 40.94883, 29.12187], ["Maltepe", 40.93570, 29.13944], ["Pendik", 40.88862, 29.23835], ["Sabiha Gökçen Havalimanı", 40.90649, 29.31148], ["Soğanlık", 40.91316, 29.19231], ["Tavşantepe", 40.88203, 29.24866], ["Yakacık—Adnan Kahveci", 40.89664, 29.22707], ["Yayalar-Şeyhli", 40.90361, 29.27521], ["Yenisahra", 40.98454, 29.09031], ["Ünalan", 40.99789, 29.06005]],
    "M5": [["Altunizade", 41.02182, 29.04834], ["Altınşehir", 41.01639, 29.14064], ["Bağlarbaşı", 41.02181, 29.03628], ["Bulgurlu", 41.01622, 29.07635], ["Dudullu", 41.01509, 29.16287], ["Fıstıkağacı", 41.02811, 29.02878], ["Hasanpaşa", 40.96856, 29.25506], ["Ihlamurkuyu", 41.01966, 29.13023], ["Kısıklı", 41.02202, 29.06202], ["Meclis", 41.00954, 29.19877], ["Necip Fazıl", 41.01597, 29.17924], ["Samandıra Merkez", 40.98381, 29.23129], ["Sancaktepe", 40.99204, 29.22890], ["Sancaktepe Şehir Hastanesi", 41.00094, 29.21744], ["Sarıgazi", 41.00986, 29.21253], ["Sultanbeyli", 40.96589, 29.27247], ["Veysel Karani", 40.96883, 29.23993], ["Yamanevler", 41.02400, 29.10883], ["Çakmak", 41.02140, 29.11832], ["Çarşı", 41.02581, 29.09721], ["Çekmeköy", 41.01443, 29.18949], ["Ümraniye", 41.02448, 29.08483], ["Üsküdar", 41.02522, 29.01281], ["İmam Hatip Lisesi", 41.01580, 29.15173]],
    "M6": [["Boğaziçi Üniversitesi/Hisarüstü", 41.08539, 29.04563], ["Etiler", 41.08249, 29.03757], ["Levent", 41.07586, 29.01444], ["Nispetiye", 41.07742, 29.02399]],
    "M7": [["Alibeyköy", 41.07917, 28.94959], ["Fulya", 41.06208, 29.00783], ["Giyimkent-Tekstilkent", 41.07138, 28.86672], ["Göztepe", 41.05702, 28.84795], ["Karadeniz Mahallesi", 41.08134, 28.87493], ["Kağıthane", 41.07966, 28.97316], ["Kâzım Karabekir", 41.08546, 28.90855], ["Mahmutbey", 41.05515, 28.83107], ["Mecidiyeköy", 41.06531, 28.99556], ["Nurtepe", 41.07996, 28.96328], ["Oruç Reis - Yüzyıl", 41.06290, 28.85528], ["Veysel Karani-Akşemsettin", 41.07976, 28.92818], ["Yenimahalle", 41.08397, 28.89281], ["Yeşilpınar", 41.08241, 28.91834], ["Yıldız", 41.05401, 29.00984], ["Çağlayan", 41.07080, 28.98063], ["Çırçır Mahallesi", 41.08028, 28.93619]],
    "M8": [["Ayşekadın", 40.96686, 29.08693], ["Bostancı", 40.95176, 29.09685], ["Dudullu", 41.01524, 29.16353], ["Emin Ali Paşa", 40.96064, 29.09391], ["Huzur", 41.02262, 29.15960], ["Kayışdağı", 40.98466, 29.13780], ["Kozyatağı", 40.97739, 29.09994], ["Küçükbakkalköy", 40.97875, 29.11170], ["MODOKO", 41.00711, 29.16207], ["Mevlana", 40.99207, 29.15346], ["Parseller", 41.03126, 29.15268], ["İMES", 41.00010, 29.15644], ["İçerenköy", 40.97872, 29.12632]],
    "M9": [["15 Temmuz", 41.03692, 28.81421], ["29 Ekim Cumhuriyet", 41.00623, 28.81881], ["Ataköy", 40.98001, 28.85629], ["Atatürk Mahallesi", 41.05219, 28.79896], ["Bahariye", 41.05851, 28.79949], ["Doğu Sanayi", 41.01494, 28.81815], ["Halkalı Caddesi", 41.04517, 28.80661], ["MASKO", 41.06399, 28.80427], ["Mimar Sinan", 41.02508, 28.81678], ["Olimpiyat", 41.07964, 28.76708], ["Yenibosna", 40.98946, 28.83812], ["Ziya Gökalp", 41.07469, 28.78641], ["Çobançeşme", 40.99976, 28.82273], ["İkitelli Sanayi", 41.07115, 28.80363]],
    "Marmaray": [["Ataköy", 40.98016, 28.85623], ["Atalar", 40.89878, 29.16912], ["Aydıntepe", 40.85236, 29.29325], ["Ayrılık Çeşmesi", 41.00032, 29.03010], ["Bakırköy", 40.98031, 28.87244], ["Başak", 40.89030, 29.17740], ["Bostancı", 40.95387, 29.09487], ["Cevizli", 40.91002, 29.15596], ["Darıca", 40.79147, 29.39198], ["Erenköy", 40.97163, 29.07631], ["Feneryolu", 40.97872, 29.04883], ["Florya", 40.97297, 28.78765], ["Florya Akvaryum", 40.96787, 28.79708], ["GTÜ-Fatih", 40.80772, 29.36380], ["Gebze", 40.78399, 29.41079], ["Göztepe", 40.97914, 29.06265], ["Güzelyalı", 40.85696, 29.28360], ["Halkalı", 41.01844, 28.76685], ["Kartal", 40.88864, 29.19103], ["Kaynarca", 40.87142, 29.25603], ["Kazlıçeşme", 40.99261, 28.91690], ["Küçükyalı", 40.94621, 29.10717], ["Küçükçekmece", 40.98855, 28.77306], ["Maltepe", 40.92077, 29.13325], ["Mustafa Kemal", 41.00614, 28.77398], ["Osmangazi", 40.79930, 29.38017], ["Pendik", 40.88027, 29.23173], ["Sirkeci", 41.01382, 28.97730], ["Suadiye", 40.96041, 29.08441], ["Söğütlüçeşme", 40.99066, 29.03792], ["Süreyya Plajı", 40.92674, 29.12419], ["Tersane", 40.86117, 29.27337], ["Tuzla", 40.82984, 29.32267], ["Yeni Mahalle", 40.98167, 28.88105], ["Yenikapı", 41.00509, 28.95163], ["Yeşilköy", 40.96273, 28.82488], ["Yeşilyurt", 40.96555, 28.83724], ["Yunus", 40.88452, 29.21037], ["Zeytinburnu-Fişekhane", 40.98585, 28.90551], ["Çayırova", 40.81058, 29.34739], ["Üsküdar", 41.02561, 29.01333], ["İdealtepe", 40.93781, 29.11417], ["İçmeler", 40.84574, 29.30011]],
    "T1 (tranvía)": [["Aksaray", 41.00959, 28.95388], ["Akıncılar", 41.01708, 28.87143], ["Bağcılar", 41.03312, 28.86074], ["Beyazit - Kapali Carsi/Grand Bazaar", 41.00901, 28.96662], ["Beyazıt - Kapalı Çarşı", 41.00909, 28.96665], ["Cevizlibağ-A.Ö.Y.", 41.01594, 28.91166], ["Eminönü", 41.01749, 28.97321], ["Fındıklı - MSÜ", 41.03150, 28.98953], ["Fındıkzade", 41.01177, 28.94041], ["Gülhane", 41.01216, 28.97845], ["Güneştepe", 41.02895, 28.86094], ["Güngören", 41.01524, 28.87744], ["Haseki", 41.01097, 28.94306], ["Kabataş", 41.03444, 28.99275], ["Karaköy", 41.02221, 28.97479], ["Mehmet Akif", 41.00579, 28.88164], ["Merkez Efendi", 41.01045, 28.90951], ["Merter Tekstil Merkezi", 41.01156, 28.88070], ["Mithatpaşa", 41.00339, 28.89989], ["Pazartekke", 41.01821, 28.92716], ["Seyitnizam-Akşemsettin", 41.00420, 28.90736], ["Sirkeci", 41.01514, 28.97591], ["Soğanlı", 41.02055, 28.86756], ["Sultanahmet", 41.00810, 28.97551], ["Tophane", 41.02676, 28.98033], ["Topkapı", 41.01921, 28.91947], ["Yavuz Selim", 41.02351, 28.86402], ["Yusufpaşa", 41.01007, 28.94664], ["Zeytinburnu", 41.00146, 28.89019], ["Çapa - Şehremini", 41.01522, 28.93330], ["Çapa-Şehremini", 41.01528, 28.93334], ["Çemberlitaş", 41.00843, 28.97114]],
    "T4 (tranvía)": [["50. Yıl-Baştabya", 41.08779, 28.86690], ["Ali Fuat Başgil", 41.06845, 28.89560], ["Bosna-Çukurçeşme", 41.06180, 28.90205], ["Cebeci", 41.11241, 28.85752], ["Cumhuriyet Mahallesi", 41.08457, 28.87157], ["Demirkapı", 41.03698, 28.92335], ["Edirnekapı", 41.03131, 28.93405], ["Fetihkapı", 41.02152, 28.92499], ["Hacı Şükrü", 41.09334, 28.86386], ["Karadeniz", 41.07518, 28.88243], ["KİPTAŞ Venezia", 41.08129, 28.87457], ["Mescid-i Selam", 41.11624, 28.85114], ["Rami", 41.04657, 28.91553], ["Sağmalcılar", 41.05737, 28.90677], ["Taşköprü", 41.07257, 28.88771], ["Topkapı", 41.01971, 28.92058], ["Topçular", 41.04161, 28.91953], ["Uluyol-Bereç", 41.05412, 28.91022], ["Vatan", 41.02557, 28.92924], ["Yeni Mahalle", 41.10028, 28.86289], ["Şehitlik", 41.03414, 28.92829]],
    "T5 (tranvía)": [["Alibeyköy Cep Otogarı", 41.08687, 28.94393], ["Alibeyköy Merkez", 41.07371, 28.94596], ["Alibeyköy Metro", 41.07843, 28.94944], ["Ayvansaray", 41.03954, 28.94394], ["Balat", 41.03402, 28.94804], ["Cibali", 41.02423, 28.96029], ["Eminönü", 41.01821, 28.96999], ["Eyüpsultan Devlet Hastanesi", 41.05676, 28.94115], ["Eyüpsultan Teleferik", 41.05056, 28.93516], ["Fener", 41.02861, 28.95445], ["Feshane", 41.04554, 28.93790], ["Küçükpazar", 41.02092, 28.96326], ["Silahtarağa Mahallesi", 41.06486, 28.94293], ["Üniversite", 41.06990, 28.94282]]
  }
};
