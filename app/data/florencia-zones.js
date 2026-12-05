/* Zonas de Florencia para el mapa (tarjeta #368): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA E INFORMACIÓN: OpenStreetMap (5/12/2026). Consulados de Estados Unidos y Perú en Florencia: OpenStreetMap.
   El resto son las representaciones en Roma, ya verificadas para esa ciudad (ver docs/fuentes-roma.md).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.florencia = {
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
    { id: "i-stazione", type: "info", name: "Información turística de la estación", address: "Piazza della Stazione 4", ll: [43.77520, 11.24898] },
    { id: "i-cavour", type: "info", name: "Información turística de Via Cavour", address: "Via Cavour 1 R", ll: [43.77558, 11.25627] },
    { id: "p-questura", type: "policia", name: "Questura di Firenze", address: "Via Zara", ll: [43.78008, 11.25045],
      note: "Para una urgencia llamá al 112." },
    { id: "p-uffizi", type: "policia", name: "Carabinieri (zona Uffizi)", address: "Centro histórico", ll: [43.76793, 11.25608] },
    { id: "p-pitti", type: "policia", name: "Carabinieri (zona Pitti)", address: "Oltrarno", ll: [43.76588, 11.25085] },
    { id: "s-santamarianuova", type: "salud", name: "Ospedale di Santa Maria Nuova", address: "Piazza di Santa Maria Nuova 1", ll: [43.77358, 11.26036],
      note: "Para una urgencia llamá al 112." },
    { id: "s-careggi", type: "salud", name: "Ospedale di Careggi", address: "Largo Brambilla 3", ll: [43.80853, 11.24688] },
    { id: "s-meyer", type: "salud", name: "Ospedale Pediatrico Meyer", address: "Viale Pieraccini 24", ll: [43.81019, 11.25245],
      note: "Es el hospital de chicos." },
    { id: "s-torregalli", type: "salud", name: "Ospedale San Giovanni di Dio", address: "Via di Torregalli 3", ll: [43.75816, 11.20370] },
    { id: "cons-ar", type: "consul", name: "Argentina · Consulado General", address: "Via Barberini 67, 00187", ll: [41.9047, 12.49171], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada y sección consular", address: "Via Giacomo Puccini 10, 00198", ll: [41.91161, 12.49262], aprox: true, note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-cl", type: "consul", name: "Chile · Embajada y sección consular", address: "Viale Liegi 19/23, 00198", ll: [41.92133, 12.49479], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General", address: "Piazza di Pasquino 8, 00186", ll: [41.89781, 12.47243], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-mx", type: "consul", name: "México · Embajada y sección consular", address: "Via Lazzaro Spallanzani 16, 00161", ll: [41.91309, 12.50935], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-co", type: "consul", name: "Colombia · Consulado General", address: "Piazzale Flaminio 9, 00196", ll: [41.91205, 12.4753], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General", address: "Via dei Bardi 28", ll: [43.76587, 11.25666] },
    { id: "cons-py", type: "consul", name: "Paraguay · Embajada y sección consular", address: "Via Firenze 43, 00184", ll: [41.90307, 12.49344], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-bo", type: "consul", name: "Bolivia · Embajada y sección consular", address: "Via Brenta 2A, 00198", ll: [41.91885, 12.50204], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-ec", type: "consul", name: "Ecuador · Consulado General", address: "Via Nomentana 257, 00161", ll: [41.9221, 12.51846], aprox: true, note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-ve", type: "consul", name: "Venezuela · Embajada y sección consular", address: "Via Nicolò Tartaglia 11, 00197", ll: [41.92482, 12.48794], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-es", type: "consul", name: "España · Consulado General", address: "Via di Campo Marzio 34, 00186", ll: [41.90306, 12.47763], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Consulado General", address: "Lungarno Amerigo Vespucci 38", ll: [43.77386, 11.24055] },
    { id: "cons-pt", type: "consul", name: "Portugal · Embajada y sección consular", address: "Via Guido d'Arezzo 5, 00198", ll: [41.92023, 12.49403], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "t-flr", type: "transporte", name: "Aeropuerto de Florencia (FLR)", address: "Peretola", ll: [43.80928, 11.19911],
      note: "Unido al centro por el tranvía T2." },
    { id: "t-smn", type: "transporte", name: "Firenze Santa Maria Novella", address: "Piazza della Stazione", ll: [43.77757, 11.24742] },
    { id: "t-campodimarte", type: "transporte", name: "Firenze Campo di Marte", address: "Via Mannelli", ll: [43.78279, 11.27571] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Número único europeo.", href: "tel:112" },
    { icon: "💊", name: "Farmacias de turno", desc: "Farmacias abiertas hoy en Florencia (en italiano).", href: "https://www.farmaciediturno.org/" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consolato+Firenze" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Bancomat"], ["🏪", "Almacén", "Alimentari"], ["📰", "Kiosco", "Tabaccheria edicola"], ["🛒", "Supermercado", "Supermercato"], ["🧺", "Lavandería", "Lavanderia self service"], ["🧳", "Guardaequipaje", "Deposito bagagli"], ["🍨", "Heladería", "Gelateria"]],

  barrios: {
  }
};
