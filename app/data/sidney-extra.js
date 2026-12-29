/* Datos complementarios de Sídney (tarjeta #407): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.sidney = {
  tz: "Australia/Sydney",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛵", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museos y galerías" },
    { id: "playas", icon: "🏖️", name: "Entre las banderas", desc: "3 playas", n: 3, sub: "Playas" },
    { id: "jardines", icon: "🌿", name: "Al aire libre", desc: "3 parques y jardines", n: 3, sub: "Parques y jardines" },
    { id: "mar", icon: "🦪", name: "Del mar a la mesa", desc: "2 lugares de pescados y mariscos", n: 2, sub: "Pescados y mariscos" },
    { id: "cafe", icon: "☕", name: "Cafetero", desc: "3 cafés", n: 3, sub: "Cafés" },
    { id: "pubs", icon: "🍺", name: "De pub en pub", desc: "2 pubs históricos", n: 2, sub: "Pubs históricos" },
    { id: "barco", icon: "⛴️", name: "Por el puerto", desc: "Un paseo en barco", n: 1, sub: "En barco" },
    { id: "monte", icon: "🐨", name: "Hacia las montañas", desc: "Una excursión de montaña o naturaleza", n: 1, sub: "Montañas y naturaleza" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🦘", name: "Sidneyense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: ["sydney-opera-house", "sydney-harbour-bridge", "circular-quay", "the-rocks", "bondi-beach", "manly-beach", "royal-botanic-garden-sydney",
      "art-gallery-of-new-south-wales", "mrs-macquarie-s-chair", "taronga-zoo-sydney", "echo-point-y-las-tres-hermanas", "opera-bar"],
    1: ["7-eleven-george-street", "7-eleven-wynyard", "coles-manly"]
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
      "Visa o autorización electrónica para Australia, pedida antes de salir (solo en la web oficial del gobierno)",
      "Seguro de viaje con cobertura médica",
      "Reservas de BridgeClimb, funciones en la Ópera y restaurantes muy pedidos"
    ] },
    { title: "En la valija", items: [
      "Protector solar, gorra y lentes de sol: el sol es muy fuerte",
      "Calzado cómodo para caminar",
      "Traje de baño y un abrigo liviano",
      "Adaptador de enchufe australiano"
    ] },
    { title: "Al llegar", items: [
      "Declarar en la aduana la comida y los productos de origen animal o vegetal",
      "Mirar la web de playas antes de meterse al agua",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  collections: [
    { name: "Clásicos de Sídney", icon: "⛵", filter: { q: "imperdible" }, cover: "sydney-opera-house" },
    { name: "Playas y mar", icon: "🏖️", filter: { q: "playa" }, cover: "bondi-beach" },
    { name: "Gratis", icon: "💸", filter: { q: "gratis" }, cover: "royal-botanic-garden-sydney" },
    { name: "Museos y arte", icon: "🎨", filter: { q: "museo" }, cover: "art-gallery-of-new-south-wales" },
    { name: "Vistas", icon: "🌇", filter: { q: "vistas" }, cover: "mrs-macquarie-s-chair" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "taronga-zoo-sydney" }
  ],

  zones: [
    { name: "El puerto y el centro", barrios: ["Centro y Circular Quay", "The Rocks y Barangaroo"] },
    { name: "Darling Harbour y alrededores", barrios: ["Darling Harbour y Pyrmont", "Newtown y Glebe"] },
    { name: "Surry Hills y el este", barrios: ["Surry Hills y Darlinghurst", "Paddington y Moore Park", "Potts Point y Woolloomooloo"] },
    { name: "Las playas del este", barrios: ["Bondi y playas del este"] },
    { name: "El norte y Manly", barrios: ["Manly", "North Sydney y Mosman"] }
  ],
  zonasDosDias: [["El puerto y el centro", [0]], ["Playas y barrios", [3, 2]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "coctel", cocktail: "coctel", rooftop: "azotea", vistas: "vista",
    kiosco: "almacén", market: "almacén", super: "supermercado", opera: "ópera", canguro: "animales", koala: "koalas"
  },
  events: [
    { m: [1], when: "Enero", icon: "🎭", name: "Festival de Sídney", desc: "Teatro, música y arte en toda la ciudad durante el verano." },
    { m: [2, 3], when: "Febrero y marzo", icon: "🏳️‍🌈", name: "Mardi Gras", desc: "El gran festival del orgullo, con desfile por Oxford Street." },
    { m: [3, 4], when: "Marzo y abril", icon: "🎡", name: "Royal Easter Show", desc: "Feria rural y parque de juegos en el Parque Olímpico, para Pascua." },
    { m: [5, 6], when: "Mayo y junio", icon: "💡", name: "Vivid Sydney", desc: "Luces proyectadas sobre la Ópera y el puerto, con música y charlas." },
    { m: [8], when: "Agosto", icon: "🏃", name: "City2Surf", desc: "La carrera popular desde el centro hasta Bondi." },
    { m: [10, 11], when: "Octubre y noviembre", icon: "🗿", name: "Sculpture by the Sea", desc: "Esculturas al aire libre en la costa de Bondi." },
    { m: [12], when: "31 de diciembre", icon: "🎆", name: "Fuegos de Año Nuevo", desc: "El gran show de fuegos sobre el puente y la Ópera. Hay que llegar muy temprano." }
  ],

  practicalMore: [
    { icon: "🥧", title: "Comer en Sídney", items: [
      { t: "Meat pie", d: "El pastel de carne individual, el bocado más australiano." },
      { t: "Café", d: "Se toma muy buen café: el más pedido es el flat white." },
      { t: "Recargos", d: "Los domingos y feriados muchos locales suman un recargo: suele avisarlo el menú." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Convenience store y milk bar", d: "Así se llaman los kioscos y almacenes de barrio." },
      { t: "Woolworths y Coles", d: "Las dos grandes cadenas de supermercados." }
    ] }
  ],

  photos: {
    "manly-beach": "e/ee/Manly_Beach,_Sydney,_March_2023,_01.jpg",
    "bridgeclimb-sydney": "7/79/BridgeClimb_on_Sydney_Harbour_Bridge,_jjron,_02.12.2010.jpg",
    "susannah-place-museum": "5/5c/Susannah_Place.jpg",
    "royal-botanic-garden-sydney": "c/cb/Sydney_Royal_Botanic_Gardens_(8742054463).jpg",
    "the-rocks": "f/f6/Sydney_(AU),_The_Rocks_--_2019_--_2133.jpg",
    "cafe-sydney": "6/67/Sydney_Custome_House.jpg",
    "sydney-fish-market": "2/2e/Sydney_Fish_Market_view_from_Glebe.JPG",
    "hunter-valley": "1/19/Hunter_Valley_Means_Vineyards.jpg",
    "allianz-stadium": "3/39/Allianz_Stadium_from_above.jpg",
    "sydney-lyric-theatre": "2/20/Pyrmont_NSW_2009,_Australia_-_panoramio_(23).jpg",
    "moore-park-golf": "c/c1/Night_Time_Shot_of_Moore_Park_Golf_Course_-_panoramio.jpg",
    "icebergs-dining-room-and-bar": "a/ae/Bondi_icebergs.jpg",
    "coogee-pavilion": "d/d4/Coogee_Pavilion_02.jpg",
    "chinatown-night-market": "2/2b/The_Sydney_Chinatown_in_Dixon_Street.jpg",
    "manly-ferry": "4/49/Manly_Ferry_arriving_at_Circular_Quay_(35716196572).jpg",
    "port-stephens": "5/5d/Port_Stephens._NSW_Australia._(14561062168).jpg",
    "leura": "9/9e/Leura_(AU),_Leura_Cascades_--_2019_--_2032.jpg",
    "paddy-s-markets-haymarket": "7/7b/Paddys_markets_sydney.jpg",
    "broadway-sydney": "b/bc/City_Road_Broadway.JPG",
    "akubra-strand-arcade": "9/97/(1)_The_Strand_(c).JPG",
    "palace-central-cinema": "a/aa/(1)Central_building_Broadway_Sydney-1.jpg",
    "sydney-opera-house": "4/40/Sydney_Opera_House_Sails.jpg",
    "sydney-harbour-bridge": "c/cf/SydneyHarbourBridge1_gobeirne.jpg",
    "circular-quay": "a/ae/Circularkey.jpg",
    "pylon-lookout": "d/df/Sydney_Harbour_Bridge_traffic_from_Pylon_Lookout,_2013-12-03.JPG",
    "mrs-macquarie-s-chair": "4/4d/Mrs_Macquarie's_Chair_2013.jpg",
    "sydney-tower-eye": "e/e9/(1)Sydney_Tower-8.jpg",
    "observatory-hill": "5/51/Observatory_Hill_Sydney.jpg",
    "sydney-observatory": "2/22/SydneyObservatory1_gobeirne.jpg",
    "hornby-lighthouse": "f/f2/Sydney_(AU),_Hornby_Lighthouse_--_2019_--_2312.jpg",
    "art-gallery-of-new-south-wales": "d/d9/NSWAG.jpg",
    "museum-of-contemporary-art-australia": "b/b9/SydneyMuseumContemporaryArt_gobeirne.jpg",
    "australian-museum": "4/41/AustralianMuseum.jpg",
    "australian-national-maritime-museum": "6/66/AusNatMM.JPG",
    "museum-of-sydney": "f/fb/Museum_of_Sydney_2010.jpg",
    "sydney-jewish-museum": "d/d9/1_Sydney_Jewish_Museum.jpg",
    "hyde-park-barracks": "0/02/HydeParkBarracks.JPG",
    "elizabeth-bay-house": "6/63/Elizabeth_Bay_House,_New_South_Wales.jpg",
    "vaucluse-house": "6/65/AUS-sydney-vaucluse.jpg",
    "state-library-of-new-south-wales": "7/72/AUS_Sydney,_Central_Business_District,_State_Library_of_New_South_Wales_004.jpg",
    "hyde-park": "8/83/Hyde_Park_(16635815165).jpg",
    "centennial-parklands": "6/6e/Centennial_Park_Sydney_2.JPG",
    "barangaroo-reserve": "9/90/Barangaroo_Reserve_view_201708.jpg",
    "chinese-garden-of-friendship": "8/81/Garden_friendship1.jpg",
    "wendy-whiteley-s-secret-garden": "a/a2/Wendy's_Secret_Garden.jpg",
    "bondi-beach": "7/79/Bondi_from_above.jpg",
    "coogee-beach": "a/a5/Coogee_Beach_(61775791).jpeg",
    "bronte-beach": "6/6a/AUS_Sydney,_Waverley,_Bronte_Beach_006.jpg",
    "shelly-beach": "8/82/Looking_over_Shelly_Beach_and_Cabbage_Tree_Bay_in_Sydney.jpg",
    "camp-cove": "9/9a/Watsons_Bay_-_Camp_Cove_Beach,_Sydney_2_-_Nov_2008.jpg",
    "queen-victoria-building": "8/8f/040QueenVictoriaBuildinngSydney.JPG",
    "newtown-king-street": "c/c8/King_Street_Newtown.jpg",
    "st-mary-s-cathedral": "3/39/St._Mary's_Cathedral,_Sídney-Australia42.jpg",
    "luna-park-sydney": "9/9a/03.01.2009-luna_entrance2.jpg",
    "the-lord-nelson-brewery-hotel": "5/57/Lord_Nelson_Hotel_and_Former_Oswald_Bond_and_Free_Store_on_the_corner_of_Kent_Street_and_Argyle_Place,_Millers_Point.jpg",
    "the-hero-of-waterloo": "7/71/Hero_of_Waterloo_Hotel_-_Miller's_Point,_Sydney,_NSW_(7875802778).jpg",
    "the-fortune-of-war": "f/fe/Fortune_of_War_Hotel_-_The_Rocks_NSW_(12865635455).jpg",
    "the-australian-heritage-hotel": "3/3c/Australian_Hotel_-_The_Rocks_NSW_(12865950154).jpg",
    "opera-bar": "d/d5/Opera_Bar_02.jpg",
    "the-glenmore": "3/3d/Glenmore_Hotel_-_The_Rocks_NSW_(12866054844).jpg",
    "enmore-theatre": "9/9f/Enmore_Theatre.JPG",
    "metro-theatre": "3/3b/The_Metro_Theatre.jpg",
    "the-star-sydney": "c/c9/The_Star_Casino_-_Vivid_Sydney_2015.jpg",
    "king-street-wharf": "e/e5/King_Street_Wharf.JPG",
    "cockle-bay-wharf": "6/60/Cockle_bay_wharf_twighlight.jpg",
    "sydney-opera-house-tour": "4/40/Sydney_Opera_House_Sails.jpg",
    "skywalk-sydney-tower-eye": "e/e9/(1)Sydney_Tower-8.jpg",
    "cockatoo-island": "f/fb/CockatooIslandPanorama.jpg",
    "fort-denison": "e/e4/Fort_Denison_10.JPG",
    "echo-point-y-las-tres-hermanas": "3/30/Echo_Point_(1).jpg",
    "scenic-world": "1/1d/Sky_walk_v_Blue_Mountains_-_panoramio.jpg",
    "wentworth-falls": "3/30/Upper_Wentworth_Falls_3,_NSW,_Australia_-_Nov_2008.jpg",
    "jenolan-caves": "1/18/Jenolan_caves_in_nsw_image.JPG",
    "palm-beach-y-barrenjoey-lighthouse": "8/87/BarrenjoeyLighthouse.JPG",
    "wattamolla-beach": "a/a7/Wattamolla_-_panoramio_(2).jpg",
    "wollongong-y-nan-tien-temple": "4/4f/Nan_Tien_Temple_front.jpg",
    "wake-up-sydney-central": "b/bc/Wake_Up!_Sydney_Central.jpg",
    "four-seasons-hotel-sydney": "2/23/Four_Seasons_Hotel_Sydney.jpg",
    "meriton-suites-world-tower": "e/e5/World_tower,_Sydney.jpg",
    "the-strand-arcade": "9/97/(1)_The_Strand_(c).JPG",
    "westfield-sydney": "9/96/New_Westfield_shopping_centre,_Sydney_CBD.jpg",
    "birkenhead-point-outlet": "4/4f/Birkenhead_Point_from_Iron_Cove_Bridge.JPG",
    "sydney-cricket-ground": "4/49/Sydney_Cricket_Ground_(24509044622).jpg",
    "accor-stadium": "b/b2/Accor_Stadium_-_IMG_6191.jpg",
    "bondi-icebergs-pool": "9/97/Bondi_Icebergs_pools.jpg",
    "andrew-boy-charlton-pool": "f/fe/Andrew_(Boy)_Charlton_Pool.jpg",
    "north-sydney-olympic-pool": "a/ab/North_Sydney_Olympic_Pool.jpg",
    "wylie-s-baths": "0/0b/Wylie's_Baths.jpg",
    "bike-en-centennial-park": "9/9f/Centennialpark.JPG",
    "sea-life-sydney-aquarium": "5/51/Sydney_Aquarium_Sea_Life.jpg",
    "wild-life-sydney-zoo": "5/50/Wild_Life_Sydney.JPG",
    "darling-quarter-playground": "f/f2/LuminousDarlingQuarter17.jpg",
    "state-theatre": "7/7d/Atrium_of_State_Theatre_IMG_4687a.jpg",
    "hayden-orpheum-picture-palace": "f/fc/Cremorne_3.JPG",
    "entertainment-quarter": "6/68/Fox_Studios_Australia_1.JPG",
    "secret-garden-backpackers": "9/9f/Secret_Garden_Backpackers_Sydney.jpg",
    "madame-tussauds-sydney": "6/6c/Madame_Tussauds_Sydney.jpg",
    "australian-reptile-park": "e/e0/Entry_to_the_Australian_Reptile_Park_(78874325).jpg",
    "luna-park-juegos": "9/9a/03.01.2009-luna_entrance2.jpg",
    "sydney-park": "3/3a/Alexandria_NSW_2015,_Australia_-_panoramio_(329).jpg",
    "bobbin-head": "6/6f/Bobbin_head-1w.jpg",
    "kangaroo-valley": "8/8c/Kangaroo_Valley_High_Street.jpg",
    "australian-reptile-park-y-la-costa-central": "e/e0/Entry_to_the_Australian_Reptile_Park_(78874325).jpg",
    "sydney-observatory-de-noche": "2/22/SydneyObservatory1_gobeirne.jpg",
  },
  stations: {
    "Trenes": [["Central", -33.88388, 151.20597], ["Town Hall", -33.87357, 151.20685], ["Wynyard", -33.86599, 151.20581], ["Circular Quay", -33.86136, 151.21072], ["St James", -33.87090, 151.21182], ["Museum", -33.87590, 151.21000], ["Martin Place", -33.86728, 151.21121], ["Kings Cross", -33.87449, 151.22223], ["Bondi Junction", -33.89124, 151.24846], ["Redfern", -33.89229, 151.19833], ["Newtown", -33.89792, 151.17961], ["Milsons Point", -33.84586, 151.21179], ["North Sydney", -33.84121, 151.20746]]
  }

};
