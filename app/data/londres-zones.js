/* Zonas de Londres para el mapa (tarjeta #246): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   INFORMACIÓN TURÍSTICA: los centros oficiales que figuran en OpenStreetMap (tourism=information, 25/11/2026).
   POLICÍA: comisarías de la Policía Metropolitana y de la Policía de la City en OpenStreetMap (amenity=police, 25/11/2026).
   Para emergencias, siempre el 999.
   HOSPITALES: hospitales con guardia (A&E) en OpenStreetMap del 25/11/2026 (amenity=hospital, emergency=yes).
   CONSULADOS: direcciones de la lista oficial de embajadas del gobierno británico (London Diplomatic List, gov.uk, noviembre de 2026);
   la ubicación sale de OpenStreetMap (office=diplomatic) o de la dirección. En OpenStreetMap, Brasil y Perú todavía figuran en sus
   direcciones viejas: se usó la de la lista oficial (ubicación aproximada).

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.londres = {
  guide: {},
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con guardia 24 h", icon: "🏥", color: "#e03131" },
    consul: { name: "Embajadas y consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuerto y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "info-city", type: "info", name: "City of London Information Centre", address: "St Paul's Churchyard", ll: [51.51316, -0.09889],
      note: "El centro de información turística oficial de la City, frente a la Catedral de San Pablo." },
    { id: "info-greenwich", type: "info", name: "Centro de visitantes de Greenwich", address: "King William Walk, Greenwich", ll: [51.48283, -0.00861],
      note: "En el Old Royal Naval College: información sobre Greenwich y sus museos." },
    { id: "p-charing", type: "policia", name: "Charing Cross Police Station", address: "Agar Street", ll: [51.50978, -0.12523],
      note: "En el centro, cerca de Trafalgar Square. Para emergencias, llamá al 999." },
    { id: "p-bishopsgate", type: "policia", name: "Bishopsgate Police Station", address: "182 Bishopsgate", ll: [51.51751, -0.07952],
      note: "De la Policía de la City, cerca de Liverpool Street." },
    { id: "p-kentish", type: "policia", name: "Kentish Town Police Station", address: "10-12A Holmes Road", ll: [51.54971, -0.14198],
      note: "Para Camden y el norte." },
    { id: "p-brixton", type: "policia", name: "Brixton Police Station", address: "Canterbury Crescent", ll: [51.46477, -0.11308],
      note: "Para el sur de Londres." },
    { id: "h-st-thomas", type: "salud", name: "St Thomas' Hospital", address: "Westminster Bridge Road", ll: [51.49906, -0.11870],
      note: "Hospital público con guardia (A&E) las 24 horas, frente al Parlamento." },
    { id: "h-uch", type: "salud", name: "University College Hospital", address: "235 Euston Road", ll: [51.52490, -0.13650],
      note: "Hospital público con guardia las 24 horas, cerca de Euston y King's Cross." },
    { id: "h-st-marys", type: "salud", name: "St Mary's Hospital", address: "Praed Street, Paddington", ll: [51.51743, -0.17432],
      note: "Hospital público con guardia las 24 horas, junto a la estación de Paddington." },
    { id: "h-chelsea", type: "salud", name: "Chelsea and Westminster Hospital", address: "369 Fulham Road", ll: [51.48431, -0.18134],
      note: "Hospital público con guardia las 24 horas, en Chelsea." },
    { id: "h-royal-london", type: "salud", name: "Royal London Hospital", address: "Whitechapel Road", ll: [51.51752, -0.05987],
      note: "Hospital público con guardia las 24 horas, en el East End." },
    /* Consulados: London Diplomatic List (gov.uk, noviembre de 2026). */
    { id: "cons-ar", type: "consul", name: "Argentina · Consulado General", address: "27 Three Kings Yard, Mayfair", ll: [51.51212, -0.14860],
      note: "Pasaportes, trámites y ayuda si te roban los documentos." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General", address: "1-45 Durham Street, Vauxhall", ll: [51.48585, -0.11893], aprox: true,
      note: "Dirección de la lista oficial de embajadas; la ubicación en el mapa es aproximada." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado General", address: "37-41 Old Queen Street", ll: [51.50069, -0.13139],
      note: "En el mismo edificio que la embajada." },
    { id: "cons-co", type: "consul", name: "Colombia · Consulado General", address: "35 Portland Place", ll: [51.52019, -0.14534],
      note: "Trámites y ayuda consular." },
    { id: "cons-es", type: "consul", name: "España · Consulado General", address: "20 Draycott Place, Chelsea", ll: [51.49227, -0.16152],
      note: "Trámites y ayuda consular." },
    { id: "cons-it", type: "consul", name: "Italia · Sección consular", address: "Harp House, 83-86 Farringdon Street", ll: [51.51519, -0.10489],
      note: "Trámites y ayuda consular." },
    { id: "cons-mx", type: "consul", name: "México · Embajada (sección consular)", address: "16 St George Street, Mayfair", ll: [51.51304, -0.14370],
      note: "Trámites y ayuda consular." },
    { id: "cons-pe", type: "consul", name: "Perú · Embajada", address: "15 Buckingham Gate", ll: [51.49978, -0.14057], aprox: true,
      note: "Dirección de la lista oficial de embajadas; la ubicación en el mapa es aproximada." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada", address: "150 Brompton Road", ll: [51.49847, -0.16646],
      note: "Trámites y ayuda consular, en la misma embajada." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada", address: "33 Nine Elms Lane", ll: [51.48258, -0.13223],
      note: "Atención a ciudadanos con turno." },
    { id: "t-lhr", type: "transporte", name: "Aeropuerto de Heathrow (LHR)", address: "Heathrow", ll: [51.46774, -0.45878], far: true,
      note: "El aeropuerto principal: Elizabeth line, línea Piccadilly y Heathrow Express al centro." },
    { id: "t-kx", type: "transporte", name: "Estaciones de King's Cross y St Pancras", address: "Euston Road", ll: [51.53207, -0.12361],
      note: "Trenes al norte y, en St Pancras, el Eurostar a París y Bruselas. Seis líneas de metro." },
    { id: "t-pad", type: "transporte", name: "Estación de Paddington", address: "Praed Street", ll: [51.51710, -0.17732],
      note: "Heathrow Express, Elizabeth line y trenes al oeste (Oxford, Bath, Windsor)." },
    { id: "t-vic", type: "transporte", name: "Estación Victoria", address: "Terminus Place", ll: [51.49505, -0.14485],
      note: "Gatwick Express, trenes al sur y la terminal de micros de larga distancia cerca." },
    { id: "t-wat", type: "transporte", name: "Estación de Waterloo", address: "Waterloo Road", ll: [51.50196, -0.11319],
      note: "La estación más grande del país: trenes al sudoeste, a Hampton Court y a Windsor." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+London" },
    { icon: "🩺", name: "NHS 111", desc: "Línea de salud: 111. Te dicen a dónde ir si no es una emergencia.", href: "https://111.nhs.uk/" },
    { icon: "👮", name: "Denunciar un robo", desc: "Denuncias online a la Policía Metropolitana, para lo que no es urgente.", href: "https://www.met.police.uk/ro/report/" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas y consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+London" }
  ],
  nearby: [["💊", "Farmacia", "Pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén", "Corner shop"], ["🛒", "Supermercado", "Supermarket"], ["🧺", "Lavandería", "Launderette"], ["🧳", "Guardaequipaje", "Luggage storage"], ["☕", "Café", "Café"], ["🚻", "Baño público", "Public toilet"]],

  barrios: {}
};
