/* Datos complementarios de Londres (tarjeta #246): sellos del pasaporte, niveles de recomendación, dietas, días que abren,
   colecciones, zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.londres = {
  tz: "Europe/London",

  /* Pasaporte de Londres: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/caba-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "De museo en museo", desc: "3 museos", n: 3, sub: "Museo" },
    { id: "pubs", icon: "🍺", name: "Una pinta, por favor", desc: "2 pubs", n: 2, sub: "Pub" },
    { id: "te", icon: "🫖", name: "La hora del té", desc: "Un té de la tarde", n: 1, sub: "Té de la tarde" },
    { id: "fish", icon: "🐟", name: "Fish and chips", desc: "Un fish and chips", n: 1, sub: "Fish and chips" },
    { id: "miradores", icon: "🌇", name: "Londres desde arriba", desc: "2 miradores", n: 2, tag: ["mirador"] },
    { id: "magia", icon: "⚡", name: "Aprendiz de mago", desc: "2 lugares de Harry Potter", n: 2, tag: ["harry potter"] },
    { id: "west-end", icon: "🎭", name: "Noche en el West End", desc: "Un espectáculo", n: 1, sub: "Espectáculos" },
    { id: "noche", icon: "🍸", name: "Trasnochador", desc: "2 salidas de noche", n: 2, cat: "noche" },
    { id: "escapada", icon: "🚆", name: "Escapada", desc: "Una excursión fuera de la ciudad", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇬🇧", name: "Londinense honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción.
     Los marcados como destacados en data/londres-lugares.js ya son 3; el resto es 2 salvo lo que se lista acá. */
  quality: {
    3: ["sir-john-soane-s-museum", "tate-britain", "st-john", "brat", "regency-cafe", "the-george-inn", "connaught-bar", "tayer-elementary",
      "horizon-22", "hampstead-heath", "daunt-books", "columbia-road-flower-market", "core-by-clare-smyth", "st-james-s-park"],
    1: ["oxford-street", "piccadilly-circus", "premier-inn-london-county-hall", "the-shard", "sea-life-london-aquarium"]
  },
  awards: {},

  /* Dietas. Solo con fuente: OpenStreetMap ("diet:vegan=only"), que marca estos locales como 100 % veganos.
     Detalle en docs/fuentes-londres.md. */
  diet: {
    "mildreds": ["vegano", "vegetariano"], "purezza-camden": ["vegano", "vegetariano"], "unity-diner": ["vegano", "vegetariano"],
    "wulf-lamb": ["vegano", "vegetariano"], "tofu-vegan": ["vegano", "vegetariano"]
  },
  dietFull: ["mildreds", "purezza-camden", "unity-diner", "wulf-lamb", "tofu-vegan"],

  /* Días que abren (0 = domingo … 6 = sábado). Solo los días fijos y conocidos; pueden cambiar en feriados. */
  only: {
    "columbia-road-flower-market": [0],
    "maltby-street-market": [0, 6]
  },
  /* Días que no se visita (la Abadía de Westminster abre los domingos solo para las misas). */
  closed: {
    "abadia-de-westminster": [0]
  },

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente y una copia en el celular",
      "La ETA (autorización de viaje) aprobada, o la visa si la necesitás",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo G, el de tres patas (230 V)",
      "Una tarjeta sin contacto para el transporte, y avisar al banco que la vas a usar en el exterior",
      "Paraguas chico o campera impermeable",
      "Reservar con anticipación el Sky Garden, los museos que lo piden y el estudio de Harry Potter",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Tomar la Elizabeth line o el metro desde Heathrow",
      "Pagar el transporte con la tarjeta sin contacto, siempre la misma",
      "Activar la eSIM o comprar un chip",
      "Mirar a la derecha antes de cruzar la calle"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Clásicos de Londres", icon: "🏛️", filter: { q: "clásico" }, cover: "tower-bridge" },
    { name: "Museos gratis", icon: "🖼️", filter: { cat: "ver", sub: "Museo", prices: [0] }, cover: "museo-britanico" },
    { name: "Londres gratis", icon: "💸", filter: { prices: [0] }, cover: "trafalgar-square" },
    { name: "Miradores", icon: "🌇", filter: { q: "mirador" }, cover: "sky-garden" },
    { name: "Palacios y realeza", icon: "👑", filter: { q: "palacio" }, cover: "palacio-de-buckingham" },
    { name: "Té de la tarde", icon: "🫖", filter: { cat: "comer", sub: "Té de la tarde" }, cover: "fortnum-mason" },
    { name: "Fish and chips", icon: "🐟", filter: { cat: "comer", sub: "Fish and chips" }, cover: "poppies" },
    { name: "Pubs", icon: "🍺", filter: { q: "pub" }, cover: "ye-olde-cheshire-cheese" },
    { name: "Mercados", icon: "🧺", filter: { q: "mercado" }, cover: "borough-market" },
    { name: "Harry Potter", icon: "⚡", filter: { q: "harry potter" }, cover: "warner-bros-studio-tour-london" },
    { name: "Música en vivo", icon: "🎷", filter: { q: "música" }, cover: "ronnie-scott-s" },
    { name: "Joyas menos conocidas", icon: "💎", filter: { q: "joya oculta" }, cover: "sir-john-soane-s-museum" },
    { name: "Con chicos", icon: "🧒", filter: { q: "chicos" }, cover: "museo-de-historia-natural" },
    { name: "Días de lluvia", icon: "🌧️", filter: { q: "lluvia" }, cover: "national-gallery" },
    { name: "Excursiones de un día", icon: "🚆", filter: { cat: "escapadas" }, cover: "castillo-de-windsor" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Westminster y el West End", barrios: ["Westminster", "Soho y Covent Garden", "Mayfair y Marylebone"] },
    { name: "La City y la orilla sur", barrios: ["La City y la Torre", "South Bank y Southwark"] },
    { name: "Kensington y Notting Hill", barrios: ["Kensington y Chelsea", "Notting Hill"] },
    { name: "Bloomsbury, Camden y el norte", barrios: ["Bloomsbury y King's Cross", "Camden y Regent's Park", "Norte de Londres"] },
    { name: "Shoreditch y el East End", barrios: ["Shoreditch y el East End"] },
    { name: "Greenwich", barrios: ["Greenwich"] },
    { name: "Richmond y Kew", barrios: ["Richmond y Wimbledon"] }
  ],
  zonasDosDias: [["Westminster y el West End", [0]], ["La City y la orilla sur", [1]]],
  zonaChicos: 2,

  /* Palabras que la gente escribe → cómo figura en la guía (sin acentos: la búsqueda los ignora). */
  synonyms: {
    desayuno: "desayuno", brunch: "brunch", merienda: "merienda", cafeteria: "cafe", vegano: "vegano",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "cocteles", cocktail: "cocteles", cocktails: "cocteles", boliche: "bailar", discoteca: "bailar", fiesta: "bailar",
    excursion: "excursiones", escapada: "excursiones", paseo: "caminar", shopping: "compras", souvenirs: "recuerdos", regalos: "recuerdos",
    llueve: "lluvia", techo: "lluvia", vista: "mirador", vistas: "mirador", rascacielos: "mirador", guia: "tours", guias: "tours", visita: "tours",
    tea: "te de la tarde", afternoon: "te de la tarde", scones: "te de la tarde", fish: "fish and chips", chips: "fish and chips", pinta: "pub", pint: "pub", pubs: "pub",
    beer: "cerveza", museum: "museo", museos: "museo", palace: "palacio", reina: "palacio", rey: "palacio", realeza: "palacio", guardia: "buckingham",
    potter: "harry potter", harry: "harry potter", hogwarts: "harry potter", beatles: "abbey road", futbol: "futbol", soccer: "futbol",
    arsenal: "futbol", chelsea: "futbol", musical: "musicales", opera: "opera", market: "mercado", parque: "naturaleza", park: "naturaleza",
    curry: "indio", india: "indio", noria: "london eye", rueda: "london eye", roast: "sunday roast", tenis: "tenis", cricket: "cricket"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [1], when: "1 de enero", icon: "🎺", name: "Desfile de Año Nuevo", desc: "Un gran desfile con bandas, carrozas y grupos de todo el mundo por el centro de Londres." },
    { m: [1, 2], when: "Enero o febrero", icon: "🐉", name: "Año Nuevo chino", desc: "Desfile y festejos en el barrio chino, el Soho y Trafalgar Square, de los más grandes fuera de Asia." },
    { m: [3, 4], when: "Marzo o abril", icon: "🚣", name: "The Boat Race", desc: "La regata entre las universidades de Oxford y Cambridge por el Támesis, de Putney a Mortlake." },
    { m: [4], when: "Abril", icon: "🏃", name: "Maratón de Londres", desc: "Una de las maratones más grandes del mundo, con la llegada en The Mall, frente al Palacio de Buckingham." },
    { m: [5], when: "Mayo", icon: "🌸", name: "Chelsea Flower Show", desc: "La exposición de jardines más famosa del mundo, en los jardines del Royal Hospital Chelsea." },
    { m: [6], when: "Junio", icon: "💂", name: "Trooping the Colour", desc: "El desfile militar por el cumpleaños oficial del rey, de Buckingham a Horse Guards, con el saludo desde el balcón." },
    { m: [6, 7], when: "Junio y julio", icon: "🎾", name: "Wimbledon", desc: "El torneo de tenis más famoso del mundo, con frutillas con crema y una fila famosa para conseguir entradas del día." },
    { m: [7, 8, 9], when: "De julio a septiembre", icon: "🎻", name: "The Proms", desc: "Ocho semanas de conciertos de música clásica en el Royal Albert Hall, con entradas de parado muy baratas." },
    { m: [8], when: "Fin de semana largo de fines de agosto", icon: "🥁", name: "Carnaval de Notting Hill", desc: "El carnaval caribeño más grande de Europa: desfile, música en la calle y comida jamaiquina." },
    { m: [9], when: "Septiembre", icon: "🏛️", name: "Open House London", desc: "Unos días en que se pueden visitar gratis cientos de edificios que normalmente están cerrados." },
    { m: [11], when: "5 de noviembre", icon: "🎆", name: "Noche de Guy Fawkes", desc: "Fuegos artificiales y fogatas en los parques para recordar el complot de la pólvora de 1605." },
    { m: [11, 12], when: "Noviembre y diciembre", icon: "🎄", name: "Navidad en Londres", desc: "Luces en Oxford Street, Regent Street y Covent Garden, mercados navideños y pistas de patinaje." },
    { m: [12], when: "31 de diciembre", icon: "🎇", name: "Fin de año", desc: "Fuegos artificiales sobre el Támesis junto al London Eye. Para verlos de cerca hay que comprar entrada." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🍺", title: "En el pub", items: [
      { t: "Se pide en la barra", d: "No hay mozos: pedí y pagá en la barra, y llevá vos la bebida a la mesa." },
      { t: "Las rondas", d: "Entre amigos se pagan rondas: cada uno invita una vuelta a todo el grupo." },
      { t: "Comida", d: "Muchos pubs tienen cocina, y los domingos sirven el Sunday roast." },
      { t: "Con chicos", d: "De día, muchos pubs con comida aceptan chicos acompañados." }
    ] },
    { icon: "🏛️", title: "Museos gratis", items: [
      { t: "Gratis de verdad", d: "Los grandes museos nacionales (el Británico, la National Gallery, las Tate, Historia Natural, el V&A y el Science Museum) no cobran entrada; las exposiciones temporales, sí." },
      { t: "Reservá", d: "Algunos piden reservar un horario gratis en su web, sobre todo los fines de semana." },
      { t: "Donaciones", d: "En la entrada hay cajas para donar: es voluntario." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "Llamá al 999. En los hospitales, la guardia se llama A&E (Accident and Emergency)." },
      { t: "Si no es una emergencia", d: "La línea NHS 111 (o su web) te dice a dónde ir: un centro de atención de urgencias, una farmacia o un médico." },
      { t: "Farmacias", d: "Para cosas leves, los farmacéuticos aconsejan y venden muchos remedios sin receta." },
      { t: "Seguro de viaje", d: "Muy recomendable: la atención médica para turistas se paga." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares con reputación sostenida: distinciones oficiales, guías reconocidas y buen consenso en reseñas públicas." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-londres.md). */
  photos: {
    "yha-london-central": "c/cd/YHA_Hostel_Bolsover_Street_-_panoramio.jpg",
    "the-hoxton-holborn": "!3/32/199-206_High_Holborn_-_geograph.org.uk_-_3611063.jpg",
    "the-o2": "9/91/Millennium_Dome_2011.jpg",
    "the-100-club": "5/50/100-club-oxford-st-london.jpg",
    "barco-por-el-tamesis": "7/77/Thames_Clipper_9_9_07.JPG",
    "tour-de-jack-el-destripador": "!3/37/Outside_the_Ten_Bells.jpg",
    "seven-dials-market": "7/7e/Seven_Dials_Market_2026-06-04.jpg",
    "purezza-camden": "8/86/Purezza_Camden.jpg",
    "clink78": "a/ab/Clink78_Hostel_London.jpg",
    "lamb-and-flag": "!4/45/Lamb_and_Flag,_33_Rose_Street,_Covent_Garden,_London_-_geograph.org.uk_-_1228721.jpg",
    "swift": "7/78/Swift,_Soho,_W1_-_2025-08-10.jpg",
    "musicales-del-west-end": "0/03/Shaftesbury_Avenue_in_the_West_End_theatre_district.jpg",
    "barco-por-el-regent-s-canal": "3/31/Waterbus_on_the_Regent's_Canal_near_London_Zoo_-_geograph.org.uk_-_6384859.jpg",
    "paseo-en-colectivo-de-dos-pisos": "7/79/Red_double-decker_bus_passing_Nelson's_Column,_Trafalgar_Square,_London_(Tripyana).jpg",
    "tour-de-arte-urbano-en-shoreditch": "b/b1/Shoreditch_,_mural_-_geograph.org.uk_-_6057350.jpg",
    "tour-de-comida-por-el-east-end": "e/e0/Brick_Lane_Market_Tower_Hamlets_London_England_01.jpg",
    "hampstead-heath": "0/0e/View_from_Parliament_Hill,_Hampstead_Heath_(01).jpg",
    "anden-9-de-king-s-cross": "2/23/King's_Cross_Harry_Potter_trolley.jpg",
    "free-tour-por-westminster": "7/74/Tourists_in_Parliament_Square,_London.jpg",
    "wombat-s-city-hostel-london": "!0/05/Entrance_to_the_old_Sailors'_Home,_Dock_Street_-_geograph.org.uk_-_2464296.jpg",
    "masters-superfish": "!b/b0/Superfish.jpg",
    "torre-de-londres": "2/2c/Tower_of_London_viewed_from_the_River_Thames.jpg",
    "tower-bridge": "7/71/London_-_London_Tower_Bridge_-_140806_171049.jpg",
    "big-ben-y-el-parlamento": "0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster,_London.jpg",
    "abadia-de-westminster": "4/47/Westminster-Abbey.JPG",
    "palacio-de-buckingham": "b/b4/Buckingham_Palace,_London_-_April_2009.jpg",
    "london-eye": "a/a8/London_Eye_seen_from_the_north_bank_of_the_Thames,_London.jpg",
    "trafalgar-square": "a/a6/Trafalgar_Square,_London_2_-_Jun_2009.jpg",
    "piccadilly-circus": "2/26/Picadilly_Circus,_London_(9308789313).jpg",
    "museo-britanico": "1/1b/British_Museum_from_NE_2_(cropped).JPG",
    "national-gallery": "f/f6/Galería_Nacional,_Londres,_Inglaterra,_2014-08-07,_DD_036.JPG",
    "tate-modern": "!6/6c/Tate_Modern_viewed_from_Thames_Pleasure_Boat_-_geograph.org.uk_-_307445.jpg",
    "victoria-and-albert-museum": "a/ab/Victoria_&_Albert_Museum_Entrance,_London,_UK_-_Diliff.jpg",
    "science-museum": "b/b3/Science_Museum,_Exhibition_Road_(cropped).jpg",
    "tate-britain": "4/46/Tate_Britain,_Millbank_-_panoramio_(1).jpg",
    "churchill-war-rooms": "8/82/Cabinet_war_rooms.jpg",
    "imperial-war-museum": "6/61/Imperial_War_Museum._London,_UK.jpg",
    "sir-john-soane-s-museum": "5/50/Sir_John_Soane_Museum_(13952611347).jpg",
    "catedral-de-san-pablo": "c/cb/St_Pauls_aerial_(cropped).jpg",
    "catedral-de-westminster": "7/7b/Westminster_Cathedral_London,_4th_May_2024_-_53708806889.jpg",
    "st-martin-in-the-fields": "!7/70/St_martin_in_the_fields_exterior.jpg",
    "catedral-de-southwark": "3/3b/Northwest_View_of_Southwark_Cathedral_(01).jpg",
    "sky-garden": "c/ca/The_Sky_Garden.jpg",
    "the-shard": "0/07/The_Shard_from_the_Sky_Garden_2015.jpg",
    "primrose-hill": "c/c6/Primrose_Hill,_London_-16Sept2010.jpg",
    "hyde-park": "4/49/Hyde_Park_July_2015-1.jpg",
    "st-james-s-park": "2/29/Big_Ben_Parketik_-_panoramio.jpg",
    "regent-s-park": "2/2a/Regent's_Park_London.jpg",
    "kew-gardens": "7/78/Flowers_in_front_of_the_Palm_House,_Kew_Gardens.jpg",
    "palacio-de-kensington": "e/eb/Kensington_Palace.jpg",
    "real-observatorio-de-greenwich": "!8/8a/Royal_observatory_greenwich.jpg",
    "cutty-sark": "2/27/Cutty_Sark_(16719233476).jpg",
    "palacio-de-hampton-court": "c/c0/Hampton_Court_Palace_(3).jpg",
    "cementerio-de-highgate": "7/77/Egyptian_Avenue_Highgate_Cemetery.jpg",
    "leadenhall-market": "4/46/Leadenhall_Market_In_London_-_Feb_2006_rotated.jpg",
    "covent-garden": "6/6d/柯芬園_(40400019900).jpg",
    "soho": "2/28/Golden_Square,_Soho,_London_-_September_2006.jpg",
    "notting-hill": "!6/62/Portobello_Road,_Notting_Hill_-_geograph.org.uk_-_1279480.jpg",
    "paseo-del-south-bank": "!a/af/NationalTheatre_London.jpg",
    "millennium-bridge": "5/57/Mill.bridge.from.tate.modern.arp.jpg",
    "regent-s-canal": "9/93/Eastern_entrance_to_the_Islington_Tunnel.jpg",
    "abbey-road": "f/f5/Abbey_Road_zebra_crossing,_London_2007-03-31.jpg",
    "rules": "!e/ee/Rules,_London's_oldest_restaurant._-_geograph.org.uk_-_510375.jpg",
    "st-john": "2/25/2014-08-07_st_john_0203.jpg",
    "sketch": "0/07/9,_Conduit_Street_W1.jpg",
    "the-wolseley": "1/14/1–3_Arlington_Street_and_157–160_Piccadilly.jpg",
    "fortnum-mason": "d/dd/Fortnum_and_Mason.jpg",
    "claridge-s": "!5/50/Claridges_Hotel_-_geograph.org.uk_-_1064579.jpg",
    "borough-market": "b/bf/Borough_Market_(4701274756).jpg",
    "mercato-metropolitano": "8/8a/Mercato_Metropolitano,_Elephant_and_Castle,_Southwark,_Londýn.jpg",
    "maltby-street-market": "4/4d/Food_seller_at_maltby_street_market.jpg",
    "regency-cafe": "5/54/Regency_Cafe,_Westminster_(1).jpg",
    "beigel-bake": "!1/19/Beigel_Bake_front.jpg",
    "the-ledbury": "b/b4/Ledbury,_Notting_Hill,_W11_(5499132198).jpg",
    "restaurant-gordon-ramsay": "1/13/Eu_já_comi_duas_vezes_o_ravioli_de_frutos_do_mar_que_é_um_prato-assinatura_do_Gordon_Ramsay_at_Royal_Hospital_Road_(26672111050).jpg",
    "ye-olde-cheshire-cheese": "!3/35/Ye_Olde_Cheshire_Cheese_-_geograph.org.uk_-_650446.jpg",
    "the-george-inn": "1/1c/The_George_Inn_1.jpg",
    "the-churchill-arms": "e/e8/Churchill_Arms,_Kensington,_W8_(7459617058).jpg",
    "the-spaniards-inn": "2/24/The_Spaniards_Inn_-_panoramio.jpg",
    "connaught-bar": "d/d9/Mount_St_(3768612442).jpg",
    "jazz-cafe": "!4/47/De_La_Soul_at_the_Jazz_Cafe.jpg",
    "koko": "d/d3/Koko_London.jpg",
    "fabric": "4/4c/Fabric_Club_London_2020.jpg",
    "xoyo": "!1/12/XOYO_exterior.jpg",
    "heaven": "f/f6/Heaven_entrance.jpg",
    "ministry-of-sound": "8/8c/Dolby_Atmos_at_Ministry_of_Sound.jpg",
    "bici-por-hyde-park": "4/49/Hyde_Park_July_2015-1.jpg",
    "oxford": "8/82/Oxford_from_Boars_Hill.jpg",
    "cambridge": "b/b4/KingsCollegeChapelWest.jpg",
    "bath": "2/23/Bath_Somerset_2023_-City-_by-RaBoe_055.jpg",
    "canterbury": "6/68/Canterbury_cathedral.jpg",
    "castillo-de-windsor": "8/8f/Windsor_Castle_at_Sunset_-_Nov_2006.jpg",
    "stonehenge": "6/6b/Stonehenge_Total.jpg",
    "palacio-de-blenheim": "d/db/Blenheim_Palace_6-2008_4.jpg",
    "castillo-de-leeds": "5/5d/Castle_Leeds1_cz.jpg",
    "brighton": "7/77/Brighton.UK.JPG",
    "seven-sisters": "1/16/Coastguard_Cottages_-_view_towards_the_Seven_Sisters_-_geograph.org.uk_-_6833312.jpg",
    "acantilados-de-dover": "7/74/White_Cliffs_of_Dover_02.JPG",
    "citizenm-tower-of-london": "9/9b/CitizenM_Tower_of_London.jpg",
    "premier-inn-london-county-hall": "d/d7/County_Hall_(8710618372).jpg",
    "the-ritz-london": "2/23/The_Ritz_(6902790412).jpg",
    "the-langham": "d/df/Langham_london.jpg",
    "shangri-la-the-shard": "0/07/The_Shard_from_the_Sky_Garden_2015.jpg",
    "portobello-road-market": "5/51/Portobello_Road,_Notting_Hill.jpg",
    "old-spitalfields-market": "1/1b/Old_Spitalfields_Market_Panorama,_London,_UK_-_Diliff.jpg",
    "columbia-road-flower-market": "2/2b/London_-_Columbia_Flower_Market_-_2164.jpg",
    "harrods": "6/67/HarrodsDay.jpg",
    "liberty-london": "1/10/Liberty_of_London.jpg",
    "selfridges": "b/b2/Selfridges_Oxford_Street.jpg",
    "oxford-street": "4/49/Oxford_Street_December_2006.jpeg",
    "regent-street": "8/80/Regent_Street_2011-04-25.jpg",
    "carnaby-street": "3/3a/Carnaby_London.jpg",
    "coal-drops-yard": "a/a6/Coal_Drops_Yard_0550.jpg",
    "daunt-books": "e/ec/Daunt_Books's_famous_gallery.jpg",
    "foyles": "d/d8/Foyles,_Charing_Cross_Road_(April_2015)_(cropped).jpg",
    "twinings": "3/3f/London_twinings_09.03.2013_14-50-30.jpg",
    "james-smith-sons": "3/30/Umbrella_Shop,_London.jpg",
    "emirates-stadium": "2/29/London_Emirates_Stadium_arsenal.jpg",
    "stamford-bridge": "8/8f/London_Stamford_Bridge.jpg",
    "tottenham-hotspur-stadium": "b/be/London_Tottenham_Hotspur_Stadium.jpg",
    "london-stadium": "3/34/London_Olympic_Stadium_West_Ham.jpg",
    "wimbledon": "!c/c3/Wimbledon_Court_1.jpg",
    "lord-s": "7/77/Lords-Cricket-Ground-Pavilion-06-08-2017.jpg",
    "estadio-de-twickenham": "0/02/Twickenham_Stadium_aerial_view_2014.jpg",
    "the-oval": "4/40/OCS_Stand_(Surrey_v_Yorkshire_in_foreground).JPG",
    "shakespeare-s-globe": "7/77/Restaurante_The_Swan,_Londres,_Inglaterra,_2014-08-11,_DD_113.jpg",
    "royal-opera-house": "b/bb/Royal_Opera_House_and_ballerina.jpg",
    "zoologico-de-londres": "9/91/Snowdon_Aviary_at_London_Zoo,_England-16Aug2009.jpg",
    "sea-life-london-aquarium": "1/19/London_Aquarium.001_-_London.JPG",
    "warner-bros-studio-tour-london": "b/bc/Harry_Potter_Leavesden_entrance.jpg",
    "museo-de-historia-natural": "!7/76/Entrance_to_Natural_History_Museum,_Cromwell_Road,_London_SW7_-_geograph.org.uk_-_1034304.jpg",
    "the-savoy": "b/b1/Hôtel_Savoy_The_Strand_Londres_-_edited.jpg",
    "camden-market": "0/02/London_-_Camden_Town_by_Horst_Michael_Lechner.jpg",
    "estadio-de-wembley": "d/d2/London_Wembley.jpg",
    "royal-albert-hall": "4/4c/Royal_Albert_Hall_-_Gallery_Central_View.jpg",
    "teleferico-del-tamesis": "c/ce/London_Cable_Car_(110813-203_CPS_11711627636).jpg",
    "horizon-22": "4/46/2024-08-17_Horizon_22.jpg",
    "richmond-park": "!c/c2/In_Richmond_Park_-_geograph.org.uk_-_3811926.jpg",
    "shoreditch": "a/aa/Shoreditch_Town_Hall_2026-06-05.jpg",
    "poppies": "6/6f/Poppies_Fish_&_Chips_6-8_Hanbury_Street_2015-05-18.jpg",
    "the-golden-hind": "e/e0/Golden_Hind,_Marylebone,_London_(6820332564).jpg",
    "rock-sole-plaice": "!2/2e/The_Rock_^_Sole_Plaice_-_geograph.org.uk_-_2356635.jpg",
    "hawksmoor-seven-dials": "a/a8/Hamburger_-_Hawksmoor,_Covent_Garden,_London.jpg",
    "m-manze": "6/64/Jellied_Eels_Manze_Tower_Bridge_Rd_Oct08.jpg",
    "dishoom-covent-garden": "!7/7d/Bicycles,_tables_and_chairs,_Dishoom,_Upper_St_Martin's_Lane_WC2_-_geograph.org.uk_-_2836707.jpg",
    "tayyabs": "e/ea/Tayyabs,_Whitechapel,_London_(3103112043).jpg",
    "monmouth-coffee": "a/a8/Monmouth_Coffee,_Covent_Garden_interior_-_2026-03-21.jpg",
    "prufrock-coffee": "3/38/Prufrock,_London,_UK_(28421433251).jpg",
    "padella": "b/b2/Padella_reopens_for_takeout_pasta_(50007016677).jpg",
    "barrafina": "7/79/Barrafina,_Soho,_W1.jpg",
    "mildreds": "f/f2/Mildreds_Soho_20-May-2025.jpg",
    "nightjar": "5/52/Nightjar,_Shoreditch,_EC1_-_2026-07-12.jpg",
    "ronnie-scott-s": "!b/b6/Ronnie_Scotts_Jazz_Club,_Frith_Street,_Soho,_London_(geograph_4001868).jpg",
    "cotswolds": "2/24/Bibury_Cottages_in_the_Cotswolds_-_June_2007.jpg",
    "generator-london": "0/0f/Generator_Hostel_London_-_Flickr_-_Stiller_Beobachter.jpg",
    "the-zetter-townhouse-clerkenwell": "8/84/Zetter_Townhouse,_Clerkenwell,_EC1.jpg",
    "hamleys": "7/74/London_,_Westminster_-_Hamleys_Toy_Shop_-_geograph.org.uk_-_1739065.jpg",
  },

  /* Estaciones del metro por línea (los nombres de londres.js), para "la estación más cercana" en cada ficha.
     Salen de Wikidata (25/11/2026: estaciones unidas a cada línea, con su ubicación), porque los servidores de Overpass no respondían.
     Wikidata no une todas las estaciones a la Elizabeth line: se sumaron las del centro que comparte con el metro. */
  stations: {
    "Bakerloo": [["Baker Street", 51.52274, -0.15669], ["Edgware Road", 51.52025, -0.17027], ["Elephant & Castle", 51.49556, -0.10056], ["Embankment", 51.50722, -0.12235], ["Harlesden", 51.53611, -0.25750], ["Harrow & Wealdstone", 51.59239, -0.33440], ["Kensal Green", 51.53056, -0.22500], ["Kenton", 51.58167, -0.31639], ["Kilburn Park", 51.53500, -0.19389], ["Lambeth North", 51.49889, -0.11167], ["Maida Vale", 51.52972, -0.18556], ["Marylebone", 51.52230, -0.16340], ["North Wembley", 51.56222, -0.30417], ["Oxford Circus", 51.51528, -0.14167], ["Paddington", 51.51730, -0.17740], ["Piccadilly Circus", 51.50965, -0.13451], ["Queen's Park", 51.53389, -0.20472], ["Regent's Park", 51.52333, -0.14667], ["South Kenton", 51.57000, -0.30833], ["Stonebridge Park", 51.54389, -0.27528], ["Warwick Avenue", 51.52336, -0.18398], ["Waterloo", 51.50250, -0.11300], ["Wembley Central", 51.55222, -0.29667], ["Willesden Junction", 51.53194, -0.24417]],
    "Central": [["Bank", 51.51336, -0.08890], ["Barkingside", 51.58583, 0.08861], ["Bethnal Green", 51.52722, -0.05556], ["Bond Street", 51.51444, -0.14944], ["Buckhurst Hill", 51.62667, 0.04694], ["Chancery Lane", 51.51833, -0.11111], ["Chigwell", 51.61778, 0.07556], ["Debden", 51.64528, 0.08389], ["Ealing Broadway", 51.51472, -0.30139], ["East Acton", 51.51639, -0.24750], ["Epping", 51.69361, 0.11383], ["Fairlop", 51.59583, 0.09111], ["Gants Hill", 51.57667, 0.06611], ["Grange Hill", 51.61333, 0.09222], ["Greenford", 51.54250, -0.34583], ["Hainault", 51.60333, 0.09333], ["Hanger Lane", 51.53000, -0.29278], ["Holborn", 51.51722, -0.12000], ["Holland Park", 51.50722, -0.20556], ["Lancaster Gate", 51.51175, -0.17547], ["Leyton", 51.55667, -0.00528], ["Leytonstone", 51.56833, 0.00833], ["Liverpool Street", 51.51860, -0.08130], ["Loughton", 51.64139, 0.05528], ["Marble Arch", 51.51333, -0.15833], ["Mile End", 51.52500, -0.03300], ["Newbury Park", 51.57556, 0.09000], ["North Acton", 51.52333, -0.25972], ["Northolt", 51.54806, -0.36833], ["Notting Hill Gate", 51.50900, -0.19700], ["Oxford Circus", 51.51528, -0.14167], ["Perivale", 51.53639, -0.32361], ["Queensway", 51.51028, -0.18750], ["Redbridge", 51.57611, 0.04528], ["Roding Valley", 51.61694, 0.04389], ["Ruislip Gardens", 51.56056, -0.41083], ["Shepherd's Bush", 51.50444, -0.21889], ["Snaresbrook", 51.58083, 0.02167], ["South Ruislip", 51.55639, -0.39861], ["South Woodford", 51.59167, 0.02750], ["St. Paul's", 51.51494, -0.09750], ["Stratford", 51.54220, -0.00330], ["Theydon Bois", 51.67167, 0.10333], ["Tottenham Court Road", 51.51611, -0.13083], ["Wanstead", 51.57556, 0.02889], ["West Acton", 51.51778, -0.28083], ["West Ruislip", 51.56944, -0.43778], ["White City", 51.51194, -0.22417], ["Woodford", 51.60694, 0.03417]],
    "Circle": [["Aldgate", 51.51400, -0.07600], ["Baker Street", 51.52274, -0.15669], ["Bank", 51.51300, -0.08800], ["Barbican", 51.52020, -0.09770], ["Bayswater", 51.51200, -0.18800], ["Blackfriars", 51.51140, -0.10362], ["Cannon Street", 51.51138, -0.09036], ["Edgware Road", 51.52000, -0.16778], ["Embankment", 51.50722, -0.12235], ["Euston Square", 51.52580, -0.13580], ["Farringdon", 51.52056, -0.10500], ["Gloucester Road", 51.49470, -0.18300], ["Goldhawk Road", 51.50200, -0.22700], ["Great Portland Street", 51.52380, -0.14380], ["Hammersmith", 51.49428, -0.22504], ["High Street Kensington", 51.50080, -0.19250], ["King's Cross St Pancras", 51.53020, -0.12410], ["Ladbroke Grove", 51.51720, -0.21060], ["Latimer Road", 51.51389, -0.21722], ["Liverpool Street", 51.51860, -0.08130], ["Mansion House", 51.51220, -0.09410], ["Monument", 51.51070, -0.08608], ["Moorgate", 51.51860, -0.08860], ["Notting Hill Gate", 51.50900, -0.19700], ["Paddington", 51.51730, -0.17740], ["Royal Oak", 51.51917, -0.18806], ["Shepherd's Bush Market", 51.50583, -0.22639], ["Sloane Square", 51.49250, -0.15660], ["South Kensington", 51.49410, -0.17380], ["St. James's Park", 51.49940, -0.13440], ["Temple", 51.51095, -0.11433], ["Tower Hill", 51.51000, -0.07600], ["Victoria", 51.49660, -0.14480], ["Westbourne Park", 51.52111, -0.20111], ["Westminster", 51.50110, -0.12525], ["Wood Lane", 51.50980, -0.22417]],
    "District": [["Acton Town", 51.50278, -0.28000], ["Aldgate East", 51.51520, -0.07220], ["Bank", 51.51300, -0.08800], ["Barking", 51.53930, 0.08170], ["Barons Court", 51.49056, -0.21361], ["Bayswater", 51.51200, -0.18800], ["Becontree", 51.54028, 0.12667], ["Blackfriars", 51.51140, -0.10362], ["Bow Road", 51.52722, -0.02472], ["Bromley-by-Bow", 51.52400, -0.01130], ["Cannon Street", 51.51138, -0.09036], ["Chiswick Park", 51.49438, -0.26775], ["Dagenham East", 51.54444, 0.16556], ["Dagenham Heathway", 51.54167, 0.14694], ["Ealing Broadway", 51.51472, -0.30139], ["Ealing Common", 51.51016, -0.28825], ["Earl’s Court", 51.49188, -0.19359], ["East Ham", 51.53900, 0.05160], ["East Putney", 51.45870, -0.21130], ["Edgware Road", 51.52000, -0.16778], ["Elm Park", 51.54972, 0.19778], ["Embankment", 51.50722, -0.12235], ["Fulham Broadway", 51.48056, -0.19444], ["Gloucester Road", 51.49470, -0.18300], ["Gunnersbury", 51.49126, -0.27574], ["Hammersmith", 51.49278, -0.22444], ["High Street Kensington", 51.50080, -0.19250], ["Hornchurch", 51.55389, 0.21889], ["Kensington (Olympia)", 51.49744, -0.20950], ["Kew Gardens", 51.47714, -0.28498], ["Mansion House", 51.51220, -0.09410], ["Mile End", 51.52500, -0.03300], ["Monument", 51.51070, -0.08608], ["Notting Hill Gate", 51.50900, -0.19700], ["Paddington", 51.51730, -0.17740], ["Parsons Green", 51.47528, -0.20111], ["Plaistow", 51.53138, 0.01722], ["Putney Bridge", 51.46828, -0.20875], ["Ravenscourt Park", 51.49417, -0.23583], ["Richmond", 51.46319, -0.30062], ["Sloane Square", 51.49250, -0.15660], ["South Kensington", 51.49410, -0.17380], ["Southfields", 51.44500, -0.20639], ["St. James's Park", 51.49940, -0.13440], ["Stamford Brook", 51.49500, -0.24583], ["Stepney Green", 51.52194, -0.04639], ["Temple", 51.51095, -0.11433], ["Tower Hill", 51.51000, -0.07600], ["Turnham Green", 51.49528, -0.25500], ["Upminster", 51.55917, 0.25111], ["Upminster Bridge", 51.55806, 0.23417], ["Upney", 51.53847, 0.10156], ["Upton Park", 51.53500, 0.03440], ["Victoria", 51.49660, -0.14480], ["West Brompton", 51.48722, -0.19556], ["West Ham", 51.52861, 0.00472], ["West Kensington", 51.49083, -0.20639], ["Westminster", 51.50110, -0.12525], ["Whitechapel", 51.51944, -0.06111], ["Wimbledon", 51.42111, -0.20611], ["Wimbledon Park", 51.43405, -0.19904]],
    "Hammersmith & City": [["Aldgate East", 51.51520, -0.07220], ["Baker Street", 51.52274, -0.15669], ["Barbican", 51.52020, -0.09770], ["Barking", 51.53930, 0.08170], ["Bow Road", 51.52722, -0.02472], ["Bromley-by-Bow", 51.52400, -0.01130], ["East Ham", 51.53900, 0.05160], ["Edgware Road", 51.52000, -0.16778], ["Euston Square", 51.52580, -0.13580], ["Farringdon", 51.52056, -0.10500], ["Goldhawk Road", 51.50200, -0.22700], ["Great Portland Street", 51.52380, -0.14380], ["Hammersmith", 51.49428, -0.22504], ["King's Cross St Pancras", 51.53020, -0.12410], ["Ladbroke Grove", 51.51720, -0.21060], ["Latimer Road", 51.51389, -0.21722], ["Liverpool Street", 51.51860, -0.08130], ["Mile End", 51.52500, -0.03300], ["Moorgate", 51.51860, -0.08860], ["Paddington", 51.51858, -0.17847], ["Plaistow", 51.53138, 0.01722], ["Royal Oak", 51.51917, -0.18806], ["Shepherd's Bush Market", 51.50583, -0.22639], ["Stepney Green", 51.52194, -0.04639], ["Upton Park", 51.53500, 0.03440], ["West Ham", 51.52861, 0.00472], ["Westbourne Park", 51.52111, -0.20111], ["Whitechapel", 51.51944, -0.06111], ["Wood Lane", 51.50980, -0.22417]],
    "Jubilee": [["Baker Street", 51.52274, -0.15669], ["Bermondsey", 51.49806, -0.06389], ["Bond Street", 51.51444, -0.14944], ["Canada Water", 51.49833, -0.05000], ["Canary Wharf", 51.50361, -0.01861], ["Canning Town", 51.51392, 0.00839], ["Canons Park", 51.60778, -0.29472], ["Dollis Hill", 51.55194, -0.23861], ["Finchley Road", 51.54720, -0.18027], ["Green Park", 51.50694, -0.14299], ["Kilburn", 51.54722, -0.20472], ["Kingsbury", 51.58472, -0.27861], ["London Bridge", 51.50560, -0.08830], ["Neasden", 51.55417, -0.25028], ["North Greenwich", 51.50056, 0.00361], ["Queensbury", 51.59417, -0.28611], ["Southwark", 51.50389, -0.10500], ["St. John's Wood", 51.53472, -0.17417], ["Stanmore", 51.61944, -0.30278], ["Stratford", 51.54220, -0.00330], ["Swiss Cottage", 51.54306, -0.17472], ["Waterloo", 51.50250, -0.11300], ["Wembley Park", 51.56361, -0.27944], ["West Ham", 51.52861, 0.00472], ["West Hampstead", 51.54694, -0.19056], ["Westminster", 51.50110, -0.12525], ["Willesden Green", 51.54917, -0.22167]],
    "Metropolitan": [["Aldgate", 51.51400, -0.07600], ["Amersham", 51.67411, -0.60740], ["Baker Street", 51.52274, -0.15669], ["Barbican", 51.52020, -0.09770], ["Chalfont & Latimer", 51.66790, -0.56100], ["Chesham", 51.70508, -0.61115], ["Chorleywood", 51.65420, -0.51830], ["Croxley", 51.64750, -0.44130], ["Eastcote", 51.57658, -0.39702], ["Euston Square", 51.52580, -0.13580], ["Farringdon", 51.52056, -0.10500], ["Finchley Road", 51.54720, -0.18027], ["Great Portland Street", 51.52380, -0.14380], ["Harrow-on-the-Hill", 51.57940, -0.33700], ["Hillingdon", 51.55380, -0.45000], ["Ickenham", 51.56194, -0.44194], ["King's Cross St Pancras", 51.53020, -0.12410], ["Liverpool Street", 51.51860, -0.08130], ["Moor Park", 51.63000, -0.43100], ["Moorgate", 51.51860, -0.08860], ["North Harrow", 51.58500, -0.36250], ["Northwick Park", 51.57861, -0.31861], ["Northwood", 51.61090, -0.42440], ["Northwood Hills", 51.60056, -0.40917], ["Pinner", 51.59280, -0.38060], ["Preston Road", 51.57222, -0.29528], ["Rayners Lane", 51.57511, -0.37103], ["Rickmansworth", 51.64027, -0.47333], ["Ruislip", 51.57149, -0.42124], ["Ruislip Manor", 51.57333, -0.41250], ["Uxbridge", 51.54590, -0.47830], ["Watford", 51.65750, -0.41750], ["Wembley Park", 51.56361, -0.27944], ["West Harrow", 51.57972, -0.35333]],
    "Northern": [["Angel", 51.53153, -0.10490], ["Archway", 51.56556, -0.13500], ["Balham", 51.44342, -0.15318], ["Bank", 51.51336, -0.08890], ["Battersea Power Station", 51.47950, -0.14200], ["Belsize Park", 51.55042, -0.16431], ["Borough", 51.50111, -0.09389], ["Brent Cross", 51.57682, -0.21341], ["Burnt Oak", 51.60278, -0.26389], ["Camden Town", 51.53917, -0.14250], ["Chalk Farm", 51.54417, -0.15333], ["Clapham Common", 51.46181, -0.13833], ["Clapham North", 51.46500, -0.13000], ["Clapham South", 51.45271, -0.14787], ["Colindale", 51.59556, -0.25000], ["Colliers Wood", 51.41817, -0.17791], ["East Finchley", 51.58705, -0.16486], ["Edgware", 51.61389, -0.27417], ["Elephant & Castle", 51.49556, -0.10056], ["Embankment", 51.50722, -0.12235], ["Euston", 51.52840, -0.13310], ["Finchley Central", 51.60111, -0.19333], ["Golders Green", 51.57250, -0.19417], ["Goodge Street", 51.52083, -0.13444], ["Hampstead", 51.55694, -0.17833], ["Hendon Central", 51.58306, -0.22611], ["High Barnet", 51.65056, -0.19417], ["Highgate", 51.57778, -0.14583], ["Kankesanthurai", 9.81447, 80.04840], ["Kennington", 51.48861, -0.10556], ["Kentish Town", 51.55040, -0.14060], ["King's Cross St Pancras", 51.53020, -0.12410], ["Leicester Square", 51.51139, -0.12806], ["London Bridge", 51.50560, -0.08830], ["Mill Hill East", 51.60833, -0.21028], ["Moorgate", 51.51860, -0.08860], ["Morden", 51.40222, -0.19500], ["Mornington Crescent", 51.53430, -0.13886], ["Nine Elms", 51.48000, -0.12850], ["Old Street", 51.52611, -0.08778], ["Oval", 51.48194, -0.11250], ["Polgahawela", 7.33080, 80.30060], ["South Wimbledon", 51.41528, -0.19208], ["Stockwell", 51.47250, -0.12222], ["Tooting Bec", 51.43584, -0.15969], ["Tooting Broadway", 51.42760, -0.16800], ["Tottenham Court Road", 51.51611, -0.13083], ["Totteridge and Whetstone", 51.63056, -0.18056], ["Tufnell Park", 51.55694, -0.13833], ["Warren Street", 51.52472, -0.13833], ["Waterloo", 51.50250, -0.11300], ["West Finchley", 51.60944, -0.18833], ["Woodside Park", 51.61806, -0.18556]],
    "Piccadilly": [["Acton Town", 51.50278, -0.28000], ["Alperton", 51.54083, -0.29972], ["Arnos Grove", 51.61611, -0.13333], ["Arsenal", 51.55861, -0.10583], ["Barons Court", 51.49056, -0.21361], ["Boston Manor", 51.49550, -0.32520], ["Bounds Green", 51.60694, -0.12417], ["Caledonian Road", 51.54833, -0.11861], ["Cockfosters", 51.65167, -0.14889], ["Covent Garden", 51.51306, -0.12444], ["Ealing Common", 51.51016, -0.28825], ["Earl’s Court", 51.49188, -0.19359], ["Eastcote", 51.57658, -0.39702], ["Finsbury Park", 51.56472, -0.10639], ["Gloucester Road", 51.49470, -0.18300], ["Green Park", 51.50694, -0.14299], ["Hammersmith", 51.49278, -0.22444], ["Hatton Cross", 51.46694, -0.42333], ["Heathrow Terminal 4", 51.45944, -0.44694], ["Heathrow Terminal 5", 51.47230, -0.48800], ["Heathrow Terminals 2 & 3", 51.47111, -0.45250], ["Hillingdon", 51.55380, -0.45000], ["Holborn", 51.51722, -0.12000], ["Holloway Road", 51.55306, -0.11194], ["Hounslow Central", 51.47139, -0.36639], ["Hounslow East", 51.47306, -0.35639], ["Hounslow West", 51.47361, -0.38556], ["Hyde Park Corner", 51.50278, -0.15278], ["Ickenham", 51.56194, -0.44194], ["King's Cross St Pancras", 51.53020, -0.12410], ["Knightsbridge", 51.50167, -0.16083], ["Leicester Square", 51.51139, -0.12806], ["Manor House", 51.57083, -0.09611], ["North Ealing", 51.51755, -0.28905], ["Northfields", 51.49939, -0.31426], ["Oakwood", 51.64750, -0.13167], ["Osterley", 51.48127, -0.35218], ["Park Royal", 51.52694, -0.28417], ["Piccadilly Circus", 51.50965, -0.13451], ["Rayners Lane", 51.57511, -0.37103], ["Ruislip", 51.57149, -0.42124], ["Ruislip Manor", 51.57333, -0.41250], ["Russell Square", 51.52306, -0.12444], ["South Ealing", 51.50111, -0.30722], ["South Harrow", 51.56472, -0.35222], ["South Kensington", 51.49410, -0.17380], ["Southgate", 51.63230, -0.12783], ["Sudbury Hill", 51.55694, -0.33639], ["Sudbury Town", 51.55083, -0.31556], ["Turnham Green", 51.49528, -0.25500], ["Turnpike Lane", 51.59037, -0.10278], ["Uxbridge", 51.54590, -0.47830], ["Wood Green", 51.59722, -0.11000]],
    "Victoria": [["Blackhorse Road", 51.58694, -0.04139], ["Brixton", 51.46278, -0.11444], ["Euston", 51.52840, -0.13310], ["Finsbury Park", 51.56472, -0.10639], ["Green Park", 51.50694, -0.14299], ["Highbury & Islington", 51.54580, -0.10500], ["King's Cross St Pancras", 51.53020, -0.12410], ["Oxford Circus", 51.51528, -0.14167], ["Pimlico", 51.48917, -0.13361], ["Seven Sisters", 51.58293, -0.07331], ["Stockwell", 51.47250, -0.12222], ["Tottenham Hale", 51.58812, -0.05995], ["Vauxhall", 51.48583, -0.12306], ["Victoria", 51.49660, -0.14480], ["Walthamstow Central", 51.58287, -0.01992], ["Warren Street", 51.52472, -0.13833]],
    "Waterloo & City": [["Bank", 51.51336, -0.08890], ["Waterloo", 51.50250, -0.11300]],
    "Elizabeth": [["Abbey Wood", 51.49100, 0.12140], ["Bond Street", 51.51444, -0.14944], ["Canary Wharf", 51.50361, -0.01861], ["Farringdon", 51.52056, -0.10500], ["Heathrow Terminal 5", 51.47230, -0.48800], ["Heathrow Terminals 2 & 3", 51.47100, -0.45400], ["Liverpool Street", 51.51860, -0.08130], ["Paddington", 51.51730, -0.17740], ["Shenfield", 51.63070, 0.32970], ["Tottenham Court Road", 51.51611, -0.13083], ["Whitechapel", 51.51944, -0.06111]],
    "DLR": [["Abbey Road", 51.53200, 0.00400], ["All Saints", 51.51080, -0.01300], ["Bank", 51.51316, -0.08865], ["Beckton", 51.51437, 0.06138], ["Beckton Park", 51.50880, 0.05490], ["Blackwall", 51.50780, -0.00700], ["Bow Church", 51.52740, -0.02070], ["Canary Wharf", 51.50510, -0.02090], ["Canning Town", 51.51392, 0.00839], ["Crossharbour", 51.49560, -0.01440], ["Custom House", 51.50964, 0.02589], ["Cutty Sark for Maritime Greenwich", 51.48150, -0.01030], ["Cyprus", 51.50850, 0.06390], ["Deptford Bridge", 51.47444, -0.02222], ["Devons Road", 51.52222, -0.01722], ["East India", 51.50930, -0.00210], ["Elverson Road", 51.46840, -0.01620], ["Gallions Reach", 51.50896, 0.07179], ["Heron Quays", 51.50338, -0.02139], ["Island Gardens", 51.48806, -0.01056], ["King George V", 51.50200, 0.06278], ["Langdon Park", 51.51500, -0.01400], ["Limehouse", 51.51240, -0.03970], ["London City Airport", 51.50366, 0.04824], ["Mudchute", 51.49120, -0.01500], ["Pontoon Dock", 51.50225, 0.03322], ["Poplar", 51.50771, -0.01722], ["Prince Regent", 51.50930, 0.03370], ["Pudding Mill Lane", 51.53410, -0.01380], ["Royal Albert", 51.50830, 0.04590], ["Royal Victoria", 51.50920, 0.01870], ["Shadwell", 51.51171, -0.05621], ["South Quay", 51.50003, -0.01626], ["Star Lane", 51.52070, 0.00420], ["Stratford High Street", 51.53790, -0.00060], ["Stratford International", 51.54571, -0.00936], ["Tower Gateway", 51.51061, -0.07477], ["West Ham", 51.52861, 0.00472], ["West India Quay", 51.50670, -0.02030], ["West Silvertown", 51.50280, 0.02250], ["Westferry", 51.50937, -0.02670]]
  }
};
