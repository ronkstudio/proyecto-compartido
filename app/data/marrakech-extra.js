/* Datos complementarios de Marrakech (tarjeta #412): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, fotos y calendario.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.marrakech = {
  tz: "Africa/Casablanca",

  /* Pasaporte de Marrakech: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🕌", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "palacios", icon: "🏰", name: "Entre palacios", desc: "3 palacios, tumbas o koubbas", n: 3, sub: "Palacios y tumbas" },
    { id: "museos", icon: "🏺", name: "De museo en museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "jardines", icon: "🌿", name: "Entre jardines", desc: "2 jardines", n: 2, sub: "Jardines" },
    { id: "hammam", icon: "🛁", name: "Baño de vapor", desc: "Un hammam", n: 1, sub: "Hammams" },
    { id: "cafe", icon: "🍵", name: "Hora del té", desc: "2 cafés o terrazas", n: 2, sub: "Cafés y terrazas" },
    { id: "noche", icon: "🌙", name: "Noctámbulo", desc: "2 salidas de noche", n: 2, cat: "noche" },
    { id: "zocos", icon: "🛍️", name: "Regateador", desc: "3 mercados o zocos", n: 3, sub: "Mercados y artesanías" },
    { id: "escapada", icon: "🏔️", name: "Escapada", desc: "Una excursión fuera de la ciudad", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇲🇦", name: "Marrakchi honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/marrakech-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["dar-yacout", "la-villa-des-orangers", "le-tobsil", "royal-mansour", "palacio-de-la-bahia"],
    1: ["carre-eden", "menara-mall", "marjane-menara", "oasiria-water-park"]
  },
  awards: {
  },

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe europeo, el de dos patas redondas (220 V)",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Reservar el riad y, si querés, las excursiones y el globo con anticipación"
    ] },
    { title: "En la valija", items: [
      "Ropa liviana que cubra hombros y rodillas",
      "Protector solar, gorra y lentes de sol",
      "Calzado cómodo para caminar por callejones de piedra",
      "Un abrigo para la noche y las montañas"
    ] },
    { title: "Al llegar", items: [
      "Acordar el precio del taxi antes de subir o pedir que te busquen del riad",
      "Comprar un chip prepago o activar la eSIM",
      "Anotar la dirección de tu embajada o consulado"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Palacios y tumbas", icon: "🏰", filter: { cat: "ver", sub: "Palacios y tumbas" }, cover: "palacio-de-la-bahia" },
    { name: "Marrakech gratis", icon: "💸", filter: { prices: [0] }, cover: "plaza-yamaa-el-fna" },
    { name: "Jardines", icon: "🌿", filter: { cat: "ver", sub: "Jardines" }, cover: "jardin-majorelle" },
    { name: "Zocos y artesanías", icon: "🛍️", filter: { q: "zoco" }, cover: "zocos-de-la-medina" },
    { name: "Hammams", icon: "🛁", filter: { q: "hammam" }, cover: "hammam-nilo" },
    { name: "Terrazas y té", icon: "🍵", filter: { q: "terraza" }, cover: "cafe-des-epices" },
    { name: "Excursiones", icon: "🏔️", filter: { cat: "escapadas" }, cover: "cascadas-de-ouzoud" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "oasiria-water-park" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "La medina y la Kasbah", barrios: ["Medina y Yamaa el Fna", "Kasbah y Mellah"] },
    { name: "Guéliz y Majorelle", barrios: ["Guéliz", "Majorelle y Palmeraie"] },
    { name: "Hivernage y Menara", barrios: ["Hivernage", "Menara y aeropuerto"] },
    { name: "Fuera de Marrakech", barrios: ["Fuera de Marrakech"] }
  ],
  zonasDosDias: [["La medina y la Kasbah", [0]], ["Guéliz y Majorelle", [1]]],
  zonaChicos: 1,

  /* Estaciones y terminales (ubicaciones de OpenStreetMap, 11/12/2026). */
  stations: {
    "Trenes y buses de larga distancia": [["Estación de tren de Marrakech", 31.63043, -8.01767], ["Terminal de buses de larga distancia", 31.63607, -7.99896], ["Estación CTM", 31.62676, -8.02028], ["Aeropuerto Marrakech-Menara", 31.60587, -8.03246]]
  },

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", te: "té",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", riad: "riads",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bar", cocktail: "bar", rooftop: "terraza", vistas: "vista",
    kiosco: "hanut", almacen: "hanut", tienda: "hanut", market: "supermercado", super: "supermercado", bazar: "zoco", mercado: "zoco", banos: "hammam", bano: "hammam"
  },

  /* Calendario (fechas de Wikipedia, 11/12/2026). */
  events: [
    { m: [1], when: "Fines de enero", icon: "🏃", name: "Maratón de Marrakech", desc: "Una carrera anual de unos cinco mil corredores por las calles de la ciudad. Algunas calles se cortan y el tránsito cambia ese día." },
    { m: [1], when: "11 de enero", icon: "🇲🇦", name: "Día de la Proclamación de la Independencia", desc: "Feriado nacional: muchos comercios y oficinas cierran o abren con otro horario." },
    { m: [3, 4], when: "Suele jugarse en abril (a veces en marzo)", icon: "🎾", name: "Grand Prix Hassan II de tenis", desc: "Torneo de tenis de la serie ATP 250 sobre polvo de ladrillo. Es el único torneo de la serie que se juega en África." },
    { m: [7], when: "30 de julio", icon: "👑", name: "Fiesta del Trono", desc: "Feriado nacional que recuerda la entronización del rey, con actos en todo el país." },
    { m: [11], when: "6 y 18 de noviembre", icon: "🎉", name: "Marcha Verde y Día de la Independencia", desc: "Dos feriados nacionales en noviembre: algunos comercios cierran y hay actos y banderas en las calles." },
    { m: [11, 12], when: "Fines de noviembre y principios de diciembre", icon: "🎬", name: "Festival Internacional de Cine de Marrakech", desc: "Nueve días de películas de todo el mundo y alfombra roja con figuras del cine, con funciones en distintas salas de la ciudad." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🧭", title: "Cómo orientarte en la medina", items: [
      { t: "Callejones", d: "La medina es un laberinto: muchos callejones sin salida y sin cartel. Llevá el mapa del celular descargado." },
      { t: "Puntos de referencia", d: "La plaza Yamaa el Fna y el minarete de la Kutubía sirven para volver a ubicarte." },
      { t: "Quién ayuda", d: "Si te perdés, pedí ayuda en tu riad u hotel." }
    ] },
    { icon: "🛁", title: "Hammams", items: [
      { t: "Qué son", d: "Baños de vapor tradicionales, muchas veces cerca de las mezquitas. Hay al menos una docena dentro de la medina." },
      { t: "Cuál elegir", d: "Preguntá la tarifa antes de entrar y llevá lo necesario para el baño." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 15 para ambulancia." },
      { t: "Farmacias", d: "Hay en todos los barrios; se llaman \"pharmacie\"." },
      { t: "Seguro de viaje", d: "Muy recomendable: la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares de guías de viaje abiertas y mapas colaborativos, y solo los que están confirmados." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-marrakech.md). Todavía no están. */
  photos: {
    "dia-en-essaouira-en-micro": "2/20/Fishing_boats_in_the_port_of_Essaouira,_2008.jpg",
    "essaouira-con-guia-y-traslado": "1/16/Skala_du_Port_Essaouira_Morocco.jpg",
    "jardines-de-la-menara": "1/1f/Al-Menara_garden_(219101779).jpg",
    "cafe-terrasse-del-palacio-el-badi": "c/c2/Badi,_palác,_Marrákeš,_2025_(10).jpg",
    "essaouira": "3/3b/Ramparts_of_Essaouira.JPG",
    "lalla-takerkoust": "d/d1/LallaTakerkoust,town.jpg",
    "ait-benhaddou": "d/d5/Ksar_Aït_Benhaddou,_Marocco_(أيت_بن_حدو،_المغرب,_ⴰⵢⵜ_ⵃⴰⴷⴷⵓ).jpg",
    "ouarzazate": "d/df/Taourirt_Kasbah_Ouarzazate_Morocco_092028_(49699681492).jpg",
    "excursion-de-un-dia-a-las-cascadas-de-ouzoud": "1/14/Cascades_d'ouzoud_maroc_01.jpg",
    "ait-benhaddou-en-dos-dias": "d/d5/Ksar_Aït_Benhaddou,_Marocco_(أيت_بن_حدو،_المغرب,_ⴰⵢⵜ_ⵃⴰⴷⴷⵓ).jpg",
    "excursion-privada-a-ait-benhaddou": "d/d5/Ksar_Aït_Benhaddou,_Marocco_(أيت_بن_حدو،_المغرب,_ⴰⵢⵜ_ⵃⴰⴷⴷⵓ).jpg",
    "madraza-ben-youssef": "c/c4/Medersa-Ben-Youssef-01.jpg",
    "jardines-de-la-kutubia": "1/14/Mosquée_de_la_Koutoubia_-_marakesh.jpg",
    "asociacion-amal": "a/a7/Amal_Women's_Training_Center_and_Moroccan_Restaurant_Entrance_merged.jpg",
    "jardines-de-la-kutubia-al-anochecer": "1/14/Mosquée_de_la_Koutoubia_-_marakesh.jpg",
    "parque-lalla-hasna": "b/ba/MoroccoMarrakech_Koutoubia_mosqueFromGarden1.jpg",
    "parque-harti": "2/2c/Ficus_retusa_-_parc_El_Harti_-_Marrakesh.JPG",
    "paseo-por-la-kasbah": "7/7d/Marrakesh_Kasbah_Mosque_view_from_roof_level.jpg",
    "imlil": "3/30/Apple_Blossom_near_Imlil_(4520623984).jpg",
    "amizmiz": "9/91/Amizmiz_001.jpeg",
    "estadio-harti": "a/af/Marrakech_El_Harti_Stadium.jpg",
    "arset-el-bilk": "a/ab/Arset_El_Bilk,_Marrakesh,_Morocco_-_panoramio_(2).jpg",
    "paseo-por-el-mellah": "5/51/Mellah,_Marrakesh,_Morocco_-_panoramio.jpg",
    "agadir": "2/27/Agadir_Areal_view_cropped.jpg",
    "carre-eden": "3/39/كاري_إيدن_-مول-.jpg",
    "cascadas-de-ouzoud": "1/14/Cascades_d'ouzoud_maroc_01.jpg",
    "cementerio-judio": "a/a3/Jewish_cemetery_of_Marrakech,_Miara.jpg",
    "estadio-de-marrakech": "0/0d/Stade_de_marrakech.jpg",
    "jardin-anima": "3/36/Anima_83DSC_0305_(43660556792).jpg",
    "jardin-majorelle": "5/57/Le_jardin_des_majorelle_16.JPG",
    "jardines-de-la-agdal": "a/a9/Marrakech,_Agdal_Gardens,_2007-08-01_retouched.jpg",
    "kasbah-de-telouet": "3/3e/Casbah_de_Telouet.jpg",
    "koubba-almoravide": "7/70/Koubba_Ba'Adiyn.JPG",
    "la-mamounia": "4/41/Entrée_de_l'hôtel_La_Mamounia.jpg",
    "les-jardins-de-la-koutoubia": "6/6e/Jardins_de_Koutobia.jpg",
    "maison-de-la-photographie": "c/c3/Maison_de_la_Photographie_de_Marrakech,_a_small_photography_museum.-_House_of_Photography_in_Marrakech,_Morroco.jpg",
    "menara-mall": "5/55/Menara_Mall.JPG",
    "mezquita-ali-ben-youssef": "8/83/Ben_Youssef_Mosque_PC264008_(2145401693).jpg",
    "mezquita-kutubia": "1/14/Mosquée_de_la_Koutoubia_-_marakesh.jpg",
    "museo-dar-si-said": "c/c1/Dar_Si_Said_1465.jpg",
    "museo-de-marrakech": "2/2a/MuseeDeMarrakech.jpg",
    "museo-yves-saint-laurent": "f/fa/YSL_01_Eingangsportal.jpg",
    "oasiria-water-park": "8/8f/Oasiriapiscine.jpg",
    "oukaimeden": "f/fe/Jbel.Oukaimeden.jpg",
    "palacio-de-la-bahia": "f/fc/Bahia_Palace_large_court.jpg",
    "palacio-el-badi": "c/c2/Badi,_palác,_Marrákeš,_2025_(10).jpg",
    "paso-de-tizi-n-tichka": "1/16/2013.Tishka.Pass.N(2).jpg",
    "plaza-yamaa-el-fna": "c/c3/MoroccoMarrakech_DjemaaElFna..jpg",
    "puerta-bab-agnaou": "5/57/Bab_Agnaou.jpg",
    "setti-fatma": "6/67/Ourika_waterfall3.jpg",
    "sinagoga-slat-al-azama": "f/f3/Lazama_Jewish_Synagogue_-_Mellah_-_Hay_Essalam_-_Marrakech,_Morocco_(8138997209).jpg",
    "theatre-royal": "1/1a/Théâtre_Royal,_Marrakesch_-_panoramio.jpg",
    "tumbas-saadies": "3/3b/Saadian_Tombs_1044-HDR.jpg",
  }
};
