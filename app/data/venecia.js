/* Datos de la ciudad: Venecia (tarjeta #370).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-venecia.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.venecia = {
  id: "venecia",
  name: "Venecia",
  fullName: "Venecia",
  country: "Italia",
  tz: "Europe/Rome",
  currency: "EUR",
  tagline: "Canales, palacios, bacari y las islas de la laguna",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "⛪", color: "#c0392b", desc: "San Marco, museos, palacios, iglesias y puentes" },
    { id: "comer", name: "Dónde comer", icon: "🍝", color: "#d1552f", desc: "Cicchetti, pescado, helados y cafés" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Spritz, bares de vino y música" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Recorridos, paseos por el agua y talleres" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Islas, ciudades del Véneto y montaña" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Vidrio, máscaras, encaje, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Remo, playas, parques y estadios" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Ópera, conciertos, cine y exposiciones" }
  ],

  /* Los lugares están en data/venecia-lugares.js. */
  places: [],

  barrios: [
    { name: "San Marco", vibe: "El corazón monumental", desc: "La plaza, la basílica, el Palazzo Ducale y La Fenice.", stay: "Todo cerca; es la zona más cara y con más gente." },
    { name: "Castello", vibe: "Del Arsenale a la vida de barrio", desc: "La Riva, el Arsenale, la Biennale y Via Garibaldi.", stay: "Más tranquilo cuanto más al este." },
    { name: "Cannaregio", vibe: "El Ghetto y los canales largos", desc: "La estación, el Ghetto, la Strada Nova y la Misericordia.", stay: "Buena relación entre precio y ubicación." },
    { name: "San Polo y Santa Croce", vibe: "Rialto, mercado y bacari", desc: "El mercado de Rialto, los Frari y Piazzale Roma.", stay: "Céntrico y práctico para llegar con valijas desde Piazzale Roma." },
    { name: "Dorsoduro", vibe: "Arte y estudiantes", desc: "La Accademia, la Salute, las Zattere y Campo Santa Margherita.", stay: "Con ambiente; puede haber ruido cerca de Santa Margherita." },
    { name: "Giudecca y San Giorgio", vibe: "Venecia desde enfrente", desc: "La Giudecca, el Redentore y la isla de San Giorgio.", stay: "Calmo; dependés del vaporetto." },
    { name: "Lido", vibe: "La isla de las playas", desc: "Playas, el festival de cine y calles con autos y bicis.", stay: "Bueno en verano." },
    { name: "Murano, Burano y Torcello", vibe: "Vidrio, encaje y mosaicos", desc: "Las islas del norte de la laguna.", stay: "Para el día, o una noche muy tranquila." },
    { name: "Otros barrios", vibe: "Tierra firme y la Certosa", desc: "Mestre y las islas menos visitadas.", stay: "Mestre es más barato; fijate la combinación en tren o bus." },
    { name: "Fuera de Venecia", vibe: "El Véneto en el día", desc: "Padua, Verona, Vicenza, Treviso, los Dolomitas y más.", stay: "Para ir en el día." }
  ],

  itineraries: [
    { id: "1-dia", name: "Venecia en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Basilica di San Marco" },
      { when: "Mediodía", ref: "Palazzo Ducale" },
      { when: "Tarde", ref: "Ponte di Rialto" },
      { when: "Atardecer", ref: "Vaporetto línea 1 por el Gran Canal" },
      { when: "De noche", ref: "Fondamenta della Misericordia" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Basilica di San Marco" },
      { when: "Día 1 · tarde", ref: "Palazzo Ducale" },
      { when: "Día 1 · noche", ref: "Erbaria de Rialto" },
      { when: "Día 2 · mañana", ref: "Gallerie dell'Accademia" },
      { when: "Día 2 · tarde", ref: "Santa Maria della Salute" },
      { when: "Día 3 · mañana", ref: "Isola di Burano" },
      { when: "Día 3 · tarde", ref: "Museo del Vetro" },
      { when: "Día 3 · noche", ref: "Campo Santa Margherita de noche" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Basilica di San Marco" },
      { when: "Mañana", ref: "Palazzo Ducale" },
      { when: "Mediodía", ref: "Mercado de Rialto" },
      { when: "Tarde", ref: "Gallerie dell'Accademia" },
      { when: "Tarde", ref: "Collezione Peggy Guggenheim" },
      { when: "De noche", ref: "Teatro La Fenice" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Fondamenta delle Zattere" },
      { when: "De noche", ref: "La Bitta" },
      { when: "De noche", ref: "Venice Jazz Club" },
      { when: "Trasnoche", ref: "Campo Santa Margherita de noche" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Caffè Florian" },
      { when: "Mediodía", ref: "Cantina Do Spade" },
      { when: "Tarde", ref: "Gelateria Ca' d'Oro" },
      { when: "De noche", ref: "Trattoria Antiche Carampane" }
    ] },
    { id: "gratis", name: "Venecia gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Piazza San Marco" },
      { when: "Mediodía", ref: "Mercado de Rialto" },
      { when: "Tarde", ref: "Ghetto di Venezia" },
      { when: "Atardecer", ref: "Fondamenta delle Zattere" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo di Storia Naturale" },
      { when: "Tarde", ref: "Museo Storico Navale" },
      { when: "De noche", ref: "Campo San Polo" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Venice, secciones "Get in" y "Get around" (leído el 5/12/2026). */
  subte: [
    { line: "Línea 1", color: "#12708a", route: "Por todo el Gran Canal, de Piazzale Roma al Lido", useful: "Piazzale Roma, estación, Rialto, San Marco, Lido" },
    { line: "Línea 2", color: "#b5442f", route: "El recorrido rápido por el Gran Canal y el canal de la Giudecca", useful: "San Zaccaria, Giudecca, Zattere, estación, Rialto" }
  ],
  transport: [
    { icon: "🚶", title: "A pie: lo primero", items: [
      { t: "Sin autos", d: "El centro histórico se recorre a pie, con muchos puentes con escalones." },
      { t: "Perderse es normal", d: "Seguí los carteles que dicen \"Per Rialto\", \"Per San Marco\" o \"Per Ferrovia\"." }
    ] },
    { icon: "💳", title: "Cómo pagar", items: [
      { t: "Pases por días", d: "Hay boletos de un viaje y pases por uno o varios días: si vas a subir varias veces, conviene el pase." },
      { t: "Validar", d: "Apoyá el boleto en el lector antes de subir; sin boleto hay multa." }
    ] },
    { icon: "🚤", title: "Vaporetto", items: [
      { t: "El colectivo del agua", d: "Los barcos de ACTV unen el centro y las islas. Los recorridos cambian seguido: mirá el cartel de la parada." },
      { t: "A las islas", d: "Desde Fondamente Nove salen barcos a Murano y Burano." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Marco Polo (VCE)", d: "En tierra firme: se llega en bus a Piazzale Roma o en barco Alilaguna." },
      { t: "Treviso (TSF)", d: "Más lejos; hay buses hasta Venecia." }
    ] },
    { icon: "🚆", title: "Trenes", items: [
      { t: "Santa Lucia", d: "La estación sobre el Gran Canal, con trenes a toda Italia. No confundir con Venezia Mestre, en tierra firme." }
    ] },
    { icon: "🛶", title: "Góndolas y taxis acuáticos", items: [
      { t: "Góndola", d: "Es un paseo, no un transporte: confirmá la tarifa y la duración antes de subir." },
      { t: "Taxi acuático", d: "Lanchas privadas, cómodas pero caras." }
    ] },
    { icon: "🚫", title: "Auto y bici", items: [
      { t: "Autos", d: "Llegan solo hasta Piazzale Roma y Tronchetto, donde hay estacionamientos." },
      { t: "Bicicletas", d: "Está prohibido andar en bici en la ciudad histórica. En el Lido sí se puede." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* 112, 113, 115 y 118: ver docs/fuentes-venecia.md. */
  emergencies: [
    { n: "112", t: "Emergencias (número único europeo)" },
    { n: "113", t: "Policía" },
    { n: "118", t: "Ambulancia" },
    { n: "115", t: "Bomberos" },
    { n: "1522", t: "Violencia contra mujeres" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas", tone: "warn", items: [
      "Actúan donde se junta más gente, como los puentes, las calles angostas y los barcos llenos.",
      "Llevá la mochila adelante y no dejes el celular sobre la mesa de las terrazas."
    ] },
    { icon: "🌊", title: "Acqua alta", tone: "warn", items: [
      "En otoño e invierno la marea puede inundar partes de la ciudad. Mirá el pronóstico de marea.",
      "No camines cerca del borde del canal si el agua tapa la orilla."
    ] },
    { icon: "🌙", title: "De noche", tone: "warn", items: [
      "Es una ciudad bastante segura, pero puede haber peleas en las plazas donde se junta gente a tomar.",
      "Caminá con cuidado: hay orillas sin baranda y escalones resbaladizos."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Llevá solo lo del día; el pasaporte, en el alojamiento.",
      "Si te roban, hacé la denuncia en la Policía o los Carabinieri: la vas a necesitar para el seguro.",
      "Viajá con un seguro que cubra atención médica."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Euro (EUR)." },
      { t: "Tarjetas", d: "Se aceptan casi en todos lados, también sin contacto. Conviene tener algo de efectivo." },
      { t: "El cubierto", d: "Muchos restaurantes cobran un \"coperto\" por persona. Es legal si figura en la carta." },
      { t: "Propina", d: "No es costumbre. Se puede redondear si te atendieron bien." },
      { t: "Cajeros", d: "Usá los de bancos. Si te ofrecen cobrarte en tu moneda, elegí pagar en euros." }
    ] },
    { icon: "🍷", title: "Comer como veneciano", items: [
      { t: "Cicchetti", d: "Bocaditos que se comen de parado en los bacari, con una copa chica de vino (ombra)." },
      { t: "Spritz y Bellini", d: "El trago de todos los días y el de durazno con prosecco." },
      { t: "Café en la barra", d: "De pie en la barra suele salir bastante menos que sentado." },
      { t: "Cerca de las zonas turísticas", d: "Alrededor de San Marco y Rialto los precios suben: mirá la carta antes de sentarte." }
    ] },
    { icon: "🎫", title: "Entradas y reservas", items: [
      { t: "Visitantes de un día", d: "En algunas fechas hay que pagar un ingreso o registrarse antes. Mirá la web oficial antes de viajar." },
      { t: "Iglesias", d: "Hombros y rodillas tapados." },
      { t: "No sentarse donde no se puede", d: "En San Marco no está permitido sentarse a comer en el piso o en los escalones." }
    ] },
    { icon: "🌤️", title: "Clima y agua", items: [
      { t: "Verano", d: "Caluroso y húmedo." },
      { t: "Invierno", d: "Frío, húmedo y con niebla." },
      { t: "Agua", d: "El agua de la canilla es potable y hay fuentes en muchas plazas." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V, enchufes tipo F y L." },
      { t: "Se maneja por la derecha", d: "Como en la Argentina." },
      { t: "Idioma", d: "Italiano. En las zonas turísticas muchos hablan inglés." }
    ] }
  ]
};
