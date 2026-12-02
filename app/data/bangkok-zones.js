/* Zonas de Bangkok para el mapa (tarjeta #258): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA: oficinas de información turística de OpenStreetMap (tourism=information, 1/12/2026) y la Policía Turística
   (1155, confirmado en tatnews.org, 1/12/2026).
   POLICÍA: comisarías de las zonas más visitadas, de OpenStreetMap (amenity=police, 1/12/2026). Para emergencias, siempre el 191.
   HOSPITALES: hospitales con guardia (emergency=yes) de OpenStreetMap del 1/12/2026.
   EMBAJADAS: dirección de la web oficial de cada país (Argentina, Chile, España, Italia, México y Estados Unidos) o, cuando esa web
   no se pudo leer, de la lista oficial de la cancillería de Tailandia (Diplomatic and Consular List, junio de 2026: Brasil, Colombia
   y Perú). Uruguay no tiene embajada en Tailandia: la atiende la de Kuala Lumpur (misma lista). La ubicación sale de OpenStreetMap
   (office=diplomatic).

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.bangkok = {
  guide: {},
  layers: [],

  helpTypes: {
    info: { name: "Ayuda al turista", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con guardia", icon: "🏥", color: "#e03131" },
    consul: { name: "Embajadas", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-chinatown", type: "info", name: "Centro de información turística de Chinatown", address: "Yaowarat, Samphanthawong", ll: [13.73756, 100.51290],
      note: "Mapas y ayuda en inglés, en la entrada de Chinatown." },
    { id: "i-bkk", type: "info", name: "Información turística de Bangkok", address: "Ratchathewi", ll: [13.76149, 100.53657],
      note: "Oficina de información turística de la ciudad." },
    { id: "i-pol-turistica", type: "info", name: "Policía Turística", address: "Rama I Rd, Pathum Wan", ll: [13.74456, 100.52843],
      note: "Atiende en inglés y otros idiomas. Desde cualquier teléfono: 1155." },
    { id: "i-pol-palacio", type: "info", name: "Oficina de la Policía Turística (ciudad vieja)", address: "Phra Nakhon", ll: [13.75246, 100.49123],
      note: "Cerca del Gran Palacio, para denuncias y ayuda a turistas." },

    { id: "pol-phraratchawang", type: "policia", name: "Comisaría Phra Ratchawang", address: "Phra Nakhon", ll: [13.74324, 100.49447],
      note: "La comisaría de la zona del Gran Palacio y Wat Pho." },
    { id: "pol-chanasongkhram", type: "policia", name: "Comisaría Chana Songkhram", address: "Phra Nakhon", ll: [13.75982, 100.49600],
      note: "La comisaría de Khao San y Banglamphu." },
    { id: "pol-phlapphlachai", type: "policia", name: "Comisaría Phlapphla Chai", address: "Pom Prap Sattru Phai", ll: [13.74394, 100.51065],
      note: "Cerca de Chinatown." },
    { id: "pol-pathumwan", type: "policia", name: "Comisaría Pathum Wan", address: "Pathum Wan", ll: [13.74217, 100.52543],
      note: "La zona de Siam y MBK." },
    { id: "pol-lumpini", type: "policia", name: "Comisaría Lumphini", address: "Pathum Wan", ll: [13.73161, 100.54612],
      note: "Cerca del parque Lumphini y de las embajadas." },
    { id: "pol-bangrak", type: "policia", name: "Comisaría Bang Rak", address: "Bang Rak", ll: [13.72991, 100.52328],
      note: "Silom, Patpong y el río." },
    { id: "pol-thonglor", type: "policia", name: "Comisaría Thong Lo", address: "Watthana", ll: [13.73593, 100.58362],
      note: "Sukhumvit, Thong Lo y Ekkamai." },

    { id: "h-bumrungrad", type: "salud", name: "Hospital Bumrungrad International", address: "Sukhumvit Soi 3, Watthana", ll: [13.74654, 100.55252],
      note: "Hospital privado con guardia y atención en muchos idiomas. Caro: tené a mano el seguro de viaje." },
    { id: "h-bangkok", type: "salud", name: "Hospital Bangkok", address: "Phetchaburi Tat Mai, Huai Khwang", ll: [13.74920, 100.58327],
      note: "Hospital privado grande, con guardia y sector internacional." },
    { id: "h-bnh", type: "salud", name: "Hospital BNH", address: "Convent Rd, Bang Rak", ll: [13.72491, 100.53498],
      note: "Hospital privado con guardia, cerca de Silom." },
    { id: "h-chula", type: "salud", name: "Hospital King Chulalongkorn Memorial", address: "Rama IV Rd, Pathum Wan", ll: [13.73275, 100.53608],
      note: "Hospital público universitario con guardia, frente al parque Lumphini." },
    { id: "h-siriraj", type: "salud", name: "Hospital Siriraj", address: "Wang Lang, Bangkok Noi", ll: [13.75785, 100.48541],
      note: "El hospital público más antiguo del país, con guardia, en la otra orilla frente a la ciudad vieja." },
    { id: "h-samitivej-ct", type: "salud", name: "Hospital Samitivej Chinatown", address: "Yaowarat, Samphanthawong", ll: [13.73778, 100.51255],
      note: "Hospital privado con guardia en Chinatown." },

    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Vasu 1 Building, Sukhumvit Soi 25, Watthana", ll: [13.73601, 100.56332],
      note: "También atiende los trámites consulares." },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Lumpini Tower, piso 34, Rama IV Rd, Sathon", ll: [13.72315, 100.54926],
      note: "Con sector consular." },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Lake Rajada Office Complex, piso 17, Ratchadaphisek Rd, Khlong Toei", ll: [13.73106, 100.56063],
      note: "También atiende los trámites consulares." },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Athenee Tower, piso 18, Witthayu Rd, Pathum Wan", ll: [13.74102, 100.54872],
      note: "También atiende los trámites consulares." },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Lake Rajada Office Complex, piso 23, Ratchadaphisek Rd, Khlong Toei", ll: [13.73106, 100.56045],
      note: "Con sección consular." },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "CRC Tower, All Seasons Place, Witthayu Rd, Pathum Wan", ll: [13.73893, 100.54788],
      note: "Con cancillería consular." },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Q House Lumpini, piso 11, South Sathon Rd, Sathon", ll: [13.72536, 100.54431],
      note: "También atiende los trámites consulares." },
    { id: "c-pe", type: "consul", name: "Embajada de Perú", address: "Vasu 1 Building, piso 16, Sukhumvit Soi 25, Watthana", ll: [13.73535, 100.56321],
      note: "También atiende los trámites consulares." },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Witthayu Rd 95, Pathum Wan", ll: [13.73729, 100.54537],
      note: "La sección consular está en el mismo predio, sobre Witthayu Rd." },

    { id: "t-bkk", type: "transporte", name: "Aeropuerto Suvarnabhumi", address: "Aeropuerto Suvarnabhumi (BKK)", ll: [13.68188, 100.74858], far: true,
      note: "El Airport Rail Link sale del subsuelo hacia Makkasan y Phaya Thai." },
    { id: "t-dmk", type: "transporte", name: "Aeropuerto Don Mueang", address: "Aeropuerto Don Mueang (DMK)", ll: [13.91222, 100.60353], far: true,
      note: "La Línea Roja Oscura va hasta Krung Thep Aphiwat, donde combinás con el metro." },
    { id: "t-aphiwat", type: "transporte", name: "Estación Krung Thep Aphiwat", address: "Chatuchak", ll: [13.80398, 100.54186],
      note: "La gran estación de trenes de larga distancia y de las líneas rojas. Metro azul: Bang Sue." },
    { id: "t-hualamphong", type: "transporte", name: "Estación Hua Lamphong", address: "Rama IV Rd, Pathum Wan", ll: [13.74067, 100.51700],
      note: "La vieja estación central, con algunos trenes regionales. Metro azul: Hua Lamphong." },
    { id: "t-taksin", type: "transporte", name: "Muelle Saphan Taksin (Sathorn)", address: "Sathon", ll: [13.71890, 100.51275],
      note: "El muelle central de los barcos del río, junto al tren aéreo Saphan Taksin." },
    { id: "t-makkasan", type: "transporte", name: "Estación Makkasan", address: "Ratchathewi", ll: [13.75091, 100.56114],
      note: "Airport Rail Link; combina con el metro azul en Phetchaburi." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía Turística: 1155", desc: "Ayuda para turistas en inglés y otros idiomas, todo el día.", href: "tel:1155" },
    { icon: "🗺️", name: "Turismo de Tailandia: 1672", desc: "La línea de la Autoridad de Turismo, para dudas e información (no es para emergencias).", href: "tel:1672" },
    { icon: "🇺🇾", name: "Embajada de Uruguay (en Kuala Lumpur)", desc: "Uruguay no tiene embajada en Tailandia: la que atiende es la de Malasia.", href: "https://www.google.com/maps/search/?api=1&query=Embassy+of+Uruguay+Kuala+Lumpur" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Bangkok" },
    { icon: "🛂", name: "Encontrar mi embajada", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Bangkok" }
  ],
  nearby: [["💊", "Farmacia", "ร้านขายยา pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén 24 horas", "7-Eleven เซเว่น convenience store"], ["🛒", "Supermercado", "ซูเปอร์มาร์เก็ต supermarket"], ["🧺", "Lavandería", "laundry"], ["🚻", "Baño", "ห้องน้ำ toilet"], ["💆", "Masaje", "Thai massage"]],

  barrios: {}
};
