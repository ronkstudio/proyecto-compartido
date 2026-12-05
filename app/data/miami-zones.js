/* Zonas de Miami para el mapa (tarjeta #363): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA, POLICÍA, HOSPITALES Y CONSULADOS: ubicaciones y direcciones de OpenStreetMap (5/12/2026).
   El consulado de México no está en OpenStreetMap: la dirección sale de Wikivoyage (5/12/2026) y se ubicó con Nominatim.
   Confirmá la dirección en la web oficial de tu consulado antes de ir. Para emergencias, siempre el 911.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.miami = {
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
    { id: "i-artdeco", type: "info", name: "Art Deco Welcome Center", address: "1001 Ocean Drive", ll: [25.78028, -80.13035],
      note: "Centro de visitantes del distrito art déco." },
    { id: "i-miamibeach", type: "info", name: "Centro de visitantes de Miami Beach", address: "530 17th Street", ll: [25.79204, -80.13396] },
    { id: "i-havana", type: "info", name: "Centro de visitantes de Little Havana", address: "1600 Southwest 8th Street", ll: [25.76554, -80.22065] },
    { id: "p-beach", type: "policia", name: "Policía de Miami Beach", address: "1100 Washington Avenue", ll: [25.78235, -80.13323] },
    { id: "p-miami", type: "policia", name: "Policía de Miami (central)", address: "400 Northwest 2nd Avenue", ll: [25.77815, -80.19838] },
    { id: "p-gables", type: "policia", name: "Policía de Coral Gables", address: "2151 Salzedo Street", ll: [25.75329, -80.26036] },
    { id: "p-kb", type: "policia", name: "Policía de Key Biscayne", address: "Key Biscayne", ll: [25.69098, -80.16499] },
    { id: "s-jackson", type: "salud", name: "Jackson Memorial Hospital", address: "1611 Northwest 12th Avenue", ll: [25.79179, -80.21199] },
    { id: "s-sinai", type: "salud", name: "Mount Sinai Medical Center", address: "4300 Alton Road", ll: [25.81348, -80.14186] },
    { id: "s-mercy", type: "salud", name: "Mercy Hospital", address: "3663 South Miami Avenue", ll: [25.74093, -80.21483] },
    { id: "s-doctors", type: "salud", name: "Doctors Hospital", address: "5000 University Drive", ll: [25.72438, -80.27401] },
    { id: "c-argentina", type: "consul", name: "Consulado General de Argentina", address: "1101 Brickell Avenue", ll: [25.76333, -80.19103] },
    { id: "c-brasil", type: "consul", name: "Consulado General de Brasil", address: "3150 Southwest 38th Avenue", ll: [25.73239, -80.25606] },
    { id: "c-chile", type: "consul", name: "Consulado General de Chile", address: "800 Brickell Avenue", ll: [25.76576, -80.19115] },
    { id: "c-colombia", type: "consul", name: "Consulado General de Colombia", address: "280 Aragon Avenue, Coral Gables", ll: [25.75018, -80.26027] },
    { id: "c-espana", type: "consul", name: "Consulado General de España", address: "2655 Le Jeune Road", ll: [25.74760, -80.26152] },
    { id: "c-italia", type: "consul", name: "Consulado General de Italia", address: "4000 Ponce de Leon Boulevard", ll: [25.73391, -80.25862] },
    { id: "c-mexico", type: "consul", name: "Consulado General de México", address: "2555 Ponce de Leon Boulevard, Coral Gables", ll: [25.74808, -80.25816] },
    { id: "c-paraguay", type: "consul", name: "Consulado General de Paraguay", address: "2655 Le Jeune Road", ll: [25.74761, -80.26131] },
    { id: "c-peru", type: "consul", name: "Consulado General del Perú", address: "1401 Ponce de Leon Boulevard", ll: [25.75882, -80.25872] },
    { id: "c-uruguay", type: "consul", name: "Consulado General de Uruguay", address: "2103 Coral Way", ll: [25.75086, -80.22840] },
    { id: "c-ecuador", type: "consul", name: "Consulado General de Ecuador", address: "117 Northwest 42nd Avenue", ll: [25.77290, -80.26346] },
    { id: "t-mia", type: "transporte", name: "Aeropuerto Internacional de Miami", address: "2100 Northwest 42nd Avenue", ll: [25.79333, -80.29056],
      note: "El tren MIA Mover lleva a la estación del Metrorail y de Tri-Rail." },
    { id: "t-government", type: "transporte", name: "Estación Government Center", address: "101 Northwest 1st Street", ll: [25.77600, -80.19600],
      note: "Une el Metrorail con el Metromover." },
    { id: "t-port", type: "transporte", name: "PortMiami", address: "Dodge Island", ll: [25.77417, -80.17111],
      note: "El puerto de los cruceros." }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Policía, ambulancia y bomberos, en inglés y con intérpretes en castellano.", href: "tel:911" },
    { icon: "🏙️", name: "Condado de Miami-Dade: 311", desc: "Información del condado (no es para emergencias).", href: "tel:311" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Miami" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Miami" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Kiosco (convenience store)", "convenience store"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundromat"], ["🚻", "Baño", "public restroom"]],
  barrios: {
  }
};
