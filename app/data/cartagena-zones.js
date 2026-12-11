/* Zonas de Cartagena para el mapa (tarjeta #409): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA, POLICÍA, HOSPITALES Y CONSULADOS: ubicaciones de OpenStreetMap (11/12/2026). Las embajadas en Bogotá son las de
   data/bogota-zones.js. Confirmá la dirección en la web oficial de tu consulado antes de ir. Para emergencias, siempre el 123.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.cartagena = {
  guide: {},
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con urgencias 24 h", icon: "🏥", color: "#e03131" },
    consul: { name: "Embajadas y consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuerto y terminal", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-centro", type: "info", name: "Centro de información turística", address: "Plaza de la Aduana", ll: [10.42231, -75.55059] },
    { id: "i-coches", type: "info", name: "Caseta de información turística", address: "Plaza de los Coches", ll: [10.42336, -75.54889] },
    { id: "p-denuncias", type: "policia", name: "Policía · Sala de denuncias", address: "Manga", ll: [10.42264, -75.54136],
      note: "Ahí se hace la denuncia si te roban. Para emergencias, llamá al 123." },
    { id: "p-limbo", type: "policia", name: "CAI El Limbo", address: "Centro", ll: [10.41652, -75.55147] },
    { id: "p-bocagrande", type: "policia", name: "CAI de Bocagrande", address: "Bocagrande", ll: [10.39601, -75.56308] },
    { id: "p-crespo", type: "policia", name: "CAI de Crespo", address: "Crespo", ll: [10.44278, -75.52433] },
    { id: "s-bocagrande", type: "salud", name: "Nuevo Hospital de Bocagrande", address: "Bocagrande", ll: [10.39563, -75.55598] },
    { id: "s-caribe", type: "salud", name: "Hospital Universitario del Caribe", address: "Zaragocilla", ll: [10.40058, -75.50406] },
    { id: "s-naval", type: "salud", name: "Hospital Naval de Cartagena", address: "Bocagrande", ll: [10.41656, -75.55041] },
    { id: "s-manga", type: "salud", name: "Clínica Quirúrgica de Manga", address: "Avenida Calle 26", ll: [10.41235, -75.53653] },
    { id: "c-brasil", type: "consul", name: "Consulado de Brasil", address: "Carrera 2", ll: [10.42358, -75.54692] },
    { id: "c-francia", type: "consul", name: "Consulado de Francia", address: "Centro", ll: [10.42656, -75.54800] },
    { id: "c-italia", type: "consul", name: "Consulado de Italia", address: "Carrera 3 # 4-162", ll: [10.39845, -75.55866] },
    { id: "c-mexico", type: "consul", name: "Consulado de México", address: "Centro", ll: [10.42327, -75.54804] },
    { id: "c-suiza", type: "consul", name: "Consulado de Suiza", address: "Calle del Arsenal # 8B-195", ll: [10.41939, -75.54744] },
    { id: "cons-ar", type: "consul", name: "Argentina · Embajada (sección consular)", address: "Carrera 11B # 97-56, piso 4", ll: [4.68150, -74.04621], far: true,
      note: "Pasaportes, trámites y ayuda si te roban los documentos." },
    { id: "cons-cl", type: "consul", name: "Chile · Embajada (sección consular)", address: "Calle 100 # 11B-46", ll: [4.68390, -74.04496], far: true,
      note: "Trámites y ayuda consular." },
    { id: "cons-es", type: "consul", name: "España · Consulado General", address: "Calle 94A # 11A-70", ll: [4.67720, -74.04780], far: true, aprox: true,
      note: "El consulado está a pocas cuadras de la embajada (Calle 92 # 12-68)." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada (sección consular)", address: "Carrera 11A # 93-67, oficina 502", ll: [4.67650, -74.04790], far: true, aprox: true,
      note: "Dirección del mapa consular oficial de Uruguay." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General", address: "Calle 90 # 14-26, oficina 417", ll: [4.67464, -74.05280], far: true,
      note: "Trámites y ayuda consular." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada", address: "Carrera 45 # 24B-27", ll: [4.63644, -74.09454], far: true,
      note: "Atención a ciudadanos con turno." },
    { id: "t-aeropuerto", type: "transporte", name: "Aeropuerto Internacional Rafael Núñez", address: "Crespo", ll: [10.44151, -75.51291] },
    { id: "t-terminal", type: "transporte", name: "Terminal de Transportes de Cartagena", address: "Carretera a Turbaco", ll: [10.40043, -75.45839] },
    { id: "t-bodeguita", type: "transporte", name: "Muelle de la Bodeguita", address: "Centro", ll: [10.42125, -75.54992] }
  ],
  channels: [
    { icon: "💊", name: "Farmacias (droguerías)", desc: "Las droguerías abiertas, en el mapa. Muchas hacen envíos a domicilio.", href: "https://www.google.com/maps/search/?api=1&query=droguer%C3%ADa+Cartagena" },
    { icon: "👮", name: "Policía Nacional", desc: "Emergencias: 123. En la web, cómo hacer una denuncia.", href: "https://www.policia.gov.co/" },
    { icon: "📞", name: "Turismo de Cartagena", desc: "Información turística oficial de la ciudad.", href: "https://www.cartagenadeindias.travel/" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas y consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Cartagena" }
  ],
  nearby: [["💊", "Farmacia", "Droguería"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Tienda (kiosco)", "Tienda"], ["🧺", "Lavandería", "Lavandería"], ["☕", "Café", "Café"], ["🦐", "Ceviche", "Cevichería"], ["👮", "Estación de policía", "Estación de policía"]],

  barrios: {}
};
