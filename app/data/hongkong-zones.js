/* Zonas de Hong Kong para el mapa (tarjeta #296): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS E INFORMACIÓN: OpenStreetMap y Wikivoyage (3/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.hongkong = {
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
    { id: "i-tst", type: "info", name: "Oficina de turismo (Tsim Sha Tsui)", address: "Star Ferry, Tsim Sha Tsui", ll: [22.29391, 114.16859] },
    { id: "i-aero", type: "info", name: "Oficina de turismo (aeropuerto)", address: "Aeropuerto, Lantau", ll: [22.31730, 113.95145] },
    { id: "p-central", type: "policia", name: "Policía de Central", address: "Chung Kong Road, Sheung Wan", ll: [22.28867, 114.14916],
      note: "Para una urgencia llamá al 999." },
    { id: "p-tst", type: "policia", name: "Comisaría de Tsim Sha Tsui", address: "213 Nathan Road", ll: [22.30268, 114.17118] },
    { id: "p-wanchai", type: "policia", name: "Comisaría de Wan Chai", address: "Wan Chai", ll: [22.27876, 114.16841] },
    { id: "s-queenmary", type: "salud", name: "Queen Mary Hospital", address: "102 Pok Fu Lam Road", ll: [22.26988, 114.13169],
      note: "Para una urgencia llamá al 999." },
    { id: "s-ruttonjee", type: "salud", name: "Ruttonjee Hospital", address: "266 Queen's Road East, Wan Chai", ll: [22.27550, 114.17496] },
    { id: "s-queenelizabeth", type: "salud", name: "Queen Elizabeth Hospital", address: "30 Gascoigne Road, Kowloon", ll: [22.30891, 114.17432] },
    { id: "s-kwongwah", type: "salud", name: "Kwong Wah Hospital", address: "25 Waterloo Road, Yau Ma Tei", ll: [22.31500, 114.17226] },
    { id: "s-northlantau", type: "salud", name: "North Lantau Hospital", address: "8 Chung Yan Road, Tung Chung", ll: [22.28205, 113.93928] },
    { id: "s-princeofwales", type: "salud", name: "Prince of Wales Hospital", address: "30-32 Ngan Shing Street, Sha Tin", ll: [22.37966, 114.20221] },
    { id: "c-ar", type: "consul", name: "Consulado de Argentina", address: "Jardine House, 1 Connaught Place, Central", ll: [22.28306, 114.15923] },
    { id: "c-br", type: "consul", name: "Consulado de Brasil", address: "30 Harbour Road, Wan Chai", ll: [22.28038, 114.17693] },
    { id: "c-cl", type: "consul", name: "Consulado de Chile", address: "Shun Tak Centre, Connaught Road Central", ll: [22.28867, 114.15244],
      note: "Confirmá la dirección en su web oficial antes de ir." },
    { id: "c-es", type: "consul", name: "Consulado de España", address: "Central Plaza, 18 Harbour Road, Wan Chai", ll: [22.28006, 114.17364] },
    { id: "c-it", type: "consul", name: "Consulado de Italia", address: "18 Harbour Road, Wan Chai", ll: [22.28006, 114.17364] },
    { id: "c-fr", type: "consul", name: "Consulado de Francia", address: "18 Harcourt Road, Admiralty", ll: [22.27908, 114.16558] },
    { id: "c-de", type: "consul", name: "Consulado de Alemania", address: "95 Queensway, Admiralty", ll: [22.27868, 114.16519] },
    { id: "c-us", type: "consul", name: "Consulado de Estados Unidos", address: "26 Garden Road, Central", ll: [22.27809, 114.15875] },
    { id: "c-gb", type: "consul", name: "Consulado del Reino Unido", address: "1 Supreme Court Road, Admiralty", ll: [22.27630, 114.16497] },
    { id: "c-ca", type: "consul", name: "Consulado de Canadá", address: "25 Westlands Road, Quarry Bay", ll: [22.28755, 114.21308] },
    { id: "c-jp", type: "consul", name: "Consulado de Japón", address: "Central", ll: [22.28376, 114.15827] },
    { id: "c-pe", type: "consul", name: "Consulado del Perú", address: "168-200 Connaught Road Central", ll: [22.28780, 114.15249] },
    { id: "c-mx", type: "consul", name: "Consulado de México", address: "Hopewell Centre, 183 Queen's Road East, Wan Chai", ll: [22.27907, 114.16949] },
    { id: "c-co", type: "consul", name: "Consulado de Colombia", address: "Shun Tak Centre, Connaught Road Central", ll: [22.28867, 114.15244],
      note: "Confirmá la dirección en su web oficial antes de ir." },
    { id: "t-hkg", type: "transporte", name: "Aeropuerto de Hong Kong (HKG)", address: "Chek Lap Kok, Lantau", ll: [22.31660, 113.93531],
      note: "Desde acá sale el tren Airport Express al centro." }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 999", desc: "Policía, bomberos y ambulancia.", href: "tel:999" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Hong+Kong" },
    { icon: "🛂", name: "Embajada o consulado de Portugal", desc: "Buscalo en el mapa o en la web de su cancillería.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Portugal+Macau" },
    { icon: "🛂", name: "Embajada o consulado de Uruguay", desc: "Buscalo en el mapa o en la web de su cancillería.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Uruguay+Hong+Kong" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Tienda de conveniencia", "convenience store 便利店"], ["🛒", "Supermercado", "supermarket 超市"], ["🧺", "Lavandería", "laundry"], ["🚻", "Baño", "public toilet"]],

  barrios: {
  }
};
