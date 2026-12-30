/* Zonas de Salta para el mapa (tarjeta #484): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITAL, AEROPUERTO E INFORMACIÓN: ubicaciones de OpenStreetMap del 30/12/2026 (nombres y calles tal como figuran ahí).
   Los consulados y embajadas están en Buenos Aires y van como puntos lejanos; el canal de búsqueda abre el mapa. */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.elcalafate = {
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
    { id: "i-oficina", type: "info", name: "Oficina de Turismo", address: "Caseros 711, Centro histórico", ll: [-24.78973, -65.41272],
      note: "Oficina de información para viajeros, con mapas y consejos sobre excursiones." },
    { id: "i-plaza", type: "info", name: "Información turística de la plaza", address: "Plaza 9 de Julio, Centro histórico", ll: [-24.79095, -65.40969],
      note: "Punto de información para viajeros cerca de la plaza principal." },
    { id: "i-cerro", type: "info", name: "Informes del cerro San Bernardo", address: "Cerro San Bernardo", ll: [-24.78915, -65.39228],
      note: "Punto de información en el cerro: mapas y consejos para subir." },
    { id: "p-primera", type: "policia", name: "Comisaría Primera", address: "Güemes 295, Centro", ll: [-24.78668, -65.40843],
      note: "Para denunciar un robo o una pérdida, en el centro. Para una urgencia llamá al 911." },
    { id: "p-cuarta", type: "policia", name: "Comisaría 4.ª", address: "Pompilio Guzmán, zona sur", ll: [-24.81685, -65.37798], far: true,
      note: "Comisaría de la zona sur de la ciudad." },
    { id: "p-cinco", type: "policia", name: "Comisaría 5.ª", address: "Rivadavia, zona oeste", ll: [-24.78103, -65.42729],
      note: "Comisaría de la zona oeste de la ciudad." },
    { id: "p-cerro", type: "policia", name: "Policía del cerro San Bernardo", address: "Cerro San Bernardo", ll: [-24.79332, -65.39853],
      note: "Puesto policial al pie del cerro." },
    { id: "h-milagro", type: "salud", name: "Hospital Señor del Milagro", address: "Av. Sarmiento 557", ll: [-24.78268, -65.41611],
      note: "Hospital público con guardia. Para una ambulancia llamá al 107." },
    { id: "h-santaclara", type: "salud", name: "Clínica Santa Clara de Asís", address: "Centro", ll: [-24.79185, -65.41595],
      note: "Clínica privada cerca del centro." },
    { id: "h-merced", type: "salud", name: "Clínica de la Merced", address: "Centro", ll: [-24.79086, -65.41337],
      note: "Clínica privada en el centro." },
    { id: "h-pediatrica", type: "salud", name: "Emergencia Pediátrica", address: "Álvarez de Arenales 1033", ll: [-24.7714, -65.41559],
      note: "Atención de emergencias para chicos." },
    { id: "cons-it-elcalafate", type: "consul", name: "Italia · Viceconsulado en Salta", address: "Santiago del Estero, Centro", ll: [-24.78522, -65.40879],
      note: "Trámites y ayuda consular." },
    { id: "cons-de-elcalafate", type: "consul", name: "Alemania · Cónsul honorario en Salta", address: "Rivadavia 828", ll: [-24.78216, -65.41348],
      note: "Trámites y ayuda consular." },
    { id: "t-terminal", type: "transporte", name: "Terminal de Ómnibus de Salta", address: "Junto al parque San Martín", ll: [-24.79545, -65.39861],
      note: "De acá salen los buses a Cafayate, Cachi, Jujuy y otras ciudades." },
    { id: "t-aero", type: "transporte", name: "Aeropuerto Martín Miguel de Güemes (SLA)", address: "A unos 5 km al sur del centro", ll: [-24.85990, -65.48000], far: true,
      note: "El aeropuerto de la ciudad: hay taxis y remises al centro." },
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
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Salta" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa. La mayoría está en Buenos Aires.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Salta" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Kiosco o despensa", "Kiosco"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Comisaría"]],

  barrios: {
  }
};
