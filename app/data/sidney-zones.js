/* Zonas de Sídney para el mapa (tarjeta #407): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA, POLICÍA, HOSPITALES Y CONSULADOS: ubicaciones y direcciones de OpenStreetMap (11/12/2026).
   Confirmá la dirección en la web oficial de tu consulado antes de ir. Para emergencias, siempre el 000.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.sidney = {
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
    { id: "i-quay", type: "info", name: "Centro de información de Circular Quay", address: "Circular Quay", ll: [-33.86082, 151.21149] },
    { id: "p-centro", type: "policia", name: "Policía (centro)", address: "192 Day Street", ll: [-33.87200, 151.20300] },
    { id: "s-sydney", type: "salud", name: "Sydney Hospital", address: "8 Macquarie Street", ll: [-33.86821, 151.21286] },
    { id: "s-vincent", type: "salud", name: "St Vincent's Hospital", address: "390 Victoria Street", ll: [-33.88032, 151.22117] },
    { id: "s-rpa", type: "salud", name: "Royal Prince Alfred Hospital", address: "57-59 Missenden Road", ll: [-33.88918, 151.18154] },
    { id: "s-powh", type: "salud", name: "Prince of Wales Hospital", address: "Barker Street", ll: [-33.91840, 151.23939] },
    { id: "s-rnsh", type: "salud", name: "Royal North Shore Hospital", address: "1 Reserve Road", ll: [-33.82136, 151.19109] },
    { id: "p-rocks", type: "policia", name: "Policía de The Rocks", address: "132-134 George Street", ll: [-33.85947, 151.20895] },
    { id: "p-surry", type: "policia", name: "Policía de Surry Hills", address: "Goulburn Street", ll: [-33.87972, 151.21358] },
    { id: "p-kings", type: "policia", name: "Policía de Kings Cross", address: "Kings Cross", ll: [-33.87313, 151.22554] },
    { id: "p-bondi", type: "policia", name: "Policía de Bondi", address: "Bondi", ll: [-33.89012, 151.27387] },
    { id: "p-manly", type: "policia", name: "Policía de Manly", address: "3 Belgrave Road", ll: [-33.79774, 151.28512] },
    { id: "p-newtown", type: "policia", name: "Policía de Newtown", address: "222 Australia Street", ll: [-33.89661, 151.17861] },
    { id: "c-argentina", type: "consul", name: "Consulado General de Argentina", address: "44 Market Street", ll: [-33.87062, 151.20594] },
    { id: "c-uruguay", type: "consul", name: "Consulado General de Uruguay", address: "44 Market Street", ll: [-33.87063, 151.20588] },
    { id: "c-brasil", type: "consul", name: "Consulado General de Brasil", address: "45 Clarence Street", ll: [-33.86462, 151.20444] },
    { id: "c-peru", type: "consul", name: "Consulado General de Perú", address: "84 Pitt Street", ll: [-33.86683, 151.20900] },
    { id: "c-chile", type: "consul", name: "Consulado General de Chile", address: "44 Market Street", ll: [-33.87060, 151.20593] },
    { id: "c-mexico", type: "consul", name: "Embajada de México (en Canberra)", address: "14 Perth Avenue, Yarralumla", ll: [-35.30555, 149.11750], far: true, note: "Trámites y ayuda consular." },
    { id: "c-colombia", type: "consul", name: "Consulado de Colombia", address: "213 Miller Street", ll: [-33.83606, 151.20787] },
    { id: "c-bolivia", type: "consul", name: "Consulado de Bolivia", address: "84 Pitt Street", ll: [-33.86701, 151.20877] },
    { id: "c-espana", type: "consul", name: "Consulado General de España", address: "31 Market Street", ll: [-33.87117, 151.20597] },
    { id: "c-italia", type: "consul", name: "Consulado General de Italia", address: "44 Market Street", ll: [-33.87056, 151.20590] },
    { id: "c-francia", type: "consul", name: "Consulado General de Francia", address: "31 Market Street", ll: [-33.87119, 151.20587] },
    { id: "c-alemania", type: "consul", name: "Consulado General de Alemania", address: "100 William Street", ll: [-33.87411, 151.21699] },
    { id: "c-portugal", type: "consul", name: "Consulado General de Portugal", address: "55 Clarence Street", ll: [-33.86493, 151.20460] },
    { id: "c-uk", type: "consul", name: "Consulado Británico", address: "1 Macquarie Place", ll: [-33.86181, 151.20993] },
    { id: "c-usa", type: "consul", name: "Consulado General de Estados Unidos", address: "50 Miller Street", ll: [-33.84006, 151.20642] },
    { id: "c-canada", type: "consul", name: "Consulado General de Canadá", address: "111 Harrington Street", ll: [-33.86165, 151.20698] },
    { id: "c-china", type: "consul", name: "Consulado General de China", address: "39 Dunblane Street", ll: [-33.88870, 151.17919] },
    { id: "c-japon", type: "consul", name: "Consulado General de Japón", address: "1 O'Connell Street", ll: [-33.86757, 151.21101] },
    { id: "c-corea", type: "consul", name: "Consulado General de Corea del Sur", address: "111 Elizabeth Street", ll: [-33.86971, 151.21021] },
    { id: "t-aeropuerto", type: "transporte", name: "Aeropuerto de Sídney (Kingsford Smith)", address: "Mascot", ll: [-33.94002, 151.18000] },
    { id: "t-central", type: "transporte", name: "Estación Central", address: "Eddy Avenue", ll: [-33.88388, 151.20597] },
    { id: "t-quay", type: "transporte", name: "Muelle de Circular Quay", address: "Circular Quay", ll: [-33.86136, 151.21072] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 000", desc: "Policía, ambulancia y bomberos, en inglés y con intérpretes.", href: "tel:000" },
    { icon: "👮", name: "Policía sin urgencia: 131 444", desc: "Para denuncias que no son una emergencia.", href: "tel:131444" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Sydney" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Sydney" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Kiosco (convenience store)", "convenience store"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundromat"], ["🚻", "Baño", "public toilet"]],
  barrios: {
  }
};
