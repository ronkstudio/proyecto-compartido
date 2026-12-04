/* Zonas de Kuala Lumpur para el mapa (tarjeta #310): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS E INFORMACIÓN: OpenStreetMap (3/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.kualalumpur = {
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
    { id: "i-mtc", type: "info", name: "Malaysia Tourism Centre (MaTiC)", address: "109 Jalan Ampang", ll: [3.15578, 101.70733] },
    { id: "p-dangwangi", type: "policia", name: "Policía de Dang Wangi", address: "Jalan Dang Wangi", ll: [3.15612, 101.69774],
      note: "Para una urgencia llamá al 999." },
    { id: "p-brickfields", type: "policia", name: "Policía de Brickfields", address: "1 Jalan Selangor", ll: [3.1353, 101.6843] },
    { id: "s-hkl", type: "salud", name: "Hospital de Kuala Lumpur", address: "Jalan Pahang", ll: [3.1708, 101.70234],
      note: "Para una urgencia llamá al 999." },
    { id: "s-tungshin", type: "salud", name: "Tung Shin Hospital", address: "102 Jalan Pudu", ll: [3.14624, 101.70413] },
    { id: "s-gleneagles", type: "salud", name: "Gleneagles Kuala Lumpur", address: "Jalan Ampang", ll: [3.16186, 101.73965] },
    { id: "s-princecourt", type: "salud", name: "Prince Court Medical Centre", address: "Jalan Kia Peng", ll: [3.14915, 101.72131] },
    { id: "s-pantai", type: "salud", name: "Pantai Hospital", address: "Jalan Bukit Pantai", ll: [3.11962, 101.66661] },
    { id: "s-um", type: "salud", name: "University of Malaya Medical Centre", address: "Jalan Universiti", ll: [3.1125, 101.65458] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "203 Jalan Bukit Bintang", ll: [3.14788, 101.71508] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "207 Jalan Tun Razak", ll: [3.15646, 101.72084] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "142-C Jalan Ampang", ll: [3.15954, 101.70878] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Jalan Tun Razak", ll: [3.1565, 101.72221] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "348 Jalan Tun Razak", ll: [3.16099, 101.72034] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "207 Jalan Tun Razak", ll: [3.15653, 101.72081] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "99 Jalan U Thant", ll: [3.15026, 101.73504] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Jalan Tun Razak", ll: [3.15456, 101.72306] },
    { id: "c-gb", type: "consul", name: "Alta Comisión del Reino Unido", address: "2 Jalan Binjai", ll: [3.15943, 101.71879] },
    { id: "c-ca", type: "consul", name: "Alta Comisión de Canadá", address: "207 Jalan Tun Razak", ll: [3.15638, 101.72075] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "11 Jalan Tun Razak", ll: [3.15256, 101.72227] },
    { id: "c-pe", type: "consul", name: "Embajada del Perú", address: "142-A Jalan Ampang", ll: [3.15919, 101.70897] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "207 Jalan Tun Razak", ll: [3.15647, 101.72063] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "19 Jalan Pinang", ll: [3.15279, 101.71201] },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "10 Jalan P. Ramlee", ll: [3.15359, 101.70686] },
    { id: "t-klia", type: "transporte", name: "Aeropuerto internacional (KLIA)", address: "Sepang, Selangor", ll: [2.74558, 101.70992],
      note: "Se llega al centro con el tren KLIA Ekspres." },
    { id: "t-klsentral", type: "transporte", name: "KL Sentral", address: "Jalan Stesen Sentral", ll: [3.13428, 101.68642],
      note: "Estación central: metro, monorriel, trenes y tren al aeropuerto." },
    { id: "t-szb", type: "transporte", name: "Aeropuerto de Subang (SZB)", address: "Subang, Selangor", ll: [3.13063, 101.54933] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 999", desc: "Policía, ambulancia y bomberos.", href: "tel:999" },
    { icon: "💊", name: "Farmacias cercanas", desc: "Busca farmacias en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Kuala+Lumpur" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Kuala+Lumpur" }
  ],
  nearby: [["💊", "Farmacia", "Pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén", "Kedai runcit"], ["📰", "Kiosco", "Convenience store"], ["🛒", "Supermercado", "Supermarket"], ["🧺", "Lavandería", "Dobi layan diri"], ["🧳", "Guardaequipaje", "Luggage storage"], ["🍢", "Puestos de comida", "Medan selera"]],

  barrios: {
  }
};
