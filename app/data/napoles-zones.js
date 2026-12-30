/* Zonas de Nápoles para el mapa (tarjeta #480): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITALES, ESTACIONES E INFORMACIÓN: ubicaciones de OpenStreetMap del 30/12/2026 (nombres tal como figuran ahí).
   CONSULADOS: direcciones de la lista de Wikivoyage (Nápoles, leída el 30/12/2026); la ubicación en el mapa es de la calle, por eso figura como aproximada.
   Confirmá en la web de cada consulado antes de ir. */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.napoles = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con guardia 24 h", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados y embajadas", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Terminales y aeropuertos", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "ti-infoturismo", type: "info", name: "Info Turismo Nápoles", address: "Via San Giuseppe dei Nudi 82", ll: [40.85299, 14.24941],
      note: "Punto de información en el centro histórico, a pasos del Museo Arqueológico, con mapas y consejos para viajeros." },
    { id: "ti-centro-antico", type: "info", name: "Información turística · Centro Antiguo", address: "Zona de Santa Chiara y Spaccanapoli", ll: [40.84727, 14.25221], aprox: true,
      note: "Oficina de información en el centro histórico, con mapas y consejos de visita." },
    { id: "p-questura", type: "policia", name: "Questura de Nápoles", address: "Via Medina 75", ll: [40.84276, 14.25226],
      note: "Jefatura de la Policía de Estado. Para denunciar un robo o una pérdida de documentos. En una urgencia llamá al 112 o al 113." },
    { id: "p-carabinieri-prov", type: "policia", name: "Carabinieri · Comando Provincial", address: "Zona de Toledo", ll: [40.84468, 14.25019], aprox: true,
      note: "Policía militar italiana. Para una urgencia llamá al 112." },
    { id: "p-carabinieri-chiaia", type: "policia", name: "Carabinieri · Estación Chiaia", address: "Largo Ferrandina 1", ll: [40.83559, 14.23876],
      note: "Estación de los Carabinieri del barrio de Chiaia. Para denunciar un robo o una pérdida." },
    { id: "p-carabinieri-loreto", type: "policia", name: "Carabinieri · Estación Borgo Loreto", address: "Corso Giuseppe Garibaldi 114", ll: [40.84676, 14.26870],
      note: "Estación de los Carabinieri cerca de la estación Centrale." },
    { id: "h-pellegrini", type: "salud", name: "Hospital de los Pellegrini", address: "Via Portamedina alla Pignasecca 41", ll: [40.84717, 14.24697],
      note: "Hospital público del centro, junto al mercado de Pignasecca. Preguntá por la guardia; en una urgencia llamá al 118." },
    { id: "h-cardarelli", type: "salud", name: "Hospital Cardarelli", address: "Via Antonio Cardarelli 9", ll: [40.86526, 14.22430],
      note: "Gran hospital público de la ciudad, en la colina de Vomero. Para una ambulancia llamá al 118." },
    { id: "h-loreto", type: "salud", name: "Hospital Loreto Mare", address: "Zona de la estación Centrale", ll: [40.84698, 14.27181], aprox: true,
      note: "Hospital público cerca de la estación Centrale. En una urgencia llamá al 118." },
    { id: "h-fatebenefratelli", type: "salud", name: "Hospital Fatebenefratelli (guardia)", address: "Via Alessandro Manzoni 220", ll: [40.81557, 14.19990],
      note: "Hospital con guardia, en la zona de Posillipo." },
    { id: "h-santobono", type: "salud", name: "Santobono (guardia pediátrica)", address: "Zona del Vomero", ll: [40.84904, 14.23210], aprox: true,
      note: "Hospital pediátrico con guardia para chicos." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado", address: "Via Francesco Giordani 23", ll: [40.83584, 14.22110], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-co", type: "consul", name: "Colombia · Consulado", address: "Via Stazio 3", ll: [40.82923, 14.21446], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-ec", type: "consul", name: "Ecuador · Consulado", address: "Via Francesco Crispi 21", ll: [40.83604, 14.22976], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado", address: "Via Santa Brigida 51", ll: [40.83890, 14.25093], note: "Trámites y ayuda consular." },
    { id: "cons-mx", type: "consul", name: "México · Consulado", address: "Largo Sermoneta 22", ll: [40.82359, 14.21847], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Consulado", address: "Gradoni di Chiaia 10", ll: [40.83712, 14.24439], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-ve", type: "consul", name: "Venezuela · Consulado", address: "Via Agostino Depretis 102", ll: [40.84092, 14.25392], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-bo", type: "consul", name: "Bolivia · Consulado", address: "Via Duomo 348", ll: [40.84886, 14.26094], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-py", type: "consul", name: "Paraguay · Consulado", address: "Viale Antonio Gramsci 18", ll: [40.83035, 14.22310], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Consulado", address: "Piazza della Repubblica 2", ll: [40.83170, 14.22551], note: "Trámites y ayuda consular." },
    { id: "cons-es", type: "consul", name: "España · Consulado", address: "Via dei Mille 40", ll: [40.83658, 14.23922], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-fr", type: "consul", name: "Francia · Consulado", address: "Via Francesco Crispi 86", ll: [40.83623, 14.22969], note: "Trámites y ayuda consular." },
    { id: "cons-de", type: "consul", name: "Alemania · Consulado", address: "Via Medina 40", ll: [40.84195, 14.25249], aprox: true, note: "Trámites y ayuda consular." },
    { id: "cons-jp", type: "consul", name: "Japón · Consulado", address: "Via Nuova Ponte di Tappia 82", ll: [40.84150, 14.25030], aprox: true, note: "Trámites y ayuda consular." },
    { id: "t-centrale", type: "transporte", name: "Estación Napoli Centrale", address: "Piazza Garibaldi", ll: [40.85302, 14.27314],
      note: "La estación principal: alta velocidad, trenes regionales y el metro. Cuidá tus cosas en la plaza." },
    { id: "t-circumvesuviana", type: "transporte", name: "Circumvesuviana · Porta Nolana", address: "Via Taddeo da Sessa", ll: [40.84917, 14.26918], aprox: true,
      note: "Tren local a Herculano, Pompeya y Sorrento." },
    { id: "t-mergellina", type: "transporte", name: "Estación Napoli Mergellina", address: "Piazza Piedigrotta", ll: [40.83157, 14.21870],
      note: "Estación de trenes, metro y puerto de hidroalas en el oeste de la ciudad." },
    { id: "t-beverello", type: "transporte", name: "Molo Beverello (barcos a las islas)", address: "Puerto de Nápoles", ll: [40.83735, 14.25475],
      note: "Barcos e hidroalas a Capri, Ischia, Procida y Sorrento, junto al Castel Nuovo." },
    { id: "t-bus", type: "transporte", name: "Terminal de buses Metropark", address: "Zona de la estación Centrale", ll: [40.85116, 14.27535], aprox: true,
      note: "Buses de larga distancia de varias empresas, al sur de la estación." },
    { id: "t-nap", type: "transporte", name: "Aeropuerto de Nápoles (NAP)", address: "Capodichino, unos cinco kilómetros al norte del centro", ll: [40.8782, 14.2828], aprox: true,
      note: "El aeropuerto de la ciudad: el bus Alibus llega al centro y a la estación." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Napoli" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consolato+Napoli" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Bancomat"], ["🛒", "Supermercado", "Supermercato"], ["🏪", "Almacén (alimentari)", "Alimentari"], ["🧺", "Lavandería", "Lavanderia self service"], ["🧳", "Guardaequipaje", "Deposito bagagli"], ["🥐", "Pastelería", "Pasticceria"], ["👮", "Policía", "Carabinieri"]],

  barrios: {
  }
};
