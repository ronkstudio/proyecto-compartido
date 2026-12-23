/* Zonas de Mendoza para el mapa (tarjeta #433): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITALES, CONSULADOS E INFORMACIÓN: ubicaciones de OpenStreetMap del 23/12/2026 (nombres y calles tal como figuran ahí).
   En Mendoza hay varios consulados; los países que no tienen sede acá van con la embajada en Buenos Aires. */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.mendoza = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#7b2d5e" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales y clínicas", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuerto y terminales", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-centro", type: "info", name: "Información Turística", address: "Centro", ll: [-32.89066, -68.83925],
      note: "Oficina de información para viajeros, en el Centro." },
    { id: "i-terminal", type: "info", name: "Centro de Información Turística", address: "Terminal de Ómnibus", ll: [-32.89428, -68.82997],
      note: "Información para viajeros, cerca de la terminal de buses." },
    { id: "p-turista", type: "policia", name: "Unidad Policial de Asistencia al Turista", address: "Centro", ll: [-32.89025, -68.83914],
      note: "Para denunciar un robo o pedir ayuda siendo turista." },
    { id: "p-comisaria1", type: "policia", name: "Comisaría 1", address: "Avenida Bartolomé Mitre 1541", ll: [-32.88499, -68.84309],
      note: "Comisaría del Centro, para hacer una denuncia." },
    { id: "p-comisaria3", type: "policia", name: "Comisaría 3", address: "Rioja 1252", ll: [-32.88925, -68.83565],
      note: "Comisaría cercana al Centro." },
    { id: "p-federal", type: "policia", name: "Policía Federal Argentina · Delegación Mendoza", address: "Perú 1049", ll: [-32.88959, -68.84835],
      note: "Delegación de la Policía Federal, en el Centro." },
    { id: "h-lagomaggiore", type: "salud", name: "Hospital Luis C. Lagomaggiore", address: "Timoteo Gordillo", ll: [-32.87224, -68.86485],
      note: "Hospital público de la ciudad." },
    { id: "h-italiano", type: "salud", name: "Hospital Italiano", address: "Acceso Este Lateral Norte 1070", ll: [-32.89628, -68.82152],
      note: "Hospital con guardia. Pedí el seguro de viaje antes de que te atiendan." },
    { id: "h-clinica-cuyo", type: "salud", name: "Clínica de Cuyo", address: "José Vicente Zapata 63", ll: [-32.89535, -68.83991],
      note: "Clínica privada cerca del Centro." },
    { id: "h-fleming", type: "salud", name: "Hospital Pediátrico Alexander Fleming", address: "Avenida Colón 485", ll: [-32.8935, -68.84652],
      note: "Hospital de niños, en el Centro." },
    { id: "h-notti", type: "salud", name: "Hospital Pediátrico Doctor Humberto Notti", address: "Bandera de los Andes 2603", ll: [-32.89818, -68.80441],
      note: "Hospital público de niños." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado", address: "Manuel Belgrano 1080", ll: [-32.88931, -68.85012],
      note: "Trámites y ayuda consular." },
    { id: "cons-es", type: "consul", name: "España · Consulado General", address: "Agustín Álvarez 455", ll: [-32.88637, -68.85608],
      note: "Trámites y ayuda consular." },
    { id: "cons-it", type: "consul", name: "Italia · Consulado", address: "Mariano Necochea 712", ll: [-32.88589, -68.84767],
      note: "Trámites y ayuda consular." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Consulado", address: "Ituzaingó 1422", ll: [-32.88719, -68.83012],
      note: "Trámites y ayuda consular." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General", address: "Bernardino Rivadavia 628", ll: [-32.89033, -68.84783],
      note: "Trámites y ayuda consular." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General", address: "Huarpes 629", ll: [-32.89221, -68.86022],
      note: "Trámites y ayuda consular." },
    { id: "cons-bo", type: "consul", name: "Bolivia · Consulado", address: "Juan y Mateo Clark 404", ll: [-32.89524, -68.85763],
      note: "Trámites y ayuda consular." },
    { id: "cons-de", type: "consul", name: "Alemania · Consulado Honorario", address: "Perú 1188", ll: [-32.88796, -68.84813],
      note: "Consulado honorario: ayuda consular limitada." },
    { id: "cons-co", type: "consul", name: "Colombia · Embajada en Buenos Aires", address: "Carlos Pellegrini 1363, 3.er piso, Retiro, Buenos Aires", ll: [-34.59198, -58.3814], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-mx", type: "consul", name: "México · Embajada en Buenos Aires", address: "Arcos 1650, Belgrano, Buenos Aires", ll: [-34.56492, -58.45051], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada en Buenos Aires", address: "Av. Colombia 4300, Palermo, Buenos Aires", ll: [-34.57666, -58.41877], far: true,
      note: "Está en Buenos Aires: se llega en avión. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "t-mdz", type: "transporte", name: "Aeropuerto Internacional El Plumerillo (MDZ)", address: "A unos 11 km del Centro", ll: [-32.83113, -68.79466], far: true,
      note: "El aeropuerto de la ciudad: de ahí salen remises, taxis y colectivos al Centro." },
    { id: "t-terminal", type: "transporte", name: "Terminal de Ómnibus de Mendoza", address: "Acceso Este y Costanera, Guaymallén", ll: [-32.89492, -68.83039],
      note: "Terminal de buses de larga distancia, a unos 2 km del Centro." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Mendoza" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Mendoza" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Kiosco", "Kiosco"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Comisaría"]],

  barrios: {
  }
};
