/* Datos complementarios de Florencia (tarjeta #368): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.florencia = {
  tz: "Europe/Rome",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "⛪", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "🕯️", name: "Entre iglesias", desc: "3 iglesias o basílicas", n: 3, sub: "Iglesias" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "trattoria", icon: "🍝", name: "Mesa toscana", desc: "2 trattorias", n: 2, sub: "Trattorias" },
    { id: "helado", icon: "🍨", name: "Gelato", desc: "2 heladerías", n: 2, sub: "Heladerías" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇮🇹", name: "Florentino honorario", desc: "20 lugares visitados", n: 20 }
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
      "Reservar con anticipación los Uffizi, la Accademia y la cúpula",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o activar el roaming",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto: tranvía o taxi",
      "Pagar el transporte con la tarjeta sin contacto o comprar boletos",
      "Llevar un pañuelo para entrar a las iglesias con los hombros tapados"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "⛪", filter: { q: "imperdible" }, cover: "santa-maria-del-fiore" },
    { name: "Iglesias", icon: "🕯️", filter: { cat: "ver", sub: "Iglesias" }, cover: "basilica-di-santa-croce" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "galleria-degli-uffizi" },
    { name: "Trattorias", icon: "🍝", filter: { cat: "comer", sub: "Trattorias" } },
    { name: "Heladerías", icon: "🍨", filter: { cat: "comer", sub: "Heladerías" } },
    { name: "Artesanos y moda", icon: "👜", filter: { cat: "compras", sub: "Moda, cuero y artesanías" } },
    { name: "Florencia gratis", icon: "💸", filter: { prices: [0] }, cover: "ponte-vecchio" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Duomo y Signoria", barrios: ["Duomo y Signoria"] },
    { name: "San Lorenzo y San Marco", barrios: ["San Lorenzo y San Marco"] },
    { name: "Santa Maria Novella", barrios: ["Santa Maria Novella"] },
    { name: "Santa Croce y Sant'Ambrogio", barrios: ["Santa Croce y Sant'Ambrogio"] },
    { name: "Oltrarno", barrios: ["Oltrarno"] },
    { name: "San Niccolò y miradores", barrios: ["San Niccolò y miradores"] }
  ],
  zonasDosDias: [["Duomo, San Lorenzo y Santa Maria Novella", [0, 1, 2]], ["Santa Croce y Oltrarno", [3, 4, 5]]],
  zonaChicos: 0,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    gelato: "helado", heladeria: "helado", kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercado",
    alimentari: "almacenes", tabaccheria: "kioscos", edicola: "kioscos", duomo: "catedral", david: "accademia"
  },

  /* Calendario: fechas en docs/fuentes-florencia.md. */
  events: [
    { m: [3], when: "25 de marzo", icon: "🎉", name: "Año Nuevo florentino", desc: "La ciudad recuerda su antiguo comienzo de año con un desfile histórico." },
    { m: [3, 4], when: "Domingo de Pascua", icon: "🎆", name: "Scoppio del Carro", desc: "Un carro con fuegos artificiales estalla entre el Bautisterio y la catedral." },
    { m: [4], when: "Abril", icon: "🧵", name: "Muestra de artesanía", desc: "Gran feria internacional de artesanos en la Fortezza da Basso." },
    { m: [4, 5, 6, 7], when: "De fines de abril a comienzos de julio", icon: "🎼", name: "Maggio Musicale Fiorentino", desc: "Festival de ópera, conciertos y ballet." },
    { m: [6], when: "Junio", icon: "🏟️", name: "Calcio storico", desc: "Partidos del antiguo fútbol florentino en trajes de época, en Santa Croce." },
    { m: [9], when: "7 de septiembre", icon: "🏮", name: "Rificolona", desc: "Los chicos salen con faroles de colores por las calles." },
    { m: [11], when: "Último domingo de noviembre", icon: "🏃", name: "Maratón de Florencia", desc: "La carrera cruza el centro; hay calles cortadas." }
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
    "battistero-di-san-giovanni": "3/34/Firenze_Battistero_di_San_Giovanni_Esterno_04.jpg",
    "galleria-degli-uffizi": "d/d7/Florence,_Italy_-_panoramio_(125).jpg",
    "museo-novecento": "0/01/Museo_Novecento_(Florence)_02.jpg",
    "cappelle-medicee": "f/fb/Medicibib.jpg",
    "museo-archeologico-nazionale": "9/9d/Museo_archeologico_nazionale,_ingresso_01.JPG",
    "giardino-di-boboli": "f/fe/Jardín_de_Bóboli,_Florencia,_Italia,_2022-09-19,_DD_12.jpg",
    "gucci-osteria": "0/0e/Musée_Gucci_-_Florence_(IT52)_-_2022-08-31_-_3.jpg",
    "gelateria-della-passera": "3/3a/Piazza_della_passera_2.JPG",
    "caffe-gilli": "b/be/Gilli_(Florence)_Piazza_della_Repubblica.jpg",
    "bar-del-hotel-savoy": "3/31/Carrousel_Piazza_Repubblica_-_Florence_(IT52)_-_2022-08-31_-_2.jpg",
    "space-club": "5/5c/SpaceElectronicFirenze.jpg",
    "fiesole": "a/a1/FiesoleDec092023_01.jpg",
    "cinque-terre": "e/e9/Riomaggiore_-_Cinque_Terre_-_panoramio_-_randreu_(1).jpg",
    "certosa-del-galluzzo": "e/e5/Certosa_del_Galluzzo_-_Overview_from_Le_Gore.jpg",
    "villa-demidoff-en-pratolino": "e/ec/Vaglia_-_Parco_mediceo_di_Pratolino_villa_Demidoff_1_-_2025-09-16_16-38-09_001.JPG",
    "hostel-dei-sette-santi": "0/0d/Chiesa_dei_sette_santi_3.JPG",
    "hotel-degli-orafi": "b/b9/Torre-degli-Importuni.jpeg",
    "hotel-savoy": "3/31/Carrousel_Piazza_Repubblica_-_Florence_(IT52)_-_2022-08-31_-_2.jpg",
    "ippodromo-del-visarno": "0/0f/Ippodromo_del_trotto_delle_cascine_01.JPG",
    "grotta-giusti": "b/bd/Piscina_termale_di_Grotta_Giusti.jpg",
    "cupula-de-brunelleschi": "c/c7/Cupola_di_santa_maria_del_fiore_dal_campanile_di_giotto,_01.JPG",
    "cementerio-de-los-ingleses": "7/77/Cimetero_degli_Inglesi_1.jpg",
    "atrium-bar-del-four-seasons": "b/b9/Borgo_pinti_99,_palazzo_della_gherardesca_02.JPG",
    "terme-di-saturnia": "2/24/Terme_di_Saturnia_-_Cascate_del_Mulino-0491.jpg",
    "four-seasons-firenze": "b/b9/Borgo_pinti_99,_palazzo_della_gherardesca_02.JPG",
    "the-st-regis-florence": "9/95/2016_Hotel_Excelsior_(Florence).jpg",
    "canottieri-firenze": "a/ad/Firenze,_società_canottieri,_terrazza_sull'arno,_ingresso,_porta_stagna.jpg",
    "giunti-odeon": "8/86/Cinema_odeon_firenze_1.JPG",
    "visarno-arena": "0/0f/Ippodromo_del_trotto_delle_cascine_01.JPG",
    "rivoire": "d/d7/Caffe'_Rivoire_-_panoramio.jpg",
    "vinedos-del-chianti": "!8/85/Greve_in_chianti_panorama.jpg",
    "santa-maria-del-fiore": "7/77/Florence_Duomo_from_Michelangelo_hill.jpg",
    "campanile-di-giotto": "1/10/Catedral,_Florencia,_Italia,_2022-09-19,_DD_95.jpg",
    "museo-dell-opera-del-duomo": "1/14/Museum_Facade_Opera_del_Duomo_2015.jpg",
    "piazza-del-duomo": "3/37/Florence_Baptistery_and_Florence_Cathedral_360_panorama_small.jpg",
    "piazza-della-signoria": "6/6f/Piazza_della_Signoria.jpg",
    "ponte-vecchio": "2/20/Ponte_Vecchio_sobre_el_río_Arno,_Florencia,_Italia,_2022-09-19,_DD_02.jpg",
    "piazza-della-repubblica": "d/d4/Флоренция._-_panoramio_(17).jpg",
    "loggia-dei-lanzi": "8/80/Firenze,_loggia_dei_lanzi_(2020)_01.jpg",
    "palazzo-vecchio": "b/b3/Piazza_della_signoria,_palazzo_vecchio,_veduta_01.jpg",
    "orsanmichele": "a/a8/La_chiesa_di_Orsanmichele,_detta_anticamente_anche_chiesa_di_San_Michele_in_Orto.jpg",
    "museo-galileo": "9/9f/Palazzo_Castellani_esterno.jpg",
    "museo-del-bargello": "5/52/Palazzo_del_bargello_visto_da_piazza_san_firenze.JPG",
    "museo-palazzo-davanzati": "e/e5/Palazzo_davanzati_12.JPG",
    "palazzo-strozzi": "0/0d/Palais_Strozzi_-_Florence_(IT52)_-_2022-08-31_-_1.jpg",
    "santa-maria-novella": "6/64/Firenze_-_2016-05-25_-_Piazza_Santa_Maria_Novella_-_3024.jpg",
    "museo-marino-marini": "f/f1/Chiesa_di_San_Pancrazio,_facciata_2.JPG",
    "galleria-dell-accademia": "d/d1/Florence_13_09_07_817000.jpeg",
    "basilica-di-san-lorenzo": "9/9e/Florencia,_Italia_-_panoramio_(2).jpg",
    "palazzo-medici-riccardi": "6/6c/Palazzo_Medici_Riccardi.JPG",
    "museo-di-san-marco": "b/ba/Firenze,_chiesa_e_convento_di_san_marco,_facciata_01.jpg",
    "piazza-della-santissima-annunziata": "3/37/Piazza_SS_Annunziata_Firenze_Apr_2008.jpg",
    "basilica-di-santa-croce": "b/b7/ITA_Firenze_Basilica_di_Santa_Croce_2.jpg",
    "piazza-santa-croce": "0/07/Базиликата_Санта_Кроче_и_истоимениот_плоштад.jpg",
    "sinagoga-y-museo-judio": "8/87/Florence-Synagogue-Firenze-jessewaugh.com-22.jpg",
    "museo-horne": "d/d9/Palazzo_corsi-horne_02.JPG",
    "palazzo-pitti": "6/6a/Palazzo_Pitti_nel_tardo_pomeriggio.jpg",
    "giardino-bardini": "4/4d/Giardino_bardini,_terrazze_della_scalinata_principale,_05.jpg",
    "santa-maria-del-carmine": "9/98/Piazza_del_Carmine,_veduta_sulla_chiesa_del_carmine.jpg",
    "basilica-di-santo-spirito": "6/6d/Chiesa_Santo_Spirito,_Firenze.jpg",
    "piazza-santo-spirito": "0/0a/Exterior_view_of_Santo_Spirito_(Florence)_03.jpg",
    "piazzale-michelangelo": "d/da/Blick_auf_und_vom_Piazzale_Michelangelo_(LM28908).jpg",
    "san-miniato-al-monte": "5/59/Sanminiato.jpg",
    "giardino-delle-rose": "a/ae/Girdino_delle_rose_5.JPG",
    "torre-di-san-niccolo": "9/9b/Torre_di_san_niccolò,_vista_dalle_rampe_del_poggi,_06.jpg",
    "forte-di-belvedere": "0/09/Forte_belvedere,_edificio_principale_02.JPG",
    "museo-stibbert": "a/ac/Museo_Stibbert_-_5.jpg",
    "parco-delle-cascine": "a/a8/Parco_delle_cascine,_anfiteatro.JPG",
    "mercato-centrale": "d/d1/Mercato_centrale_di_san_lorenzo_02.jpg",
    "mercato-di-sant-ambrogio": "4/48/Mercato_di_sant'ambrogio.JPG",
    "piazza-santo-spirito-de-noche": "0/0a/Exterior_view_of_Santo_Spirito_(Florence)_03.jpg",
    "piazza-sant-ambrogio": "b/b4/Piazza_sant'ambrogio,_fi,_04.JPG",
    "borgo-san-frediano": "b/b6/Italy_-_Tuscany_(14570336843).jpg",
    "secretos-de-palazzo-vecchio": "b/b3/Piazza_della_signoria,_palazzo_vecchio,_veduta_01.jpg",
    "siena": "7/73/PiazzadelCampoSiena.jpg",
    "pisa": "b/b2/Campanile_Dôme_-_Pise_(IT52)_-_2022-08-31_-_20.jpg",
    "lucca": "a/a9/Lucca_Altstadt_41.jpg",
    "san-gimignano": "8/80/Panorama_San_Gimignano.jpg",
    "bolonia": "6/69/Bologna_Panorama.jpg",
    "arezzo": "1/1a/Basílica_de_San_Francesco,_Arezzo,_Italia,_2022-09-17,_DD_30.jpg",
    "greve-in-chianti": "8/85/Greve_in_chianti_panorama.jpg",
    "cementerio-americano-de-florencia": "6/62/Florence_American_Cemetery_and_Memorial_5.jpg",
    "monteriggioni": "f/f8/Monteriggioni_in_arme_16.jpg",
    "volterra": "7/74/Volterra_al_atardecer_(5113682960).jpg",
    "montalcino": "1/1d/Montalcino-Skyline-2012.JPG",
    "montecatini-terme": "a/a9/2018-09-14_Terme_Tettuccio_Tempio_Termale_09.jpg",
    "officina-profumo-di-santa-maria-novella": "c/c7/Farmacia_di_smn,_museo_01.JPG",
    "farmacia-santissima-annunziata": "2/20/Via_dei_servi_30,_casa_dell'arte_dei_mercatanti,_sede_della_farmacia_dell'annunziata_04,1.jpg",
    "mercato-del-porcellino": "b/ba/Logge_del_mercato_nuovo,_il_porcellino.jpg",
    "via-de-tornabuoni": "b/b4/Via_de'Tornabuoni,_Florence_(26348216970).jpg",
    "estadio-artemio-franchi": "a/a4/Firenze,_stadio_artemio_franchi,_campo_da_gioco,_10,0.jpg",
    "museo-del-calcio-de-coverciano": "8/88/Firenze,_museo_del_calcio,_ext.,_01.JPG",
    "calcio-storico-en-santa-croce": "1/1e/Calcio_storico_01.jpg",
    "piscina-costoli": "4/4e/Piscina_comunale_Paolo_Costoli.jpg",
    "nelson-mandela-forum": "d/d3/Florence_-_Mandela_Forum_-_entrance.JPG",
    "caminata-a-settignano": "7/74/Veduta_di_settignano_dalla_gamberaia.JPG",
    "teatro-del-maggio-musicale": "6/62/Piazza_del_nuovo_teatro_dell'opera,_016.JPG",
    "teatro-della-pergola": "a/a5/Agriculture_Secretary_Vilsack_at_the_G-20_Florence,_Italy_2021_(20210916-OSEC-UNC-0001).jpg",
    "teatro-verdi": "8/88/Teatro_verdi,_firenze.JPG",
    "conciertos-de-organo-en-santa-maria-de-ricci": "3/39/Santa_Margherita_in_Santa_Maria_de'_Ricci_11.JPG",
    "cinema-la-compagnia": "7/78/Via_cavour_50r,_teatro_della_compagnia_02.jpg",
    "biblioteca-delle-oblate": "b/b2/Questatuabiblioteca.JPG",
    "le-murate": "3/3b/Complesso_delle_murate_02.JPG",
    "giardino-dell-orticoltura": "2/24/Firenze,_giardino_dell'orticultura_(2021)_01.jpg",
    "la-specola": "1/1c/Museo_della_specola,_felidi.JPG",
    "autodromo-del-mugello": "6/60/Partenza_del_Gran_Premio_d'Italia_TIM_2011.jpg",
    "teatro-puccini": "b/b0/Teatro_puccini_11.JPG"
  },

  stations: {
    "T1": [["Alamanni - Stazione Santa Maria Novella", 43.77608, 11.24700], ["Aldo Moro", 43.76193, 11.18734], ["Arcipressi (Ronco Corto)", 43.76745, 11.20923], ["Batoni", 43.77414, 11.22125], ["Careggi - Ospedale", 43.80328, 11.24665], ["Cascine (Olmi - Carlo Monni)", 43.77697, 11.23275], ["Dalmazia", 43.79560, 11.24054], ["De André (Ciliegi)", 43.75477, 11.17899], ["Federiga (Foggini)", 43.77152, 11.21194], ["Fortezza", 43.78046, 11.24954], ["Leopoldo", 43.79127, 11.24720], ["Morgagni - Università", 43.79954, 11.24387], ["Muratori - Stazione Statuto", 43.78817, 11.24941], ["Nenni - Torregalli (Lupi di Toscana)", 43.76415, 11.19796], ["Paolo Uccello (Arno)", 43.77544, 11.22873], ["Pisacane", 43.79315, 11.24396], ["Poggetto", 43.79395, 11.24472], ["Porta al Prato - Leopolda (Parco della Musica)", 43.77734, 11.23865], ["Resistenza (Pantin)", 43.75798, 11.18218], ["Sansovino", 43.77465, 11.22520], ["Statuto", 43.78572, 11.25073], ["Strozzi - Fallaci", 43.78344, 11.25186], ["Talenti", 43.77360, 11.21697], ["Valfonda - Stazione Santa Maria Novella", 43.77658, 11.24934], ["Villa Costanza", 43.75515, 11.17411], ["Vittorio Emanuele II", 43.79588, 11.24145]],
    "T2": [["Alamanni - Stazione Santa Maria Novella", 43.77608, 11.24700], ["Belfiore", 43.78199, 11.24301], ["Buonsignori - Liceo Da Vinci", 43.78863, 11.23463], ["Cavour", 43.78201, 11.26147], ["Fortezza", 43.78046, 11.24954], ["Guidoni", 43.79966, 11.20844], ["La Marmora Orto Botanico", 43.78110, 11.26189], ["Lavagnini Fortezza", 43.78201, 11.25329], ["Lavagnini Poliziano", 43.78301, 11.25762], ["Libertà Parterre", 43.78431, 11.26215], ["Novoli - Palazzi Rossi", 43.79632, 11.21388], ["Novoli - Regione Toscana", 43.79213, 11.22330], ["Novoli - Torre degli Agli", 43.79432, 11.21800], ["Peretola Aeroporto", 43.80303, 11.20252], ["Ponte all'Asse", 43.78674, 11.23970], ["Redi", 43.78526, 11.24230], ["Rosselli", 43.77887, 11.24511], ["San Donato - Università", 43.79066, 11.22657], ["San Marco Università", 43.77764, 11.25861], ["Valfonda - Stazione Santa Maria Novella", 43.77658, 11.24934]]
  }
};
