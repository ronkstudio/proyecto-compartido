/* Datos complementarios de Miami (tarjeta #363): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.miami = {
  tz: "America/New_York",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🌴", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museos" },
    { id: "cubano", icon: "☕", name: "Cafecito", desc: "3 lugares de comida cubana", n: 3, sub: "Cubana" },
    { id: "playa", icon: "🏖️", name: "Pies en la arena", desc: "3 parques o playas", n: 3, sub: "Parques y playas" },
    { id: "michelin", icon: "⭐", name: "Mesa con estrella", desc: "Un restaurante de alta cocina", n: 1, sub: "Alta cocina" },
    { id: "musica", icon: "💃", name: "Noche con música", desc: "Un lugar con música en vivo", n: 1, sub: "Música en vivo" },
    { id: "barco", icon: "⛵", name: "Por el agua", desc: "Un paseo en barco o por el aire", n: 1, sub: "En barco y por el aire" },
    { id: "naturaleza", icon: "🐊", name: "Tierra de caimanes", desc: "Una salida a la naturaleza", n: 1, sub: "Naturaleza" },
    { id: "cayos", icon: "🏝️", name: "Rumbo a los Cayos", desc: "Una excursión de playas y cayos", n: 1, sub: "Playas y cayos" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🌺", name: "Miamense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: ["museo-y-jardines-vizcaya", "perez-art-museum-miami", "distrito-art-deco", "playa-de-south-beach-y-lummus-park",
      "calle-ocho", "wynwood-y-sus-murales", "jardin-botanico-fairchild", "versailles", "joe-s-stone-crab", "biltmore-hotel",
      "parque-nacional-everglades", "south-pointe-park"],
    1: ["bayside-marketplace", "tiger-mart-de-calle-ocho", "7-eleven-de-biscayne-boulevard", "holiday-inn-port-of-miami"]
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
      "Reservar auto y hotel, y preguntar por el cargo diario del hotel"
    ] },
    { title: "En la valija", items: [
      "Protector solar, gorra y traje de baño",
      "Un abrigo liviano para el aire acondicionado",
      "Repelente si vas a los Everglades",
      "Adaptador de enchufe, si hace falta"
    ] },
    { title: "Al llegar", items: [
      "Bajar las apps de transporte",
      "Mirar el pronóstico, sobre todo en temporada de huracanes",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  collections: [
    { name: "Clásicos de Miami", icon: "🌴", filter: { q: "imperdible" }, cover: "distrito-art-deco" },
    { name: "Sabor cubano", icon: "☕", filter: { q: "cubano" }, cover: "versailles" },
    { name: "Art déco", icon: "🏨", filter: { q: "art deco" }, cover: "distrito-art-deco" },
    { name: "Arte y murales", icon: "🎨", filter: { q: "arte" }, cover: "wynwood-y-sus-murales" },
    { name: "Playas", icon: "🏖️", filter: { q: "playa" }, cover: "playa-de-south-beach-y-lummus-park" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "museo-de-ciencia-frost" }
  ],

  zones: [
    { name: "South Beach", barrios: ["South Beach"] },
    { name: "Centro, Brickell y Wynwood", barrios: ["Downtown y Brickell", "Wynwood y Design District"] },
    { name: "Little Havana", barrios: ["Little Havana"] },
    { name: "Coral Gables y Coconut Grove", barrios: ["Coral Gables y Coconut Grove"] },
    { name: "Key Biscayne", barrios: ["Key Biscayne"] },
    { name: "Mid y North Beach", barrios: ["Mid y North Beach"] }
  ],
  zonasDosDias: [["South Beach", [0]], ["Centro, Wynwood y Little Havana", [1, 2]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "coctel", cocktail: "coctel", rooftop: "terraza", vistas: "vista",
    kiosco: "almacén", market: "almacén", super: "supermercado", outlet: "outlet"
  },
  events: [
    { m: [12], when: "Después de Navidad", icon: "🎊", name: "King Mango Strut", desc: "Un desfile en broma sobre la actualidad, en Coconut Grove, en los últimos días del año." },
    { m: [2], when: "Febrero", icon: "🍷", name: "Festival de comida y vino de South Beach", desc: "Degustaciones y cocineros conocidos, a fines de febrero." },
    { m: [2, 3], when: "Febrero y marzo", icon: "🎭", name: "Carnaval Miami", desc: "Varios días de eventos de la comunidad latina." },
    { m: [3], when: "Marzo", icon: "💃", name: "Calle Ocho", desc: "La gran fiesta callejera hispana de la Calle Ocho, con música y comida." },
    { m: [3], when: "Marzo", icon: "🎧", name: "Ultra Music Festival", desc: "Un enorme festival de música electrónica en el centro." },
    { m: [7], when: "4 de julio", icon: "🎆", name: "Día de la Independencia", desc: "Fuegos artificiales sobre la bahía y la playa." },
    { m: [12], when: "Principios de diciembre", icon: "🖼️", name: "Art Basel Miami Beach", desc: "La gran feria de arte, con muestras en toda la ciudad. Los hoteles se llenan." }
  ],

  practicalMore: [
    { icon: "🥪", title: "Comer en Miami", items: [
      { t: "Sándwich cubano", d: "Pan, cerdo, jamón, queso y pepinillos, prensado y caliente: el clásico de la ciudad." },
      { t: "Propina e impuesto", d: "Al precio del menú se suman el impuesto y la propina. Mirá si la propina ya viene en la cuenta." },
      { t: "Reservas", d: "Los restaurantes de moda se llenan, sobre todo en temporada alta." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Convenience store y food market", d: "Así se llaman los kioscos y almacenes chicos: venden bebidas, snacks y cosas básicas." },
      { t: "Publix", d: "La cadena de supermercados más conocida de la Florida, con comida lista para llevar." }
    ] }
  ],

  photos: {
    "freedom-tower": "f/ff/Miami_Freedom_Tower_by_Tom_Schaefer.jpg",
    "the-wolfsonian": "9/97/Wolfsonian_FL1.jpg",
    "the-bass": "3/3b/Bass_Museum.jpg",
    "distrito-art-deco": "5/5d/Miami_Design_Preservation_League_1001_Ocean_Drive_Miami_Beach_FL_33139_USA.jpg",
    "casa-casuarina-mansion-versace": "f/fd/Casa_Casuarina_2019.jpg",
    "venetian-pool": "0/04/Venetian_pool_coral_gables_florida.jpg",
    "coral-castle": "1/12/Coral_Castle_1.jpg",
    "monasterio-espanol-antiguo": "9/99/St_bernard_de_clairvaux_church_yard_2006.jpg",
    "faro-de-cape-florida": "2/2e/CapeFloridaLight.jpg",
    "south-pointe-park": "2/2d/South_Pointe_promenade.jpg",
    "bayfront-park": "f/ff/Bayfront_Park_C.JPG",
    "crandon-park": "c/c9/Crandon_Park_Modified.jpg",
    "matheson-hammock-park": "6/63/Sunrise_at_Matheson.jpg",
    "oleta-river-state-park": "2/24/Miami_FL_Oleta_River_SP06.jpg",
    "miami-design-district": "2/26/Design_District_street_20110216.jpg",
    "jardin-botanico-de-miami-beach": "a/a7/Pond_at_MBBG.JPG",
    "zoo-miami": "1/1c/Flamingos_Miami_MetroZoo.jpg",
    "monkey-jungle": "5/59/Monkey-Jungle-Attraction-Miami.jpg",
    "club-space": "3/39/SPACE_TERRACE.jpg",
    "ocean-drive-de-noche": "b/bf/Ocean_drive_day_2009j.JPG",
    "lincoln-road-de-noche": "3/3f/Lincoln_Road.jpg",
    "bici-por-el-venetian-causeway": "e/e2/Venetian_Causeway_South_Beach.jpg",
    "shark-valley-en-tranvia-o-bici": "2/28/Shark_Valley_Tower.jpg",
    "parque-nacional-everglades": "2/2a/Sunset_over_the_River_of_Grass,_NPSphoto,_G.Gardner_(9255157507).jpg",
    "big-cypress": "0/0e/Taxodium_ascendens_Big_Cypress_National_Preserve_2.jpg",
    "islamorada": "3/36/Islamorada_Florida.jpg",
    "bahia-honda": "4/44/BahiaHonda.jpg",
    "dry-tortugas": "5/5f/Fort-Jefferson_Dry-Tortugas.jpg",
    "flamingo-gardens": "0/08/Flamingo-gardens.jpg",
    "beacon-hotel": "b/bc/Miami_Beach_-_Beacon_Hotel.jpg",
    "pelican-hotel": "7/72/Miami_Beach_-_Pelican_Hotel_01.jpg",
    "the-kent": "3/3d/Miami_Beach_-_Kent_Hotel.jpg",
    "national-hotel": "0/09/Miami_Beach_-_National_Hotel_01.jpg",
    "cadillac-hotel": "0/05/Cadillac_Hotel_(1).jpg",
    "intercontinental-miami": "5/5c/Hotel_Intercontinental_Miami_20100707.jpg",
    "mutiny-hotel": "2/2c/Mutiny-Pool-Area.jpg",
    "biltmore-hotel": "a/a4/Coral_Gables_FL_Biltmore01.jpg",
    "fontainebleau": "b/b4/Miami_Beach_FL_Fontainebleau01.jpg",
    "the-setai": "5/5e/The_Setai_Hotel_&_Residences_Tower,_Miami.jpg",
    "aventura-mall": "d/d8/Aventura_Mall_exterior_2020.jpg",
    "dolphin-mall": "5/53/2013-0811-DolphinMall.JPG",
    "bayside-marketplace": "1/16/Bayside305.jpg",
    "lincoln-road": "3/3f/Lincoln_Road.jpg",
    "miracle-mile": "f/f7/Coral_Gables_Miracle_Mile_20100403.jpg",
    "village-of-merrick-park": "e/e5/VMP_GardenFountain.JPG",
    "kaseya-center": "4/44/American_Airlines_Arena,_Miami,_FL,_jjron_29.03.2012.jpg",
    "loandepot-park": "b/b0/Marlins_First_Pitch_at_Marlins_Park,_April_4,_2012.jpg",
    "hard-rock-stadium": "9/9a/Hard_Rock_Stadium_for_Super_Bowl_LIV_(49606707583).jpg",
    "homestead-miami-speedway": "4/4c/Homestead_Miami_Speedway.jpg",
    "new-world-center": "5/52/New_World_Center_main_entrance_and_lobby.jpg",
    "colony-theatre": "7/7b/Miami_Beach_FL_Lincoln_Mall_Colony_Theatre01.jpg",
    "fillmore-miami-beach": "a/ad/Jackie_Gleason_Theater.jpg",
    "museo-de-los-chicos-de-miami": "1/14/Miami_Children's_Museum.jpg",
    "pinecrest-gardens": "5/5e/Pinecrest_Gardens_FL_park_entr02.jpg",
    "casino-hard-rock-de-hollywood": "b/b7/Seminole_Hard_Rock_Hotel_&_Casino_Hollywood_2_(June_2019).jpg",
    "hipodromo-gulfstream-park": "7/74/Gulfstream_Sunshine_Millions_2006.jpg",
    "clevelander": "9/96/Miami_Beach_-_Clevelander_Hotel.jpg"
  },
  stations: {
    "Metromover": [["Adrienne Arsht Center", 25.78942, -80.18791], ["Bayfront Park", 25.77319, -80.18729], ["Brickell", 25.76280, -80.19522], ["Brickell City Centre", 25.76701, -80.19209], ["College Bayside", 25.77769, -80.18989], ["College North", 25.77897, -80.19221], ["Eleventh Street", 25.78476, -80.19082], ["Fifth Street", 25.76926, -80.19224], ["Financial District", 25.76044, -80.19279], ["First Street", 25.77583, -80.18982], ["Freedom Tower", 25.78043, -80.19063], ["Government Center", 25.77607, -80.19611], ["Knight Center", 25.77182, -80.19130], ["Miami Avenue", 25.77337, -80.19364], ["Museum Park", 25.78592, -80.18808], ["Park West", 25.78239, -80.19070], ["Riverwalk", 25.77113, -80.19255], ["School Board", 25.78932, -80.19305], ["Tenth Street Promenade", 25.76414, -80.19249], ["Third Street", 25.77197, -80.19341], ["Wilkie D. Ferguson, Jr.", 25.77887, -80.19543]],
    "Naranja": [["Allapattah", 25.80917, -80.21543], ["Brickell", 25.76424, -80.19542], ["Coconut Grove", 25.73992, -80.23844], ["Culmer", 25.78453, -80.20811], ["Dadeland North", 25.69235, -80.30454], ["Dadeland South", 25.68528, -80.31330], ["Douglas Road", 25.73305, -80.25444], ["Earlington Heights", 25.81250, -80.23058], ["Government Center", 25.77666, -80.19605], ["Historic Overtown/Lyric Theatre", 25.78138, -80.19625], ["Miami International Airport", 25.79755, -80.25872], ["Santa Clara", 25.79620, -80.21520], ["South Miami", 25.70541, -80.28855], ["UHealth | Jackson", 25.79011, -80.21502], ["University", 25.71512, -80.27653], ["Vizcaya", 25.74981, -80.21134]],
    "Verde": [["Allapattah", 25.80822, -80.21551], ["Brickell", 25.76336, -80.19551], ["Brownsville", 25.82165, -80.24072], ["Coconut Grove", 25.73969, -80.23936], ["Culmer", 25.78456, -80.20716], ["Dadeland North", 25.69171, -80.30549], ["Dadeland South", 25.68480, -80.31405], ["Douglas Road", 25.73249, -80.25529], ["Dr. Martin Luther King, Jr.", 25.83199, -80.24120], ["Earlington Heights", 25.81242, -80.22941], ["Government Center", 25.77535, -80.19613], ["Hialeah", 25.84113, -80.27850], ["Historic Overtown/Lyric Theatre", 25.78051, -80.19632], ["Northside", 25.84581, -80.24843], ["Okeechobee", 25.83978, -80.30108], ["Palmetto", 25.84332, -80.32423], ["Santa Clara", 25.79539, -80.21521], ["South Miami", 25.70483, -80.28943], ["Tri-Rail", 25.84546, -80.25917], ["UHealth | Jackson", 25.78928, -80.21505], ["University", 25.71457, -80.27735], ["Vizcaya", 25.74958, -80.21227]]
  }
};
