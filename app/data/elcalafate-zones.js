/* Zonas de El Calafate para el mapa (tarjeta #490): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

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
    { id: "i-secretaria", type: "info", name: "Secretaría de Turismo", address: "Avenida del Libertador, centro", ll: [-50.33918, -72.26827],
      note: "Oficina municipal de turismo con mapas y consejos. Desde acá sale el traslado gratuito al Glaciarium." },
    { id: "i-informes", type: "info", name: "Centro de Informes", address: "Avenida del Libertador, centro", ll: [-50.33885, -72.27071],
      note: "Punto de información para viajeros sobre la avenida principal." },
    { id: "i-reserva", type: "info", name: "Entrada a la Reserva Laguna Nimez", address: "Costanera", ll: [-50.32834, -72.26826],
      note: "Punto de información en el ingreso a la reserva natural." },
    { id: "i-humedal", type: "info", name: "Humedal Calafateño", address: "Costa del Lago Argentino", ll: [-50.33950, -72.28938],
      note: "Punto de información junto al humedal y la costa del lago." },
    { id: "p-comisaria", type: "policia", name: "Comisaría 1.ª Lago Argentino", address: "Avenida del Libertador 819", ll: [-50.33871, -72.25890],
      note: "Para denunciar un robo o una pérdida. Para una urgencia llamá al 101 o al 911." },
    { id: "p-gendarmeria", type: "policia", name: "Gendarmería Nacional", address: "Julio Argentino Roca", ll: [-50.34034, -72.27210],
      note: "Fuerza federal con oficina en el pueblo." },
    { id: "p-criminalistica", type: "policia", name: "División Criminalística", address: "Avenida del Libertador 3530", ll: [-50.33664, -72.30335], far: true,
      note: "Dependencia policial sobre la ruta al glaciar, hacia el oeste del pueblo." },
    { id: "h-cepernic", type: "salud", name: "Hospital Cepernic - Presidente Kirchner", address: "Avenida Jorge Newbery 453", ll: [-50.33405, -72.23884],
      note: "Hospital público con guardia. Para una ambulancia llamá al 107." },
    { id: "h-formenti", type: "salud", name: "CIC Formenti", address: "Julio Argentino Roca", ll: [-50.34033, -72.27016],
      note: "Centro de salud en el centro del pueblo." },
    { id: "h-cerro", type: "salud", name: "CIC Cerro Calafate", address: "Barrio Cerro Calafate", ll: [-50.35025, -72.25865],
      note: "Centro de salud en la zona sur del pueblo." },
    { id: "t-terminal", type: "transporte", name: "Terminal de Ómnibus de El Calafate", address: "Cerca de la avenida principal", ll: [-50.33737, -72.24537],
      note: "De acá salen los micros a El Chaltén, Puerto Natales y otras ciudades de la Patagonia." },
    { id: "t-aero", type: "transporte", name: "Aeropuerto Comandante Armando Tola (FTE)", address: "A unos 20 km al este del pueblo", ll: [-50.28084, -72.05131], far: true,
      note: "Aeropuerto internacional: hay remises y traslados al pueblo." },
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
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+El+Calafate" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa. La mayoría está en Buenos Aires.", href: "https://www.google.com/maps/search/?api=1&query=consulado+El+Calafate" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Kiosco o despensa", "Kiosco"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Comisaría"]],

  barrios: {
  }
};
