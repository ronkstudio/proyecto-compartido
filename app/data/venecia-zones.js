/* Zonas de Venecia para el mapa (tarjeta #370): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA E INFORMACIÓN: OpenStreetMap (5/12/2026). Consulados: las representaciones en Roma ya verificadas
   para esa ciudad (ver docs/fuentes-roma.md). LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.venecia = {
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
    { id: "i-roma", type: "info", name: "Venezia Unica: información en Piazzale Roma", address: "Piazzale Roma", ll: [45.43856, 12.31879] },
    { id: "i-stazione", type: "info", name: "Información turística de la estación Santa Lucia", address: "Stazione Santa Lucia", ll: [45.44125, 12.32196] },
    { id: "i-sanmarco", type: "info", name: "Información turística de San Marco", address: "San Marco", ll: [45.43332, 12.33727] },
    { id: "p-questura", type: "policia", name: "Questura di Venezia", address: "Santa Croce, Piazzale Roma", ll: [45.44033, 12.31677],
      note: "Para una urgencia llamá al 112." },
    { id: "p-sanmarco", type: "policia", name: "Carabinieri (zona San Zaccaria)", address: "Castello", ll: [45.43435, 12.34312] },
    { id: "p-gesuiti", type: "policia", name: "Carabinieri (Cannaregio)", address: "Campo dei Gesuiti 4876", ll: [45.44267, 12.33846] },
    { id: "s-sspaolo", type: "salud", name: "Ospedale Santi Giovanni e Paolo", address: "Castello", ll: [45.44036, 12.34347],
      note: "Para una urgencia llamá al 112." },
    { id: "s-fatebene", type: "salud", name: "Ospedale Fatebenefratelli", address: "Cannaregio", ll: [45.44718, 12.33055] },
    { id: "s-angelo", type: "salud", name: "Ospedale dell'Angelo", address: "Mestre", ll: [45.51321, 12.22279],
      note: "Es el hospital grande de tierra firme." },
    { id: "cons-ar", type: "consul", name: "Argentina · Consulado General", address: "Via Barberini 67, 00187", ll: [41.9047, 12.49171], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada y sección consular", address: "Via Giacomo Puccini 10, 00198", ll: [41.91161, 12.49262], aprox: true, note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-cl", type: "consul", name: "Chile · Embajada y sección consular", address: "Viale Liegi 19/23, 00198", ll: [41.92133, 12.49479], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General", address: "Piazza di Pasquino 8, 00186", ll: [41.89781, 12.47243], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-mx", type: "consul", name: "México · Embajada y sección consular", address: "Via Lazzaro Spallanzani 16, 00161", ll: [41.91309, 12.50935], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-co", type: "consul", name: "Colombia · Consulado General", address: "Piazzale Flaminio 9, 00196", ll: [41.91205, 12.4753], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-pe", type: "consul", name: "Perú · Embajada", address: "Via Francesco Siacci 2/B, 00197", ll: [41.92232, 12.48947], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-py", type: "consul", name: "Paraguay · Embajada y sección consular", address: "Via Firenze 43, 00184", ll: [41.90307, 12.49344], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-bo", type: "consul", name: "Bolivia · Embajada y sección consular", address: "Via Brenta 2A, 00198", ll: [41.91885, 12.50204], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-ec", type: "consul", name: "Ecuador · Consulado General", address: "Via Nomentana 257, 00161", ll: [41.9221, 12.51846], aprox: true, note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-ve", type: "consul", name: "Venezuela · Embajada y sección consular", address: "Via Nicolò Tartaglia 11, 00197", ll: [41.92482, 12.48794], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-es", type: "consul", name: "España · Consulado General", address: "Via di Campo Marzio 34, 00186", ll: [41.90306, 12.47763], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Consulado General", address: "Lungarno Amerigo Vespucci 38, Florencia", ll: [43.77386, 11.24055], note: "Está en Florencia. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "cons-pt", type: "consul", name: "Portugal · Embajada y sección consular", address: "Via Guido d'Arezzo 5, 00198", ll: [41.92023, 12.49403], note: "Está en Roma. Antes de ir, mirá en su web si hay una oficina más cercana." },
    { id: "t-vce", type: "transporte", name: "Aeropuerto Marco Polo (VCE)", address: "Tessera", ll: [45.50528, 12.35194] },
    { id: "t-smn", type: "transporte", name: "Venezia Santa Lucia", address: "Fondamenta Santa Lucia", ll: [45.44106, 12.32102] },
    { id: "t-roma", type: "transporte", name: "Piazzale Roma (buses)", address: "Piazzale Roma", ll: [45.43807, 12.31851] },
    { id: "t-mestre", type: "transporte", name: "Venezia Mestre", address: "Mestre", ll: [45.48240, 12.23170] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Número único europeo.", href: "tel:112" },
    { icon: "💊", name: "Farmacias de turno", desc: "Farmacias abiertas hoy en Venecia (en italiano).", href: "https://www.farmaciediturno.org/" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consolato+Venezia" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Bancomat"], ["🏪", "Almacén", "Alimentari"], ["📰", "Kiosco", "Tabaccheria edicola"], ["🛒", "Supermercado", "Supermercato"], ["🧺", "Lavandería", "Lavanderia self service"], ["🧳", "Guardaequipaje", "Deposito bagagli"], ["🍨", "Heladería", "Gelateria"]],

  barrios: {
  }
};
