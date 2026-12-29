/* Datos complementarios de Santiago de Chile (tarjeta #316): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.santiago = {
  tz: "America/Santiago",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "barrios-historicos", icon: "🏘️", name: "De barrio en barrio", desc: "3 barrios o calles", n: 3, sub: "Barrios y calles" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y ferias" },
    { id: "nieve", icon: "🏔️", name: "Rumbo a la cordillera", desc: "2 salidas de nieve", n: 2, sub: "Nieve" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇨🇱", name: "Santiaguino honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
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
      "Pasaporte o documento vigente y una copia en el celular",
      "Revisar en la web oficial qué necesitás para entrar según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Declarar frutas, verduras y alimentos en la aduana",
      "Comprar y cargar la tarjeta bip!",
      "Guardar el comprobante de ingreso hasta salir del país"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "plaza-de-armas" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-nacional-de-bellas-artes" },
    { name: "Barrios para caminar", icon: "🏘️", filter: { cat: "ver", sub: "Barrios y calles" }, cover: "barrio-lastarria" },
    { name: "Viñas y vino", icon: "🍷", filter: { q: "vino" }, cover: "visita-a-vina-santa-rita" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "mercado-central" },
    { name: "Nieve y cordillera", icon: "🏔️", filter: { cat: "escapadas", sub: "Nieve" }, cover: "valle-nevado" },
    { name: "Santiago gratis", icon: "💸", filter: { prices: [0] }, cover: "cerro-santa-lucia" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "zoologico-nacional" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" }, cover: "valparaiso" }
  ],

  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Lastarria y Bellavista", barrios: ["Lastarria y Bellas Artes", "Bellavista y cerro San Cristóbal"] },
    { name: "Providencia", barrios: ["Providencia"] },
    { name: "Yungay y Brasil", barrios: ["Yungay y Brasil", "Estación Central y sur"] },
    { name: "Las Condes y Vitacura", barrios: ["Las Condes y Vitacura"] },
    { name: "Barrio Italia y Ñuñoa", barrios: ["Barrio Italia y Ñuñoa"] },
    { name: "Fuera de Santiago", barrios: ["Fuera de Santiago"] }
  ],
  zonasDosDias: [["Centro, Lastarria y Bellavista", [0, 1]], ["Providencia, Yungay y Las Condes", [2, 3, 4]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", once: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", futbol: "fútbol", nieve: "esquí", ski: "esquí",
    vino: "vino", vina: "vino", vinas: "vino", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial",
    kiosco: "almacén", almacen: "almacén", botilleria: "almacén", super: "supermercado", museo: "museo", museos: "museo"
  },

  /* Calendario: fechas en docs/fuentes-santiago.md. */
  events: [
    { m: [1], when: "Enero", icon: "🎭", name: "Santiago a Mil", desc: "Un gran festival de teatro y artes escénicas, con funciones en salas y en la calle." },
    { m: [2], when: "Febrero", icon: "🎤", name: "Festival de Viña del Mar", desc: "El festival de la canción más conocido de la región, en la vecina Viña del Mar." },
    { m: [3], when: "Marzo", icon: "🎸", name: "Lollapalooza Chile", desc: "Festival de música de varios días. Las entradas se compran con tiempo." },
    { m: [4], when: "Abril", icon: "🏃", name: "Maratón de Santiago", desc: "La carrera corta calles buena parte de la mañana." },
    { m: [3, 4], when: "El domingo siguiente a Pascua", icon: "🐎", name: "Fiesta de Cuasimodo", desc: "Procesiones a caballo en localidades del valle central." },
    { m: [6], when: "Fines de junio", icon: "🌅", name: "We Tripantu", desc: "El año nuevo mapuche, alrededor del solsticio de invierno." },
    { m: [9], when: "18 y 19 de septiembre", icon: "🇨🇱", name: "Fiestas Patrias", desc: "El Dieciocho: fondas, empanadas, asados y cueca. Muchos negocios cierran y los viajes se llenan." }
  ],

  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 131 pide una ambulancia y el 133 llama a Carabineros." },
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
    "barrio-lastarria": "2/29/Barrio_Lastarria_2025_1.jpg",
    "cambio-de-guardia-en-la-moneda": "2/21/Palacio_de_La_Moneda_-_miguelreflex.jpg",
    "hotel-plaza-nunoa": "5/54/Hotel_Plaza_Ñuñoa_2023.jpg",
    "parque-metropolitano-de-santiago": "0/00/Cumbres_Parque_Metropolitano_de_Santiago.jpg",
    "visita-a-vina-concha-y-toro": "4/4f/Entrada_Viña_Concha_y_Toro.jpg",
    "cascada-de-las-animas": "!5/55/Cascada_de_las_Animas.jpg",
    "hyatt-place-vitacura": "7/78/Hyatt_Place_Santiago-Vitacura,_Vitacura,_Santiago_20260322.jpg",
    "pueblito-los-dominicos": "1/18/Parque_Los_Dominicos,_Las_Condes,_Santiago_20230929.jpg",
    "gran-sala-sinfonica-nacional": "b/bd/Gran_Sala_Sinfónica_Nacional,_Universidad_de_Chile,_Providencia,_Santiago_20260531_01.jpg",
    "ocean-pacific": "2/29/Ocean_Pacific's_Buque_Insignia,_Santiago_20240501.jpg",
    "aqui-esta-coco": "0/0c/Restaurante_Aquí_Está_Coco_-_Santiago_-_Chile_-_panoramio.jpg",
    "borago": "e/ee/Boragó,_Vitacura,_Santiago_20240610_01.jpg",
    "rubaiyat": "e/ec/Rubaiyat_Chile,_Vitacura,_Santiago_20250803.jpg",
    "hostal-providencia": "7/76/A_room_at_the_Hostal_Providencia_in_Santiago.jpg",
    "hotel-foresta": "7/70/Vista_del_Hotel_Foresta_desde_cerro_Santa_Lucía_-_A740174.jpg",
    "hotel-fundador": "0/0e/Escultura_de_León_en_el_pórtico_del_Hotel_Blue_Tree_Fundador.jpg",
    "caminata-al-cerro-san-cristobal": "4/41/Mirador_El_Hundimiento,_Cerro_San_Cristóbal_A74136420240121.jpg",
    "plaza-de-armas": "3/3e/Plaza_de_Armas.JPG",
    "catedral-metropolitana": "3/37/Catedral_Metropolitana_de_Santiago_I.jpg",
    "palacio-de-la-moneda": "2/21/Palacio_de_La_Moneda_-_miguelreflex.jpg",
    "museo-chileno-de-arte-precolombino": "c/cc/Palacio_de_la_Real_Aduana,_Santiago_20231109.jpg",
    "museo-historico-nacional": "1/1e/Palacio_de_la_Real_Audiencia,_Santiago_20230521.jpg",
    "museo-nacional-de-bellas-artes": "c/c5/Museo_Nacional_de_Bellas_Artes,_Santiago_20230311.jpg",
    "museo-de-la-memoria-y-los-derechos-humanos": "b/b7/Museo_de_la_Memoria_y_los_Derechos_Humanos.jpg",
    "museo-nacional-de-historia-natural": "3/36/Museo_Nacional_de_Historia_Natural,_Santiago_20230520_01.jpg",
    "museo-ferroviario-de-santiago": "4/4b/Locomotora_chilena_306,_año_1911,_de_vía_o_trocha_ancha,_Museo_Ferroviario,_Santiago_de_Chile.JPG",
    "centro-cultural-la-moneda": "f/f5/CCPLM1.jpg",
    "centro-cultural-gabriela-mistral": "5/53/Centro_Cultural_Gabriela_Mistral,_Santiago_20230422.jpg",
    "la-chascona": "2/2c/La_Chascona,_Providencia,_Santiago_20240119.jpg",
    "iglesia-de-san-francisco": "4/4b/231a.JPG",
    "iglesia-de-santo-domingo": "7/77/Iglesia_de_Santo_Domingo,_Santiago_20230521.jpg",
    "palacio-de-los-tribunales-de-justicia": "3/3c/2017_Santiago_de_Chile_-_Edificio_de_los_Tribunales_de_Justicia.jpg",
    "biblioteca-nacional": "b/b8/Biblioteca_nacional_1.JPG",
    "posada-del-corregidor": "3/3c/2017_Santiago_de_Chile_-_Esmeralda_749,_casa_colonial.jpg",
    "londres-38": "5/55/Londres_38,_Santiago_20190718_15.jpg",
    "parque-por-la-paz-villa-grimaldi": "1/15/Villa_Grimaldi,_Santiago,_Peñaloén._Chile.jpg",
    "estacion-mapocho": "b/bd/Chile_Estacion_Mapocho.jpg",
    "estacion-central": "9/9b/Estación_Central,_Santiago_20230520_02.jpg",
    "palacio-cousino": "4/4b/Palacio_Cousino_20171129_fRF01.jpg",
    "cerro-santa-lucia": "c/cf/Vista_lateral_Cerro_Santa_Lucia.jpg",
    "parque-forestal": "a/a1/Parque_Florestal_-_Santiago_-_Chile_(14764391608).jpg",
    "parque-quinta-normal": "e/e9/Laguna_del_Parque_Quinta_Normal,_Santiago_20230520_04.jpg",
    "cumbre-del-cerro-san-cristobal": "2/20/San_Cristóbal_altura.jpg",
    "parque-bicentenario": "5/55/Parque_Bicentenario,_Vitacura,_Santiago_20200314_02.jpg",
    "parque-araucano": "a/a8/Parque_Araucano_(39032558055).jpg",
    "gran-torre-santiago": "8/85/Costanera_Center_at_evening_(cropped).jpg",
    "cementerio-general": "f/fd/Cementerio_General_fachada.jpg",
    "barrio-bellavista": "e/e9/Calle_Antonia_López_de_Bello,_Recoleta,_Santiago_20240119.jpg",
    "barrio-italia": "0/0b/Casa_Caupolicán_2018.jpg",
    "barrio-yungay": "d/df/Monumento_El_Roto_Chileno_-_A742387.jpg",
    "barrio-concha-y-toro": "8/8c/2017_Santiago_de_Chile_-_calle_Concha_y_Toro,_Santiago_Centro.jpg",
    "barrio-paris-londres": "3/3a/Barrio_Paris_Londres_07_(14824723736).jpg",
    "peluqueria-francesa": "d/d8/Barrios_Yungay_y_Brasil.jpg",
    "museo-de-la-solidaridad-salvador-allende": "8/8b/2017_Santiago_de_Chile_-_Museo_de_la_Solidaridad_Salvador_Allende_-_Casa_Heiremans_Brockmann_-_Av._República_475.jpg",
    "museo-de-arte-colonial-de-san-francisco": "c/c8/Museo_Colonial_-_Santiago.jpg",
    "museo-vicuna-mackenna": "b/bb/Museo_Nacional_Benjamín_Vicuña_Mackenna,_Providencia,_Santiago_20240412_04.jpg",
    "museo-de-arte-popular-americano": "3/32/Museo_de_Arte_Popular_Americano,_Centro_Cultural_Gabriela_Mistral,_Santiago_20250617_04.jpg",
    "museo-ralli": "2/25/Museo_Ralli,_Vitacura,_Santiago_20260322_01.jpg",
    "museo-de-artes-visuales": "7/7f/Museo_de_Artes_Visuales,_Santiago_20230815.jpg",
    "la-piojera": "1/1a/La_Piojera,_Santiago_20200203_05.jpg",
    "la-batuta": "5/53/La_Batuta.jpg",
    "barrio-lastarria-de-noche": "5/59/Barrio_Lastarria_2.jpg",
    "plaza-nunoa": "4/45/Municipalidad_Plaza_Ñuñoa_-_A740218.jpg",
    "isidora-goyenechea": "6/6f/Las_Condes_(39220418904).jpg",
    "bar-del-ritz-carlton": "2/22/The_Ritz-Carlton,_Santiago_20220619.jpg",
    "funicular-de-santiago": "a/ad/Funicular_de_Santiago.jpg",
    "visita-a-vina-santa-carolina": "f/fb/Bodegas_de_Viña_Santa_Carolina_en_Rodrigo_de_Araya_01.JPG",
    "visita-guiada-al-cementerio-general": "f/fd/Cementerio_General_fachada.jpg",
    "visita-guiada-al-teatro-municipal": "c/ca/Teatro_Municipal,_Santiago_20230521_01.jpg",
    "visita-guiada-al-palacio-cousino": "4/4b/Palacio_Cousino_20171129_fRF01.jpg",
    "visita-a-vina-santa-rita": "b/bb/Casona_Viña_Santa_Rita_N_de_Monumento_244.JPG",
    "valparaiso": "6/68/Intendencia3.JPG",
    "vina-del-mar": "4/4c/Palacio_Vergara,_Viña_del_Mar_20210725_16.jpg",
    "isla-negra": "3/37/Isla_Negra_(Chile).JPG",
    "algarrobo": "2/26/Panoramica_Algarrobo.JPG",
    "la-sebastiana": "1/16/Casa_Museo_La_Sebastiana_01.jpg",
    "casa-de-isla-negra": "6/63/Isla_Negra_20171109_fRF19.jpg",
    "embalse-el-yeso": "6/67/Laguna_Negra_y_Embalse_El_Yeso.jpg",
    "monumento-natural-el-morado": "e/e2/Laguna_glaciar_2.jpg",
    "banos-morales": "f/fd/BañosMorales.JPG",
    "reserva-rio-clarillo": "4/41/Río_Clarillo.jpg",
    "sewell": "4/49/Chile,_Sewell_en_nieve_(2959968911).jpg",
    "farellones": "d/d1/Season_finish.JPG",
    "valle-nevado": "8/82/Vista_de_Valle_Nevado.jpg",
    "la-parva": "f/f8/La_Parva,_centro_de_esquí_(2011D2021A).jpg",
    "el-colorado": "4/44/El_Colorado_ski.jpg",
    "portillo": "6/68/Estación_Portillo_2024.jpg",
    "the-ritz-carlton-santiago": "2/22/The_Ritz-Carlton,_Santiago_20220619.jpg",
    "mandarin-oriental-santiago": "d/dc/Mandarin_Oriental,_Las_Condes,_Santiago_20230305_01.jpg",
    "santiago-marriott": "0/03/Santiago_Marriott_Hotel,_Las_Condes,_Santiago_20230326.jpg",
    "mercado-central": "3/3b/Mercado_Central,_Santiago_20230324.jpg",
    "la-vega-central": "a/a5/Vega_Central,_Santiago_20190715_07.jpg",
    "persa-biobio": "e/e0/Entrada_posterior_Persa_Biobió.JPG",
    "mercado-de-providencia": "d/d9/Servicio_Nacional_de_Turismo,_Providencia,_Santiago_20210905_49.jpg",
    "costanera-center": "6/64/Vista_Parcial_de_Santiago_de_Chile_2013.jpg",
    "parque-arauco": "5/58/Parque_Arauco,_Las_Condes,_Santiago_20230421_02.jpg",
    "alto-las-condes": "a/a6/Alto_Las_Condes,_Santiago_20220417_02.jpg",
    "mall-apumanque": "d/d6/Apumanque,_Las_Condes,_Santiago_20230422.jpg",
    "casacostanera": "e/e1/Casacostanera,_Vitacura,_Santiago_20230423_02.jpg",
    "club-hipico-de-santiago": "a/a1/Club_Hípico_de_Santiago_05.jpg",
    "hipodromo-chile": "7/75/Metahch_001.JPG",
    "estadio-nacional": "2/2a/Estadio_Nacional_-_A741105.jpg",
    "estadio-monumental": "0/0e/Estadio_Monumental_2009.jpg",
    "parque-natural-aguas-de-ramon": "f/ff/Parque_natural_aguas_de_ramon.JPG",
    "cerro-manquehue": "5/58/25juli09_Manquehue_01.jpg",
    "parque-padre-hurtado": "1/11/Parque_Padre_Hurtado.jpg",
    "piscina-tupahue": "c/c5/Piscina_Tupahue,_Parque_Metropolitano_de_Santiago.jpg",
    "club-de-golf-los-leones": "d/d8/Club_de_Golf_Los_Leones_03.jpg",
    "esqui-en-valle-nevado": "8/82/Vista_de_Valle_Nevado.jpg",
    "esqui-en-la-parva": "0/02/La_Parva.jpg",
    "club-de-polo-san-cristobal": "4/40/Club_de_Polo_y_Equitación_San_Cristóbal,_Vitacura,_Santiago_20240610.jpg",
    "estadio-san-carlos-de-apoquindo": "1/13/Complejo_Deportivo_San_Carlos_de_Apoquindo.jpg",
    "teatro-municipal-de-santiago": "c/ca/Teatro_Municipal,_Santiago_20230521_01.jpg",
    "museo-interactivo-mirador": "c/c1/Museo_Interactivo_Mirador-01.jpg",
    "fantasilandia": "6/6c/Fantasilandia_2016.jpg",
    "zoologico-nacional": "4/49/Acceso_ZOO_Nacional_CHILE.jpg",
    "parque-o-higgins": "f/f7/Stgo.JPG",
    "santander-arena": "0/08/Movistar_arena_2018.jpg",
    "centro-cultural-estacion-mapocho-ferias-y-shows": "6/6c/Centro_Cultural_Estación_Mapocho,_Santiago_20200203_02.jpg",
    "cine-arte-normandie": "a/a7/20260830_Cine_Arte_Normandie.jpg",
    "el-biografo": "d/d7/Cine_El_Biógrafo,_Santiago_20230421.jpg",
    "teatro-nescafe-de-las-artes": "9/9c/Teatro_Nescafé_de_las_Artes.jpg",
    "teatro-oriente": "8/8e/Teatro_Oriente,_Providencia,_Santiago_20210808.jpg",
    "matucana-100": "1/14/Centro_Cultural_Matucana_100,_Estación_Central,_Santiago_20231014.jpg",
    "teatro-caupolican": "7/70/Teatro_Caupolicán,_Santiago_20230519_02.jpg",
    "museo-al-aire-libre-parque-de-las-esculturas": "c/ca/Parque_de_las_Esculturas_(49656421873).jpg",
    "parque-ines-de-suarez": "7/74/Parque_Inés_de_Suárez_en_2025_03.jpg",
    "pomaire": "e/e6/Pomaire_106.jpg"
  },

  stations: {
    "Línea 1": [["Alcántara", -33.41543, -70.58999], ["Baquedano", -33.43741, -70.63405], ["Ecuador", -33.45591, -70.69974], ["El Golf", -33.41660, -70.59571], ["Escuela Militar", -33.41347, -70.58269], ["Estación Central", -33.45081, -70.67897], ["Hernando de Magallanes", -33.40792, -70.55584], ["La Moneda", -33.44486, -70.65488], ["Las Rejas", -33.45753, -70.70676], ["Los Dominicos", -33.40787, -70.54500], ["Los Héroes", -33.44632, -70.66102], ["Los Leones", -33.42203, -70.60857], ["Manquehue", -33.40930, -70.56927], ["Manuel Montt", -33.42854, -70.61965], ["Neptuno", -33.45158, -70.72266], ["Pajaritos", -33.45747, -70.71545], ["Pedro de Valdivia", -33.42547, -70.61381], ["República", -33.44769, -70.66714], ["Salvador", -33.43271, -70.62610], ["San Alberto Hurtado", -33.45419, -70.69228], ["San Pablo", -33.44519, -70.72311], ["Santa Lucía", -33.44245, -70.64475], ["Tobalaba", -33.41846, -70.60211], ["Universidad Católica", -33.43975, -70.63991], ["Universidad de Chile", -33.44385, -70.65067], ["Universidad de Santiago", -33.45284, -70.68656], ["Unión Latinoamericana", -33.44935, -70.67336]],
    "Línea 2": [["Cementerios", -33.41398, -70.64362], ["Cerro Blanco", -33.42275, -70.64508], ["Ciudad del Niño", -33.50954, -70.65667], ["Copa Lo Martínez", -33.57079, -70.67344], ["Departamental", -33.50244, -70.65465], ["Dorsal", -33.39696, -70.64276], ["Einstein", -33.40594, -70.64319], ["El Bosque", -33.54663, -70.66679], ["El Llano", -33.48259, -70.64940], ["El Parrón", -33.52643, -70.66143], ["Franklin", -33.47659, -70.64952], ["Hospital El Pino", -33.58288, -70.67684], ["La Cisterna", -33.53837, -70.66462], ["Lo Ovalle", -33.51728, -70.65885], ["Lo Vial", -33.49683, -70.65304], ["Los Héroes", -33.44608, -70.66048], ["Observatorio", -33.56027, -70.67054], ["Parque O'Higgins", -33.46166, -70.65682], ["Patronato", -33.42973, -70.64713], ["Puente Cal y Canto", -33.43279, -70.65300], ["Rondizzoni", -33.46966, -70.65640], ["San Miguel", -33.48872, -70.65109], ["Santa Ana", -33.43809, -70.65998], ["Toesca", -33.45346, -70.65846], ["Vespucio Norte", -33.38077, -70.64635], ["Zapadores", -33.39094, -70.64246]],
    "Línea 3": [["Cardenal Caro", -33.37326, -70.68635], ["Chile España", -33.45492, -70.59814], ["Conchalí", -33.39790, -70.66961], ["Fernando Castillo Velasco", -33.45212, -70.55811], ["Ferrocarril", -33.36548, -70.70553], ["Hospitales", -33.41768, -70.65648], ["Irarrázaval", -33.45500, -70.62806], ["Lo Cruzat", -33.36685, -70.71977], ["Los Libertadores", -33.36545, -70.69199], ["Matta", -33.45829, -70.64307], ["Monseñor Eyzaguirre", -33.45321, -70.61352], ["Parque Almagro", -33.45139, -70.65058], ["Plaza Chacabuco", -33.40678, -70.66099], ["Plaza Egaña", -33.45354, -70.57083], ["Plaza Quilicura", -33.36574, -70.72889], ["Plaza de Armas", -33.43745, -70.65269], ["Puente Cal y Canto", -33.43276, -70.65326], ["Universidad de Chile", -33.44412, -70.65175], ["Villa Frei", -33.45469, -70.58148], ["Vivaceta", -33.38539, -70.67965], ["Ñuñoa", -33.45414, -70.60524]],
    "Línea 5": [["Baquedano", -33.43756, -70.63328], ["Barrancas", -33.45298, -70.73902], ["Bellas Artes", -33.43665, -70.64413], ["Bellavista de La Florida", -33.51953, -70.60004], ["Blanqueado", -33.44135, -70.70665], ["Camino Agrícola", -33.49180, -70.61754], ["Carlos Valdovinos", -33.48641, -70.61920], ["Cumming", -33.43916, -70.66853], ["Del Sol", -33.49024, -70.75310], ["Gruta de Lourdes", -33.43803, -70.69102], ["Irarrázaval", -33.45302, -70.62885], ["Laguna Sur", -33.46216, -70.73789], ["Las Parcelas", -33.47528, -70.73997], ["Lo Prado", -33.44343, -70.71675], ["Mirador", -33.51332, -70.60592], ["Monte Tabor", -33.48229, -70.74542], ["Parque Bustamante", -33.44281, -70.63197], ["Pedrero", -33.50796, -70.61245], ["Plaza de Armas", -33.43728, -70.65029], ["Plaza de Maipú", -33.50994, -70.75729], ["Pudahuel", -33.44488, -70.74113], ["Quinta Normal", -33.44038, -70.68029], ["Rodrigo de Araya", -33.47783, -70.62228], ["San Joaquín", -33.49934, -70.61585], ["San Pablo", -33.44416, -70.72241], ["Santa Ana", -33.43824, -70.65964], ["Santa Isabel", -33.44712, -70.63044], ["Santiago Bueras", -33.49624, -70.75742], ["Vicente Valdés", -33.52641, -70.59682], ["Ñuble", -33.46755, -70.62472]],
    "Línea 6": [["Bío Bío", -33.47662, -70.64218], ["Cerrillos", -33.48345, -70.69556], ["Estadio Nacional", -33.46304, -70.60629], ["Franklin", -33.47668, -70.64945], ["Inés de Suárez", -33.43872, -70.60732], ["Lo Valledor", -33.47842, -70.68090], ["Los Leones", -33.42078, -70.60809], ["Presidente Pedro Aguirre Cerda", -33.47869, -70.66479], ["Ñuble", -33.46747, -70.62510], ["Ñuñoa", -33.45429, -70.60494]]
  }
};
