/* Datos complementarios de Los Ángeles (tarjeta #397): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.losangeles = {
  tz: "America/Los_Angeles",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🎬", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "4 museos", n: 4, sub: "Museos" },
    { id: "cine", icon: "🌟", name: "Cinéfilo", desc: "3 lugares de cine y estudios", n: 3, sub: "Cine y estudios" },
    { id: "playa", icon: "🏖️", name: "Pies en la arena", desc: "3 parques o playas", n: 3, sub: "Parques y playas" },
    { id: "tacos", icon: "🌮", name: "Taquero", desc: "3 lugares de comida mexicana", n: 3, sub: "Mexicana" },
    { id: "musica", icon: "🎸", name: "Noche con música", desc: "Un lugar con música en vivo", n: 1, sub: "Música en vivo" },
    { id: "barco", icon: "⛵", name: "Por el agua", desc: "Un paseo en barco o por el aire", n: 1, sub: "En barco y por el aire" },
    { id: "naturaleza", icon: "🌵", name: "Al aire libre", desc: "Una salida a la naturaleza", n: 1, sub: "Naturaleza" },
    { id: "parques", icon: "🎢", name: "Montaña rusa", desc: "Un parque de diversiones", n: 1, sub: "Parques de diversiones" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🌴", name: "Angelino honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: ["cartel-de-hollywood", "paseo-de-la-fama", "getty-center", "griffith-observatory", "santa-monica-pier", "venice-beach",
      "los-angeles-county-museum-of-art-lacma", "walt-disney-concert-hall", "universal-studios-hollywood", "grand-central-market",
      "disneyland-park", "the-huntington"],
    1: ["7-eleven-de-highland-avenue", "7-eleven-de-hollywood-boulevard"]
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
      "Calzado cómodo para caminar y para los senderos",
      "Adaptador de enchufe, si hace falta"
    ] },
    { title: "Al llegar", items: [
      "Bajar las apps de transporte",
      "Mirar el tránsito antes de moverte",
      "Anotar la dirección de tu consulado"
    ] }
  ],

  collections: [
    { name: "Clásicos de Los Ángeles", icon: "🌴", filter: { q: "imperdible" }, cover: "griffith-observatory" },
    { name: "Ruta del cine", icon: "🎬", filter: { q: "cine" }, cover: "tcl-chinese-theatre" },
    { name: "Tacos y comida mexicana", icon: "🌮", filter: { q: "mexicano" }, cover: "guelaguetza" },
    { name: "Arte y arquitectura", icon: "🎨", filter: { q: "arte" }, cover: "getty-center" },
    { name: "Playas", icon: "🏖️", filter: { q: "playa" }, cover: "venice-beach" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "california-science-center" }
  ],

  zones: [
    { name: "Hollywood", barrios: ["Hollywood"] },
    { name: "Santa Mónica y Venice", barrios: ["Santa Mónica", "Venice y Marina del Rey"] },
    { name: "Centro y Griffith", barrios: ["Downtown", "Griffith y Silver Lake"] },
    { name: "Beverly Hills y museos", barrios: ["Beverly Hills y West Hollywood", "Mid-Wilshire y Koreatown"] },
    { name: "Getty y Westside", barrios: ["Westside y Westwood"] },
    { name: "Burbank y Pasadena", barrios: ["Burbank y el Valle", "Pasadena"] }
  ],
  zonasDosDias: [["Hollywood y el centro", [0, 2]], ["Santa Mónica, Venice y Getty", [1, 4]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bar", cocktail: "bar", rooftop: "terraza", vistas: "vista", tacos: "mexicano",
    kiosco: "almacén", market: "almacén", super: "supermercado"
  },
  events: [
    { m: [1], when: "Enero", icon: "🌹", name: "Desfile de las Rosas", desc: "Carrozas cubiertas de flores en Pasadena, a comienzos de año." },
    { m: [3], when: "Marzo", icon: "🏆", name: "Premios Oscar", desc: "La gran noche del cine en Hollywood: hay calles cortadas alrededor del Dolby Theatre." },
    { m: [4], when: "Abril", icon: "🏎️", name: "Grand Prix de Long Beach", desc: "Un fin de semana de carreras de autos por las calles de Long Beach." },
    { m: [6, 7, 8, 9], when: "Verano", icon: "🎶", name: "Temporada del Hollywood Bowl", desc: "Los conciertos de verano al aire libre." },
    { m: [6], when: "Junio", icon: "🏳️‍🌈", name: "LA Pride", desc: "La fiesta del orgullo, con desfile." },
    { m: [10], when: "31 de octubre", icon: "🎃", name: "Carnaval de Halloween de West Hollywood", desc: "Una enorme fiesta callejera de disfraces." }
  ],

  practicalMore: [
    { icon: "🌮", title: "Comer en Los Ángeles", items: [
      { t: "Tacos", d: "Hay puestos y camiones de tacos en toda la ciudad: la comida mexicana es parte de la identidad local." },
      { t: "Propina e impuesto", d: "Al precio del menú se suman el impuesto y la propina. Mirá si la propina ya viene en la cuenta." },
      { t: "Reservas", d: "Los restaurantes de moda se llenan, sobre todo en temporada alta." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Convenience store y liquor store", d: "Así se llaman los kioscos y almacenes chicos: venden bebidas, snacks y cosas básicas." },
      { t: "Trader Joe's y Ralphs", d: "Dos cadenas de supermercados muy comunes, con comida lista para llevar." }
    ] }
  ],

  photos: {
    "tcl-chinese-theatre": "5/59/Grauman's_Chinese_Theater_2006.JPG",
    "dolby-theatre": "7/7d/Dolby_Theatre_v2.jpg",
    "warner-bros-studio-tour": "a/af/Small_Warner_Bros._Water_Tower_(July_2022).JPG",
    "paramount-pictures-studio-tour": "6/69/Paramountpicturesmelrosegate.jpg",
    "academy-museum-of-motion-pictures": "c/c8/Highsmithmaycompanywilshire.jpg",
    "hollywood-museum": "2/22/Max_Factor_building.JPG",
    "getty-center": "8/87/2024_Getty_Center_07.jpg",
    "getty-villa": "4/4e/060807-002-GettyVilla001.jpg",
    "the-broad": "5/5e/Los_Angeles,_United_States_(Unsplash_j5K6ambkGNk).jpg",
    "petersen-automotive-museum": "b/ba/Petersen_Automotive_Museum.jpg",
    "la-brea-tar-pits": "0/0c/USA_tar_bubble_la_brea_CA.jpg",
    "museo-de-historia-natural": "e/e3/NaturalHistoryMuseumOfLosAngelesCounty.jpg",
    "california-science-center": "c/c3/California_Science_Center.jpg",
    "hammer-museum": "5/54/HammerMuseum01.jpg",
    "japanese-american-national-museum": "a/af/Japanese_American_National_Museum_(Los_Angeles)_August_2024.JPG",
    "norton-simon-museum": "6/60/Norton_Simon_Museum_Pasadena_CA_(51081778692).jpg",
    "museum-of-tolerance": "e/e7/Museum_of_Tolerance,_Los_Angeles,_March_2008.JPG",
    "skirball-cultural-center": "c/cd/Skirball_Architecture.jpg",
    "walt-disney-concert-hall": "2/2e/Image-Disney_Concert_Hall_by_Carol_Highsmith_edit.jpg",
    "bradbury-building": "d/d7/Bradbury_building_Los_Angeles_c2005_01383u.jpg",
    "union-station": "d/d4/20140830_50_Los_Angeles_Union_Station_(15360153108).jpg",
    "city-hall-de-los-angeles": "4/48/Los_Angeles_City_Hall_(color)_edit1.jpg",
    "hollyhock-house": "1/10/Hollyhock_House.JPG",
    "greystone-mansion": "5/58/Greystone_Mansion.JPG",
    "rodeo-drive": "1/12/Rodeo_Drive,_Beverly_Hills,_LA,_CA,_jjron_21.03.2012.jpg",
    "olvera-street": "9/9e/Olvera_st_los_angeles.jpg",
    "little-tokyo": "0/01/11-11-06-FarEastCafe-LittleTokyo.jpg",
    "santa-monica-pier": "4/47/Aerial_Photo_of_Santa_Monica_Pier.jpg",
    "runyon-canyon-park": "1/1b/Hollywood_sign_from_Runyon_Canyon_trail.jpg",
    "echo-park-lake": "0/0e/Echo_Park_Lake.jpg",
    "the-huntington": "2/2f/Lightmatter_huntington_library.jpg",
    "descanso-gardens": "a/ae/RosarieDescansogardens1.jpg",
    "aquarium-of-the-pacific": "c/c4/Ekilby.jpg",
    "mildred-e-mathias-botanical-garden": "a/ae/UCLA_BOT_GARD_2009_023.jpg",
    "el-cholo": "f/f8/El_Cholo_Spanish_Cafe_(2955456962).jpg",
    "el-coyote-cafe": "e/ec/El_Coyote_Cafe_Los_Angeles_Aug_2022.jpg",
    "tito-s-tacos": "c/cd/Tito's_Tacos_exterior.jpg",
    "musso-frank-grill": "a/a2/Musso&Franks_05.jpg",
    "pink-s-hot-dogs": "9/98/Pinks_Hot_Dogs.jpg",
    "the-apple-pan": "f/f5/The_Apple_Pan,_September_2024.jpg",
    "canter-s-deli": "c/c5/Canter's_Deli_on_Fairfax.jpg",
    "bob-s-big-boy": "6/6f/Bobs_big_boy_burbank_2014-01-21_3.jpg",
    "reel-inn": "3/30/Reel_Inn_29.jpg",
    "grand-central-market": "6/6d/Grand_Central_Market_Los_Angeles_P1000560.jpg",
    "barney-s-beanery": "f/f4/Barney's_Beanery.jpg",
    "tiki-ti": "0/07/TikiTi_02.JPG",
    "the-roosevelt-hotel-lounge": "9/97/Hollywood_Roosevelt_Hotel_2015.jpg",
    "troubadour": "d/db/Troubadour_02.jpg",
    "whisky-a-go-go": "2/2d/Whisky_a_Go-Go.jpg",
    "the-viper-room": "9/92/Viper_Room.jpg",
    "the-wiltern": "7/79/Highsmithwilterntheater.jpg",
    "hollywood-palladium": "1/16/Hollywood_Palladium_2012.jpg",
    "avalon-hollywood": "d/d3/AvalonTheater.JPG",
    "old-pasadena": "f/ff/Old_Town_Pasadena_and_Metro_Local_bus.JPG",
    "visita-al-walt-disney-concert-hall": "2/2e/Image-Disney_Concert_Hall_by_Carol_Highsmith_edit.jpg",
    "visita-guiada-a-hollyhock-house": "1/10/Hollyhock_House.JPG",
    "recorrido-por-el-dodger-stadium": "f/f1/Dodger_Stadium.jpg",
    "visita-guiada-al-city-hall": "4/48/Los_Angeles_City_Hall_(color)_edit1.jpg",
    "visita-al-queen-mary": "4/4e/RMS_Queen_Mary_Long_Beach_January_2011_view.jpg",
    "disney-california-adventure": "e/e6/Pixarpiersunset2019_(cropped).jpg",
    "knott-s-berry-farm": "a/a2/Knott's_Gate.jpg",
    "six-flags-magic-mountain": "f/f8/Colossus_parking_view.JPG",
    "legoland-california": "4/4a/Legoland_California.jpg",
    "zuma-beach": "a/a2/ZumaBeachCountyPark.jpg",
    "malibu-lagoon-state-beach": "3/3b/Malibu_Lagoon_State_Beach_2019.jpg",
    "santa-barbara": "9/91/Santa_Barbara_County_Courthouse.jpg",
    "solvang": "7/7b/Danish-land!.jpg",
    "ojai": "6/6b/Downtown_Ojai_2019-333.jpg",
    "observatorio-de-mount-wilson": "2/20/Chara-2000-09-15.JPG",
    "venice-beach-hotel-and-hostel": "9/9a/Venice_Beach_Hostel,_Los_Angeles,_California,_US.jpg",
    "hotel-erwin": "a/a0/Hotel_Erwin_in_Venice,_Los_Angeles,_California,_US.jpg",
    "ocean-view-hotel-santa-monica": "1/1f/Hotel_Shangri-La_Santa_Monica.jpg",
    "millennium-biltmore-hotel": "e/ea/Millenniumbiltmore.jpg",
    "hotel-figueroa": "3/36/Los_Angeles,_California_(September_9,_2022)_-_380.jpg",
    "the-georgian-hotel": "d/d2/The_Georgian_Hotel_-_Santa_Mónica.jpg",
    "the-hollywood-roosevelt": "9/97/Hollywood_Roosevelt_Hotel_2015.jpg",
    "the-culver-hotel": "e/ee/CulverHotelday.jpg",
    "the-beverly-hills-hotel": "1/19/BeverlyHillsHotel03.jpg",
    "beverly-wilshire": "3/30/BeverlyWilshire01.jpg",
    "chateau-marmont": "d/dd/Chateau_Marmont_West_Hollywood_(51017770156).jpg",
    "shutters-on-the-beach": "8/83/Shutters_on_the_Beach_Hotel_2015.jpg",
    "beverly-center": "b/b1/Bevcent.jpg",
    "santa-monica-place": "1/1c/Santa_Monica_Place.jpg",
    "westfield-century-city": "4/44/Westfield_Century_City,_August_2024.jpg",
    "westfield-culver-city": "7/76/Westfieldshoppingtownfoxhillsentrance.jpg",
    "original-farmers-market": "a/a9/052707-031-FarmersMarket.jpg",
    "third-street-promenade": "f/fa/Santa_Monica_Promenade.jpg",
    "olvera-street-mercado": "9/9e/Olvera_st_los_angeles.jpg",
    "amoeba-music": "2/2f/Amoeba_Music_Hollywood_(September_2025).jpg",
    "the-last-bookstore": "e/e8/The_Last_Bookstore_(Los_Angeles)_Exterior_(July_2022)_-_2.JPG",
    "ovation-hollywood": "c/cf/HollywoodHighland_04.jpg",
    "saks-fifth-avenue-beverly-hills": "9/97/Saks_Fifth_Avenue_store_building_(Beverly_Hills)_2023_July_06.jpg",
    "dodger-stadium": "f/f1/Dodger_Stadium.jpg",
    "crypto-com-arena": "f/fd/Crypto.com_Arena_exterior_2023.jpg",
    "sofi-stadium": "b/bd/SoFi_Stadium_(51126606022).jpg",
    "intuit-dome": "f/fa/Intuit_Dome_from_L.A._Clippers_Plaza.jpg",
    "bmo-stadium": "2/24/BMO_Stadium_(Los_Angeles).jpg",
    "rose-bowl-stadium": "4/4f/2018.06.17_Over_the_Rose_Bowl,_Pasadena,_CA_USA_0039_(42855669451)_(cropped).jpg",
    "embarcadero-burton-chace": "a/a2/Chace_Park.jpg",
    "rancho-park-golf-course": "c/cb/Rancho_Park_Golf_Course,_Los_Angeles,_2008.JPG",
    "los-angeles-tennis-club": "1/1c/Los_Angeles_Tennis_Club_Building_Front_(April_24,_2026).jpg",
    "hollywood-bowl": "0/0b/Hollywood_bowl_and_sign.jpg",
    "pantages-theatre": "1/16/Hollywoodptheater.JPG",
    "greek-theatre": "8/8e/Greek_Theater_2007.JPG",
    "walt-disney-concert-hall-en-concierto": "2/2e/Image-Disney_Concert_Hall_by_Carol_Highsmith_edit.jpg",
    "geffen-playhouse": "2/23/GeffenPlayhouse01.JPG",
    "el-capitan-theatre": "4/4b/El_Capitan(Hollywood).JPG",
    "regency-village-theater": "e/e2/Highsmithwestwoodvillagetheater.jpg",
    "the-comedy-store": "8/8a/The_Comedy_Store.jpg",
    "laugh-factory": "c/c7/Laugh_Factory_at_Night.jpg",
    "the-groundlings": "5/50/The_Groundlings_Theatre_and_School,_7307_Melrose_Ave,_Los_Angeles.jpg",
    "travel-town-museum": "e/e9/Travel_Town_Gate.png",
    "santa-monica-pier-pacific-park": "4/47/Aerial_Photo_of_Santa_Monica_Pier.jpg",
    "kidspace-children-s-museum": "3/30/Kidspace_Children's_Museum.jpg",
    "visita-a-heritage-square": "7/70/Hale_House,_Heritage_Square,_Los_Angeles.JPG",
    "watts-towers": "f/ff/Highsmithwattstowers.jpg",
  },
  stations: {
    "A": [["Downtown Long Beach", 33.76801, -118.19338], ["Pacific Avenue", 33.77261, -118.19372], ["Anaheim Street", 33.78223, -118.18935], ["Pacific Coast Highway", 33.78949, -118.18935], ["Willow Street", 33.80744, -118.18999], ["Wardlow", 33.82021, -118.19628], ["Del Amo", 33.84855, -118.21111], ["Artesia", 33.87646, -118.22262], ["Compton", 33.89792, -118.22426], ["Willowbrook/Rosa Parks", 33.92839, -118.23769], ["103rd Street/Watts Towers", 33.94264, -118.24313], ["Firestone", 33.95995, -118.24317], ["Florence", 33.97416, -118.24325], ["Slauson", 33.98913, -118.24337], ["Vernon", 34.00328, -118.24327], ["Washington", 34.02007, -118.24304], ["San Pedro Street", 34.02705, -118.25594], ["Grand/LATTC", 34.03334, -118.26964], ["Pico", 34.04085, -118.26598], ["7th Street/Metro Center", 34.04910, -118.25829], ["Grand Avenue Arts/Bunker Hill", 34.05465, -118.25176], ["Historic Broadway", 34.05223, -118.24639], ["Little Tokyo/Arts District", 34.04888, -118.23855], ["Union", 34.05599, -118.23471], ["Chinatown", 34.06427, -118.23567], ["Lincoln/Cypress", 34.08122, -118.22003], ["Heritage Square", 34.08735, -118.21304], ["Southwest Museum", 34.09848, -118.20630], ["Highland Park", 34.11137, -118.19216], ["South Pasadena", 34.11537, -118.15766], ["Fillmore", 34.13390, -118.14808], ["Del Mar", 34.14232, -118.14818], ["Memorial Park", 34.14864, -118.14736], ["Lake", 34.15177, -118.13093], ["Allen", 34.15240, -118.11364], ["Sierra Madre Villa", 34.14774, -118.08079], ["Arcadia", 34.14261, -118.02887], ["Monrovia", 34.13303, -118.00309], ["Duarte/City of Hope", 34.13249, -117.96724], ["Irwindale", 34.12910, -117.93205], ["Azusa Downtown", 34.13598, -117.90624], ["APU/Citrus College", 34.13682, -117.89126], ["Glendora", 34.13149, -117.86578], ["San Dimas", 34.10501, -117.80534], ["La Verne/Fairplex", 34.09708, -117.76770], ["Pomona North", 34.09394, -117.75178], ["5th Street", 33.77329, -118.18942], ["1st Street", 33.76845, -118.18937]],
    "B": [["North Hollywood", 34.16819, -118.37661], ["Universal City/Studio City", 34.13924, -118.36209], ["Hollywood/Highland", 34.10152, -118.33895], ["Hollywood/Vine", 34.10163, -118.32392], ["Hollywood/Western", 34.10172, -118.30736], ["Vermont/Sunset", 34.09828, -118.29179], ["Vermont/Santa Monica", 34.08924, -118.29179], ["Vermont/Beverly", 34.07643, -118.29180], ["Wilshire/Vermont", 34.06242, -118.28993], ["Westlake/MacArthur Park", 34.05629, -118.27497], ["7th Street/Metro Center", 34.04823, -118.25820], ["Pershing Square", 34.05008, -118.25050], ["Civic Center/Grand Park", 34.05534, -118.24559], ["Union", 34.05536, -118.23411]],
    "C": [["Aviation/Century", 33.94595, -118.37877], ["Aviation/Imperial", 33.92958, -118.37690], ["Hawthorne/Lennox", 33.93331, -118.35132], ["Crenshaw", 33.92519, -118.32611], ["Vermont/Athens", 33.92865, -118.29133], ["Harbor Freeway", 33.92863, -118.28067], ["Avalon", 33.92743, -118.26476], ["Willowbrook/Rosa Parks", 33.92819, -118.23772], ["Lynwood", 33.92468, -118.20959], ["Lakewood Boulevard", 33.91304, -118.14010], ["Norwalk", 33.91403, -118.10447]],
    "D": [["Wilshire/La Cienega", 34.06504, -118.37570], ["Wilshire/Fairfax", 34.06291, -118.36118], ["Wilshire/La Brea", 34.06222, -118.34401], ["Wilshire/Western", 34.06168, -118.30718], ["Wilshire/Normandie", 34.06173, -118.30007], ["Wilshire/Vermont", 34.06242, -118.28993], ["Westlake/MacArthur Park", 34.05629, -118.27497], ["7th Street/Metro Center", 34.04823, -118.25820], ["Pershing Square", 34.05008, -118.25050], ["Civic Center/Grand Park", 34.05534, -118.24559], ["Union", 34.05536, -118.23411]],
    "E": [["Atlantic", 34.03343, -118.15404], ["East LA Civic Center", 34.03340, -118.16164], ["Maravilla", 34.03334, -118.16861], ["Indiana", 34.03462, -118.19214], ["Soto", 34.04408, -118.21059], ["Mariachi Plaza", 34.04726, -118.21988], ["Pico/Aliso", 34.04771, -118.22648], ["Little Tokyo/Arts District", 34.04882, -118.23902], ["Historic Broadway", 34.05226, -118.24636], ["Grand Avenue Arts/Bunker Hill", 34.05472, -118.25177], ["7th Street/Metro Center", 34.04864, -118.25878], ["Pico", 34.04042, -118.26648], ["LATTC/Ortho Institute", 34.02884, -118.27383], ["Jefferson/USC", 34.02186, -118.27831], ["Expo Park/USC", 34.01825, -118.28570], ["Expo/Vermont", 34.01829, -118.29294], ["Expo/Western", 34.01838, -118.31037], ["Expo/Crenshaw", 34.02241, -118.33427], ["Farmdale", 34.02395, -118.34579], ["Expo/La Brea", 34.02490, -118.35556], ["La Cienega/Jefferson", 34.02644, -118.37253], ["Culver City", 34.02797, -118.38932], ["Palms", 34.02941, -118.40470], ["Westwood/Rancho Park", 34.03679, -118.42500], ["Expo/Sepulveda", 34.03540, -118.43467], ["Expo/Bundy", 34.03166, -118.45335], ["26th Street/Bergamot", 34.02792, -118.46945], ["17th Street/SMC", 34.02296, -118.48069], ["Downtown Santa Monica", 34.01378, -118.49165]],
    "K": [["Redondo Beach", 33.89447, -118.36887], ["Douglas", 33.90550, -118.38332], ["El Segundo", 33.91656, -118.38710], ["Mariposa", 33.92342, -118.38754], ["Aviation/Century", 33.94594, -118.37866], ["Westchester/Veterans", 33.96196, -118.37456], ["Downtown Inglewood", 33.96724, -118.35138], ["Fairview Heights", 33.97515, -118.33625], ["Hyde Park", 33.98836, -118.33080], ["Leimert Park", 34.00465, -118.33264], ["Martin Luther King Jr.", 34.01028, -118.33533], ["Expo/Crenshaw", 34.02198, -118.33481]]
  }
};
