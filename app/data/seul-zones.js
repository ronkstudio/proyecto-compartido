/* Zonas de Seúl para el mapa (tarjeta #282): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, EMBAJADAS, ESTACIONES Y CENTRO DE INFORMACIÓN: OpenStreetMap (3/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.seul = {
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
    { id: "i-myeong", type: "info", name: "Información turística de Myeongdong", address: "Myeongdong 9-gil", ll: [37.56509, 126.98499],
      note: "Centro de información que figura en OpenStreetMap. También podés llamar al 1330." },
    { id: "p-jongno", type: "policia", name: "Comisaría de Jongno", address: "Jong-ro 17-gil", ll: [37.57054, 126.98893] },
    { id: "p-namdaemun", type: "policia", name: "Comisaría de Namdaemun", address: "Hangang-daero", ll: [37.55471, 126.97353] },
    { id: "p-mapo", type: "policia", name: "Comisaría de Mapo", address: "Mapo-daero 11-gil", ll: [37.55089, 126.95415] },
    { id: "p-yongsan", type: "policia", name: "Comisaría de Yongsan", address: "Wonhyo-ro 77-gil", ll: [37.53881, 126.96540] },
    { id: "p-gangnam", type: "policia", name: "Comisaría de Gangnam", address: "Hakdong-ro", ll: [37.51520, 127.03384] },
    { id: "s-snuh", type: "salud", name: "Seoul National University Hospital", address: "Daehak-ro", ll: [37.57912, 126.99873],
      note: "Para una urgencia llamá al 119." },
    { id: "s-severance", type: "salud", name: "Severance Hospital", address: "Yonsei-ro", ll: [37.56226, 126.94039] },
    { id: "s-soonchunhyang", type: "salud", name: "Soon Chun Hyang University Hospital", address: "Daesagwan-ro", ll: [37.53395, 127.00456] },
    { id: "s-stmary", type: "salud", name: "Seoul St. Mary's Hospital", address: "Banpo-daero", ll: [37.50044, 127.00552] },
    { id: "s-samsung", type: "salud", name: "Samsung Medical Center", address: "Irwon-ro", ll: [37.48845, 127.08534] },
    { id: "s-asan", type: "salud", name: "Asan Medical Center", address: "Olympic-ro 43-gil", ll: [37.52630, 127.10961] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Noksapyeong-daero", ll: [37.53613, 126.98736] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Cheongwadae-ro", ll: [37.58159, 126.98042] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Toegye-ro", ll: [37.56093, 126.98262] },
    { id: "c-pe", type: "consul", name: "Embajada de Perú", address: "Sejong-daero", ll: [37.56177, 126.97505] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Jong-ro", ll: [37.57091, 126.97786] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Yulgok-ro", ll: [37.57546, 126.98053] },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "Toegye-ro", ll: [37.56089, 126.98254] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Hannam-daero 36-gil", ll: [37.54165, 127.00465] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Hannam-daero", ll: [37.53717, 127.00545] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Changdeokgung 1-gil", ll: [37.57915, 126.98852] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Sejong-daero", ll: [37.57320, 126.97784] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Sejong-daero 19-gil", ll: [37.56732, 126.97470] },
    { id: "c-cn", type: "consul", name: "Embajada de China", address: "Myeongdong 2-gil", ll: [37.56297, 126.98302] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Yulgok-ro", ll: [37.57517, 126.98012] },
    { id: "t-icn", type: "transporte", name: "Aeropuerto de Incheon (ICN), Terminal 1", address: "Incheon", ll: [37.44957, 126.45212],
      note: "El aeropuerto principal. Fijate de qué terminal sale tu vuelo." },
    { id: "t-gmp", type: "transporte", name: "Aeropuerto de Gimpo (GMP)", address: "Haneul-gil", ll: [37.55901, 126.79424] },
    { id: "t-seoul", type: "transporte", name: "Seoul Station", address: "Sejong-daero", ll: [37.55482, 126.97222],
      note: "Tren del aeropuerto y trenes de larga distancia." },
    { id: "t-anguk", type: "transporte", name: "Estación de metro Anguk", address: "Yulgok-ro", ll: [37.57683, 126.98617] },
    { id: "t-itaewon", type: "transporte", name: "Estación de metro Itaewon", address: "Itaewon-ro", ll: [37.53450, 126.99437] },
    { id: "t-gangnam", type: "transporte", name: "Estación de metro Gangnam", address: "Gangnam-daero", ll: [37.49483, 127.02919] }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 112", desc: "Emergencias de policía en Seúl.", href: "tel:112" },
    { icon: "🚑", name: "Ambulancia y bomberos: 119", desc: "Emergencias médicas y de incendio.", href: "tel:119" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Seoul" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Seoul" }
  ],
  nearby: [["💊", "Farmacia", "pharmacy"], ["🏧", "Cajero", "ATM"], ["🏪", "Tienda de conveniencia (pyeonuijeom)", "편의점"], ["🛒", "Supermercado", "supermarket"], ["🧺", "Lavandería", "laundry"], ["🚻", "Baño", "public toilet"]],

  barrios: {
  }
};
