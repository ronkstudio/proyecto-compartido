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
    "calle-madero": "6/6f/Calle_Madero_-_Mexico_City.jpg",
    "bosque-de-chapultepec": "e/e7/Sobrevuelos_CDMX_HJ2A5116_(26515134738).jpg",
    "contramar": "5/56/Contramar_(2025)_2.jpg",
    "churreria-el-moro": "9/94/Churrería_El_Moro_entrance,_Centro,_Eje_Central,_December_2025.jpg",
    "el-cardenal-tacuba": "7/7a/El_cardenal.jpg",
    "xochimilco": "5/5d/2025-01-15_Trajineras_Xochimilco_01.jpg",
    "puebla": "2/2d/Catedral_puebla_nocturna.jpg",
    "hotel-geneve-mexico-city": "8/86/Hotel_Geneve,_Mexico_D.F._-_panoramio_(1).jpg",
    "estadio-gnp-seguros": "c/c4/Vista_aérea_del_Autódromo_Hermanos_Rodríguez_01.jpg",
    "museo-interactivo-de-economia": "d/d3/Betlemitas_de_la_ciudad.jpg",
    "casa-luis-barragan": "d/d9/Luis_Barragan_House_exterior_02.jpg",
    "visita-guiada-a-bellas-artes-por-dentro": "e/e0/Atardecer_En_Bellas_Artes_Vertical_(128312121).jpeg",
    "angel-de-la-independencia": "e/ec/Angel_de_la_independencia170409.jpg",
    "avenida-alvaro-obregon": "1/10/Avenida_Álvaro_Obregón,_Colonia_Roma,_Ciudad_de_México..jpg",
    "ajusco": "e/e6/Cumbres_del_Ajusco.jpg",
    "intercontinental-presidente": "6/62/Hotel_PresidenteIntercontinental.JPG",
    "mercado-de-coyoacan": "c/cf/Mercado_de_Coyoacán_-_Mexico_2024_(3).jpg",
    "la-camelia": "8/85/Restaurante_La_Camelia_en_San_Ángel.jpg",
    "salon-tenampa": "f/f5/El_Tenampa_en_Plaza_Garibaldi,_Ciudad_de_México_02.jpg",
    "hotel-habita": "3/32/Hotel_Hábita_-_panoramio.jpg",
    "bazar-del-sabado": "5/52/Fachada_del_bazar_del_sábado.JPG",
    "el-palacio-de-hierro-polanco": "4/45/Palacio_de_Hierro_(Polanco).jpg",
    "hipodromo-de-las-americas": "d/df/Hipódromo_de_las_Américas_(acceso)_02.JPG",
    "handshake-speakeasy": "4/44/Handshake_Speakeasy.jpg",
    "cablebus": "1/1f/Cabina_del_cablebús_línea_3.jpg",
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
    "Línea 1": [["Balbuena", 19.42311, -99.10252], ["Balderas", 19.42717, -99.14890], ["Boulevard Puerto Aéreo", 19.41990, -99.09628], ["Candelaria L1", 19.42958, -99.12090], ["Chapultepec", 19.42073, -99.17683], ["Cuauhtémoc", 19.42569, -99.15459], ["Gómez Farías", 19.41636, -99.09032], ["Insurgentes", 19.42379, -99.16297], ["Isabel la Católica", 19.42635, -99.13788], ["Juanacatlán", 19.41298, -99.18201], ["Merced", 19.42554, -99.12551], ["Moctezuma", 19.42711, -99.11041], ["Observatorio", 19.39829, -99.20044], ["Pantitlán", 19.41639, -99.07470], ["Pino Suárez", 19.42591, -99.13295], ["Salto del Agua", 19.42696, -99.14338], ["San Lázaro", 19.42994, -99.11423], ["Sevilla", 19.42194, -99.17077], ["Tacubaya", 19.40256, -99.18779], ["Zaragoza", 19.41196, -99.08262]],
    "Línea 12": [["Atlalilco", 19.35279, -99.10624], ["Calle 11", 19.32051, -99.08589], ["Culhuacán", 19.33691, -99.10894], ["Eje Central", 19.36136, -99.15149], ["Ermita", 19.35975, -99.14134], ["Hospital 20 de Noviembre", 19.37195, -99.17076], ["Insurgentes Sur", 19.37367, -99.17881], ["Lomas Estrella", 19.32217, -99.09568], ["Mexicaltzingo", 19.35766, -99.12269], ["Mixcoac", 19.37569, -99.18674], ["Nopalera", 19.29991, -99.04596], ["Olivos", 19.30427, -99.05947], ["Parque de los Venados", 19.37064, -99.15878], ["Periférico Oriente", 19.31763, -99.07454], ["San Andrés Tomatlán", 19.32811, -99.10444], ["Tezonco", 19.30625, -99.06520], ["Tlaltenco", 19.29432, -99.02409], ["Tláhuac", 19.28607, -99.01433], ["Zapata", 19.37066, -99.16485], ["Zapotitlán", 19.29665, -99.03421]],
    "Línea 2": [["Allende", 19.43553, -99.13688], ["Bellas Artes", 19.43617, -99.14112], ["Chabacano L2", 19.40919, -99.13559], ["Colegio Militar", 19.44923, -99.17181], ["Cuatro Caminos", 19.45957, -99.21598], ["Cuitláhuac", 19.45723, -99.18150], ["Ermita", 19.36194, -99.14287], ["General Anaya", 19.35324, -99.14500], ["Hidalgo", 19.43750, -99.14713], ["Nativitas", 19.37939, -99.14020], ["Normal", 19.44455, -99.16736], ["Panteones", 19.45868, -99.20304], ["Pino Suárez", 19.42467, -99.13291], ["Popotla", 19.45288, -99.17550], ["Portales", 19.36990, -99.14158], ["Revolución", 19.43906, -99.15390], ["San Antonio Abad", 19.41604, -99.13452], ["San Cosme", 19.44190, -99.16070], ["Tacuba", 19.45942, -99.18826], ["Tasqueña", 19.34376, -99.13966], ["Viaducto", 19.40079, -99.13691], ["Villa de Cortés", 19.38757, -99.13896], ["Xola", 19.39519, -99.13781], ["Zócalo/Tenochtitlan", 19.43250, -99.13225]],
    "Línea 3": [["Balderas", 19.42728, -99.14895], ["Centro Médico", 19.40639, -99.15515], ["Copilco", 19.33607, -99.17710], ["Coyoacán", 19.36158, -99.17079], ["Deportivo 18 de Marzo", 19.48505, -99.12555], ["División del Norte", 19.37974, -99.15902], ["Etiopía/Plaza de la Transparencia", 19.39568, -99.15600], ["Eugenia", 19.38613, -99.15719], ["Guerrero", 19.44499, -99.14510], ["Hidalgo", 19.43724, -99.14691], ["Hospital General", 19.41372, -99.15324], ["Indios Verdes", 19.49532, -99.11940], ["Juárez", 19.43327, -99.14768], ["La Raza", 19.46859, -99.13993], ["Miguel Ángel de Quevedo", 19.34623, -99.18080], ["Niños Héroes", 19.41945, -99.15042], ["Potrero", 19.47713, -99.13201], ["Tlatelolco", 19.45501, -99.14318], ["Universidad", 19.32438, -99.17387], ["Viveros-Derechos Humanos", 19.35434, -99.17511], ["Zapata", 19.37075, -99.16463]],
    "Línea 4": [["Bondojito", 19.46442, -99.11209], ["Canal del Norte", 19.44881, -99.11614], ["Candelaria L4", 19.42880, -99.11939], ["Consulado L4", 19.45757, -99.11404], ["Fray Servando", 19.42159, -99.12051], ["Jamaica", 19.41090, -99.12173], ["Martín Carrera", 19.48501, -99.10425], ["Morelos", 19.43967, -99.11812], ["Santa Anita", 19.40290, -99.12166], ["Talismán", 19.47435, -99.10797]],
    "Línea 5": [["Aragón", 19.45142, -99.09563], ["Autobuses del Norte", 19.47841, -99.14041], ["Consulado L5", 19.45477, -99.11311], ["Eduardo Molina", 19.45116, -99.10477], ["Hangares", 19.42405, -99.08763], ["Instituto del Petróleo", 19.48885, -99.14454], ["La Raza", 19.46915, -99.13620], ["Misterios", 19.46285, -99.12992], ["Oceanía", 19.44416, -99.08651], ["Pantitlán", 19.41503, -99.07422], ["Politécnico", 19.50017, -99.14905], ["Terminal Aérea", 19.43364, -99.08856], ["Valle Gómez", 19.45883, -99.11940]],
    "Línea 6": [["Deportivo 18 de Marzo", 19.48340, -99.12495], ["El Rosario", 19.50504, -99.19952], ["Ferrería/Arena Ciudad de México", 19.49068, -99.17391], ["Instituto del Petróleo", 19.49101, -99.14812], ["La Villa-Basílica", 19.48160, -99.11845], ["Lindavista", 19.48806, -99.13507], ["Martín Carrera", 19.48232, -99.10585], ["Norte 45", 19.48865, -99.16299], ["Tezozómoc", 19.49494, -99.19603], ["UAM-Azcapotzalco", 19.49090, -99.18629], ["Vallejo", 19.48978, -99.15612]],
    "Línea 7": [["Aquiles Serdán", 19.49068, -99.19532], ["Auditorio", 19.42498, -99.19226], ["Barranca del Muerto", 19.36155, -99.18926], ["Camarones", 19.47910, -99.19003], ["Constituyentes", 19.41175, -99.19138], ["El Rosario", 19.50468, -99.20013], ["Mixcoac", 19.37624, -99.18761], ["Polanco", 19.43357, -99.19095], ["Refinería", 19.46960, -99.19046], ["San Antonio", 19.38465, -99.18662], ["San Joaquín", 19.44499, -99.19179], ["San Pedro de los Pinos", 19.39157, -99.18581], ["Tacuba", 19.45812, -99.18721], ["Tacubaya", 19.40217, -99.18675]],
    "Línea 8": [["Aculco", 19.37331, -99.10766], ["Apatlaco", 19.37915, -99.10951], ["Atlalilco", 19.35596, -99.10133], ["Bellas Artes", 19.43690, -99.14041], ["Cerro de la Estrella", 19.35599, -99.08569], ["Chabacano", 19.41022, -99.13379], ["Constitución de 1917", 19.34592, -99.06374], ["Coyuya", 19.39834, -99.11350], ["Doctores", 19.42144, -99.14322], ["Escuadrón 201", 19.36490, -99.10955], ["Garibaldi/Lagunilla", 19.44393, -99.13872], ["Iztacalco", 19.38809, -99.11204], ["Iztapalapa", 19.35774, -99.09356], ["La Viga", 19.40666, -99.12626], ["Obrera", 19.41320, -99.14405], ["Salto del Agua", 19.42722, -99.14199], ["San Juan de Letrán", 19.43150, -99.14129], ["Santa Anita", 19.40415, -99.12068], ["UAM-I", 19.35100, -99.07480]],
    "Línea 9": [["Centro Médico", 19.40652, -99.15502], ["Chabacano", 19.40845, -99.13401], ["Chilpancingo", 19.40590, -99.16853], ["Ciudad Deportiva", 19.40836, -99.09067], ["Jamaica", 19.40909, -99.12239], ["Lázaro Cárdenas", 19.40714, -99.14445], ["Mixiuhca", 19.40833, -99.11264], ["Pantitlán", 19.41585, -99.07188], ["Patriotismo", 19.40603, -99.17875], ["Puebla", 19.40712, -99.08183], ["Tacubaya", 19.40146, -99.18776], ["Velódromo", 19.40854, -99.10255]],
    "Línea A": [["Acatitla", 19.36515, -99.00616], ["Agrícola Oriental", 19.40496, -99.07010], ["Canal de San Juan", 19.39912, -99.05999], ["Guelatao", 19.38552, -99.03621], ["La Paz", 19.35123, -98.96123], ["Los Reyes", 19.35895, -98.97759], ["Pantitlán", 19.41579, -99.07160], ["Peñón Viejo", 19.37373, -99.01758], ["Santa Marta", 19.36040, -98.99584], ["Tepalcates", 19.39163, -99.04686]],
    "Línea B": [["Bosque de Aragón", 19.45841, -99.06882], ["Buenavista", 19.44603, -99.15175], ["Ciudad Azteca", 19.53495, -99.02723], ["Deportivo Oceanía", 19.45125, -99.07880], ["Ecatepec", 19.51561, -99.03581], ["Garibaldi/Lagunilla", 19.44378, -99.13713], ["Guerrero", 19.44489, -99.14509], ["Impulsora", 19.48620, -99.04873], ["Lagunilla", 19.44318, -99.13092], ["Morelos", 19.43883, -99.11930], ["Múzquiz", 19.50198, -99.04181], ["Nezahualcóyotl", 19.47334, -99.05437], ["Oceanía", 19.44606, -99.08678], ["Olímpica", 19.52185, -99.03309], ["Plaza Aragón", 19.52894, -99.02993], ["Ricardo Flores Magón", 19.43684, -99.10316], ["Romero Rubio", 19.44091, -99.09410], ["Río de Remedios", 19.49112, -99.04657], ["San Lázaro", 19.43270, -99.11229], ["Tepito", 19.44273, -99.12367], ["Villa de Aragón", 19.46180, -99.06083]]
  }
};
