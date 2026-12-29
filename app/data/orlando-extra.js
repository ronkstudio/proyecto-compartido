/* Datos complementarios de Orlando (tarjeta #405): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.orlando = {
  tz: "America/New_York",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🎢", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "parques", icon: "🏰", name: "Fan de los parques", desc: "4 parques temáticos", n: 4, sub: "Parques temáticos" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museos" },
    { id: "bbq", icon: "🍖", name: "Maestro parrillero", desc: "2 lugares de carnes y barbacoa", n: 2, sub: "Carnes y barbacoa" },
    { id: "alta", icon: "⭐", name: "Mesa de lujo", desc: "Un restaurante de alta cocina", n: 1, sub: "Alta cocina" },
    { id: "musica", icon: "🎸", name: "Noche con música", desc: "Un lugar con música en vivo", n: 1, sub: "Música en vivo" },
    { id: "barco", icon: "⛵", name: "Por el agua y el aire", desc: "Un paseo en bote, aerobote o helicóptero", n: 1, sub: "En barco y por el aire" },
    { id: "naturaleza", icon: "🐊", name: "Tierra de caimanes", desc: "Una salida a la naturaleza", n: 1, sub: "Naturaleza" },
    { id: "playa", icon: "🏖️", name: "Pies en la arena", desc: "Una excursión a la playa", n: 1, sub: "Playas y costa" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🌴", name: "Orlandense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: ["magic-kingdom", "epcot", "universal-studios-florida", "universal-islands-of-adventure", "universal-epic-universe", "disney-s-animal-kingdom",
      "disney-springs", "kennedy-space-center", "charles-hosmer-morse-museum-of-american-art", "winter-park-scenic-boat-tour", "wekiwa-springs-state-park", "park-avenue-de-winter-park"],
    1: ["wawa-de-vine-street", "motel-6-international-drive", "super-8-maingate"]
  },
  awards: {
  },

  /* Dietas: sin datos con fuente todavía (no se cargan de memoria). */
  diet: {
  },
  dietFull: [],

  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "Visa de turista o autorización ESTA, según tu pasaporte (solo en webs .gov)",
      "Seguro de viaje con cobertura médica: la atención en Estados Unidos es muy cara",
      "Entradas de los parques y reservas de restaurantes con personajes"
    ] },
    { title: "En la valija", items: [
      "Calzado cómodo ya usado: se camina muchísimo",
      "Protector solar, gorra y botella para agua",
      "Poncho de lluvia y un abrigo liviano",
      "Adaptador de enchufe, si hace falta"
    ] },
    { title: "Al llegar", items: [
      "Bajar las apps de los parques",
      "Mirar el pronóstico, sobre todo en temporada de huracanes",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  collections: [
    { name: "Clásicos de Orlando", icon: "🎢", filter: { q: "imperdible" }, cover: "magic-kingdom" },
    { name: "Parques temáticos", icon: "🏰", filter: { q: "parque" }, cover: "universal-studios-florida" },
    { name: "Naturaleza", icon: "🐊", filter: { q: "naturaleza" }, cover: "wekiwa-springs-state-park" },
    { name: "Museos y arte", icon: "🎨", filter: { q: "museo" }, cover: "charles-hosmer-morse-museum-of-american-art" },
    { name: "Compras", icon: "🛍️", filter: { q: "outlet" }, cover: "orlando-international-premium-outlets" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "gatorland" }
  ],

  zones: [
    { name: "Walt Disney World", barrios: ["Walt Disney World", "Disney Springs y alrededores"] },
    { name: "Universal", barrios: ["Universal Orlando"] },
    { name: "International Drive y Sand Lake", barrios: ["International Drive", "Dr. Phillips y Sand Lake"] },
    { name: "Centro y Winter Park", barrios: ["Centro de Orlando", "Mills 50 y Loch Haven", "Winter Park"] },
    { name: "Kissimmee y Celebration", barrios: ["Kissimmee y Celebration"] }
  ],
  zonasDosDias: [["Walt Disney World", [0]], ["Universal e International Drive", [1, 2]]],
  zonaChicos: 0,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "coctel", cocktail: "coctel", rooftop: "terraza", vistas: "vista",
    kiosco: "almacén", market: "almacén", super: "supermercado", disney: "disney", universal: "universal"
  },
  events: [
    { m: [2, 3, 4], when: "De febrero a abril", icon: "🎭", name: "Mardi Gras en Universal", desc: "Desfile y recitales inspirados en el carnaval de Nueva Orleans, dentro del parque." },
    { m: [2], when: "Fines de febrero", icon: "🤠", name: "Rodeo Silver Spurs", desc: "El rodeo tradicional de Kissimmee." },
    { m: [3], when: "Marzo", icon: "🎨", name: "Festival de arte de Winter Park", desc: "Artistas exponen en las calles y el parque de Winter Park." },
    { m: [9, 10], when: "Septiembre y octubre", icon: "🎃", name: "Halloween Horror Nights", desc: "Universal se llena de casas del terror a la noche. No es para chicos." },
    { m: [9, 10], when: "Septiembre y octubre", icon: "🍬", name: "Fiesta de Halloween de Magic Kingdom", desc: "Noches especiales con disfraces y golosinas, con entrada aparte." },
    { m: [10, 11], when: "Otoño", icon: "🍷", name: "Festival de comida y vino de EPCOT", desc: "Puestos de cocina de muchos países alrededor del lago." },
    { m: [11, 12], when: "Noviembre y diciembre", icon: "🎄", name: "Navidad en los parques", desc: "Luces, desfiles y fiestas de Navidad en Disney y Universal. Hay mucha gente." }
  ],

  practicalMore: [
    { icon: "🍖", title: "Comer en Orlando", items: [
      { t: "Barbacoa", d: "Carne ahumada por horas, con salsas y guarniciones: un clásico del sur de Estados Unidos." },
      { t: "Porciones grandes", d: "Las porciones suelen ser enormes: se pueden compartir o llevar lo que sobra." },
      { t: "Propina e impuesto", d: "Al precio del menú se suman el impuesto y la propina. Mirá si la propina ya viene en la cuenta." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Convenience store", d: "Así se llaman los kioscos: venden bebidas, snacks y cosas básicas, muchas veces junto a la estación de servicio." },
      { t: "Publix", d: "La cadena de supermercados más conocida de la Florida, con comida lista para llevar." }
    ] }
  ],

  photos: {
    "legoland-florida": "6/6d/Winter_Haven_-_Legoland_Florida_-_Entrance_(9424257204).jpg",
    "universal-studios-florida": "8/8a/Entrance_of_Universal_Studios_Florida_May_2023.JPG",
    "albin-polasek-museum-and-sculpture-gardens": "4/4e/Winter_Park_Polasek_Studio_Florida03.jpg",
    "park-avenue-de-winter-park": "1/16/Winter_Park_FL_Downtown_HD01.jpg",
    "plant-street-de-winter-garden": "6/69/Winter_Garden_Downtown_Dist_Bldg01.jpg",
    "the-orlando-eye": "f/fd/La_grande_roue_d'Orlando_(Floride)_en_février_2022.JPG",
    "the-beacham": "b/ba/Guided_by_Voices_Beacham_Theatre_Orlando_FL.jpg",
    "hard-rock-hotel-orlando": "b/b6/Hard_Rock_Restaurant_and_Hotel_Universal_Studios_Orlando.jpg",
    "tibet-butler-preserve": "3/3b/Tibet-Butler_Preserve_Boardwalk,_September_2016.jpg",
    "old-town-kissimmee": "d/d0/Old_Town,_Orlando_02.JPG",
    "icon-park": "2/29/ICON_Park_Orlando.jpg",
    "botes-cisne-del-lago-eola": "9/96/Lakeeola_09232006_trees.jpg",
    "st-augustine": "4/4d/Castillo_de_San_Marcos_National_Monument_-_St._Augustine,_Florida_-_8558982004.jpg",
    "mount-dora": "8/85/Mount_Dora_City_Hall01.jpg",
    "weeki-wachee-springs-state-park": "1/13/Weeki_Wachee_Springs_State_Park_001.jpg",
    "universal-s-endless-summer-surfside": "b/bf/Universal's_Endless_Summer_Resorts_panorama.png",
    "hyatt-regency-orlando": "0/0b/Hyatt_Regency_Orlando_hotel_(Orlando,_Florida)_003.jpg",
    "tour-vip-de-seaworld": "5/52/Sea_Carousel,_SeaWorld_Orlando.jpg",
    "wekiwa-springs-state-park": "e/ee/Wekiwa_Springs_State_Park_river01.jpg",
    "blue-spring-state-park": "7/7c/Manatees_at_Blue_Spring_State_Park,_FL.jpg",
    "silver-springs-state-park": "8/81/Ocala_Silver_River_Park_-_River02.jpg",
    "mead-botanical-garden": "a/a4/The_Grove_at_Mead_Botanical_Garden.jpg",
    "california-grill": "1/17/California_Grill_IMG_20150208_174446725_(16453971466).jpg",
    "wall-street-plaza": "1/13/Wall_Street_plaza_-_panoramio.jpg",
    "will-s-pub": "4/48/Will's_Pub_Try_and_Oyster_Stout.jpg",
    "house-of-blues": "b/b1/Robert_Sweet_House_of_Blues_Orlando_September_2016.jpg",
    "cirque-du-soleil": "1/1c/Downtown_Disney,_Cirque_du_Soleil_-_panoramio.jpg",
    "congo-river-golf": "c/cc/Orlando_Congo_River_Golf_-_June_2018_(0139).jpg",
    "fun-spot-america": "8/8d/Fun_Spot_America_Orlando_(53309733216).jpg",
    "magic-kingdom": "1/1a/Magic_Kingdom_castle.jpg",
    "epcot": "5/56/Epcot07.jpg",
    "disney-s-hollywood-studios": "b/b7/Sombrero_MGM.JPG",
    "disney-s-animal-kingdom": "b/b3/At_Disney's_Animal_Kingdom_1.JPG",
    "universal-islands-of-adventure": "d/d8/IoA_Tower.jpg",
    "universal-epic-universe": "8/87/Milst1_-_54563964350.jpg",
    "seaworld-orlando": "5/52/Sea_Carousel,_SeaWorld_Orlando.jpg",
    "gatorland": "9/93/Gatorland_entrance_-Florida-23Feb2006.jpg",
    "sea-life-orlando-aquarium": "1/18/SEA_LIFE_Orlando_Aquarium_en_février_2022.JPG",
    "harry-p-leu-gardens": "1/1c/Orlando_Mizell-Leu_House_Hist_Dist01.jpg",
    "charles-hosmer-morse-museum-of-american-art": "6/6e/Winter_Park_FL_CH_Morse_Museum01.jpg",
    "orlando-museum-of-art": "e/e4/Orlando_FL_Museum_of_Art01.jpg",
    "orlando-science-center": "f/fd/Orlando_Science_Center.jpg",
    "orange-county-regional-history-center": "6/6f/Orange_Cty_crths_history_center01.jpg",
    "mennello-museum-of-american-art": "2/27/Orlando_FL_Mennello_Museum01.jpg",
    "rollins-museum-of-art": "9/93/Rollins_College_Cornell_Museum01.jpg",
    "lake-eola-park": "5/5f/Lake-eola-park-orlando-florida.jpg",
    "centro-de-celebration": "a/aa/022306-CelebrationFL01_crop.jpg",
    "basilica-of-mary-queen-of-the-universe": "6/63/Basilica_of_Mary,_Queen_of_the_Universe_-_Orlando_01.jpg",
    "knowles-memorial-chapel": "7/72/Rollins_College_Knowles_Chapel03.jpg",
    "universal-citywalk": "d/d5/Universal_CityWalk_Orlando_2008.jpg",
    "icebar-orlando": "6/64/Vodka_at_Icebar_Orlando.jpg",
    "disney-s-grand-floridian-resort-spa": "b/b4/Disney_Resort_courtyard_pool.jpg",
    "disney-s-pop-century-resort": "8/8a/Disney's-Pop-Century-Resort-Entrance.jpg",
    "disney-s-port-orleans-riverside-resort": "f/fd/Disney's_Port_Orleans_Resort_Riverside_Entrance_2024.jpg",
    "disney-s-animal-kingdom-lodge": "0/03/Disney's-Animal-Kingdom-Lodge-Entrance.jpg",
    "universal-s-cabana-bay-beach-resort": "f/f0/The_Americana_(15290926637).jpg",
    "loews-portofino-bay-hotel": "b/b2/Portofino_Bay_Hotel,_Universal.JPG",
    "orlando-international-premium-outlets": "9/94/Premium_Outlets.jpg",
    "the-florida-mall": "3/39/TheFloridaMall.JPG",
    "kia-center": "5/58/Magic_lakers09.JPG",
    "inter-co-stadium": "9/95/Orlando_City_Stadium_(04-21-18)_1.jpg",
    "camping-world-stadium": "b/b9/Camping_World_Stadium.jpg",
    "espn-wide-world-of-sports-complex": "3/3a/Disney's_Wide_World_of_Sports_(7426504780).jpg",
    "dr-phillips-center-for-the-performing-arts": "d/d6/Dr._Phillips_Center_Pics_03.jpg",
    "discovery-cove": "5/52/DisccoveDolphin.jpg",
    "wonderworks": "8/88/WonderWorks_(Orlando,_Florida)_001.jpg",
    "dezerland-park": "b/b7/Artegon_Marketplace_11.jpg",
    "disney-s-boardwalk": "4/40/Disney's_Boardwalk_Resort_(26619350834).jpg",
    "vuelta-al-lago-eola-a-pie": "9/96/Lakeeola_09232006_trees.jpg",
    "kennedy-space-center": "a/a4/Kennedy_Space_Center_Visitor_Complex_(KSC-20170912-PH_SWW01_0357).jpg",
    "busch-gardens-tampa-bay": "8/86/Bird_Gardens_(Busch_Gardens_Africa).JPG",
    "disney-s-typhoon-lagoon": "1/12/Florida_Tour,_August_2006_(18960924689).jpg",
    "universal-volcano-bay": "6/69/Krakatau_at_Volcano_Bay.jpg",
    "bok-tower-gardens": "c/c6/Bok_Tower_rear.JPG",
    "cocoa-beach": "6/67/Cocoa_Beach_Pier_from_the_beach_2023-05-19_(2).JPG",
    "clearwater-beach": "3/3a/Clearwater_Beach_-_panoramio_(2).jpg",
    "daytona-beach": "e/e9/Gfp-florida-daytona-beach-entrance-into-the-beach.jpg",
    "jetty-park": "3/3f/Jetty_Park_-_panoramio.jpg",
    "sanford": "e/ea/Sanford_Commercial_Dist1.jpg",
    "ybor-city-en-tampa": "4/4a/Tampa_Ybor_City_entr_01.jpg",
    "cinemark-orlando": "6/6a/Cinemark_Artegon_Marketplace.jpg",
    "estacion-historica-de-church-street": "d/df/Old_Orlando_Railroad_Depot_Florida_Memory.jpg",
    "aquatica": "4/4a/Aquatica-roasrapids.jpg",
    "disney-springs": "5/5d/Disney_Springs_(23169700192).jpg",
  },
  stations: {
    "SunRail": [["DeBary", 28.85562, -81.32337], ["Sanford", 28.81367, -81.29848], ["Lake Mary", 28.75855, -81.31842], ["Longwood", 28.70153, -81.34523], ["Altamonte Springs", 28.66396, -81.35652], ["Maitland", 28.63473, -81.36221], ["Winter Park", 28.59710, -81.35187], ["AdventHealth", 28.57282, -81.37142], ["Lynx Central", 28.54847, -81.38093], ["Church Street", 28.53990, -81.38060], ["Orlando Health", 28.52591, -81.38165], ["Sand Lake Road", 28.45316, -81.36694], ["Meadow Woods", 28.38627, -81.37398], ["Tupperware", 28.34314, -81.39000], ["Kissimmee", 28.29388, -81.40390], ["Poinciana", 28.25885, -81.48433]]
  }

};
