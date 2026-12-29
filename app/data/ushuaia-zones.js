/* Zonas de Ushuaia para el mapa (tarjeta #442): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITAL, AEROPUERTO E INFORMACIÓN: ubicaciones de OpenStreetMap del 29/12/2026 (nombres y calles tal como figuran ahí).
   Los consulados y embajadas están en Buenos Aires y van como puntos lejanos; el canal de búsqueda abre el mapa. */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.ushuaia = {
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
    { id: "i-oficina", type: "info", name: "Oficina de Turismo", address: "Avenida Maipú, frente al muelle, Centro", ll: [-54.80760, -68.30367],
      note: "Oficina de información para viajeros, con mapas y consejos sobre excursiones." },
    { id: "i-parque", type: "info", name: "Informes del Parque Nacional", address: "Entrada del Parque Nacional, Ruta 3", ll: [-54.83475, -68.44671], far: true,
      note: "Punto de información en la entrada del parque: preguntá por el estado de los senderos." },
    { id: "p-provincia", type: "policia", name: "Policía de la Provincia", address: "Gobernador Deloqui 492, Centro", ll: [-54.80573, -68.30520],
      note: "Para denunciar un robo o una pérdida, en el Centro. Para una urgencia llamá al 911." },
    { id: "p-federal", type: "policia", name: "Policía Federal Argentina", address: "Gobernador Deloqui 1101", ll: [-54.80763, -68.31405],
      note: "Delegación de la Policía Federal en la ciudad." },
    { id: "p-gendarmeria", type: "policia", name: "Gendarmería Nacional", address: "Patagonia 66", ll: [-54.80976, -68.31717],
      note: "Fuerza nacional de seguridad, cerca de la costa." },
    { id: "p-comisaria4", type: "policia", name: "Comisaría N° 4", address: "Los Ñires 2265, zona oeste", ll: [-54.83069, -68.35387], far: true,
      note: "Comisaría de la zona oeste de la ciudad." },
    { id: "h-regional", type: "salud", name: "Hospital Regional Ushuaia", address: "12 de Octubre 65", ll: [-54.81363, -68.32318],
      note: "Hospital público con guardia. Para una ambulancia llamá al 107." },
    { id: "h-sanjorge", type: "salud", name: "Sanatorio San Jorge", address: "Zona oeste, cerca del hospital", ll: [-54.81539, -68.32583], aprox: true,
      note: "Sanatorio privado. Dirección según la ubicación en el mapa." },
    { id: "cons-br", type: "consul", name: "Brasil · Embajada en Buenos Aires", address: "Cerrito 1350, Retiro, Buenos Aires", ll: [-34.59225, -58.38300], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado General en Buenos Aires", address: "Av. Pres. Roque Sáenz Peña 547, 2.º piso, Centro, Buenos Aires", ll: [-34.60741, -58.3743], far: true,
      note: "Está en Buenos Aires: se llega en avión. Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-es", type: "consul", name: "España · Consulado General en Buenos Aires", address: "Guido 1770, Recoleta, Buenos Aires", ll: [-34.59044, -58.38959], far: true,
      note: "Está en Buenos Aires: se llega en avión. Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-co", type: "consul", name: "Colombia · Embajada en Buenos Aires", address: "Carlos Pellegrini 1363, 3.er piso, Retiro, Buenos Aires", ll: [-34.59198, -58.3814], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-it", type: "consul", name: "Italia · Consulado General en Buenos Aires", address: "Reconquista 572, Centro, Buenos Aires", ll: [-34.60129, -58.3727], far: true,
      note: "Está en Buenos Aires: se llega en avión. Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-mx", type: "consul", name: "México · Embajada en Buenos Aires", address: "Arcos 1650, Belgrano, Buenos Aires", ll: [-34.56492, -58.45051], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General en Buenos Aires", address: "San Martín 128, Microcentro, Buenos Aires", ll: [-34.60643, -58.37384], far: true,
      note: "Está en Buenos Aires: se llega en avión. Pasaportes, documentos y ayuda a sus ciudadanos." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada en Buenos Aires", address: "Arenales 1392, Retiro, Buenos Aires", ll: [-34.59469, -58.38718], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada en Buenos Aires", address: "Av. Colombia 4300, Palermo, Buenos Aires", ll: [-34.57666, -58.41877], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "t-ush", type: "transporte", name: "Aeropuerto Malvinas Argentinas (USH)", address: "Península del aeropuerto, a pocos kilómetros del Centro", ll: [-54.84166, -68.29584], far: true,
      note: "El aeropuerto de la ciudad: hay taxis, remises y minibuses al Centro." },
    { id: "t-muelle", type: "transporte", name: "Muelle Turístico", address: "Avenida Maipú, Centro", ll: [-54.80792, -68.30213],
      note: "De acá salen las navegaciones por el Canal Beagle y los cruceros." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Ushuaia" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa. La mayoría está en Buenos Aires.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Ushuaia" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Kiosco o despensa", "Kiosco"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Comisaría"]],

  barrios: {
  }
};
