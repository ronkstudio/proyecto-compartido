/* Zonas de Los Ángeles para el mapa (tarjeta #397): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA, POLICÍA, HOSPITALES Y CONSULADOS: direcciones de Wikivoyage y ubicaciones de OpenStreetMap (10/12/2026).
   Confirmá la dirección en la web oficial de tu consulado antes de ir. Para emergencias, siempre el 911.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.losangeles = {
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
    { id: "i-hollywood", type: "info", name: "Los Angeles Visitor Information Center", address: "6801 Hollywood Boulevard", ll: [34.10269, -118.34047] },
    { id: "p-lapd", type: "policia", name: "Policía de Los Ángeles (central)", address: "100 West 1st Street", ll: [34.05192, -118.24474] },
    { id: "p-sm", type: "policia", name: "Policía de Santa Mónica", address: "333 Olympic Drive", ll: [34.01216, -118.49076] },
    { id: "p-bh", type: "policia", name: "Policía de Beverly Hills", address: "464 North Rexford Drive", ll: [34.07278, -118.39952] },
    { id: "s-cedars", type: "salud", name: "Cedars-Sinai Medical Center", address: "8700 Beverly Boulevard", ll: [34.07516, -118.38109] },
    { id: "s-ucla", type: "salud", name: "Ronald Reagan UCLA Medical Center", address: "757 Westwood Plaza", ll: [34.06646, -118.44652] },
    { id: "s-general", type: "salud", name: "Los Angeles General Medical Center", address: "2051 Marengo Street", ll: [34.05941, -118.20924] },
    { id: "s-stjohns", type: "salud", name: "Providence Saint John's Health Center", address: "2121 Santa Monica Boulevard", ll: [34.03060, -118.47946] },
    { id: "s-presby", type: "salud", name: "Hollywood Presbyterian Medical Center", address: "1300 North Vermont Avenue", ll: [34.09626, -118.29009] },
    { id: "c-argentina", type: "consul", name: "Consulado General de Argentina", address: "5055 Wilshire Boulevard", ll: [34.06222, -118.33981] },
    { id: "c-bolivia", type: "consul", name: "Consulado General de Bolivia", address: "3701 Wilshire Boulevard", ll: [34.06228, -118.30684] },
    { id: "c-brasil", type: "consul", name: "Consulado General de Brasil", address: "8484 Wilshire Boulevard, Beverly Hills", ll: [34.06482, -118.37587] },
    { id: "c-chile", type: "consul", name: "Consulado General de Chile", address: "6100 Wilshire Boulevard", ll: [34.06290, -118.36154] },
    { id: "c-colombia", type: "consul", name: "Consulado General de Colombia", address: "8383 Wilshire Boulevard, Beverly Hills", ll: [34.06507, -118.37329] },
    { id: "c-ecuador", type: "consul", name: "Consulado General de Ecuador", address: "3600 Wilshire Boulevard", ll: [34.06151, -118.30364] },
    { id: "c-espana", type: "consul", name: "Consulado General de España", address: "5055 Wilshire Boulevard", ll: [34.06222, -118.33981] },
    { id: "c-italia", type: "consul", name: "Consulado General de Italia", address: "12424 Wilshire Boulevard", ll: [34.04159, -118.47043] },
    { id: "c-mexico", type: "consul", name: "Consulado General de México", address: "2401 West 6th Street", ll: [34.06131, -118.27861] },
    { id: "c-paraguay", type: "consul", name: "Consulado General de Paraguay", address: "3600 Wilshire Boulevard", ll: [34.06151, -118.30364] },
    { id: "c-peru", type: "consul", name: "Consulado General del Perú", address: "3450 Wilshire Boulevard", ll: [34.06228, -118.29829] },
    { id: "c-uruguay", type: "consul", name: "Consulado General de Uruguay (en Miami)", address: "2103 Coral Way, Miami", ll: [25.75086, -80.22840], far: true, note: "Trámites y ayuda consular." },
    { id: "t-lax", type: "transporte", name: "Aeropuerto Internacional de Los Ángeles (LAX)", address: "1 World Way", ll: [33.94217, -118.42136],
      note: "Un servicio gratis lleva a la estación LAX/Metro Transit Center." },
    { id: "t-bur", type: "transporte", name: "Aeropuerto de Hollywood Burbank", address: "2627 North Hollywood Way", ll: [34.20301, -118.35772] },
    { id: "t-union", type: "transporte", name: "Union Station", address: "800 North Alameda Street", ll: [34.05586, -118.23429],
      note: "Metro, Metrolink y Amtrak." },
    { id: "t-lbport", type: "transporte", name: "Puerto de cruceros de Long Beach", address: "231 Windsor Way", ll: [33.75125, -118.18886],
      note: "El puerto de los cruceros." }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Policía, ambulancia y bomberos, en inglés y con intérpretes en castellano.", href: "tel:911" },
    { icon: "🏙️", name: "Ciudad de Los Ángeles: 311", desc: "Información de la ciudad (no es para emergencias).", href: "tel:311" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Los+Angeles" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Los+Angeles" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Kiosco (convenience store)", "convenience store"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundromat"], ["🚻", "Baño", "public restroom"]],
  barrios: {
  }
};
