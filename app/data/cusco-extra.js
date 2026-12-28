/* Datos complementarios de Cusco (tarjeta #401): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.cusco = {
  tz: "America/Lima",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "incas", icon: "🪨", name: "Huella inca", desc: "4 sitios incas", n: 4, sub: "Sitios incas" },
    { id: "iglesias", icon: "⛪", name: "Campanas y claustros", desc: "3 iglesias o conventos", n: 3, sub: "Iglesias y conventos" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y calles" },
    { id: "cusquena", icon: "🍲", name: "Sabor cusqueño", desc: "2 lugares de cocina cusqueña", n: 2, sub: "Cocina cusqueña" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🌈", name: "Cusqueño honorario", desc: "20 lugares visitados", n: 20 }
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
      "Comprar la entrada de Machu Picchu y el tren con anticipación",
      "Consultar a un médico si tenés dudas por la altura",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Descansar el primer día por la altura",
      "Acordar el precio del taxi antes de subir",
      "Conseguir monedas y billetes chicos"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "plaza-de-armas-del-cusco" },
    { name: "Sitios incas", icon: "🪨", filter: { cat: "ver", sub: "Sitios incas" }, cover: "sacsayhuaman" },
    { name: "Iglesias y conventos", icon: "⛪", filter: { cat: "ver", sub: "Iglesias y conventos" }, cover: "catedral-del-cusco" },
    { name: "Miradores", icon: "🌅", filter: { cat: "ver", sub: "Miradores" }, cover: "cristo-blanco" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y calles" }, cover: "mercado-de-san-pedro" },
    { name: "Cusco gratis", icon: "💸", filter: { prices: [0] }, cover: "plaza-de-san-blas" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio", sub: "Con chicos" }, cover: "awana-kancha" },
    { name: "Valle Sagrado", icon: "🌽", filter: { cat: "escapadas", sub: "Valle Sagrado" }, cover: "pueblo-de-ollantaytambo" },
    { name: "Excursiones", icon: "⛰️", filter: { cat: "escapadas" }, cover: "salineras-de-maras" }
  ],

  zones: [
    { name: "Plaza de Armas y San Blas", barrios: ["Plaza de Armas", "San Blas"] },
    { name: "San Pedro y El Sol", barrios: ["San Pedro y San Francisco", "Avenida El Sol y Qoricancha"] },
    { name: "Las alturas del Cusco", barrios: ["Sacsayhuamán y alrededores", "San Cristóbal y Santa Ana"] },
    { name: "Wanchaq", barrios: ["Wanchaq y La Cultura"] },
    { name: "Valle Sagrado", barrios: ["Pisac", "Urubamba y Maras", "Ollantaytambo"] },
    { name: "Machu Picchu", barrios: ["Machu Picchu Pueblo"] },
    { name: "Fuera de Cusco", barrios: ["Fuera de Cusco"] }
  ],
  zonasDosDias: [["El centro y sus alturas", [0, 1, 2]], ["Valle Sagrado y Machu Picchu", [4, 5]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", lonche: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", futbol: "fútbol", ruinas: "inca", incas: "inca",
    shopping: "compras", souvenirs: "recuerdos", mall: "centro comercial", malls: "centro comercial",
    kiosco: "bodega", almacen: "bodega", super: "supermercado", museo: "museo", museos: "museo",
    trekking: "caminata", senderismo: "caminata", aguascalientes: "machu picchu"
  },

  /* Calendario: fechas en docs/fuentes-cusco.md. */
  events: [
    { m: [2, 3], when: "Febrero o marzo", icon: "🎉", name: "Carnaval", desc: "Comparsas, agua y espuma en las calles y pueblos." },
    { m: [3, 4], when: "Lunes Santo", icon: "⛪", name: "Señor de los Temblores", desc: "La gran procesión del patrono de la ciudad, en Semana Santa." },
    { m: [5, 6], when: "Antes de Corpus Christi", icon: "🏔️", name: "Qoyllur Rit'i", desc: "Peregrinación andina a la montaña, con danzas." },
    { m: [5, 6], when: "Mayo o junio", icon: "🕯️", name: "Corpus Christi", desc: "Las imágenes de las parroquias recorren la Plaza de Armas." },
    { m: [6], when: "24 de junio", icon: "☀️", name: "Inti Raymi", desc: "La fiesta del sol, desde el Qoricancha hasta Sacsayhuamán. Reservá con mucha anticipación." },
    { m: [7], when: "Mediados de julio", icon: "💃", name: "Virgen del Carmen de Paucartambo", desc: "Días de danzas y máscaras en el pueblo de Paucartambo." },
    { m: [12], when: "24 de diciembre", icon: "🎄", name: "Santurantikuy", desc: "Feria de artesanías navideñas en la Plaza de Armas." }
  ],

  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 106 pide una ambulancia y el 105 llama a la policía." },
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
    "mercado-de-machu-picchu-pueblo": "2/24/Machu_Picchu,_Peru_-_Laslovarga_(262).jpg",
    "portales-de-la-plaza-de-armas-de-noche": "5/55/00_1563_Cosco_-_Compania_de_Jesus.jpg",
    "bar-del-hotel-monasterio": "a/ae/Monasterio_Hotel,_Cusco,_Peru_-_panoramio.jpg",
    "sanctuary-lodge-machu-picchu": "c/ca/Turistoj_atendas_buson_por_reveni_de_Maĉupikĉuo_03.jpg",
    "banos-termales-de-aguas-calientes": "b/b7/Aguas_Calientes_(Peru)_(36788320506).jpg",
    "teatro-municipal-del-cusco": "1/19/Antigua_puerta_cine_Colón_Cusco_2.jpg",
    "masajes-del-hotel-monasterio": "2/2e/Hotel_Monasterio.jpg",
    "calle-procuradores": "5/5d/Calle_Procuradores.jpg",
    "convento-de-la-merced": "6/66/Convento_de_la_Merced,_Cusco,_Perú_-_panoramio.jpg",
    "museo-de-sitio-qoricancha": "b/bc/Cuzco,_Coricancha,_2023_(01).jpg",
    "mirador-de-san-cristobal": "9/9f/Vista_Iglesia_San_Cristóbal.jpg",
    "mirador-de-san-blas": "d/d4/Lascar_Iglesia_de_San_Blas_(San_Blas_church)_(Cuzco)_(4578175980).jpg",
    "bar-qespi-del-jw-marriott": "b/b8/JW_Marriot_Cusco_Peru_83.jpg",
    "mercado-de-san-blas": "8/82/Lascar_Plaza_San_Blas_at_dawn_(Cuzco)_(4577529043).jpg",
    "subida-a-pie-a-sacsayhuaman": "6/60/Sacsayhuamán,_Cusco,_Perú,_2015-07-31,_DD_27.JPG",
    "laguna-piuray": "e/ea/Laguna_Piuray_2019-10-10.jpg",
    "centro-qosqo-de-arte-nativo": "8/8c/Fachada_Centro_Qosqo_de_arte_nativo_02.jpg",
    "spa-del-jw-marriott-el-convento": "b/b8/JW_Marriot_Cusco_Peru_83.jpg",
    "excursion-a-la-laguna-humantay": "b/bb/Humantay,_2023_(02).jpg",
    "mercado-wanchaq": "9/9a/Festividad_de_Comadres_Cusco,_Mercado_de_Wanchaq_02.jpg",
    "mercado-artesanal-del-centro": "6/63/Centro_artesanal_calle_loreto,_Cusco.jpg",
    "estadio-universitario": "6/68/Fachada_Estadio_Universitario,_Cusco_01.jpg",
    "palccoyo": "3/3f/02-Cordillera_Arcoíris_de_Palccoyo-nX-2.jpg",
    "camino-inca-de-un-dia": "d/de/Machu_Picchu_train_in_the_Valley_from_the_Inca_Trail_-_panoramio.jpg",
    "centro-textil-urpi-de-chinchero": "b/bf/Chinchero_market.jpg",
    "convento-de-san-francisco": "d/d7/Iglesia,_Museo_y_Convento_de_San_Francisco.jpg",
    "convento-de-santa-catalina": "6/63/Iglesia_y_convento_de_Santa_Catalina,_Cusco,_Perú,_2015-07-31,_DD_72.JPG",
    "camino-de-salkantay": "b/b6/Salcantay_Stevage.jpg",
    "camino-inca-a-machu-picchu": "2/29/Incatrail_in_Peru.jpg",
    "montana-de-siete-colores-vinicunca": "2/24/Montañaarcoirisperuabanto.jpg",
    "parque-arqueologico-de-pisac": "3/33/Pisac_-_panoramio_(2).jpg",
    "pikillacta": "3/36/Piquillacta_Archaeological_site_-_street.jpg",
    "qenko": "9/99/10.24_Cusco_Q'enqo-18.jpg",
    "raqchi": "b/b4/Raqchi_2006.jpg",
    "sacsayhuaman": "6/60/Sacsayhuamán,_Cusco,_Perú,_2015-07-31,_DD_27.JPG",
    "plaza-de-armas-del-cusco": "5/55/00_1563_Cosco_-_Compania_de_Jesus.jpg",
    "calle-hatun-rumiyoc-y-la-piedra-de-los-doce-angulos": "2/2b/Cusco_Piedra_de_los_doce_angulos.jpg",
    "plaza-de-san-blas": "d/d4/Lascar_Iglesia_de_San_Blas_(San_Blas_church)_(Cuzco)_(4578175980).jpg",
    "plaza-regocijo": "9/99/Cuzco,_Heladeros,_Regocijo,_2023_(03).jpg",
    "plaza-san-francisco": "e/ef/Plaza_San_Francisco_Cusco2.jpg",
    "plazoleta-de-las-nazarenas": "7/77/Plazoleta_de_las_Nazarenas_2.jpg",
    "qoricancha-y-santo-domingo": "3/32/Cusco_Coricancha_view1.jpg",
    "puka-pukara": "2/2d/Puca_Pucara,_2023_(03).jpg",
    "tambomachay": "2/23/Tambomachay,_2023_(08).jpg",
    "ruinas-de-ollantaytambo": "e/e2/Vista_Superior_de_Ollantaytambo.jpg",
    "pinkuylluna": "8/88/Ollantaytambo_granaries_Stevage.jpg",
    "moray": "c/cb/Moray,_2023_(13).jpg",
    "machu-picchu": "b/bb/Machu_Picchu,_2023_(012).jpg",
    "catedral-del-cusco": "6/67/Cathédrale_de_Cusco_Décembre_2007e.jpg",
    "iglesia-de-la-compania-de-jesus": "8/83/Compañía_de_Jesus_Décembre_2007_-_Vue_de_Face.jpg",
    "iglesia-de-san-blas": "d/d4/Lascar_Iglesia_de_San_Blas_(San_Blas_church)_(Cuzco)_(4578175980).jpg",
    "iglesia-de-san-cristobal": "9/9f/Vista_Iglesia_San_Cristóbal.jpg",
    "iglesia-de-andahuaylillas": "9/93/Iglesia_San_Pedro_Andahuaylillas.jpg",
    "museo-inka": "1/19/Museo_Inka_Peru_147.jpg",
    "museo-machu-picchu-casa-concha": "5/52/Casa_Concha_2.jpg",
    "museo-de-arte-precolombino": "2/2f/Casa_Cabrera_Cusco.jpg",
    "museo-historico-regional": "6/6a/Casa_Garcilaso.jpg",
    "cristo-blanco": "2/21/CristoBlancoCuzco.jpg",
    "puestos-del-mercado-de-san-pedro": "1/1b/San_Pedro_Market.jpg",
    "calle-plateros": "0/0f/Cusco_(34170604923).jpg",
    "cuesta-y-plazoleta-de-san-blas": "8/82/Lascar_Plaza_San_Blas_at_dawn_(Cuzco)_(4577529043).jpg",
    "belmond-hotel-monasterio": "2/2e/Hotel_Monasterio.jpg",
    "palacio-nazarenas": "b/b6/Puerta_Nazarenas.jpg",
    "jw-marriott-el-convento": "b/b8/JW_Marriot_Cusco_Peru_83.jpg",
    "mercado-de-san-pedro": "1/1b/San_Pedro_Market.jpg",
    "mercado-de-pisac": "8/8f/Facade_of_the_Mercado_Artesanal_de_Pisac_in_Cusco,_Peru.jpg",
    "mercado-de-chinchero": "e/e8/Chinchero_Cusco2_0.jpg",
    "montana-huayna-picchu": "3/36/Machu_Picchu_(2005)_Mark_Blumenthal.jpg",
    "cerro-putucusi": "a/af/181_View_from_Inca_Trail_to_Sun_Gate_Machu_Picchu_Peru_2444_(14977337529).jpg",
    "estadio-inca-garcilaso-de-la-vega": "1/18/Estadio_Inca_Garcilaso_De_la_vega.jpg",
    "pueblo-de-pisac": "3/3d/Pisac1.jpg",
    "pueblo-de-ollantaytambo": "6/6b/Ollantaytambo,_2023_(11).jpg",
    "chinchero": "e/e8/Chinchero_Cusco2_0.jpg",
    "urubamba": "4/46/Urubambatown.jpg",
    "salineras-de-maras": "e/e0/Maras,_salinas,_2023_(14).jpg",
    "machu-picchu-pueblo-aguas-calientes": "2/24/Machu_Picchu,_Peru_-_Laslovarga_(262).jpg",
    "tipon": "7/72/Tiponperu.jpg",
    "waqrapukara": "5/5d/Waqrapukara.jpg",
    "paraninfo-universitario": "3/38/Paraninfo_Universitario_-_Cusco_-_Peru_-_facade.jpg",
    "recorrido-a-pie-por-el-centro-historico": "c/c7/Cusco_sharp.jpg",
    "caminata-del-mercado-a-santa-clara": "e/e5/Iglesia_Santa_Clara,_Cusco_3.jpg",
  },

  stations: {
    "Tren a Machu Picchu": [["Machu Picchu Pueblo", -13.15585, -72.52397], ["Ollantaytambo", -13.26307, -72.27050], ["Poroy", -13.49463, -72.04234], ["San Pedro", -13.52161, -71.98370], ["Urubamba", -13.30848, -72.11985], ["Wanchaq", -13.52544, -71.97116]]
  }
};
