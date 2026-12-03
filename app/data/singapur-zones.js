/* Zonas de Singapur para el mapa (tarjeta #280): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   Los puntos de ayuda (hospitales, policía, estaciones) se cargan con fuente (Wikipedia, OpenStreetMap) más adelante.
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.singapur = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Ayuda al turista", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 999", desc: "Emergencias de policía en Singapur.", href: "tel:999" },
    { icon: "🚑", name: "Ambulancia y bomberos: 995", desc: "Emergencias médicas y de incendio.", href: "tel:995" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Singapore" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Singapore" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Minimarket (provision shop)", "minimart"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundry"], ["🚻", "Baño", "public toilet"]],

  barrios: {
  }
};
