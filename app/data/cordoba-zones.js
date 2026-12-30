/* Zonas de Córdoba para el mapa (tarjeta #492): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITAL, AEROPUERTO E INFORMACIÓN: ubicaciones de OpenStreetMap del 30/12/2026 (nombres y calles tal como figuran ahí).
   Los consulados de Bolivia, Brasil, Chile, España, Francia y Perú figuran en OpenStreetMap con su ubicación en la ciudad; el resto de las embajadas está en Buenos Aires y va como punto lejano. */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.cordoba = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#2b7bb9" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales y clínicas", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuerto y terminales", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-turismo", type: "info", name: "Información Turística", address: "Centro", ll: [-31.41647, -64.18426],
      note: "Punto de información turística en el casco histórico, con mapas y consejos." },
    { id: "i-terminal", type: "info", name: "Información Turística en la terminal", address: "Terminal de Ómnibus", ll: [-31.42274, -64.17538],
      note: "Punto de información para quien llega en micro." },
    { id: "p-central", type: "policia", name: "Central de Policía de Córdoba", address: "Avenida Colón", ll: [-31.40815, -64.19984],
      note: "Para denunciar un robo o una pérdida. Para una urgencia llamá al 101 o al 911." },
    { id: "p-comisaria1", type: "policia", name: "Comisaría 1.ª", address: "Corrientes, centro", ll: [-31.42162, -64.17848],
      note: "Comisaría del centro de la ciudad." },
    { id: "h-clinicas", type: "salud", name: "Hospital Nacional de Clínicas", address: "Santa Rosa 1564", ll: [-31.40539, -64.20368],
      note: "Hospital universitario con guardia. Para una ambulancia llamá al 107." },
    { id: "h-urgencias", type: "salud", name: "Hospital de Urgencias", address: "Catamarca 441", ll: [-31.41285, -64.17605],
      note: "Hospital municipal de urgencias, en el centro." },
    { id: "h-rawson", type: "salud", name: "Hospital Rawson", address: "Bajada del Pucará 2025", ll: [-31.42905, -64.16895],
      note: "Hospital público de la ciudad." },
    { id: "h-sanroque", type: "salud", name: "Nuevo Hospital San Roque", address: "Bajada del Pucará 1900", ll: [-31.42830, -64.17009],
      note: "Hospital público de la ciudad." },
    { id: "h-misericordia", type: "salud", name: "Hospital Misericordia", address: "Belgrano 1502", ll: [-31.43300, -64.19688],
      note: "Hospital de la ciudad." },
    { id: "t-terminal", type: "transporte", name: "Terminal de Ómnibus de Córdoba", address: "Bulevar Perón, al este del centro", ll: [-31.42257, -64.17526],
      note: "De acá salen los micros de larga distancia. Tiene dos edificios unidos por un túnel." },
    { id: "t-mitre", type: "transporte", name: "Estación Mitre", address: "Bulevar Perón, cerca de la terminal", ll: [-31.42045, -64.17518],
      note: "Estación de trenes de larga distancia, cerca de la terminal de ómnibus." },
    { id: "t-aero", type: "transporte", name: "Aeropuerto Taravella (COR)", address: "A unos 10 km al norte del centro", ll: [-31.31, -64.20833], far: true,
      note: "Aeropuerto internacional: hay colectivo, taxis y remises al centro." },
    { id: "cons-bo", type: "consul", name: "Bolivia · Consulado en Córdoba", address: "Figueroa Cáceres 368", ll: [-31.41575, -64.20341],
      note: "Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General en Córdoba", address: "Avenida Ambrosio Olmos 615", ll: [-31.42977, -64.18700],
      note: "Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado en Córdoba", address: "Calle Buenos Aires, Nueva Córdoba", ll: [-31.43212, -64.18943],
      note: "Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-es", type: "consul", name: "España · Consulado General en Córdoba", address: "Boulevard Chacabuco 875", ll: [-31.42749, -64.18407],
      note: "Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-fr", type: "consul", name: "Francia · Consulado en Córdoba", address: "Ayacucho 46", ll: [-31.41652, -64.18681],
      note: "Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General en Córdoba", address: "Humberto Primo 680", ll: [-31.40676, -64.19081],
      note: "Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-co", type: "consul", name: "Colombia · Embajada en Buenos Aires", address: "Carlos Pellegrini 1363, 3.er piso, Retiro, Buenos Aires", ll: [-34.59198, -58.3814], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-it", type: "consul", name: "Italia · Consulado General en Buenos Aires", address: "Reconquista 572, Centro, Buenos Aires", ll: [-34.60129, -58.3727], far: true,
      note: "Está en Buenos Aires: se llega en avión. Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-mx", type: "consul", name: "México · Embajada en Buenos Aires", address: "Arcos 1650, Belgrano, Buenos Aires", ll: [-34.56492, -58.45051], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada en Buenos Aires", address: "Arenales 1392, Retiro, Buenos Aires", ll: [-34.59469, -58.38718], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada en Buenos Aires", address: "Av. Colombia 4300, Palermo, Buenos Aires", ll: [-34.57666, -58.41877], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+C%C3%B3rdoba+Argentina" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa. Algunos están en la ciudad y el resto en Buenos Aires.", href: "https://www.google.com/maps/search/?api=1&query=consulado+C%C3%B3rdoba+Argentina" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Kiosco o despensa", "Kiosco"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Comisaría"]],

  barrios: {
  }
};
