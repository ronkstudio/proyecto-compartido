/* Zonas de Shanghái para el mapa (tarjeta #399): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA: centro de información turística del Bund, de OpenStreetMap.
   POLICÍA: comisarías de las zonas más visitadas, de OpenStreetMap (11/12/2026). Para emergencias, siempre el 110.
   HOSPITALES: hospitales grandes de OpenStreetMap (11/12/2026).
   CONSULADOS: dirección de la web oficial de cada país (Argentina, Chile, Colombia, España, Italia y México) y, para Brasil, Perú y
   Estados Unidos, de OpenStreetMap (office=diplomatic). Uruguay: su embajada en Pekín. Revisado el 11/12/2026.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.shanghai = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Ayuda al turista", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con guardia", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "info-bund", type: "info", name: "Centro de información turística del Bund", address: "Zhongshan East 1st Road, Huangpu", ll: [31.24152, 121.48603],
      note: "Orientación y mapas para turistas junto al río." },

    { id: "pol-bund", type: "policia", name: "Comisaría del Bund", address: "El Bund, Huangpu", ll: [31.23898, 121.47792],
      note: "La comisaría de la zona del Bund." },
    { id: "pol-plaza", type: "policia", name: "Comisaría de la Plaza del Pueblo", address: "People's Square, Huangpu", ll: [31.23078, 121.47190],
      note: "En la zona de la plaza y los museos." },
    { id: "pol-nanjing", type: "policia", name: "Comisaría de Nanjing East Road", address: "Nanjing East Road, Huangpu", ll: [31.23514, 121.47265],
      note: "Cerca de la calle peatonal." },
    { id: "pol-jingan", type: "policia", name: "Comisaría de Jing'an", address: "Jing'an", ll: [31.23200, 121.43637],
      note: "En el distrito de Jing'an." },
    { id: "pol-dapu", type: "policia", name: "Comisaría de Dapuqiao", address: "Dapuqiao, Huangpu", ll: [31.20708, 121.47516],
      note: "Cerca de Tianzifang." },

    { id: "h-huashan", type: "salud", name: "Hospital Huashan", address: "Urumqi Middle Road, Jing'an", ll: [31.21787, 121.43842],
      note: "Hospital grande y reconocido, cerca de la Concesión Francesa." },
    { id: "h-ruijin", type: "salud", name: "Hospital Ruijin", address: "Ruijin 2nd Road, Huangpu", ll: [31.21321, 121.46313],
      note: "Hospital público grande, cerca de Xintiandi." },
    { id: "h-zhongshan", type: "salud", name: "Hospital Zhongshan", address: "Fenglin Road 180, Xuhui", ll: [31.19972, 121.45074],
      note: "Hospital universitario grande." },
    { id: "h-first", type: "salud", name: "Primer Hospital del Pueblo de Shanghái", address: "Haining Road 100, Hongkou", ll: [31.25514, 121.48511],
      note: "Hospital público en el norte del centro." },
    { id: "h-renji", type: "salud", name: "Hospital Renji", address: "Shandong Middle Road 145, Huangpu", ll: [31.23561, 121.47960],
      note: "A pasos de la calle Nanjing y el Bund." },

    { id: "c-ar", type: "consul", name: "Consulado de Argentina", address: "58 Yan'an Road East, Golden Finance Tower, Huangpu", ll: [31.23526, 121.48595],
      note: "Trámites y ayuda consular." },
    { id: "c-br", type: "consul", name: "Consulado de Brasil", address: "968 Beijing West Road, Jing'an", ll: [31.23319, 121.45184],
      note: "Trámites y ayuda consular." },
    { id: "c-cl", type: "consul", name: "Consulado de Chile", address: "2299 Yan'an West Road, Shanghaimart, Changning", ll: [31.20376, 121.39617],
      note: "Trámites y ayuda consular." },
    { id: "c-co", type: "consul", name: "Consulado de Colombia", address: "518 Anyuan Road, Putuo", ll: [31.23877, 121.43281],
      note: "Trámites y ayuda consular." },
    { id: "c-es", type: "consul", name: "Consulado de España", address: "Torre Jinmao, 88 Century Avenue, Pudong", ll: [31.23720, 121.50140],
      note: "Trámites y ayuda consular." },
    { id: "c-it", type: "consul", name: "Consulado de Italia", address: "989 Changle Road, The Center, Xuhui", ll: [31.21547, 121.44763],
      note: "Trámites y ayuda consular." },
    { id: "c-mx", type: "consul", name: "Consulado de México", address: "500 Hongbaoshi Road, Dawning Center, Changning", ll: [31.19900, 121.39850], aprox: true,
      note: "Trámites y ayuda consular." },
    { id: "c-pe", type: "consul", name: "Consulado de Perú", address: "1515 Nanjing West Road, Jing'an", ll: [31.22572, 121.44411],
      note: "Trámites y ayuda consular." },
    { id: "c-us", type: "consul", name: "Consulado de Estados Unidos", address: "1469 Huaihai Middle Road, Xuhui", ll: [31.21111, 121.44232],
      note: "Trámites y ayuda consular." },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "Liangmaqiao DRC, Dongfang Donglu 22, sección A, 03-01, Chaoyang", ll: [39.95015, 116.45876], far: true,
      note: "En el complejo diplomático de Liangmaqiao." },
    { id: "t-pvg", type: "transporte", name: "Aeropuerto de Pudong", address: "Aeropuerto de Pudong (PVG)", ll: [31.14333, 121.80528], far: true,
      note: "Línea 2 del metro y tren Maglev." },
    { id: "t-sha", type: "transporte", name: "Aeropuerto de Hongqiao", address: "Aeropuerto de Hongqiao (SHA)", ll: [31.19806, 121.33639], far: true,
      note: "Líneas 2 y 10 del metro." },
    { id: "t-hq", type: "transporte", name: "Estación Shanghai Hongqiao", address: "Minhang", ll: [31.19440, 121.32010], far: true,
      note: "La estación principal de trenes bala." },
    { id: "t-central", type: "transporte", name: "Estación de trenes de Shanghái", address: "Jing'an", ll: [31.24940, 121.45550],
      note: "Estación histórica, con metro líneas 1, 3 y 4." },
    { id: "t-longyang", type: "transporte", name: "Estación Longyang Road", address: "Pudong", ll: [31.20350, 121.55800],
      note: "Ahí para el tren Maglev." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Línea 12345", desc: "La línea de ayuda de la ciudad. No es para emergencias.", href: "https://english.shanghai.gov.cn/" },
    { icon: "🗺️", name: "Meet in Shanghai", desc: "La web de turismo de la ciudad, en inglés.", href: "https://www.meet-in-shanghai.net/" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Shanghai" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Shanghai" }
  ],
  nearby: [["💊", "Farmacia", "药店"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén 24 horas", "便利店"], ["🧺", "Lavandería", "洗衣店"], ["🚻", "Baño", "公共厕所"], ["🍜", "Comida al paso", "小吃"]],

  barrios: {
  }
};
