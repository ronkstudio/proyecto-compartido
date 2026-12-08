/* Zonas de Osaka para el mapa (tarjeta #381): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, INFORMACIÓN, ESTACIONES Y CONSULADOS: OpenStreetMap (8/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.osaka = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-namba", type: "info", name: "Centro de información de Namba", address: "Namba", ll: [34.66466, 135.50108] },
    { id: "i-umeda", type: "info", name: "Hankyu Tourist Center Osaka-Umeda", address: "Umeda", ll: [34.70393, 135.49856] },
    { id: "i-estacion", type: "info", name: "Información turística de la estación de Osaka", address: "Estación de Osaka", ll: [34.70249, 135.49604] },
    { id: "i-kuromon", type: "info", name: "Información turística del mercado Kuromon", address: "Mercado Kuromon", ll: [34.66426, 135.50707] },
    { id: "p-naniwa", type: "policia", name: "Comisaría de Naniwa", address: "Naniwa", ll: [34.65470, 135.50595],
      note: "Para una urgencia llamá al 110." },
    { id: "p-nishinari", type: "policia", name: "Comisaría de Nishinari", address: "Nishinari", ll: [34.64598, 135.50128] },
    { id: "p-oyodo", type: "policia", name: "Comisaría de Oyodo", address: "Zona de Umeda", ll: [34.71016, 135.49563] },
    { id: "p-koban-namba", type: "policia", name: "Koban de Namba", address: "Namba", ll: [34.66879, 135.50115] },
    { id: "s-omu", type: "salud", name: "Hospital de la Universidad Metropolitana de Osaka", address: "Abeno", ll: [34.64678, 135.50893],
      note: "Para una urgencia llamá al 119." },
    { id: "s-nho", type: "salud", name: "Hospital Nacional de Osaka", address: "Chuo-ku", ll: [34.67984, 135.51975] },
    { id: "s-sumitomo", type: "salud", name: "Hospital Sumitomo", address: "Kita-ku", ll: [34.68885, 135.48711] },
    { id: "s-kansai-denryoku", type: "salud", name: "Hospital Kansai Electric Power", address: "Fukushima-ku", ll: [34.69302, 135.48728] },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Consulado General", address: "Umeda", ll: [34.69678, 135.50186] },
    { id: "cons-de", type: "consul", name: "Alemania · Consulado General", address: "Umeda", ll: [34.70548, 135.49056] },
    { id: "cons-gb", type: "consul", name: "Reino Unido · Consulado", address: "Chuo-ku", ll: [34.67861, 135.50082] },
    { id: "cons-ch", type: "consul", name: "Suiza · Consulado", address: "Umeda", ll: [34.69586, 135.50093] },
    { id: "cons-ca", type: "consul", name: "Canadá · Consulado", address: "Osaka", ll: [34.61646, 135.44812] },
    { id: "cons-cn", type: "consul", name: "China · Consulado", address: "Nishi-ku", ll: [34.68276, 135.48728] },
    { id: "cons-ar", type: "consul", name: "Argentina · Embajada (sección consular)", address: "2-14-14 Moto-Azabu, Minato", ll: [35.65263, 139.73040], note: "Pasaportes, trámites y ayuda si te roban los documentos." , far: true },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General", address: "1-13-12 Higashi-Gotanda, Shinagawa", ll: [35.62671, 139.72452], note: "Trámites y ayuda consular." , far: true },
    { id: "cons-cl", type: "consul", name: "Chile · Embajada (sección consular)", address: "3-1-14 Shiba, Minato", ll: [35.65420, 139.74553], note: "Trámites y ayuda consular." , far: true },
    { id: "cons-co", type: "consul", name: "Colombia · Embajada", address: "3-10-53 Kami-Osaki, Shinagawa", ll: [35.63179, 139.71771], note: "Trámites y ayuda consular." , far: true },
    { id: "cons-es", type: "consul", name: "España · Embajada (sección consular)", address: "1-3-29 Roppongi, Minato", ll: [35.66561, 139.74152], note: "Trámites y ayuda consular." , far: true },
    { id: "cons-it", type: "consul", name: "Italia · Embajada", address: "2-5-4 Mita, Minato", ll: [35.65046, 139.74218], note: "Trámites y ayuda consular." , far: true },
    { id: "cons-mx", type: "consul", name: "México · Embajada", address: "2-15-1 Nagata-cho, Chiyoda", ll: [35.67692, 139.73952], note: "Trámites y ayuda consular." , far: true },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General", address: "1-13-12 Higashi-Gotanda, Shinagawa", ll: [35.62676, 139.72459], note: "Trámites y ayuda consular." , far: true },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada", address: "1-2-1 Shibadaimon, Minato", ll: [35.65680, 139.75480], note: "Trámites y ayuda consular." , far: true },
    { id: "t-kix", type: "transporte", name: "Aeropuerto de Kansai (KIX)", address: "Isla de Kansai", ll: [34.43441, 135.23308] },
    { id: "t-itm", type: "transporte", name: "Aeropuerto de Itami (ITM)", address: "Itami", ll: [34.78419, 135.44036] },
    { id: "t-shinosaka", type: "transporte", name: "Estación de Shin-Osaka", address: "Shin-Osaka", ll: [34.73290, 135.49854] },
    { id: "t-umeda", type: "transporte", name: "Estación de Osaka-Umeda", address: "Umeda", ll: [34.70249, 135.49604] }
  ],
  channels: [
    { icon: "📞", name: "Japan Visitor Hotline", desc: "050-3816-2787: ayuda para turistas en inglés, chino y coreano, todo el día.", href: "https://www.japan.travel/en/plan/hotline/" },
    { icon: "🗺️", name: "Osaka Info", desc: "La web oficial de turismo de Osaka.", href: "https://osaka-info.jp/en/" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias y drugstores cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=pharmacy+Osaka" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas y consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Osaka" }
  ],
  nearby: [["💊", "Farmacia", "薬局"], ["🏧", "Cajero (7-Eleven)", "セブン銀行 ATM"], ["🏪", "Konbini", "コンビニ"], ["🧺", "Lavandería", "コインランドリー"], ["🧳", "Guardaequipaje", "コインロッカー"], ["♨️", "Baño público", "銭湯"], ["🚻", "Baño", "トイレ"]],

  barrios: {
  }
};
