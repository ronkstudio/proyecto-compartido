/* Zonas de Puerto Iguazú para el mapa (tarjeta #440): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITAL, CONSULADOS, TERMINAL E INFORMACIÓN: ubicaciones de OpenStreetMap del 23/12/2026 (nombres y calles tal como figuran ahí).
   En Puerto Iguazú hay un consulado de Brasil y uno de Paraguay; el resto de los países está en Buenos Aires y va en el canal de búsqueda. */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.iguazu = {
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
    { id: "i-centro", type: "info", name: "Centro de Informes", address: "Avenida Victoria Aguirre 337, Centro", ll: [-25.59788, -54.57624],
      note: "Oficina de información para viajeros, en el Centro." },
    { id: "i-ruta12", type: "info", name: "Informes Turísticos de la ruta", address: "Avenida Victoria Aguirre", ll: [-25.61098, -54.56210], far: true,
      note: "Punto de información en el camino al Parque Nacional." },
    { id: "p-comisaria1", type: "policia", name: "Comisaría Primera", address: "Avenida Victoria Aguirre, Centro", ll: [-25.59680, -54.57655],
      note: "Para denunciar un robo o una pérdida, en el Centro. Para una urgencia llamá al 911." },
    { id: "p-federal", type: "policia", name: "Policía Federal", address: "Avenida San Martín 25", ll: [-25.59490, -54.57136],
      note: "Delegación de la Policía Federal en la ciudad." },
    { id: "p-gendarmeria", type: "policia", name: "Gendarmería Nacional", address: "Avenida Victoria Aguirre", ll: [-25.60380, -54.57073],
      note: "Fuerza que controla la frontera y las rutas." },
    { id: "p-prefectura", type: "policia", name: "Prefectura Naval Argentina", address: "Puerto", ll: [-25.59350, -54.57894],
      note: "Controla el puerto y el cruce en balsa." },
    { id: "h-samic", type: "salud", name: "Hospital SAMIC Doctora Marta Schwartz", address: "Avenida Victoria Aguirre 142, Centro", ll: [-25.60118, -54.57369],
      note: "Hospital público con guardia. Para una ambulancia llamá al 107." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado en Puerto Iguazú", address: "Avenida Córdoba, Centro", ll: [-25.59728, -54.57036], aprox: true,
      note: "Trámites y ayuda consular de Brasil. Dirección según la ubicación en el mapa." },
    { id: "cons-py", type: "consul", name: "Paraguay · Consulado en Puerto Iguazú", address: "Bonpland, Centro", ll: [-25.59837, -54.57392], aprox: true,
      note: "Trámites y ayuda consular de Paraguay. Dirección según la ubicación en el mapa." },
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
    { id: "t-igr", type: "transporte", name: "Aeropuerto Cataratas del Iguazú (IGR)", address: "A unos 20 km del Centro", ll: [-25.73692, -54.47437], far: true,
      note: "El aeropuerto de la ciudad: hay bus público, minibuses y remises al Centro." },
    { id: "t-terminal", type: "transporte", name: "Terminal de Ómnibus", address: "Avenida Córdoba, Centro", ll: [-25.59846, -54.57105],
      note: "Buses de larga distancia, a Foz do Iguaçu y al Parque Nacional." },
    { id: "t-balsa", type: "transporte", name: "Balsa a Paraguay", address: "Puerto", ll: [-25.59184, -54.59604],
      note: "Cruza el río hacia Presidente Franco, en Paraguay. Llevá documento." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Puerto+Iguaz%C3%BA" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa. La mayoría está en Buenos Aires.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Puerto+Iguaz%C3%BA" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Kiosco o despensa", "Kiosco"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Comisaría"]],

  barrios: {
  }
};
