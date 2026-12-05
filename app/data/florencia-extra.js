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
  },

  stations: {
    "T1": [["Alamanni - Stazione Santa Maria Novella", 43.77608, 11.24700], ["Aldo Moro", 43.76193, 11.18734], ["Arcipressi (Ronco Corto)", 43.76745, 11.20923], ["Batoni", 43.77414, 11.22125], ["Careggi - Ospedale", 43.80328, 11.24665], ["Cascine (Olmi - Carlo Monni)", 43.77697, 11.23275], ["Dalmazia", 43.79560, 11.24054], ["De André (Ciliegi)", 43.75477, 11.17899], ["Federiga (Foggini)", 43.77152, 11.21194], ["Fortezza", 43.78046, 11.24954], ["Leopoldo", 43.79127, 11.24720], ["Morgagni - Università", 43.79954, 11.24387], ["Muratori - Stazione Statuto", 43.78817, 11.24941], ["Nenni - Torregalli (Lupi di Toscana)", 43.76415, 11.19796], ["Paolo Uccello (Arno)", 43.77544, 11.22873], ["Pisacane", 43.79315, 11.24396], ["Poggetto", 43.79395, 11.24472], ["Porta al Prato - Leopolda (Parco della Musica)", 43.77734, 11.23865], ["Resistenza (Pantin)", 43.75798, 11.18218], ["Sansovino", 43.77465, 11.22520], ["Statuto", 43.78572, 11.25073], ["Strozzi - Fallaci", 43.78344, 11.25186], ["Talenti", 43.77360, 11.21697], ["Valfonda - Stazione Santa Maria Novella", 43.77658, 11.24934], ["Villa Costanza", 43.75515, 11.17411], ["Vittorio Emanuele II", 43.79588, 11.24145]],
    "T2": [["Alamanni - Stazione Santa Maria Novella", 43.77608, 11.24700], ["Belfiore", 43.78199, 11.24301], ["Buonsignori - Liceo Da Vinci", 43.78863, 11.23463], ["Cavour", 43.78201, 11.26147], ["Fortezza", 43.78046, 11.24954], ["Guidoni", 43.79966, 11.20844], ["La Marmora Orto Botanico", 43.78110, 11.26189], ["Lavagnini Fortezza", 43.78201, 11.25329], ["Lavagnini Poliziano", 43.78301, 11.25762], ["Libertà Parterre", 43.78431, 11.26215], ["Novoli - Palazzi Rossi", 43.79632, 11.21388], ["Novoli - Regione Toscana", 43.79213, 11.22330], ["Novoli - Torre degli Agli", 43.79432, 11.21800], ["Peretola Aeroporto", 43.80303, 11.20252], ["Ponte all'Asse", 43.78674, 11.23970], ["Redi", 43.78526, 11.24230], ["Rosselli", 43.77887, 11.24511], ["San Donato - Università", 43.79066, 11.22657], ["San Marco Università", 43.77764, 11.25861], ["Valfonda - Stazione Santa Maria Novella", 43.77658, 11.24934]]
  }
};
