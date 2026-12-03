/* Zonas de Dubái para el mapa (tarjeta #278): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES: ubicación tomada de Wikipedia (2/12/2026). Antes de ir, llamá al 998 (ambulancia) o consultá por teléfono si atienden urgencias.
   TRANSPORTE: coordenadas de Wikipedia (2/12/2026).
   AYUDA AL TURISTA Y POLICÍA: OpenStreetMap (2/12/2026).
   CONSULADOS: pendientes de cargar con fuente; por ahora, el botón del mapa busca consulados.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.dubai = {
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
    { id: "i-turismo", type: "info", name: "Dubai Tourism (oficina de turismo)", address: "Deira", ll: [25.25132, 55.34499],
      note: "Oficina del organismo de turismo de Dubái que figura en OpenStreetMap; confirmá antes de ir si atiende al público." },
    { id: "p-muraqqabat", type: "policia", name: "Comisaría de Al Muraqqabat", address: "Deira", ll: [25.26968, 55.32948] },
    { id: "p-naif", type: "policia", name: "Comisaría de Naif", address: "Deira", ll: [25.27243, 55.30539] },
    { id: "p-burdubai", type: "policia", name: "Comisaría de Bur Dubai", address: "Bur Dubai", ll: [25.23144, 55.28969] },
    { id: "p-barsha", type: "policia", name: "Comisaría de Al Barsha", address: "Al Barsha", ll: [25.07776, 55.21373] },
    { id: "s-rashid", type: "salud", name: "Hospital Rashid", address: "Dubái", ll: [25.25000, 55.31667],
      note: "Hospital público. Llamá al 998 para una urgencia." },
    { id: "s-dubai", type: "salud", name: "Hospital de Dubái", address: "Dubái", ll: [25.28417, 55.32167] },
    { id: "s-latifa", type: "salud", name: "Hospital Latifa", address: "Dubái", ll: [25.21667, 55.31667] },
    { id: "t-dxb", type: "transporte", name: "Aeropuerto Internacional de Dubái (DXB)", address: "Dubái", ll: [25.25278, 55.36444],
      note: "El aeropuerto principal, con estaciones de metro en las terminales 1 y 3." },
    { id: "t-gold", type: "transporte", name: "Estación de metro Gold Souq", address: "Deira", ll: [25.27610, 55.30170],
      note: "Línea Verde, junto a los zocos de Deira." },
    { id: "t-burj", type: "transporte", name: "Estación Burj Khalifa/Dubai Mall", address: "Downtown Dubai", ll: [25.20139, 55.26944],
      note: "Línea Roja, para el Burj Khalifa y el Dubai Mall." },
    { id: "t-ghubaiba", type: "transporte", name: "Estación de metro Al Ghubaiba", address: "Bur Dubai", ll: [25.26500, 55.28890],
      note: "Línea Verde, en el lado de Bur Dubai." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 999", desc: "Emergencias de policía en los Emiratos.", href: "tel:999" },
    { icon: "🚑", name: "Ambulancia: 998", desc: "Ambulancia en los Emiratos.", href: "tel:998" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Dubai" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Dubai" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén (bakala)", "bakala"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundry"], ["🚻", "Baño", "public toilet"]],

  barrios: {
  }
};
