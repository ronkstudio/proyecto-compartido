/* Zonas de Atenas para el mapa (tarjeta #374): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, INFORMACIÓN, ESTACIONES Y CONSULADOS: OpenStreetMap (6/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.atenas = {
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
    { id: "i-syntagma", type: "info", name: "Punto de información de Syntagma", address: "Plaza Syntagma", ll: [37.97507, 23.73514] },
    { id: "i-aeropuerto", type: "info", name: "Información del aeropuerto", address: "Aeropuerto de Atenas", ll: [37.93091, 23.94312] },
    { id: "i-snfcc", type: "info", name: "Centro de visitantes Stavros Niarchos", address: "Kallithea", ll: [37.94171, 23.69558] },
    { id: "p-turistica", type: "policia", name: "Policía turística de Atenas", address: "Dragatsaniou 4", ll: [37.97993, 23.73096],
      note: "Para una urgencia llamá al 112." },
    { id: "p-syntagma", type: "policia", name: "Comisaría de Syntagma", address: "Zona de Syntagma", ll: [37.97216, 23.74197] },
    { id: "p-omonia", type: "policia", name: "Comisaría de Omonia", address: "Veranzerou 24", ll: [37.98581, 23.72780] },
    { id: "p-acropolis", type: "policia", name: "Comisaría de la Acrópolis", address: "Leoforos Syngrou 83", ll: [37.96075, 23.72240] },
    { id: "s-evangelismos", type: "salud", name: "Hospital Evangelismos", address: "Ypsilantou 45", ll: [37.97776, 23.74778],
      note: "Para una urgencia llamá al 112 o al 166." },
    { id: "s-ippokratio", type: "salud", name: "Hospital Hippocratio", address: "Vasilissis Sofias 114", ll: [37.98369, 23.75976] },
    { id: "s-gennimatas", type: "salud", name: "Hospital Giorgos Gennimatas", address: "Leoforos Mesogion 154", ll: [37.99678, 23.78382] },
    { id: "s-tzaneio", type: "salud", name: "Hospital Tzaneio", address: "Pireo", ll: [37.93417, 23.64590] },
    { id: "cons-ar", type: "consul", name: "Argentina · Embajada y sección consular", address: "Vasilissis Sofias 59", ll: [37.97726, 23.74995] },
    { id: "cons-br", type: "consul", name: "Brasil · Embajada y sección consular", address: "Vasilissis Sofias 23", ll: [37.97574, 23.74149] },
    { id: "cons-cl", type: "consul", name: "Chile · Embajada y sección consular", address: "Rigillis 12", ll: [37.97432, 23.74272] },
    { id: "cons-mx", type: "consul", name: "México · Embajada y sección consular", address: "Plaza Filikis Eterias 14", ll: [37.97713, 23.74133] },
    { id: "cons-pe", type: "consul", name: "Perú · Embajada y sección consular", address: "Koumbari 2", ll: [37.97604, 23.74080] },
    { id: "cons-it", type: "consul", name: "Italia · Embajada", address: "Sekeri 2", ll: [37.97622, 23.73947] },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada y sección consular", address: "Menandrou 1, Kifisia", ll: [38.07244, 23.80938], aprox: true },
    { id: "cons-ve", type: "consul", name: "Venezuela · Embajada y sección consular", address: "Kosti Palama 46", ll: [38.01615, 23.79044], aprox: true },
    { id: "cons-es", type: "consul", name: "España · Embajada y sección consular", address: "Dionysiou Areopagitou 21", ll: [37.96940, 23.72764] },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada y sección consular", address: "Vasilissis Sofias 91", ll: [37.98214, 23.75521] },
    { id: "cons-pt", type: "consul", name: "Portugal · Embajada y sección consular", address: "Vasilissis Sofias 23", ll: [37.97578, 23.74153] },
    { id: "t-ath", type: "transporte", name: "Aeropuerto Eleftherios Venizelos (ATH)", address: "Spata", ll: [37.93720, 23.95000] },
    { id: "t-larissa", type: "transporte", name: "Estación central (Larissa)", address: "Atenas", ll: [37.99284, 23.72015] },
    { id: "t-pireo", type: "transporte", name: "Estación del Pireo", address: "Pireo", ll: [37.94913, 23.64372] },
    { id: "t-kifisos", type: "transporte", name: "Terminal de buses Kifisos", address: "Kifisou 100", ll: [37.99763, 23.69921] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Número único europeo.", href: "tel:112" },
    { icon: "👮", name: "Policía turística: 171", desc: "Para denuncias y problemas como turista.", href: "tel:171" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Athens" }
  ],
  nearby: [["💊", "Farmacia", "Φαρμακείο"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén", "Μίνι μάρκετ"], ["📰", "Kiosco", "Περίπτερο"], ["🛒", "Supermercado", "Σούπερ μάρκετ"], ["🧺", "Lavandería", "Self service laundry"], ["🧳", "Guardaequipaje", "Luggage storage"], ["🍨", "Heladería", "Παγωτό"]],

  barrios: {
  }
};
