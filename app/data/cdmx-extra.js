/* Datos complementarios de Ciudad de México (tarjeta #284): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.cdmx = {
  tz: "America/Mexico_City",

  /* Pasaporte de Ciudad de México: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "barrios-historicos", icon: "🏘️", name: "De barrio en barrio", desc: "3 barrios o calles", n: 3, sub: "Barrios y calles" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y ferias" },
    { id: "taquero", icon: "🌮", name: "Taco a taco", desc: "3 taquerías", n: 3, sub: "Taquerías y antojitos" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇲🇽", name: "Chilango honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/cdmx-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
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
      "Revisar en la web oficial del gobierno si necesitás visa o autorización según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Tomarte el primer día con calma por la altura",
      "Llevar abrigo para la noche y protector solar para el día",
      "Comprar y cargar la tarjeta de movilidad"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "zocalo" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-nacional-de-antropologia" },
    { name: "Barrios para caminar", icon: "🏘️", filter: { cat: "ver", sub: "Barrios y calles" }, cover: "centro-de-coyoacan" },
    { name: "Zonas arqueológicas", icon: "🗿", filter: { q: "arqueología" }, cover: "teotihuacan" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "mercado-de-jamaica" },
    { name: "Taquerías", icon: "🌮", filter: { cat: "comer", sub: "Taquerías y antojitos" } },
    { name: "Ciudad de México gratis", icon: "💸", filter: { prices: [0] }, cover: "angel-de-la-independencia" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "zoologico-de-chapultepec" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Polanco y Chapultepec", barrios: ["Polanco y Chapultepec"] },
    { name: "Coyoacán y San Ángel", barrios: ["Coyoacán y San Ángel"] },
    { name: "Roma y Condesa", barrios: ["Roma y Condesa"] },
    { name: "Reforma y Juárez", barrios: ["Reforma y Juárez"] },
    { name: "Fuera del centro", barrios: ["Fuera del centro"] }
  ],
  zonasDosDias: [["Centro Histórico y Chapultepec", [0, 1]], ["Coyoacán, Roma y Reforma", [2, 3, 4]]],
  zonaChicos: 1,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial", taco: "taquería", tacos: "taquería",
    kiosco: "tienda de abarrotes", almacen: "tienda de abarrotes", tiendita: "tienda de abarrotes", abarrotes: "tienda de abarrotes", supermercado: "supermercado", museo: "museo", museos: "museo", piramides: "arqueología", trajineras: "trajinera"
  },

  /* Calendario: fechas en docs/fuentes-cdmx.md. */
  events: [
    { m: [2], when: "Febrero", icon: "🎨", name: "Zona Maco", desc: "Una gran feria de arte contemporáneo, con muestras y actividades en distintos puntos de la ciudad." },
    { m: [3], when: "Mediados de marzo", icon: "🎸", name: "Vive Latino", desc: "Festival de música con grupos mexicanos y de otros países. Las entradas se compran con tiempo." },
    { m: [4], when: "Principios de abril", icon: "🎭", name: "Festival del Centro Histórico", desc: "Música, danza, teatro y arte en lugares históricos del centro." },
    { m: [6], when: "Último sábado de junio", icon: "🌈", name: "Marcha del Orgullo", desc: "Una marcha muy concurrida por el centro: hay calles cortadas y mucha gente en el metro." },
    { m: [7], when: "Mediados de julio", icon: "💐", name: "Feria de las Flores de San Ángel", desc: "Adornos de flores, muestras y conciertos en el barrio de San Ángel." },
    { m: [8], when: "Cuarto domingo de agosto", icon: "🏃", name: "Maratón de la Ciudad de México", desc: "La carrera corta calles buena parte de la mañana." },
    { m: [9], when: "15 y 16 de septiembre", icon: "🇲🇽", name: "Fiestas de la Independencia", desc: "El Grito en el Zócalo la noche del 15 y el desfile militar el 16. Hay muchísima gente en el centro." },
    { m: [10, 11], when: "De mediados de octubre a mediados de noviembre", icon: "💀", name: "Día de Muertos", desc: "Ofrendas, flores de cempasúchil, desfiles y una gran ofrenda en el Zócalo. Reservá alojamiento con tiempo." },
    { m: [12], when: "12 de diciembre", icon: "🕯️", name: "Día de la Virgen de Guadalupe", desc: "Peregrinos de todo el país llegan a la Basílica de Guadalupe. La zona se llena." },
    { m: [12], when: "Del 16 al 24 de diciembre", icon: "🪅", name: "Posadas", desc: "Reuniones y fiestas de la temporada navideña, con piñatas y ponche." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 911 atiende policía, bomberos y ambulancia." },
      { t: "Medicamentos", d: "Antes de viajar con medicamentos, consultá la web oficial del gobierno y de tu embajada." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  /* Fotos: se cargan con meterfotos. */
  photos: {
    "zocalo": "6/6e/Panorámicas_CDMX_IMG_4013_(25660958945).jpg",
    "catedral-metropolitana": "b/b3/Catedral_Metropolitana_de_la_Ciudad_de_México_1.jpg",
    "templo-mayor": "1/19/Templo_Mayor_50.jpg",
    "palacio-nacional": "b/bc/Palacio_Nacional,_México_D.F.,_México,_2013-10-16,_DD_119.JPG",
    "palacio-de-bellas-artes": "e/e0/Atardecer_En_Bellas_Artes_Vertical_(128312121).jpeg",
    "palacio-postal": "9/92/Palacio_Postal_Version_2.jpg",
    "casa-de-los-azulejos": "c/cb/Casa_de_Azulejos_3.jpg",
    "plaza-de-santo-domingo": "e/e7/Fuente_de_la_Plaza_de_Santo_Domingo.JPG",
    "alameda-central": "1/1f/Alameda_Central_CDMX_IMG_0731_(25892685445).jpg",
    "antiguo-colegio-de-san-ildefonso": "3/3a/Antiguo_Colegio_de_San_Ildefonso_-_2026_-_74.jpg",
    "museo-nacional-de-arte": "6/66/Vista_del_MUNAL_en_la_Ciudad_de_México.JPG",
    "museo-franz-mayer": "2/22/CourtyardFranzMayer.JPG",
    "museo-de-la-ciudad-de-mexico": "f/f6/Museo_de_la_Ciudad_de_México._Fotografía_Viviana_Martínez_2017.jpg",
    "museo-mural-diego-rivera": "4/4e/Museo_Mural_Diego_Rivera.jpg",
    "museo-memoria-y-tolerancia": "e/e9/Museo_Memoria_y_Tolerancia_2.jpg",
    "museo-del-estanquillo": "f/f7/MuseoEstanquillo20230702_ohs01.jpg",
    "la-ciudadela": "0/08/Centro_de_la_Imagen,_México.jpg",
    "plaza-de-las-tres-culturas": "5/5c/PLAZA_DE_LAS_TRES_CULTURAS-1.jpg",
    "museo-nacional-de-antropologia": "9/94/Musee_National_Anthropologie-Entree.jpg",
    "castillo-de-chapultepec": "4/4f/Vista_aérea_del_Castillo_de_Chapultepec_7.jpg",
    "museo-tamayo": "f/f7/Museo_Rufino_Tamayo_-_Mexico_2024.jpg",
    "museo-de-arte-moderno": "3/30/Museo_de_Arte_Moderno_DSC0023_(35557149325).jpg",
    "museo-soumaya-plaza-carso": "d/da/Museo_Soumaya_Plaza.jpg",
    "museo-jumex": "c/c9/Museo_Júmex_front.jpg",
    "museo-de-historia-natural": "5/53/Museo_de_Historia_Natural_y_Cultura_Ambiental_05.jpg",
    "polanco": "2/2c/Polanco_Skyline_Mexico_City_DF.jpg",
    "paseo-de-la-reforma": "a/aa/Blick_auf_den_Paseo_de_la_Reforma.jpg",
    "zona-rosa": "1/10/Copenhague_Zona_Rosa_May2015.JPG",
    "colonia-roma": "f/f9/Plaza_Río_de_Janeiro_Colonia_Roma.JPG",
    "la-condesa": "1/13/Fountain_at_Plaza_Popcatépetl,_col._Hipódromo,_Condesa,_Mexico_City.JPG",
    "parque-mexico": "0/0d/Parque_México.JPG",
    "parque-espana": "8/83/Monumento_al_Gral._Lázaro_Cárdenas.jpg",
    "museo-del-objeto-del-objeto": "d/d4/FacadeMODO.jpg",
    "biblioteca-vasconcelos": "d/d0/Biblioteca_Vasconcelos,_Ciudad_de_México,_México,_2015-07-20,_DD_13-15_HDR.jpg",
    "museo-del-chopo": "7/7d/Fachada_del_Museo_Universitario_del_Chopo_02.jpg",
    "museo-frida-kahlo": "4/4c/Museo_Frida_Kahlo.JPG",
    "museo-casa-de-leon-trotsky": "f/fe/MUSEO_CASA_DE_LEON_TROTSKY_1.jpg",
    "museo-anahuacalli": "0/04/Anahuacalli3.JPG",
    "centro-de-coyoacan": "e/e7/Mexico.DF.Coyoacan.JardinHidalgo.01.jpg",
    "san-angel": "d/d7/Cerrada_de_Amargura.jpg",
    "museo-de-el-carmen": "a/a1/El_Carmen_Church_San_Angel.jpg",
    "ciudad-universitaria": "7/74/Biblioteca_and_Torre_des_Humanidades_I_from_Las_Islas,_Ciudad_Universitaria,_Mexico_City.jpg",
    "basilica-de-guadalupe": "0/06/Museo_de_la_Basilica_-_Sanctuary_of_Guadalupe_-_Mexico_2024.jpg",
    "parque-ecologico-de-xochimilco": "7/7f/Chinampas_Xochimilco.jpg",
    "mercado-roma": "4/41/Mercado_Roma_at_night.jpg",
    "pujol": "8/8d/Pujol_Restaurant_(40553682022).jpg",
    "quintonil": "5/53/Quintonil_Exterior.jpg",
    "rosetta": "e/ec/Rosetta_(2026).jpg",
    "cafe-de-tacuba": "4/48/Cafe_de_Tacuba_02.jpg",
    "plaza-garibaldi": "9/94/PLAZA_EN_GARIBALDI.jpg",
    "torre-latinoamericana": "7/70/Mexico_df_-_Torre_Latinoamerica.jpg",
    "monumento-a-la-revolucion": "f/f7/Monumento_a_la_revolucion2020.jpg",
    "cerro-de-la-estrella": "5/57/Vista_aérea_del_Cerro_de_la_Estrella_05.jpg",
    "desierto-de-los-leones": "3/38/Antiguo_covento_del_desierto_de_los_leones.jpg",
    "teotihuacan": "a/a7/ZA77_Teotihuacán_edo_de_mex_Herberto_de_la_rosa.jpg",
    "tula": "a/ac/Tula,_Pyramid_B_(20660295926).jpg",
    "cholula": "4/48/Church_at_the_mountain's_foot_(Unsplash).jpg",
    "taxco": "a/a3/Santa_Prisca_en_medio_de_Taxco.JPG",
    "tepoztlan": "1/14/Montaje_de_Tepoztlán.jpg",
    "cuernavaca": "a/a5/Montaje_de_Cuernavaca.jpg",
    "nevado-de-toluca": "2/28/Vista_del_Nevado_de_Toluca.jpg",
    "parque-nacional-el-tepeyac": "2/2b/Parque_Nacional_del_Tepeyac.jpg",
    "valle-de-bravo": "c/c0/PanVBravoSpires3.JPG",
    "tequisquiapan": "9/9a/KioskTequis.jpg",
    "malinalco": "a/ab/Mexico.Mex.Malinalco.Panorama.01.jpg",
    "grutas-de-cacahuamilpa": "3/32/58Cacahuamilpa.JPG",
    "mercado-de-la-merced": "0/06/Hall2MercedDF.JPG",
    "mercado-de-san-juan": "9/96/DeliSanJuanDF.JPG",
    "mercado-de-jamaica": "c/c2/Girasoles_en_el_mercado_de_Jamaica.jpg",
    "mercado-de-sonora": "9/9a/MercadoSonoraMexicoCity.JPG",
    "mercado-de-artesanias-la-ciudadela": "f/fe/ArtesaniasCiudadela.JPG",
    "tianguis-cultural-del-chopo": "0/01/Tianguis_Cultural_del_Chopo_-_7.JPG",
    "reforma-222": "3/31/Complejo_Reforma_222.jpg",
    "antara-polanco": "7/70/Antara_Set_Dominguez.jpg",
    "centro-santa-fe": "9/91/Centro_Santa_Fe.jpg",
    "avenida-presidente-masaryk": "e/e7/Avenida_Presidente_Masaryk,_Polanco.jpg",
    "plaza-carso": "2/26/Plaza_Carso_Mexico.jpg",
    "perisur": "6/61/Perisur_mall.jpg",
    "mercado-abelardo-rodriguez": "3/3c/HeavyAbRodMktDF.JPG",
    "mercado-de-medellin": "4/40/Mercado_Medellín.jpg",
    "estadio-azteca": "0/07/Vista_aérea_del_Estadio_Azteca_-_2026_-_02.jpg",
    "arena-mexico": "3/34/ArenaMexicoDF.JPG",
    "estadio-alfredo-harp-helu": "c/c3/Estadio_Alfredo_Harp_Helú_(2019).jpg",
    "autodromo-hermanos-rodriguez": "8/8d/Formula_1_2016_-i---i-_(30061627393).jpg",
    "fronton-mexico": "2/27/Frontón_Mexico2.jpg",
    "estadio-olimpico-universitario": "f/f0/Estadio_Olímpico_Universitario_-_2026_-_04.jpg",
    "alberca-olimpica-francisco-marquez": "e/ef/Alberca_Olímpica_Francisco_Márquez.jpg",
    "viveros-de-coyoacan": "2/24/CirclePathViverosCoyoacanDF.JPG",
    "bosque-de-tlalpan": "1/15/Bosque_de_Tlalpan.jpg",
    "parque-tezozomoc": "9/97/Lago_Tezozómoc.jpg",
    "universum": "8/81/UniversumUNAM76.JPG",
    "cineteca-nacional": "d/da/Cineteca_Nacional_01.jpg",
    "auditorio-nacional": "c/c2/Ciudad_de_Mexico_-_1194_-_Auditorio_Nacional.jpg",
    "acuario-inbursa": "4/43/Acuario_Inbursa_entrance.jpg",
    "zoologico-de-chapultepec": "d/d3/Dgzentradachapultepec.JPG",
    "papalote-museo-del-nino": "b/ba/Edifico_en_el_Papalote_Museo_del_Niño.jpg",
    "six-flags-mexico": "3/30/Six_Flags_Mexico_2.png",
    "teatro-de-la-ciudad-esperanza-iris": "d/db/Teatro_de_la_Ciudad_de_Mexico.jpg",
    "teatro-metropolitan": "e/e5/TEATRO_METROPOLITAN_EN_EL_D._F..jpg",
    "planetario-luis-enrique-erro": "a/a2/Planetario_Luis_Enrique_Erro_-_fachada.jpg",
    "casa-del-lago": "1/10/Casa_del_Lago_2.JPG",
    "parque-bicentenario": "b/b5/Parque_Bicentenario,_D.f..JPG"
  },

  /* Estaciones: todavia no estan (son opcionales). */
  stations: {
  }
};
