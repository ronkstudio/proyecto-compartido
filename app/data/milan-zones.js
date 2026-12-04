/* Zonas de Milán para el mapa (tarjeta #301): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS E INFORMACIÓN: OpenStreetMap (3/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.milan = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-yesmilano", type: "info", name: "YesMilano Tourism Space", address: "Via Mercanti 8", ll: [45.46521, 9.18752] },
    { id: "p-questura", type: "policia", name: "Questura di Milano", address: "Via Fatebenefratelli 11", ll: [45.47305, 9.19208],
      note: "Para una urgencia llamá al 112." },
    { id: "p-carabinieri", type: "policia", name: "Carabinieri (Via della Moscova)", address: "Via della Moscova", ll: [45.47646, 9.19035] },
    { id: "s-policlinico", type: "salud", name: "Ospedale Maggiore Policlinico", address: "Via Francesco Sforza 28", ll: [45.4579, 9.19675],
      note: "Para una urgencia llamá al 112." },
    { id: "s-fatebene", type: "salud", name: "Ospedale Fatebenefratelli", address: "Piazzale Principessa Clotilde 3", ll: [45.47869, 9.19109] },
    { id: "s-niguarda", type: "salud", name: "Ospedale Niguarda", address: "Piazza dell'Ospedale Maggiore 3", ll: [45.50987, 9.18603] },
    { id: "s-sanraffaele", type: "salud", name: "Ospedale San Raffaele", address: "Via Olgettina 60", ll: [45.5062, 9.26548] },
    { id: "s-sanpaolo", type: "salud", name: "Ospedale San Paolo", address: "Via Antonio di Rudinì 8", ll: [45.43439, 9.15983] },
    { id: "s-sacco", type: "salud", name: "Ospedale Sacco", address: "Via Giovanni Battista Grassi 74", ll: [45.52016, 9.12355] },
    { id: "c-ar", type: "consul", name: "Consulado de Argentina", address: "Via Agnello 2", ll: [45.46518, 9.19336] },
    { id: "c-br", type: "consul", name: "Consulado de Brasil", address: "Corso Europa 12", ll: [45.46413, 9.1965] },
    { id: "c-cl", type: "consul", name: "Consulado de Chile", address: "Via Bettino Ricasoli 2", ll: [45.46817, 9.17983] },
    { id: "c-es", type: "consul", name: "Consulado de España", address: "Via Fatebenefratelli 26", ll: [45.47268, 9.193] },
    { id: "c-fr", type: "consul", name: "Consulado de Francia", address: "Via Privata Cesare Mangili 1", ll: [45.47621, 9.19457] },
    { id: "c-de", type: "consul", name: "Consulado de Alemania", address: "Via Solferino 40", ll: [45.47795, 9.18826] },
    { id: "c-us", type: "consul", name: "Consulado de Estados Unidos", address: "Via Principe Amedeo 2", ll: [45.47513, 9.19414] },
    { id: "c-gb", type: "consul", name: "Consulado del Reino Unido", address: "Via San Paolo 7", ll: [45.46568, 9.19323] },
    { id: "c-ca", type: "consul", name: "Consulado de Canadá", address: "Via Verziere 11", ll: [45.46337, 9.19629] },
    { id: "c-jp", type: "consul", name: "Consulado de Japón", address: "Via Privata Cesare Mangili 2", ll: [45.47645, 9.1945] },
    { id: "c-pe", type: "consul", name: "Consulado del Perú", address: "Via Fabio Filzi 23", ll: [45.48393, 9.19977] },
    { id: "c-mx", type: "consul", name: "Consulado de México", address: "Corso Giacomo Matteotti 1", ll: [45.46708, 9.19413] },
    { id: "c-co", type: "consul", name: "Consulado de Colombia", address: "Via Tivoli 3", ll: [45.47182, 9.18347] },
    { id: "c-pt", type: "consul", name: "Consulado de Portugal", address: "Via Francesco Albani 21", ll: [45.47964, 9.1476],
      note: "Es un consulado honorario." },
    { id: "c-uy", type: "consul", name: "Consulado de Uruguay", address: "Piazza Armando Diaz 6", ll: [45.46222, 9.1894] },
    { id: "t-mxp", type: "transporte", name: "Aeropuerto de Malpensa (MXP)", address: "Ferno, Varese", ll: [45.62963, 8.72355],
      note: "Se llega al centro con el tren Malpensa Express." },
    { id: "t-lin", type: "transporte", name: "Aeropuerto de Linate (LIN)", address: "Via Forlanini", ll: [45.46202, 9.27891],
      note: "Unido al centro por el metro M4." },
    { id: "t-centrale", type: "transporte", name: "Milano Centrale", address: "Piazza Duca d'Aosta", ll: [45.48588, 9.20426] },
    { id: "t-garibaldi", type: "transporte", name: "Milano Porta Garibaldi", address: "Piazza Sigmund Freud", ll: [45.48456, 9.18734] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Número único europeo.", href: "tel:112" },
    { icon: "💊", name: "Farmacias de turno", desc: "Farmacias abiertas hoy en Milán (en italiano).", href: "https://www.farmaciediturno.org/comune.asp?cod=15146" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consolato+Milano" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Bancomat"], ["🏪", "Almacén", "Alimentari"], ["📰", "Kiosco", "Tabaccheria edicola"], ["🛒", "Supermercado", "Supermercato"], ["🧺", "Lavandería", "Lavanderia self service"], ["🧳", "Guardaequipaje", "Deposito bagagli"], ["🍨", "Heladería", "Gelateria"]],

  barrios: {
  }
};
