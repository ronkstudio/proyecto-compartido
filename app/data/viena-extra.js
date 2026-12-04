/* Datos complementarios de Viena (tarjeta #314): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.viena = {
  tz: "Europe/Vienna",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🎻", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "palacios", icon: "👑", name: "Vida imperial", desc: "3 palacios", n: 3, sub: "Palacios" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos de arte", n: 3, sub: "Museos de arte" },
    { id: "cafes", icon: "☕", name: "Cultura de café", desc: "3 cafés vieneses", n: 3, sub: "Cafés vieneses" },
    { id: "heuriger", icon: "🍷", name: "Vino nuevo", desc: "2 tabernas de vino", n: 2, sub: "Heuriger (tabernas de vino)" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇦🇹", name: "Vienés honorario", desc: "20 lugares visitados", n: 20 }
  ],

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
      "Pasaporte o documento vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo F (230 V)",
      "Reservar con anticipación la Ópera y los conciertos que no querés perderte",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: tren, colectivo o taxi",
      "Sacar el boleto o el pase de transporte y validarlo",
      "Llevar algo de efectivo para puestos y bares chicos"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🎻", filter: { q: "imperdible" }, cover: "palacio-de-schonbrunn" },
    { name: "Palacios", icon: "👑", filter: { cat: "ver", sub: "Palacios" }, cover: "belvedere-superior" },
    { name: "Museos de arte", icon: "🖼️", filter: { cat: "ver", sub: "Museos de arte" }, cover: "museo-de-historia-del-arte" },
    { name: "Cafés vieneses", icon: "☕", filter: { cat: "comer", sub: "Cafés vieneses" } },
    { name: "Tabernas de vino", icon: "🍷", filter: { cat: "noche", sub: "Heuriger (tabernas de vino)" } },
    { name: "Música", icon: "🎼", filter: { cat: "ocio", sub: "Ópera y música" } },
    { name: "Viena gratis", icon: "💸", filter: { prices: [0] }, cover: "casa-hundertwasser" },
    { name: "Excursiones de un día", icon: "🍇", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Innere Stadt", barrios: ["Innere Stadt"] },
    { name: "Mariahilf y Neubau", barrios: ["Mariahilf y Neubau"] },
    { name: "Landstraße y Belvedere", barrios: ["Landstraße y Belvedere"] },
    { name: "Schönbrunn y Hietzing", barrios: ["Schönbrunn y Hietzing"] },
    { name: "Leopoldstadt y Prater", barrios: ["Leopoldstadt y Prater"] },
    { name: "Wieden y Margareten", barrios: ["Wieden y Margareten"] },
    { name: "Josefstadt y Alsergrund", barrios: ["Josefstadt y Alsergrund"] },
    { name: "Döbling y colinas", barrios: ["Döbling y colinas"] },
    { name: "Ottakring y el oeste", barrios: ["Ottakring y el oeste"] }
  ],
  zonasDosDias: [["Centro y museos", [0, 1]], ["Belvedere y Schönbrunn", [2, 3]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "cócteles", cocktail: "cócteles", cocktails: "cócteles", birra: "cerveza", cervezas: "cerveza", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    heladeria: "helado", eissalon: "helado", kiosco: "kiosco", trafik: "kiosco", greisslerei: "almacén", supermarkt: "supermercado",
    museos: "museo", milanesa: "schnitzel", futbol: "fútbol"
  },

  /* Calendario: fechas en docs/fuentes-viena.md. */
  events: [
    { m: [1], when: "1 de enero", icon: "🎼", name: "Concierto de Año Nuevo", desc: "El famoso concierto de la Filarmónica en el Musikverein; las entradas se sortean con mucha anticipación." },
    { m: [2, 3], when: "Jueves antes del miércoles de ceniza", icon: "💃", name: "Baile de la Ópera", desc: "El baile más famoso de la temporada de carnaval, en la Ópera Estatal." },
    { m: [4], when: "Abril", icon: "🏃", name: "Maratón de Viena", desc: "Miles de corredores y cortes de calles en el centro." },
    { m: [5, 6], when: "Mayo y junio", icon: "🎭", name: "Wiener Festwochen", desc: "El gran festival de teatro, música y artes de la ciudad." },
    { m: [6, 7], when: "Verano", icon: "🎸", name: "Fiesta de la isla del Danubio", desc: "Un enorme festival de música al aire libre y de acceso libre." },
    { m: [7, 8], when: "Julio y agosto", icon: "🎬", name: "Cine en la Rathausplatz", desc: "Óperas y conciertos en pantalla gigante frente al ayuntamiento." },
    { m: [10], when: "Octubre", icon: "🎞️", name: "Viennale", desc: "El festival internacional de cine de Viena." },
    { m: [11, 12], when: "Desde mediados de noviembre", icon: "🎄", name: "Mercados de Navidad", desc: "Puestos, ponche y luces en la Rathausplatz, Spittelberg y otras plazas." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Eingang · Ausgang", d: "Entrada y salida." },
      { t: "Geöffnet · Geschlossen", d: "Abierto y cerrado." },
      { t: "Bahnsteig", d: "Andén." },
      { t: "Trafik · Greißlerei", d: "La tabaquería que vende boletos y diarios, y el almacén de barrio." },
      { t: "Apotheke", d: "Farmacia." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 144." },
      { t: "Farmacias", d: "Buscá el cartel Apotheke. De noche y los domingos hay farmacias de turno." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  photos: {
  },
  stations: {
    "U1": [["Aderklaaer Straße", 48.26342, 16.45171], ["Alaudagasse", 48.15377, 16.38243], ["Alte Donau", 48.23826, 16.42479], ["Altes Landgut", 48.16234, 16.38344], ["Donauinsel", 48.22919, 16.41143], ["Großfeldsiedlung", 48.27111, 16.44794], ["Kagran", 48.24294, 16.43299], ["Kagraner Platz", 48.25022, 16.44336], ["Kaisermühlen-VIC", 48.23284, 16.41648], ["Karlsplatz", 48.20153, 16.36923], ["Keplerplatz", 48.17936, 16.37618], ["Leopoldau", 48.27752, 16.45208], ["Nestroyplatz", 48.21522, 16.38550], ["Neulaa", 48.14581, 16.38564], ["Oberlaa", 48.14237, 16.39991], ["Praterstern", 48.21969, 16.39305], ["Rennbahnweg", 48.25758, 16.44972], ["Reumannplatz", 48.17497, 16.37797], ["Schwedenplatz", 48.21171, 16.37766], ["Stephansplatz", 48.20841, 16.37215], ["Südtiroler Platz-Hauptbahnhof", 48.18713, 16.37361], ["Taubstummengasse", 48.19367, 16.37050], ["Troststraße", 48.16905, 16.38047], ["Vorgartenstraße", 48.22361, 16.40107]],
    "U2": [["Aspern Nord", 48.23443, 16.50451], ["Aspernstraße", 48.22255, 16.47500], ["Donaumarina", 48.20636, 16.43148], ["Donauspital", 48.21937, 16.46663], ["Donaustadtbrücke", 48.21179, 16.44019], ["Hardeggasse", 48.22083, 16.45773], ["Hausfeldstraße", 48.23336, 16.48577], ["Karlsplatz", 48.20101, 16.36915], ["Krieau", 48.21465, 16.41368], ["Lina-Loos-Platz", 48.22842, 16.47864], ["Messe-Prater", 48.21773, 16.40493], ["Museumsquartier", 48.20282, 16.36109], ["Praterstern", 48.21845, 16.39383], ["Rathaus", 48.20982, 16.35536], ["Schottenring", 48.21730, 16.37265], ["Schottentor", 48.21508, 16.36307], ["Seestadt", 48.22628, 16.50833], ["Stadion", 48.21042, 16.42037], ["Stadlau", 48.21971, 16.44961], ["Taborstraße", 48.21909, 16.38143], ["Volkstheater", 48.20516, 16.35796]],
    "U3": [["Enkplatz", 48.17464, 16.41457], ["Erdberg", 48.19140, 16.41407], ["Gasometer", 48.18490, 16.41725], ["Herrengasse", 48.20922, 16.36514], ["Hütteldorfer Straße", 48.20005, 16.31096], ["Johnstraße", 48.19757, 16.32024], ["Kardinal-Nagl-Platz", 48.19756, 16.39982], ["Kendlerstraße", 48.20458, 16.30905], ["Landstraße", 48.20572, 16.38564], ["Neubaugasse", 48.19923, 16.35258], ["Ottakring", 48.21099, 16.31132], ["Rochusgasse", 48.20206, 16.39222], ["Schlachthausgasse", 48.19443, 16.40657], ["Schweglerstraße", 48.19748, 16.32873], ["Simmering", 48.16973, 16.42046], ["Stephansplatz", 48.20799, 16.37161], ["Stubentor", 48.20689, 16.37918], ["Volkstheater", 48.20555, 16.35916], ["Westbahnhof", 48.19580, 16.33836], ["Zieglergasse", 48.19712, 16.34630], ["Zippererstraße", 48.18034, 16.41170]],
    "U4": [["Braunschweiggasse", 48.18939, 16.29581], ["Friedensbrücke", 48.22788, 16.36406], ["Heiligenstadt", 48.24814, 16.36563], ["Hietzing", 48.18757, 16.30457], ["Hütteldorf", 48.19690, 16.26081], ["Karlsplatz", 48.20033, 16.36958], ["Kettenbrückengasse", 48.19662, 16.35807], ["Landstraße", 48.20689, 16.38494], ["Längenfeldgasse", 48.18486, 16.33502], ["Margaretengürtel", 48.18847, 16.34304], ["Meidling Hauptstraße", 48.18356, 16.32791], ["Ober St. Veit", 48.19222, 16.27616], ["Pilgramgasse", 48.19212, 16.35430], ["Roßauer Lände", 48.22234, 16.36759], ["Schottenring", 48.21663, 16.37208], ["Schwedenplatz", 48.21176, 16.37870], ["Schönbrunn", 48.18603, 16.31893], ["Spittelau", 48.23481, 16.35866], ["Stadtpark", 48.20288, 16.37974], ["Unter St. Veit", 48.19111, 16.28599]],
    "U6": [["Alser Straße", 48.21680, 16.34186], ["Alterlaa", 48.15050, 16.31692], ["Am Schöpfwerk", 48.16067, 16.32423], ["Bahnhof Meidling", 48.17352, 16.33152], ["Burggasse-Stadthalle", 48.20329, 16.33723], ["Dresdner Straße", 48.23720, 16.38016], ["Erlaaer Straße", 48.14199, 16.31656], ["Floridsdorf", 48.25618, 16.40056], ["Gumpendorfer Straße", 48.19074, 16.33758], ["Handelskai", 48.24183, 16.38568], ["Josefstädter Straße", 48.21147, 16.33919], ["Jägerstraße", 48.23517, 16.36868], ["Längenfeldgasse", 48.18479, 16.33512], ["Michelbeuern-AKH", 48.22121, 16.34430], ["Neue Donau", 48.24629, 16.39473], ["Niederhofstraße", 48.18077, 16.33124], ["Nußdorfer Straße", 48.23131, 16.35247], ["Perfektastraße", 48.13661, 16.31327], ["Siebenhirten", 48.13050, 16.30986], ["Spittelau", 48.23558, 16.35810], ["Thaliastraße", 48.20779, 16.33803], ["Tscherttegasse", 48.16497, 16.32781], ["Westbahnhof", 48.19683, 16.33934], ["Währinger Straße-Volksoper", 48.22559, 16.34954]]
  }
};
