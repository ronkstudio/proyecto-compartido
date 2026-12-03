/* Zonas de Dubái para el mapa (tarjeta #278): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES: ubicación tomada de Wikipedia (2/12/2026). Antes de ir, llamá al 998 (ambulancia) o consultá por teléfono si atienden urgencias.
   TRANSPORTE: coordenadas de Wikipedia (2/12/2026).
   AYUDA AL TURISTA Y POLICÍA: OpenStreetMap (2/12/2026).
   CONSULADOS: webs oficiales y lista del cuerpo diplomático de Emiratos (3/12/2026; detalle en docs/fuentes-dubai.md). La ubicación es
   aproximada (calle o barrio de OpenStreetMap).

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.dubai = {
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
    { id: "i-turismo", type: "info", name: "Dubai Tourism (oficina de turismo)", address: "Deira", ll: [25.25132, 55.34499],
      note: "Oficina del organismo de turismo de Dubái; confirmá antes de ir si atiende al público." },
    { id: "p-muraqqabat", type: "policia", name: "Comisaría de Al Muraqqabat", address: "Deira", ll: [25.26968, 55.32948] },
    { id: "p-naif", type: "policia", name: "Comisaría de Naif", address: "Deira", ll: [25.27243, 55.30539] },
    { id: "p-burdubai", type: "policia", name: "Comisaría de Bur Dubai", address: "Bur Dubai", ll: [25.23144, 55.28969] },
    { id: "p-barsha", type: "policia", name: "Comisaría de Al Barsha", address: "Al Barsha", ll: [25.07776, 55.21373] },
    { id: "s-rashid", type: "salud", name: "Hospital Rashid", address: "Dubái", ll: [25.25000, 55.31667],
      note: "Hospital público. Llamá al 998 para una urgencia." },
    { id: "s-dubai", type: "salud", name: "Hospital de Dubái", address: "Dubái", ll: [25.28417, 55.32167] },
    { id: "s-latifa", type: "salud", name: "Hospital Latifa", address: "Dubái", ll: [25.21667, 55.31667] },
    { id: "c-it", type: "consul", name: "Consulado General de Italia", address: "World Trade Centre, Sheikh Rashid Tower, piso 17", ll: [25.22762, 55.28879], aprox: true,
      note: "Trámites y ayuda consular." },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina (en Abu Dabi)", address: "Aminah bint Wahab Street, Villa 238, Al Karamah, Abu Dabi", ll: [24.46210, 54.36803], aprox: true, far: true,
      note: "La embajada está en Abu Dabi, a más de una hora de Dubái." },
    { id: "c-br", type: "consul", name: "Embajada de Brasil (en Abu Dabi)", address: "Al Quffal Street, Al Bateen, Abu Dabi", ll: [24.45621, 54.33511], aprox: true, far: true,
      note: "La embajada está en Abu Dabi, a más de una hora de Dubái." },
    { id: "c-cl", type: "consul", name: "Embajada de Chile (en Abu Dabi)", address: "44 Um Isheesh Street, Al Mushrif, Abu Dabi", ll: [24.43308, 54.40843], aprox: true, far: true,
      note: "La embajada está en Abu Dabi, a más de una hora de Dubái." },
    { id: "c-es", type: "consul", name: "Embajada de España (en Abu Dabi)", address: "96 Al Ladeem Street, Al Nahyan, Abu Dabi", ll: [24.47019, 54.38198], aprox: true, far: true,
      note: "La embajada está en Abu Dabi, a más de una hora de Dubái." },
    { id: "c-mx", type: "consul", name: "Embajada de México (en Abu Dabi)", address: "Villa 16, Dr. Mohamed Saeed Al Badi Al Dhaheri Street, Rabdan, Abu Dabi", ll: [24.40492, 54.50457], aprox: true, far: true,
      note: "La embajada está en Abu Dabi, a más de una hora de Dubái." },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay (en Abu Dabi)", address: "Villa 20/1, Street 8, Al Mushrif, Abu Dabi", ll: [24.44109, 54.38422], aprox: true, far: true,
      note: "La embajada está en Abu Dabi, a más de una hora de Dubái." },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos (en Abu Dabi)", address: "Plot 38, Embassies District, Rabdan, Abu Dabi", ll: [24.42383, 54.43420], aprox: true, far: true,
      note: "También hay consulado en Dubái: confirmá cuál te atiende." },
    { id: "t-dxb", type: "transporte", name: "Aeropuerto Internacional de Dubái (DXB)", address: "Dubái", ll: [25.25278, 55.36444],
      note: "El aeropuerto principal, con estaciones de metro en las terminales 1 y 3." },
    { id: "t-gold", type: "transporte", name: "Estación de metro Gold Souq", address: "Deira", ll: [25.27610, 55.30170],
      note: "Línea Verde, junto a los zocos de Deira." },
    { id: "t-burj", type: "transporte", name: "Estación Burj Khalifa/Dubai Mall", address: "Downtown Dubai", ll: [25.20139, 55.26944],
      note: "Línea Roja, para el Burj Khalifa y el Dubai Mall." },
    { id: "t-ghubaiba", type: "transporte", name: "Estación de metro Al Ghubaiba", address: "Bur Dubai", ll: [25.26500, 55.28890],
      note: "Línea Verde, en el lado de Bur Dubai." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 999", desc: "Emergencias de policía en los Emiratos.", href: "tel:999" },
    { icon: "🚑", name: "Ambulancia: 998", desc: "Ambulancia en los Emiratos.", href: "tel:998" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Dubai" },
    { icon: "🇨🇴", name: "Embajada de Colombia (en Abu Dabi)", desc: "Está en Abu Dabi: confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=Embassy+of+Colombia+Abu+Dhabi" },
    { icon: "🇵🇪", name: "Embajada de Perú (en Abu Dabi)", desc: "También hay consulado en Dubái: confirmá cuál te atiende.", href: "https://www.google.com/maps/search/?api=1&query=Consulate+of+Peru+Dubai" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Dubai" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén (bakala)", "bakala"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundry"], ["🚻", "Baño", "public toilet"]],

  barrios: {
  }
};
