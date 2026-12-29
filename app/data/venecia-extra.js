/* Datos complementarios de Venecia (tarjeta #370): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.venecia = {
  tz: "Europe/Rome",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛪", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "🕯️", name: "Entre iglesias", desc: "3 iglesias o basílicas", n: 3, sub: "Iglesias" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "bacari", icon: "🍷", name: "De bacaro en bacaro", desc: "3 bacari", n: 3, sub: "Bacari y cicchetti" },
    { id: "helado", icon: "🍨", name: "Gelato", desc: "2 heladerías", n: 2, sub: "Heladerías" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🦁", name: "Veneciano honorario", desc: "20 lugares visitados", n: 20 }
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
      "Reservar con anticipación el Palazzo Ducale y la basílica",
      "Si vas solo por el día, mirar en la web oficial si hay que pagar o registrar el ingreso",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: bus o barco",
      "Comprar el boleto o el pase del vaporetto y validarlo",
      "Llevar un pañuelo para entrar a las iglesias con los hombros tapados"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "⛪", filter: { q: "imperdible" }, cover: "basilica-di-san-marco" },
    { name: "Iglesias", icon: "🕯️", filter: { cat: "ver", sub: "Iglesias" }, cover: "santa-maria-della-salute" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "gallerie-dell-accademia" },
    { name: "Bacari y cicchetti", icon: "🍷", filter: { cat: "comer", sub: "Bacari y cicchetti" } },
    { name: "Heladerías", icon: "🍨", filter: { cat: "comer", sub: "Heladerías" } },
    { name: "Artesanías", icon: "🎭", filter: { cat: "compras", sub: "Artesanías" } },
    { name: "Venecia gratis", icon: "💸", filter: { prices: [0] }, cover: "ponte-di-rialto" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "San Marco", barrios: ["San Marco"] },
    { name: "Castello", barrios: ["Castello"] },
    { name: "Cannaregio", barrios: ["Cannaregio"] },
    { name: "San Polo y Santa Croce", barrios: ["San Polo y Santa Croce"] },
    { name: "Dorsoduro y Giudecca", barrios: ["Dorsoduro", "Giudecca y San Giorgio"] },
    { name: "Murano, Burano y Torcello", barrios: ["Murano, Burano y Torcello"] }
  ],
  zonasDosDias: [["San Marco y Castello", [0, 1]], ["Cannaregio, Rialto y Dorsoduro", [2, 3, 4]]],
  zonaChicos: 0,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    gelato: "helado", heladeria: "helado", kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercado", alimentari: "almacenes", cicchetti: "bacari", barco: "vaporetto", gondolas: "gondola"
  },

  /* Calendario: fechas en docs/fuentes-venecia.md. */
  events: [
    { m: [1, 2], when: "Antes de la Cuaresma", icon: "🎭", name: "Carnaval de Venecia", desc: "Máscaras, desfiles y fiestas por toda la ciudad." },
    { m: [4], when: "25 de abril", icon: "🌹", name: "San Marcos", desc: "Fiesta del patrono; la costumbre es regalar un pimpollo de rosa." },
    { m: [5, 6], when: "En torno a la Ascensión", icon: "💍", name: "Festa della Sensa", desc: "La ciudad recuerda su boda simbólica con el mar." },
    { m: [5], when: "Un domingo de mayo", icon: "🚣", name: "Vogalonga", desc: "Miles de remeros recorren la laguna." },
    { m: [7], when: "Tercer fin de semana de julio", icon: "🎆", name: "Redentore", desc: "Puente de barcas hasta la Giudecca y fuegos artificiales." },
    { m: [8, 9], when: "De fines de agosto a comienzos de septiembre", icon: "🎬", name: "Festival de Cine", desc: "Estrenos y alfombra roja en el Lido." },
    { m: [9], when: "Primer domingo de septiembre", icon: "⛵", name: "Regata Storica", desc: "Desfile de barcos antiguos y carreras por el Gran Canal." },
    { m: [11], when: "21 de noviembre", icon: "🕯️", name: "Festa della Salute", desc: "Un puente provisorio lleva a la basílica de la Salute." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Entrata · Uscita", d: "Entrada y salida." },
      { t: "Aperto · Chiuso", d: "Abierto y cerrado." },
      { t: "Calle · Campo · Fondamenta", d: "Así se llaman las calles angostas, las plazas y las orillas." },
      { t: "Sestiere", d: "Cada uno de los seis barrios del centro; la numeración de las casas va por barrio." },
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
    "basilica-di-san-marco": "5/51/Venice_-_St._Marc's_Basilica_01.jpg",
    "palazzo-ducale": "4/4d/(Venice)_Doge's_Palace_facing_the_sea.jpg",
    "campanile-di-san-marco": "8/8c/Campanile_of_St._Mark's_Basilica_-_remote_view.jpg",
    "torre-dell-orologio": "d/d8/St_Mark's_Clocktower_2.jpg",
    "ponte-di-rialto": "0/0b/Rialto_2025_4.jpg",
    "ponte-dei-sospiri": "6/6b/Bridge_of_Sighs_(Ponte_dei_Sospiri),_Venice_(22784206098).jpg",
    "chiesa-del-redentore": "5/55/Chiesa_del_Redentore_(Venice).jpg",
    "chiesa-di-san-sebastiano": "4/46/San_Sebastiano_(Venice)_Facade.jpg",
    "palazzo-mocenigo": "f/f3/(Venice)_Mocenigo_Palace-Museum_seen_from_Ca'_Pesaro.jpg",
    "chiesa-di-santa-maria-formosa": "4/4c/Santa_Maria_Formosa_Facciata_e_campanile.jpg",
    "chiesa-di-san-zaccaria": "6/69/Chiesa_di_San_Zaccaria_Venezia.jpg",
    "palazzo-grimani": "4/43/Facciata_di_palazzo_Grimani_Santa_Formosa_Venezia.jpg",
    "arsenale-di-venezia": "c/c4/Arsenal_-_Venice,_Italy_-_panoramio.jpg",
    "ghetto-di-venezia": "d/df/Venetian_Ghetto_from_above.jpg",
    "chiesa-della-madonna-dell-orto": "6/6c/Madonna_dell'Orto.jpg",
    "chiesa-degli-scalzi": "7/73/Chiesa_degli_Scalzi_1_(7227498868)-edit.jpg",
    "cimitero-di-san-michele": "8/87/Cimitero_(_Isola_di_San_Michele_),_Venezia_-_panoramio.jpg",
    "museo-del-vetro": "2/22/Glass_Museum_IMG_4295.JPG",
    "museo-del-merletto": "0/08/Burano_Museo_del_Merletto.jpg",
    "basilica-di-santa-maria-assunta-di-torcello": "9/97/Torcello.jpg",
    "tempio-votivo": "4/45/Venezia_-_Tempio_Votivo_di_Santa_Maria_Immacolata_-_2023-09-01_14-58-35_007.jpg",
    "chiesa-di-san-nicolo-al-lido": "4/41/San_Nicolò_(Venice).jpg",
    "osteria-al-squero": "a/a3/Venezia_-_Dorsoduro_-_Squero_di_San_Trovaso.jpg",
    "osteria-al-ponte-del-diavolo": "a/ab/Torcello_-_Ponte_del_diavolo.jpg",
    "trattoria-andri": "c/c0/Lido_Casa_Noto.jpg",
    "ristorante-quadri": "f/fc/Ristorante_Gran_Caffè_Quadri_(3501112472).jpg",
    "caffe-lavena": "5/58/Caffé_Lavena,_Piazza_San_Marco,_Venice_(22784325888).jpg",
    "gran-caffe-quadri-al-atardecer": "6/64/Caffe_quadri.jpg",
    "itinerarios-secretos-del-palazzo-ducale": "4/4d/(Venice)_Doge's_Palace_facing_the_sea.jpg",
    "vaporetto-linea-1-por-el-gran-canal": "1/17/Panorama_of_Canal_Grande_and_Ponte_di_Rialto,_Venice_-_September_2017.jpg",
    "padua": "b/bd/Padova_Cappella_degli_Scrovegni_Innen_Langhaus_Ost_1.jpg",
    "ravenna": "5/51/Basilica_of_San_Vitale.jpg",
    "giardini-napoleonici": "6/62/Giardini_2007.jpg",
    "compagnia-della-vela": "6/67/Clubhouse_of_Compagnia_della_Vela.JPG",
    "conciertos-en-la-chiesa-della-pieta": "c/cb/Chiesa_della_Pietà_Venezia.jpg",
    "antico-cimitero-ebraico-del-lido": "a/a6/Le_vieux_cimetière_hébraïque_(Lido_de_Venise)_(8204372712).jpg",
    "fondamenta-degli-ormesini": "e/e0/Venezia_-_Palazzo_Fondamenta_Ormesini.jpg",
    "erbaria-de-rialto": "7/79/Fountain_near_Rialto,_Campo_San_Giacomo_Di_Rialto,_Venezia,_Italia_Jun_24,_2025_05-53-58_PM.jpeg",
    "recorrido-por-el-ghetto-con-el-museo-ebraico": "1/16/Museoebraicove.baldari.museo_entrata_.jpg",
    "pellestrina": "b/b9/Pellestrina_Venezia_vista_marzo_2022_f03.jpg",
    "playa-de-jesolo": "7/77/2017_Jesolo_-_20.jpg",
    "calle-larga-xxii-marzo": "b/ba/Hotel_Saturnia,_Calle_Larga_XXII_Marzo_-_San_Marco,_2398,_Venezia,_Италия_-_panoramio.jpg",
    "parco-savorgnan": "1/17/Venezia_Palazzo_Savorgnan_20100217.jpg",
    "playa-de-los-alberoni": "6/69/Alberoni_7_-_ID_027042152.jpg",
    "biennale-de-venecia-en-los-giardini": "4/4a/La_Biennale_di_Venezia_2019.jpg",
    "cena-de-gala-del-carnaval": "4/4b/Venezia_flickr03.jpg",
    "row-venice": "a/a1/Venice,_Italy_(2025)_-_445.jpg",
    "isla-de-mazzorbo": "1/1c/0_Quartier_Nord_et_campanile_de_l'île_de_Mazzorbo.jpg",
    "gritti-palace": "a/af/Palazzo_Pisani_Gritti_(Venice).jpg",
    "hotel-cipriani": "3/31/Hotel_Cipriani,_Venice.jpg",
    "hotel-ausonia-hungaria": "3/34/Lhôtel_Hungaria_de_style_Liberty_(Lido_de_Venise)_(8148196760).jpg",
    "mercado-de-rialto": "b/bf/CDP_IMG_4092.JPG",
    "strada-nova": "9/90/Venise_-_20140403_-_24.jpg",
    "libreria-acqua-alta": "0/02/Venedig_Acqua_alta_Bücher-6379.jpg",
    "parco-delle-rimembranze": "b/b6/Parco_delle_Rimembranze,_Venècia.JPG",
    "giardini-papadopoli": "3/39/Giardini_Papadopoli_-_Rio_Novo.jpg",
    "palasport-taliercio": "4/49/Palasport_Giuseppe_Taliercio.jpg",
    "stadio-pier-luigi-penzo": "b/bb/Stadio_Pierluigi_Penzo.jpg",
    "teatro-la-fenice": "2/2e/Teatro_La_Fenice_(Venice)_-_Facade.jpg",
    "teatro-malibran": "b/b1/Teatro_Malibran.jpg",
    "teatro-goldoni": "b/b3/Teatro_Goldoni,_Venice_(25327145799).jpg",
    "teatro-a-l-avogaria": "c/c8/Entrata_pubblico_avogaria.jpg",
    "biblioteca-nazionale-marciana": "a/a2/Libreria_Marciana_Venezia_sera.jpg",
    "fondazione-giorgio-cini": "2/21/Kreuzganggebäude-Aussenseite_v._San_Giorgio_Maggiore_(Venice).jpg",
    "musica-de-los-cafes-de-la-piazza-san-marco": "1/17/Piazza_San_Marco_(Venice)_at_night-msu-2021-6449-.jpg",
    "festival-de-cine-de-venecia": "6/63/Mostra_Internazionale_d’Arte_Cinematografica_(Venezia)_(4979198162).jpg",
    "piazza-san-marco": "1/17/Piazza_San_Marco_(Venice)_at_night-msu-2021-6449-.jpg",
    "museo-correr": "9/94/8240_-_Venezia_-_San_Marco_dal_Museo_Correr_-_Foto_Giovanni_Dall'Orto,_12-Aug-2006.jpg",
    "scala-contarini-del-bovolo": "6/6d/Scala_Contarini_del_Bovolo_(Venice).jpg",
    "palazzo-grassi": "b/b6/Palais_Grassi.jpg",
    "museo-fortuny": "e/eb/Palazzo_Fortuny,_già_Pesaro_Orfei.jpg",
    "basilica-di-san-giorgio-maggiore": "f/f1/Facade_-_San_Giorgio_Maggiore_-_Venice_2016_(4).jpg",
    "gallerie-dell-accademia": "1/1c/Accademia_(Venice).jpg",
    "collezione-peggy-guggenheim": "0/0b/Pal_Venier_dei_Leone.jpg",
    "punta-della-dogana": "a/a4/0_Venise,_Canal_della_Giudecca,_Dogana,_Santa._Maria_della_Salute_et_Canal_Grande.JPG",
    "santa-maria-della-salute": "e/e9/Santa_Maria_della_Salute_from_Hotel_Monaco.jpg",
    "ca-rezzonico": "0/09/Ca'_Rezzonico_(Venice).jpg",
    "scuola-grande-dei-carmini": "d/d5/Scuola_Grande_dei_Carmini_(Venice).jpg",
    "chiesa-dei-gesuati": "3/39/Venezia_Gesuati_R01.jpg",
    "fondamenta-delle-zattere": "b/b2/Venezia_Dorsoduro_Panorama_001.JPG",
    "campo-santa-margherita": "3/39/Campo_Santa_Margherita_(Venice).jpg",
    "squero-di-san-trovaso": "a/a3/Venezia_-_Dorsoduro_-_Squero_di_San_Trovaso.jpg",
    "basilica-dei-frari": "7/73/Facade_of_Santa_Maria_Gloriosa_dei_Frari_(Venice).jpg",
    "scuola-grande-di-san-rocco": "2/2f/Scuola_Grande_di_San_Rocco_(Venice).jpg",
    "casa-di-carlo-goldoni": "1/10/Casa_goldoni,_01.jpg",
    "campo-san-polo": "b/bf/Campo_San_Polo_(Venice).jpg",
    "ca-pesaro": "2/27/Ca'Pesaro_di_Baldassarre_Longhena_facciata_sul_Canal_Grande.jpg",
    "museo-di-storia-naturale": "8/80/Fondaco_dei_Turchi.jpg",
    "chiesa-di-san-giacomo-di-rialto": "e/eb/San_Giacomo_di_Rialto_(Facade).jpg",
    "santi-giovanni-e-paolo": "a/a8/Basilica_dei_Santi_Giovanni_e_Paolo.jpg",
    "scuola-dalmatina-di-san-giorgio": "c/c8/Chiesa_di_San_Giorgio_degli_Schiavoni.jpg",
    "fondazione-querini-stampalia": "8/81/Palazzo_Querini_Stampalia_(Venice).jpg",
    "museo-storico-navale": "1/1e/6224_-_Venezia_-_Museo_navale_-_Foto_Giovanni_Dall'Orto_3-Aug-2007.jpg",
    "riva-degli-schiavoni": "c/cf/Venice_(30344368).jpg",
    "museo-ebraico": "1/16/Museoebraicove.baldari.museo_entrata_.jpg",
    "ca-d-oro": "7/74/Ca'_d'Oro_facciata.jpg",
    "chiesa-di-santa-maria-dei-miracoli": "9/97/Santa_Maria_dei_Miracoli_(facciata).jpg",
    "fondamenta-della-misericordia": "4/4a/Fondamenta_della_Misericordia_(Venice).jpg",
    "basilica-dei-santi-maria-e-donato": "5/5a/Murano,_santi_maria_e_donato_(duomo),_esterno,_03.jpg",
    "monastero-di-san-lazzaro-degli-armeni": "5/5a/San_Lazzaro_degli_Armeni,_Venice_aerial_photo_2013.jpg",
    "campanile-di-san-giorgio-maggiore": "1/19/San_Giorgio_Maggiore_dal_campanile_di_San_Marco.jpg",
    "caffe-florian": "d/d6/9624_-_Venezia_-_Caffè_Florian_-_Foto_Giovanni_Dall'Orto,_12-Aug-2007.jpg",
    "campo-santa-margherita-de-noche": "3/39/Campo_Santa_Margherita_(Venice).jpg",
    "via-garibaldi": "4/4d/Venezia_panorama_2004_12.jpg",
    "harry-s-bar": "4/4b/Italy_-_Venice,_Harry's_Bar,_San_Marco.jpg",
    "casino-di-venezia-ca-vendramin-calergi": "1/1b/Ca'_Vendramin_Calergi.jpg",
    "visita-al-teatro-la-fenice": "2/2e/Teatro_La_Fenice_(Venice)_-_Facade.jpg",
    "caminata-por-la-orilla-de-la-giudecca": "3/34/Giudecca_Venice_Aug_2020_1.jpg",
    "verona": "9/9d/Aerial_picture_of_Verona.jpg",
    "vicenza": "5/5a/Vicenza_-_facciata_chiesa_di_San_Gaetano.jpg",
    "treviso": "a/a1/Piazza_dei_Signori_e_Palazzo_dei_Trecento.jpg",
    "trieste": "5/57/Trieste_(28766391880).jpg",
    "ferrara": "e/ea/Castello_esterno.jpg",
    "chioggia": "b/be/Chioggia_BW_7.JPG",
    "isla-de-sant-erasmo": "c/c0/Sant'Erasmo_(island)_South_end_of_the_island.jpg",
    "villa-pisani-en-stra": "d/dd/Città_di_Stra_-_Villa_Pisani_-_Facciata_45.407738,12.013244.jpg",
    "bassano-del-grappa": "1/17/Bassano_del_Grappa_Vista_Aerea.jpg",
    "hotel-antiche-figure": "f/f2/Hotel_antiche_figure_venice.jpg",
    "hotel-villa-pannonia": "c/c1/Lido_Villa_Pannonia.jpg",
    "hotel-londra-palace": "6/6d/Londra_Palace_Hotel_Venice.jpg"
  },

  stations: {
    "Línea 1": [["Piazzale Roma Scomenzera", 45.43985, 12.31784], ["Ferrovia", 45.43994, 12.32096], ["Riva di Biasio", 45.44200, 12.32567], ["San Marcuola", 45.44243, 12.32881], ["San Stae", 45.44176, 12.33081], ["Ca' D' Oro", 45.44055, 12.33389], ["Rialto Mercato", 45.43944, 12.33531], ["Rialto", 45.43744, 12.33539], ["San Silvestro", 45.43678, 12.33318], ["Sant'Angelo", 45.43559, 12.33036], ["San Tomà", 45.43517, 12.32792], ["Ca' Rezzonico", 45.43326, 12.32715], ["Accademia", 45.43174, 12.32853], ["Giglio", 45.43143, 12.33264], ["Salute", 45.43118, 12.33437], ["San Marco Vallaresso", 45.43209, 12.33730], ["San Zaccaria (Danieli)", 45.43328, 12.34192], ["Arsenale", 45.43288, 12.34833], ["Giardini", 45.42984, 12.35484], ["S.Elena-Stadio Penzo", 45.42541, 12.36059], ["Lido Santa Maria Elisabetta", 45.41770, 12.36821]],
    "Línea 2": [["San Zaccaria (M.V.E.)", 45.43349, 12.34409], ["San Giorgio", 45.42947, 12.34222], ["Zitelle", 45.42664, 12.33767], ["Redentore", 45.42559, 12.33202], ["Giudecca Palanca", 45.42690, 12.32544], ["Zattere", 45.42924, 12.32627], ["San Basilio", 45.43052, 12.32082], ["Sacca Fisola", 45.42901, 12.31563], ["Tronchetto", 45.44029, 12.30655], ["Tronchetto Mercato", 45.44137, 12.30938], ["Piazzale Roma Santa Chiara", 45.43883, 12.31906], ["Ferrovia", 45.44036, 12.32142], ["San Marcuola", 45.44243, 12.32881], ["Rialto", 45.43744, 12.33539], ["San Tomà", 45.43517, 12.32792], ["San Samuele", 45.43348, 12.32759], ["Accademia", 45.43174, 12.32853], ["San Marco Giardinetti", 45.43230, 12.33800]]
  }
};
