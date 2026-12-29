/* Datos complementarios de Milán (tarjeta #301): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.milan = {
  tz: "Europe/Rome",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛪", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "🕯️", name: "Entre iglesias", desc: "3 iglesias o basílicas", n: 3, sub: "Iglesias" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "milanesa", icon: "🍝", name: "Mesa milanesa", desc: "2 lugares de cocina milanesa", n: 2, sub: "Cocina milanesa" },
    { id: "helado", icon: "🍨", name: "Gelato", desc: "2 heladerías", n: 2, sub: "Heladerías" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇮🇹", name: "Milanés honorario", desc: "20 lugares visitados", n: 20 }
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
      "Adaptador de enchufe tipo F o L (230 V)",
      "Reservar la visita a la Última Cena con mucha anticipación",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: metro, tren, colectivo o taxi",
      "Pagar el transporte con la tarjeta sin contacto o sacar un pase",
      "Llevar un pañuelo para entrar a las iglesias con los hombros tapados"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "⛪", filter: { q: "imperdible" }, cover: "duomo-di-milano" },
    { name: "Iglesias", icon: "🕯️", filter: { cat: "ver", sub: "Iglesias" }, cover: "basilica-di-sant-ambrogio" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "pinacoteca-di-brera" },
    { name: "Cocina milanesa", icon: "🍝", filter: { cat: "comer", sub: "Cocina milanesa" } },
    { name: "Aperitivo", icon: "🍸", filter: { q: "aperitivo" } },
    { name: "Moda y compras", icon: "👗", filter: { cat: "compras", sub: "Moda y diseño" } },
    { name: "Milán gratis", icon: "💸", filter: { prices: [0] }, cover: "parco-sempione" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Brera", barrios: ["Brera"] },
    { name: "Magenta y CityLife", barrios: ["Magenta y CityLife"] },
    { name: "Navigli y Ticinese", barrios: ["Navigli y Ticinese"] },
    { name: "Sempione y Chinatown", barrios: ["Sempione y Chinatown"] },
    { name: "Isola y Porta Nuova", barrios: ["Isola y Porta Nuova"] },
    { name: "Centrale y Porta Venezia", barrios: ["Centrale y Porta Venezia"] },
    { name: "Porta Romana", barrios: ["Porta Romana"] }
  ],
  zonasDosDias: [["Centro y Brera", [0, 1]], ["Magenta, Navigli y Sempione", [2, 3, 4]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    gelato: "helado", heladeria: "helado", kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercado",
    alimentari: "almacenes", tabaccheria: "kioscos", edicola: "kioscos", museo: "museo", museos: "museo",
    cenacolo: "última cena", futbol: "estadio"
  },

  /* Calendario: fechas en docs/fuentes-milan.md. */
  events: [
    { m: [1], when: "6 de enero", icon: "👑", name: "Desfile de los Reyes Magos", desc: "El Corteo dei Re Magi recorre el centro el día de Epifanía." },
    { m: [2, 3], when: "Febrero o marzo", icon: "🎭", name: "Carnaval Ambrosiano", desc: "El carnaval de Milán termina unos días después que en el resto de Italia." },
    { m: [2, 9], when: "Febrero y septiembre", icon: "👗", name: "Semana de la Moda", desc: "Desfiles y mucho movimiento; los hoteles suben mucho de precio." },
    { m: [4], when: "Abril", icon: "🪑", name: "Salone del Mobile y Fuorisalone", desc: "La gran semana del diseño: muestras por toda la ciudad. Reservá alojamiento con tiempo." },
    { m: [6], when: "Fines de junio", icon: "🌈", name: "Milano Pride", desc: "Desfile y festival del orgullo." },
    { m: [9], when: "Septiembre", icon: "🏎️", name: "Gran Premio de Italia", desc: "La Fórmula 1 corre en el autódromo de Monza, cerca de Milán." },
    { m: [12], when: "7 de diciembre", icon: "🎄", name: "Sant'Ambrogio", desc: "La fiesta del patrono de la ciudad, con la feria Oh Bej! Oh Bej! y la apertura de temporada de la Scala." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Entrata · Uscita", d: "Entrada y salida." },
      { t: "Aperto · Chiuso", d: "Abierto y cerrado." },
      { t: "Binario", d: "Andén, en las estaciones de tren." },
      { t: "Sciopero", d: "Paro: si lo ves en el transporte, revisá cómo moverte ese día." },
      { t: "Tabaccheria · Alimentari", d: "El kiosco con la T (boletos y tarjetas) y el almacén de barrio." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 112 o al 118. Los hospitales grandes tienen guardia (Pronto Soccorso)." },
      { t: "Farmacias", d: "Tienen una cruz verde. De noche y los domingos hay farmacias de turno." },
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
    "bosco-verticale": "c/c6/Il_Bosco_Verticale_Milano_Px_(137734459).jpeg",
    "cenacolo-vinciano": "0/08/Leonardo_da_Vinci_(1452-1519)_-_The_Last_Supper_(1495-1498).jpg",
    "piazza-della-scala": "c/c2/Monumento_a_Leonardo_da_Vinci_-_Piazza_della_Scala,_Milano,_Italia_-_18_Novembre_2022.jpg",
    "naviglio-grande": "e/ea/Vista_del_Naviglio_Grande,_Milan_2024.jpg",
    "savini": "4/4d/Milano_-_Galleria_-_ristorante_Savini.jpg",
    "bar-jamaica": "3/30/Milano,_Brera_01.jpg",
    "visita-al-estadio-de-san-siro": "1/17/Stadio_Meazza_2021_3.jpg",
    "estadio-de-san-siro-partido": "1/17/Stadio_Meazza_2021_3.jpg",
    "stresa-e-islas-borromeas": "e/e4/GolfoBorromeoFeb202026.jpg",
    "villa-reale-y-parque-de-monza": "b/b9/Monza_-_Villa_Reale_di_Monza_-_02.jpg",
    "the-space-cinema-odeon": "9/91/Odeon_Milano_-_esterno.jpg",
    "unipol-forum-de-assago": "4/49/Forum_Assago_Parquet_2.jpg",
    "camparino-in-galleria": "0/05/Veduta_della_Galleria_Vittorio_Emanuele_II_da_piazza_del_Duomo,_Milano.jpg",
    "funicular-como-brunate": "3/35/Como–Brunate_funicular_October_2012_06.jpg",
    "venecia-en-el-dia": "4/40/Venizi_-_lanscape_from_San_Giorgio_Maggiore.jpg",
    "mercato-della-cuccagna": "1/14/Milano_-_cascina_Cuccagna_-_mercatino_febbraio_2020_-_01.jpg",
    "el-caballo-de-leonardo": "b/b0/Ippodromo_del_Galoppo_-_panoramio.jpg",
    "al-matarel": "f/f5/Al_Matarel_IMG_2113-3.jpg",
    "duomo-di-milano": "e/ea/20110724_Milan_Cathedral_5260.jpg",
    "santa-maria-delle-grazie": "0/0c/3048_-_Milano_-_S._Maria_delle_Grazie_-_Facciata_-_Foto_Giovanni_Dall'Orto_-_6-Mar-2008.jpg",
    "basilica-di-sant-ambrogio": "e/e4/Milan_Sant'Ambrogio_016_4923.jpg",
    "basilica-di-san-lorenzo-maggiore": "c/ce/Milano_-_Basilica_san_Lorenzo_a_porta_Ticinese.jpg",
    "san-maurizio-al-monastero-maggiore": "2/24/096MilanoSMaurizio.JPG",
    "basilica-di-sant-eustorgio": "1/10/7172MilanoSEustorgio.JPG",
    "santa-maria-presso-san-satiro": "9/98/Milan_Santa_Maria_presso_San_Satiro_016_4771.jpg",
    "san-bernardino-alle-ossa": "2/21/Veduta_della_chiesa_di_San_Bernardino_alle_Ossa,_Milano._A_destra_la_facciata_di_Santo_Stefano.jpg",
    "abbazia-di-chiaravalle": "8/8d/AbbaziaChiaravalle.jpg",
    "pinacoteca-di-brera": "a/ac/Milan_-_Pinacothèque_de_Brera_-_Cour_intérieure.jpg",
    "pinacoteca-ambrosiana": "a/a0/Veduta_della_Biblioteca_Ambrosiana,_Milano,_di_tre_quarti.jpg",
    "museo-del-novecento": "6/61/Arengario_da_Piazzetta_Reale.jpg",
    "museo-poldi-pezzoli": "5/5e/Il_palazzo_che_ospita_il_Museo_Poldi-Pezzoli_in_via_Manzoni,_Milano.jpg",
    "museo-bagatti-valsecchi": "3/39/20161101_Palazzo_Bagatti_Valsecchi,_Facciata_via_Santo_Spirito.jpg",
    "gallerie-d-italia": "4/4b/Veduta_del_Palazzo_della_Banca_Commerciale_Italiana,_piazza_della_Scala,_Milano,_tre_quarti_da_sinistra.jpg",
    "museo-della-scienza-e-della-tecnologia": "b/b0/Chiostri_del_Museo_Nazionale_Scienza_e_Tecnologia_Leonardo_da_Vinci.jpg",
    "triennale-milano": "9/90/Parco_Sempione_(Milan),_Wikimania_2016,_MP_003.jpg",
    "fondazione-prada": "4/46/Fondazione_Prada,_Milan.jpg",
    "pirelli-hangarbicocca": "0/08/HangarBicocca,_vue_du_haut_du_Hangar.jpg",
    "museo-civico-di-storia-naturale": "3/36/Veduta_del_Museo_civico_di_storia_naturale_di_Milano.jpg",
    "galleria-d-arte-moderna": "2/24/La_Villa_Reale_di_Milano,_vista_generale.jpg",
    "villa-necchi-campiglio": "c/c0/Villa_Necchi,_Milan,_Italy.jpg",
    "galleria-vittorio-emanuele-ii": "0/05/Veduta_della_Galleria_Vittorio_Emanuele_II_da_piazza_del_Duomo,_Milano.jpg",
    "piazza-del-duomo": "1/10/Milano,_Duomo_with_Milan_Cathedral_and_Galleria_Vittorio_Emanuele_II,_2016.jpg",
    "piazza-dei-mercanti": "3/37/Piazza_mercanti_Milano.JPG",
    "colonne-di-san-lorenzo": "0/0a/Colonneslorenzo.jpg",
    "vicolo-dei-lavandai": "d/dd/Vicolo_Lavandai_a_Milano.jpg",
    "corso-venezia": "f/fb/C.so_Venezia,_Milano_-_Foto_di_G._Dall'Orto_-_20-12-2006.jpg",
    "castello-sforzesco": "7/7e/20110725_Castello_Sforzesco_Milan_5557.jpg",
    "parco-sempione": "3/3d/Parco_Sempione_Milano.jpg",
    "arco-della-pace": "7/72/Triumphal_arch_in_Milan_(8870285141).jpg",
    "cimitero-monumentale": "c/c8/Cimetière_Monumentale_-_Milan_(IT25)_-_2022-09-04_-_97.jpg",
    "giardini-indro-montanelli": "f/fa/Milano,_Palazzo_Dugnani,_2016-06_CN-02.jpg",
    "piazza-gae-aulenti": "8/83/Piazza_Gae_Aulenti.jpg",
    "torre-branca": "1/11/Milano_Torre_Branca.JPG",
    "porta-ticinese": "b/b0/Veduta_della_Porta_Ticinese,_Milano,_vista_dal_corso_San_Gottardo_verso_il_centro.jpg",
    "rotonda-della-besana": "0/0e/Besana,_Milano_01.jpg",
    "citylife": "3/31/Veduta_delle_tre_torri_del_quartiere_Citylife_a_Milano.jpg",
    "museo-archeologico": "5/5c/Civico_museo_archeologico_di_Milano_a01.jpg",
    "pasticceria-cova": "3/30/Cova,_ingresso_via_Montenapoleone_(2).jpg",
    "bar-bianco": "5/53/Milano_-_parco_Sempione_-_bar_Bianco.jpg",
    "birrificio-lambrate": "4/4d/Birrificio_Lambrate_(Via_Camillo_Golgi)_-_2018-06-13_-_Andy_Mabbett_-_03.jpg",
    "zona-de-corso-como": "e/ef/Corso_Como,_Milan_(63894339).jpg",
    "bar-del-principe-di-savoia": "d/d2/3694MilanoHotelPrincipeSavoia.JPG",
    "la-darsena-de-noche": "3/3f/Milan_-_Darsena_-_vista_panoramica.jpg",
    "recorrido-por-el-quadrilatero-della-moda": "5/58/Milano,_via_Monte_Napoleone_(30823064395).jpg",
    "paseo-por-porta-nuova-e-isola": "f/fe/Panorama_milano_porta_Nuova.jpg",
    "visita-al-museo-y-teatro-alla-scala": "9/91/20110725_Milano_La_Scala_5507.jpg",
    "funicular-de-bergamo-alta": "e/ef/Lanovka_v_Bergamu.jpg",
    "como": "0/0a/Como_and_its_lake.jpg",
    "bellagio": "1/1b/Lac_de_Côme_-_Bellagio.jpg",
    "varenna": "c/cf/Varenna_2016-06-25_5557.jpg",
    "lecco": "d/dc/Lecco_dai_Piani_d'Erna.JPG",
    "sirmione": "e/ed/Italy_-_Sirmione.jpg",
    "bergamo-citta-alta": "0/0c/Sunrise_at_Bergamo_old_town,_Lombardy,_Italy.jpg",
    "monza": "9/9e/Reggia_di_Monza.jpg",
    "pavia": "f/fa/20160807-Pavia-002.jpg",
    "certosa-di-pavia": "0/01/748CertosaPaviaChiesa.JPG",
    "crespi-d-adda": "a/aa/Vista_di_Crespi_d'Adda.JPG",
    "vigevano": "c/c0/Vigevano_Piazza_Ducale_il_Duomo.jpg",
    "turin-en-el-dia": "a/a9/Turin_Montage.png",
    "verona-en-el-dia": "9/9d/Aerial_picture_of_Verona.jpg",
    "portofino": "b/b6/Portofino,_Italy_2025.jpg",
    "principe-di-savoia": "d/d2/3694MilanoHotelPrincipeSavoia.JPG",
    "grand-hotel-et-de-milan": "4/4a/3668MilanoGrandHotel.JPG",
    "la-rinascente": "c/c1/Another_day_in_Milan_-_panoramio_(14).jpg",
    "10-corso-como": "3/39/10_Corso_Como,_Milan.jpg",
    "via-della-spiga": "c/ca/Via_della_Spiga_-_Milano_-_Quadrilatero_della_moda.JPG",
    "via-torino": "4/48/Milano_-_via_Torino_-_01.jpg",
    "corso-vittorio-emanuele-ii": "7/73/Milano_corso_Vitt_Eman_5.JPG",
    "via-dante": "2/2a/Mailand_via_Dante.jpg",
    "idroscalo": "2/29/Idroscalo_di_sera_meglio.jpg",
    "lido-di-milano": "1/1a/Lido_di_Milano,_scorcio_dell'ingresso_visto_dal_piazzale_Lotto.jpg",
    "parco-forlanini": "9/9e/Forlanini_monluè_011.JPG",
    "parco-nord": "4/4f/Parco_Nord_Milano.jpg",
    "parco-delle-cave": "f/f7/Cave_pesca.JPG",
    "arena-civica": "e/e5/2012-04-27_Milano_Arena_Civica_tribuna_principale.jpg",
    "teatro-alla-scala": "9/91/20110725_Milano_La_Scala_5507.jpg",
    "piccolo-teatro": "d/da/Piccolo_Teatro_Milano.jpg",
    "teatro-dal-verme": "5/55/5300MilanoTeatroDalVerme.JPG",
    "teatro-degli-arcimboldi": "b/b4/TeatroArcimboldi.jpg",
    "conservatorio-giuseppe-verdi": "3/35/Il_Conservatorio_di_Musica_di_Milano.jpg",
    "anteo-palazzo-del-cinema": "c/c6/Milano_-_cinema_Anteo_-_01.jpg",
    "autodromo-de-monza": "7/70/1975_Italian_GP_race_start_-_Niki_Lauda_&_Clay_Regazzoni_(Ferrari_312T).jpg",
    "gardaland": "9/99/Gardaland_-_panoramio_-_Emanuela_Meme_Giudic….jpg",
    "acquario-civico": "1/10/0116_Acq_Brunetti.jpg",
    "planetario-ulrico-hoepli": "9/99/Civico_Planetario_Ulrico_Hoepli.jpg",
    "biblioteca-degli-alberi": "0/0f/Parco_Biblioteca_degli_alberi.jpg"
  },

  stations: {
    "M1": [["Amendola", 45.47368, 9.15097], ["Bande Nere", 45.46150, 9.13648], ["Bisceglie", 45.45538, 9.11293], ["Bonola", 45.49701, 9.11012], ["Buonarroti", 45.47040, 9.15529], ["Cadorna FN", 45.46822, 9.17648], ["Cairoli", 45.46870, 9.18170], ["Conciliazione", 45.46750, 9.16660], ["Cordusio", 45.46553, 9.18622], ["De Angeli", 45.46643, 9.14957], ["Duomo", 45.46464, 9.18948], ["Gambara", 45.46490, 9.14303], ["Gorla", 45.50614, 9.22274], ["Inganni", 45.45756, 9.12224], ["Lampugnano", 45.48948, 9.12717], ["Lima", 45.48035, 9.21098], ["Loreto", 45.48520, 9.21577], ["Lotto", 45.47863, 9.14443], ["Molino Dorino", 45.50514, 9.09331], ["Pagano", 45.46828, 9.16110], ["Palestro", 45.47162, 9.20216], ["Pasteur", 45.49028, 9.21796], ["Pero", 45.50873, 9.08552], ["Porta Venezia", 45.47531, 9.20592], ["Precotto", 45.51203, 9.22452], ["Primaticcio", 45.45941, 9.12926], ["QT8", 45.48599, 9.13702], ["Rho Fieramilano", 45.51979, 9.08735], ["Rovereto", 45.49553, 9.21954], ["San Babila", 45.46664, 9.19759], ["San Leonardo", 45.50112, 9.10153], ["Sesto 1º Maggio FS", 45.54165, 9.23839], ["Sesto Marelli", 45.52327, 9.22791], ["Sesto Rondò", 45.53433, 9.23157], ["Turro", 45.50044, 9.22102], ["Uruguay", 45.49386, 9.12025], ["Villa San Giovanni", 45.51730, 9.22604], ["Wagner", 45.46793, 9.15581]],
    "M2": [["Abbiategrasso-Chiesa Rossa", 45.43003, 9.17732], ["Assago Milanofiori Forum", 45.40180, 9.14560], ["Assago Milanofiori Nord", 45.40945, 9.15006], ["Bussero", 45.52530, 9.37592], ["Cadorna FN", 45.46814, 9.17715], ["Caiazzo", 45.48529, 9.20942], ["Cascina Antonietta", 45.54210, 9.42362], ["Cascina Burrona", 45.51738, 9.29784], ["Cascina Gobba", 45.51108, 9.26065], ["Cassina de' Pecchi", 45.52206, 9.36358], ["Centrale FS", 45.48448, 9.20321], ["Cernusco sul Naviglio", 45.52099, 9.33166], ["Cimiano", 45.50001, 9.24149], ["Cologno Centro", 45.52779, 9.28331], ["Cologno Nord", 45.53375, 9.29046], ["Cologno Sud", 45.52018, 9.27495], ["Crescenzago", 45.50531, 9.24844], ["Famagosta", 45.43688, 9.16824], ["Garibaldi FS", 45.48344, 9.18775], ["Gessate", 45.54519, 9.43640], ["Gioia", 45.48478, 9.19472], ["Gorgonzola", 45.53673, 9.40345], ["Lambrate FS", 45.48412, 9.23492], ["Lanza", 45.47177, 9.18234], ["Loreto", 45.48420, 9.21587], ["Moscova", 45.47708, 9.18439], ["Piola", 45.48106, 9.22611], ["Porta Genova", 45.45202, 9.16938], ["Romolo", 45.44374, 9.16772], ["Sant'Agostino", 45.45862, 9.16981], ["Sant'Ambrogio", 45.46136, 9.17296], ["Udine", 45.49166, 9.23683], ["Villa Fiorita", 45.52059, 9.34603], ["Villa Pompea", 45.52822, 9.38627], ["Vimodrone", 45.51577, 9.28601]],
    "M3": [["Affori Centro", 45.51355, 9.17398], ["Affori FN", 45.52162, 9.16831], ["Brenta", 45.44281, 9.21856], ["Centrale FS", 45.48481, 9.20265], ["Comasina", 45.52813, 9.16373], ["Corvetto", 45.44041, 9.22347], ["Crocetta", 45.45648, 9.19527], ["Dergano", 45.50555, 9.17959], ["Duomo", 45.46445, 9.18852], ["Lodi T.I.B.B.", 45.44677, 9.21083], ["Maciachini", 45.49770, 9.18504], ["Missori", 45.45987, 9.18949], ["Montenapoleone", 45.47006, 9.19283], ["Porta Romana", 45.45144, 9.20339], ["Porto di Mare", 45.43711, 9.23035], ["Repubblica", 45.47936, 9.19812], ["Rogoredo FS", 45.43359, 9.23807], ["San Donato", 45.42918, 9.25618], ["Sondrio", 45.49010, 9.20036], ["Turati", 45.47462, 9.19478], ["Zara", 45.49261, 9.19286]],
    "M4": [["Argonne", 45.46819, 9.23193], ["Bolivar", 45.45539, 9.15309], ["California", 45.45782, 9.16063], ["Coni Zugna", 45.45922, 9.16503], ["Dateo", 45.46811, 9.21845], ["De Amicis", 45.45926, 9.17754], ["Frattini", 45.45194, 9.14241], ["Gelsomini", 45.44981, 9.13586], ["Linate Aeroporto", 45.46287, 9.27822], ["Repetti", 45.46208, 9.24071], ["San Babila", 45.46599, 9.19752], ["San Cristoforo", 45.44178, 9.12987], ["Sant'Ambrogio", 45.46269, 9.17299], ["Santa Sofia", 45.45654, 9.18834], ["Segneri", 45.44696, 9.13083], ["Sforza-Policlinico", 45.45884, 9.19431], ["Stazione Forlanini", 45.46434, 9.23647], ["Susa", 45.46813, 9.22487], ["Tolstoj", 45.45375, 9.14802], ["Tricolore", 45.46797, 9.20790], ["Vetra", 45.45740, 9.18261]],
    "M5": [["Bicocca", 45.51473, 9.20538], ["Bignami", 45.52678, 9.21221], ["Ca' Granda - Pratocentenaro", 45.50724, 9.20114], ["Cenisio", 45.48737, 9.17226], ["Domodossola FN", 45.48133, 9.16202], ["Garibaldi FS", 45.48350, 9.18665], ["Gerusalemme", 45.48439, 9.16674], ["Isola", 45.48762, 9.19133], ["Istria", 45.50161, 9.19798], ["Lotto", 45.47961, 9.14388], ["Marche", 45.49634, 9.19500], ["Monumentale", 45.48508, 9.18052], ["Ponale", 45.52199, 9.20950], ["Portello", 45.48125, 9.15049], ["San Siro Ippodromo", 45.47598, 9.12903], ["San Siro Stadio", 45.47621, 9.11835], ["Segesta", 45.47617, 9.13798], ["Tre Torri", 45.47798, 9.15685], ["Zara", 45.49260, 9.19313]]
  }
};
