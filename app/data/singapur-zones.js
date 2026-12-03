/* Zonas de Singapur para el mapa (tarjeta #280): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA Y ESTACIONES: Wikipedia (3/12/2026). CONSULADOS Y CENTRO DE VISITANTES: OpenStreetMap (3/12/2026).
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
    { id: "i-visitor", type: "info", name: "Singapore Visitor Centre", address: "Orchard", ll: [1.30141, 103.83901],
      note: "Centro para visitantes; confirmá antes de ir si está abierto." },
    { id: "p-cantonment", type: "policia", name: "Complejo policial de Cantonment", address: "New Bridge Road", ll: [1.27841, 103.83933] },
    { id: "p-orchard", type: "policia", name: "Centro de policía de Orchard", address: "Killiney Road", ll: [1.29897, 103.83985] },
    { id: "p-rochor", type: "policia", name: "Centro de policía de Rochor", address: "Kampong Kapor Road", ll: [1.30766, 103.85427] },
    { id: "s-sgh", type: "salud", name: "Singapore General Hospital", address: "Outram", ll: [1.27867, 103.83436],
      note: "Hospital público. Para una urgencia llamá al 995." },
    { id: "s-ttsh", type: "salud", name: "Tan Tock Seng Hospital", address: "Novena", ll: [1.32161, 103.84594],
      note: "Hospital público." },
    { id: "s-nuh", type: "salud", name: "National University Hospital", address: "Kent Ridge", ll: [1.29508, 103.78283] },
    { id: "s-raffles", type: "salud", name: "Raffles Hospital", address: "Bugis", ll: [1.30130, 103.85729],
      note: "Hospital privado." },
    { id: "s-mountelizabeth", type: "salud", name: "Mount Elizabeth Hospital", address: "Orchard", ll: [1.30450, 103.83508],
      note: "Hospital privado." },
    { id: "s-kkh", type: "salud", name: "KK Women's and Children's Hospital", address: "Little India", ll: [1.31056, 103.84694],
      note: "Especializado en mujeres y chicos." },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Temasek Boulevard", ll: [1.29535, 103.85846] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Thomson Road", ll: [1.31732, 103.84352] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Temasek Boulevard", ll: [1.29521, 103.85954] },
    { id: "c-pe", type: "consul", name: "Embajada de Perú", address: "Orchard Road", ll: [1.30669, 103.82968] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Beach Road", ll: [1.29886, 103.85934] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Temasek Boulevard", ll: [1.29539, 103.85852] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Thomson Road", ll: [1.31740, 103.84357] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Cluny Park Road", ll: [1.32228, 103.81418] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Raffles Place", ll: [1.28477, 103.85197] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Killiney Road", ll: [1.29961, 103.84023] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Napier Road", ll: [1.30526, 103.82036] },
    { id: "c-gb", type: "consul", name: "Alta Comisión del Reino Unido", address: "Tanglin Road", ll: [1.30474, 103.82136] },
    { id: "c-cn", type: "consul", name: "Embajada de China", address: "Tanglin Road", ll: [1.30348, 103.82095] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Nassim Road", ll: [1.30894, 103.82354] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "152 Beach Road, The Gateway East", ll: [1.29883, 103.85936] },
    { id: "t-changi", type: "transporte", name: "Aeropuerto de Changi (SIN)", address: "Changi", ll: [1.35917, 103.98944],
      note: "El aeropuerto principal." },
    { id: "t-airport", type: "transporte", name: "Estación de metro Changi Airport", address: "Changi Airport", ll: [1.35750, 103.98833] },
    { id: "t-cityhall", type: "transporte", name: "Estación de metro City Hall", address: "City Hall", ll: [1.29333, 103.85222] },
    { id: "t-raffles", type: "transporte", name: "Estación de metro Raffles Place", address: "Raffles Place", ll: [1.28389, 103.85139] },
    { id: "t-orchard", type: "transporte", name: "Estación de metro Orchard", address: "Orchard", ll: [1.30306, 103.83139] },
    { id: "t-chinatown", type: "transporte", name: "Estación de metro Chinatown", address: "Chinatown", ll: [1.28500, 103.84389] },
    { id: "t-littleindia", type: "transporte", name: "Estación de metro Little India", address: "Little India", ll: [1.30667, 103.84972] },
    { id: "t-bugis", type: "transporte", name: "Estación de metro Bugis", address: "Bugis", ll: [1.30028, 103.85611] },
    { id: "t-bayfront", type: "transporte", name: "Estación de metro Bayfront", address: "Bayfront", ll: [1.28250, 103.85944] },
    { id: "t-harbourfront", type: "transporte", name: "Estación de metro HarbourFront", address: "HarbourFront", ll: [1.26528, 103.82222] },
    { id: "t-clarkequay", type: "transporte", name: "Estación de metro Clarke Quay", address: "Clarke Quay", ll: [1.28861, 103.84667] }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 999", desc: "Emergencias de policía en Singapur.", href: "tel:999" },
    { icon: "🚑", name: "Ambulancia y bomberos: 995", desc: "Emergencias médicas y de incendio.", href: "tel:995" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Singapore" },
    { icon: "🇺🇾", name: "Embajada de Uruguay", desc: "No hay una sede de Uruguay cargada en Singapur: consultá con tu cancillería cuál atiende.", href: "https://www.google.com/maps/search/?api=1&query=Embassy+of+Uruguay+Singapore" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Singapore" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Minimarket (provision shop)", "minimart"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundry"], ["🚻", "Baño", "public toilet"]],

  barrios: {
  }
};
