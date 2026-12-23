/* Zonas de Bariloche para el mapa (tarjeta #428): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, CLÍNICAS, CONSULADOS E INFORMACIÓN: ubicaciones de OpenStreetMap del 23/12/2026 (nombres y calles tal como figuran ahí).
   En Bariloche hay pocos consulados: el de Chile, y honorarios de Alemania, Francia y España. El resto está en Buenos Aires y va en el canal de búsqueda.
   Pendiente: terminal de buses (sin fuente leída todavía). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.bariloche = {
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
    { id: "i-regional", type: "info", name: "Información Turística Regional", address: "Centro", ll: [-41.13249, -71.30073],
      note: "Oficina de información para viajeros, en el Centro." },
    { id: "i-secretaria", type: "info", name: "Secretaría de Turismo", address: "Libertad 56, Centro", ll: [-41.13377, -71.31066],
      note: "La oficina de turismo de la municipalidad, a pasos del Centro Cívico." },
    { id: "p-unidad3", type: "policia", name: "Policía de Río Negro · Unidad Regional III", address: "Libertad 59, Centro", ll: [-41.13338, -71.31091],
      note: "Para denunciar un robo o una pérdida, en el Centro." },
    { id: "p-comisaria28", type: "policia", name: "Comisaría 28", address: "La Paz 800", ll: [-41.15304, -71.30201],
      note: "Comisaría de barrio, al sur del Centro." },
    { id: "p-comisaria42", type: "policia", name: "Comisaría 42", address: "Zona sur de la ciudad", ll: [-41.17058, -71.33687], far: true,
      note: "Comisaría de barrio, lejos del Centro." },
    { id: "p-prefectura", type: "policia", name: "Prefectura Naval Argentina", address: "12 de Octubre 16, costanera", ll: [-41.13245, -71.30857],
      note: "Fuerza que controla el lago: sirve ante problemas con embarcaciones o en la costa." },
    { id: "p-federal", type: "policia", name: "Policía Federal", address: "General Antonio Tiscornia", ll: [-41.13758, -71.31021],
      note: "Oficina de la Policía Federal en el Centro." },
    { id: "h-zonal", type: "salud", name: "Hospital Zonal Dr. Ramón Carrillo", address: "Avenida Perito Moreno 601", ll: [-41.13622, -71.3001],
      note: "El hospital público de Bariloche." },
    { id: "h-privado", type: "salud", name: "Hospital Privado Regional", address: "24 de Septiembre, Centro", ll: [-41.13735, -71.31196],
      note: "Hospital privado en el Centro. Pedí el seguro de viaje antes de que te atiendan." },
    { id: "h-sanatorio", type: "salud", name: "Sanatorio San Carlos", address: "Avenida Exequiel Bustillo 1000", ll: [-41.13247, -71.32071],
      note: "Clínica privada sobre la avenida Bustillo, cerca del Centro." },
    { id: "h-sanfernando", type: "salud", name: "Clínica San Fernando", address: "20 de Febrero, Centro", ll: [-41.1383, -71.31252],
      note: "Clínica privada en el Centro." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado General", address: "España 275, Centro", ll: [-41.13343, -71.31305],
      note: "Trámites y ayuda consular." },
    { id: "cons-de", type: "consul", name: "Alemania · Consulado Honorario", address: "Emilio B. Morales 460, Centro", ll: [-41.13632, -71.30998],
      note: "Consulado honorario: ayuda consular limitada." },
    { id: "cons-fr", type: "consul", name: "Francia · Consulado Honorario", address: "Santa Fe 1302", ll: [-41.13071, -71.29007],
      note: "Consulado honorario: ayuda consular limitada." },
    { id: "cons-es", type: "consul", name: "España · Viceconsulado Honorario", address: "Sargento Andrés Rolando 218", ll: [-41.13463, -71.30532],
      note: "Viceconsulado honorario: ayuda consular limitada." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General en Buenos Aires", address: "Carlos Pellegrini 1363, 5.º piso, Retiro, Buenos Aires", ll: [-34.59198, -58.3814], far: true,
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
    { id: "t-brc", type: "transporte", name: "Aeropuerto Internacional de Bariloche (BRC)", address: "A unos 13 km del Centro", ll: [-41.15256, -71.15456], far: true,
      note: "El aeropuerto de la ciudad: de ahí salen el colectivo 72 y los minibuses al Centro." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Bariloche" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa. La mayoría está en Buenos Aires.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Bariloche" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Kiosco", "Kiosco"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Comisaría"]],

  barrios: {
  }
};
