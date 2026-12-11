/* Zonas de Orlando para el mapa (tarjeta #405): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA, POLICÍA, HOSPITALES Y CONSULADOS: ubicaciones y direcciones de OpenStreetMap y Wikivoyage (11/12/2026).
   El consulado de México se ubicó con Nominatim. Los consulados que están en Miami figuran como lejanos.
   Confirmá la dirección en la web oficial de tu consulado antes de ir. Para emergencias, siempre el 911.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.orlando = {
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
    { id: "i-visitor", type: "info", name: "Orlando's Official Visitor Center", address: "8723 International Drive", ll: [28.43883, -81.47017] },
    { id: "i-downtown", type: "info", name: "Downtown Orlando Information Center", address: "201 South Orange Avenue", ll: [28.54009, -81.37814] },
    { id: "i-wpk", type: "info", name: "Winter Park Welcome Center", address: "Winter Park", ll: [28.59505, -81.35200] },
    { id: "p-centro", type: "policia", name: "Policía de Orlando (central)", address: "1250 West South Street", ll: [28.53765, -81.39648] },
    { id: "p-sur", type: "policia", name: "Policía de Orlando (Kirkman Road)", address: "6731 Kirkman Road", ll: [28.46409, -81.45706] },
    { id: "p-kissimmee", type: "policia", name: "Policía de Kissimmee", address: "Kissimmee", ll: [28.29241, -81.40846] },
    { id: "p-wpk", type: "policia", name: "Policía de Winter Park", address: "Winter Park", ll: [28.60075, -81.35446] },
    { id: "s-ormc", type: "salud", name: "Orlando Regional Medical Center", address: "52 West Underwood Street", ll: [28.52590, -81.37827] },
    { id: "s-advent", type: "salud", name: "AdventHealth Orlando", address: "601 East Rollins Street", ll: [28.57513, -81.37058] },
    { id: "s-phillips", type: "salud", name: "Orlando Health Dr. P. Phillips Hospital", address: "9400 Turkey Lake Road", ll: [28.42880, -81.47829] },
    { id: "s-celebration", type: "salud", name: "AdventHealth Celebration", address: "400 Celebration Place", ll: [28.32867, -81.54182] },
    { id: "c-colombia", type: "consul", name: "Consulado General de Colombia", address: "5850 T.G. Lee Boulevard", ll: [28.45830, -81.30572] },
    { id: "c-mexico", type: "consul", name: "Consulado General de México", address: "2550 Technology Drive", ll: [28.55508, -81.41186] },
    { id: "c-argentina", type: "consul", name: "Consulado General de Argentina", address: "1101 Brickell Avenue", ll: [25.76333, -80.19103], far: true, note: "Trámites y ayuda consular." },
    { id: "c-brasil", type: "consul", name: "Consulado General de Brasil", address: "3150 Southwest 38th Avenue", ll: [25.73239, -80.25606], far: true, note: "Trámites y ayuda consular." },
    { id: "c-chile", type: "consul", name: "Consulado General de Chile", address: "800 Brickell Avenue", ll: [25.76576, -80.19115], far: true, note: "Trámites y ayuda consular." },
    { id: "c-espana", type: "consul", name: "Consulado General de España", address: "2655 Le Jeune Road", ll: [25.74760, -80.26152], far: true, note: "Trámites y ayuda consular." },
    { id: "c-italia", type: "consul", name: "Consulado General de Italia", address: "4000 Ponce de Leon Boulevard", ll: [25.73391, -80.25862], far: true, note: "Trámites y ayuda consular." },
    { id: "c-paraguay", type: "consul", name: "Consulado General de Paraguay", address: "2655 Le Jeune Road", ll: [25.74761, -80.26131], far: true, note: "Trámites y ayuda consular." },
    { id: "c-peru", type: "consul", name: "Consulado General del Perú", address: "1401 Ponce de Leon Boulevard", ll: [25.75882, -80.25872], far: true, note: "Trámites y ayuda consular." },
    { id: "c-uruguay", type: "consul", name: "Consulado General de Uruguay", address: "2103 Coral Way", ll: [25.75086, -80.22840], far: true, note: "Trámites y ayuda consular." },
    { id: "c-ecuador", type: "consul", name: "Consulado General de Ecuador", address: "117 Northwest 42nd Avenue", ll: [25.77290, -80.26346], far: true, note: "Trámites y ayuda consular." },
    { id: "t-mco", type: "transporte", name: "Aeropuerto Internacional de Orlando", address: "1 Jeff Fuqua Boulevard", ll: [28.43143, -81.30590] },
    { id: "t-sfb", type: "transporte", name: "Aeropuerto de Orlando Sanford", address: "Sanford", ll: [28.77542, -81.24353], far: true },
    { id: "t-church", type: "transporte", name: "Estación Church Street (SunRail)", address: "West Church Street", ll: [28.53990, -81.38060] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Policía, ambulancia y bomberos, en inglés y con intérpretes en castellano.", href: "tel:911" },
    { icon: "🛣️", name: "Tránsito de Florida: 511", desc: "Estado de las rutas (no es para emergencias).", href: "tel:511" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Orlando" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Orlando" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Kiosco (convenience store)", "convenience store"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundromat"], ["🚻", "Baño", "public restroom"]],
  barrios: {
  }
};
