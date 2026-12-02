/* Zonas de Nueva York para el mapa (tarjeta #272): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA: oficinas de información de OpenStreetMap (tourism=information, 2/12/2026).
   POLICÍA: comisarías (precincts) de las zonas más visitadas, de OpenStreetMap (amenity=police, 2/12/2026). Para emergencias, siempre el 911.
   HOSPITALES: hospitales con guardia (emergency=yes) de OpenStreetMap del 2/12/2026.
   CONSULADOS: consulados generales con su dirección y ubicación de OpenStreetMap (office=diplomatic, 2/12/2026). Chile, Colombia y
   Uruguay no figuran en el mapa: van como búsqueda en "Canales". Confirmá la dirección en la web oficial de tu consulado antes de ir.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.nuevayork = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Ayuda al turista", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con guardia", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-lincoln", type: "info", name: "David Rubenstein Atrium (Lincoln Center)", address: "1887 Broadway", ll: [40.77109, -73.98257],
      note: "Centro de visitantes del Lincoln Center, con información y entradas con descuento." },
    { id: "i-dairy", type: "info", name: "Centro de visitantes The Dairy (Central Park)", address: "Central Park, a la altura de la calle 65", ll: [40.76911, -73.97370],
      note: "Mapas y ayuda para recorrer Central Park." },
    { id: "i-roosevelt", type: "info", name: "Kiosco de visitantes de Roosevelt Island", address: "Roosevelt Island, junto al teleférico", ll: [40.75764, -73.95470],
      note: "Información de la isla, a la salida del teleférico." },
    { id: "p-times", type: "policia", name: "Policía de Times Square", address: "1479 Broadway", ll: [40.75651, -73.98638],
      note: "Puesto de la policía en el medio de Times Square." },
    { id: "p-midtown-norte", type: "policia", name: "Comisaría Midtown North", address: "306 West 54th Street", ll: [40.76483, -73.98518] },
    { id: "p-midtown-sur", type: "policia", name: "Comisaría Midtown South", address: "West 35th Street", ll: [40.75389, -73.99494] },
    { id: "p-17", type: "policia", name: "Comisaría 17", address: "167 East 51st Street", ll: [40.75676, -73.97079] },
    { id: "p-central-park", type: "policia", name: "Comisaría de Central Park", address: "86th Street Transverse", ll: [40.78314, -73.96420] },
    { id: "p-1", type: "policia", name: "Comisaría 1 (Bajo Manhattan)", address: "Ericsson Place", ll: [40.72035, -74.00704] },
    { id: "p-6", type: "policia", name: "Comisaría 6 (Greenwich Village)", address: "West 10th Street", ll: [40.73404, -74.00545] },
    { id: "p-9", type: "policia", name: "Comisaría 9 (East Village)", address: "321 East 5th Street", ll: [40.72654, -73.98783] },
    { id: "p-20", type: "policia", name: "Comisaría 20 (Upper West Side)", address: "120 West 82nd Street", ll: [40.78408, -73.97508] },
    { id: "s-bellevue", type: "salud", name: "NYC Health + Hospitals/Bellevue", address: "462 1st Avenue", ll: [40.73897, -73.97522],
      note: "Hospital público con guardia." },
    { id: "s-nyu", type: "salud", name: "NYU Langone Health - Tisch Hospital", address: "550 1st Avenue", ll: [40.74203, -73.97368] },
    { id: "s-lower", type: "salud", name: "NewYork-Presbyterian Lower Manhattan Hospital", address: "170 William Street", ll: [40.71031, -74.00497] },
    { id: "s-west", type: "salud", name: "Mount Sinai West", address: "1000 10th Avenue", ll: [40.76973, -73.98696] },
    { id: "s-cornell", type: "salud", name: "NewYork-Presbyterian / Weill Cornell", address: "525 East 68th Street", ll: [40.76473, -73.95394] },
    { id: "s-lenox", type: "salud", name: "Lenox Hill Hospital", address: "100 East 77th Street", ll: [40.77364, -73.96086] },
    { id: "s-sinai", type: "salud", name: "The Mount Sinai Hospital", address: "1 Gustave L. Levy Place", ll: [40.78974, -73.95305] },
    { id: "s-harlem", type: "salud", name: "NYC Health + Hospitals/Harlem", address: "506 Lenox Avenue", ll: [40.81440, -73.93882],
      note: "Hospital público con guardia." },
    { id: "c-argentina", type: "consul", name: "Consulado General de Argentina", address: "12 West 56th Street", ll: [40.76252, -73.97553] },
    { id: "c-brasil", type: "consul", name: "Consulado General de Brasil", address: "225 East 41st Street", ll: [40.74958, -73.97350] },
    { id: "c-espana", type: "consul", name: "Consulado General de España", address: "150 East 58th Street", ll: [40.76102, -73.96766] },
    { id: "c-italia", type: "consul", name: "Consulado General de Italia", address: "690 Park Avenue", ll: [40.76912, -73.96559] },
    { id: "c-mexico", type: "consul", name: "Consulado General de México", address: "27 East 39th Street", ll: [40.75077, -73.97989] },
    { id: "c-peru", type: "consul", name: "Consulado General del Perú", address: "241 East 49th Street", ll: [40.75472, -73.96958] },
    { id: "t-grand-central", type: "transporte", name: "Grand Central Terminal", address: "89 East 42nd Street", ll: [40.75273, -73.97723],
      note: "Trenes de Metro-North hacia el valle del Hudson y subte 4, 5, 6, 7 y S." },
    { id: "t-penn", type: "transporte", name: "Penn Station", address: "Octava Avenida y calle 33", ll: [40.75058, -73.99358],
      note: "Trenes LIRR, NJ Transit y Amtrak (a Newark, Filadelfia y Long Island)." },
    { id: "t-port-authority", type: "transporte", name: "Terminal de micros Port Authority", address: "625 Eighth Avenue", ll: [40.75685, -73.99087],
      note: "Micros de larga distancia y a Nueva Jersey." },
    { id: "t-whitehall", type: "transporte", name: "Terminal del ferry de Staten Island (Whitehall)", address: "4 South Street", ll: [40.70145, -74.01303],
      note: "El ferry gratis a Staten Island." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Policía, ambulancia y bomberos, en inglés y con intérpretes en castellano.", href: "tel:911" },
    { icon: "🏙️", name: "Ciudad de Nueva York: 311", desc: "Información y reclamos de la ciudad (no es para emergencias).", href: "tel:311" },
    { icon: "🇨🇱", name: "Consulado General de Chile", desc: "Buscalo en el mapa y confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=Consulate+General+of+Chile+New+York" },
    { icon: "🇨🇴", name: "Consulado General de Colombia", desc: "Buscalo en el mapa y confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=Consulate+General+of+Colombia+New+York" },
    { icon: "🇺🇾", name: "Consulado General de Uruguay", desc: "Buscalo en el mapa y confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=Consulate+General+of+Uruguay+New+York" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+New+York" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+New+York" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Bodega o deli", "bodega deli"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundromat"], ["🚻", "Baño", "public restroom"]],

  barrios: {
  }
};
