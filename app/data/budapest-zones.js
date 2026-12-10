/* Zonas de Budapest para el mapa (tarjeta #393): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS E INFORMACIÓN: OpenStreetMap; direcciones de las embajadas de Argentina,
   Colombia y Portugal según su web o directorios (10/12/2026, ver docs/fuentes-budapest.md).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.budapest = {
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
    { id: "i-sutto", type: "info", name: "Información turística y policía (Sütő utca)", address: "Sütő utca 2", ll: [47.49659, 19.05383] },
    { id: "p-v", type: "policia", name: "Policía (Szalay utca)", address: "Szalay utca 11", ll: [47.50812, 19.05150],
      note: "Para una urgencia llamá al 107 o al 112." },
    { id: "p-i", type: "policia", name: "Policía (Pauler utca)", address: "Pauler utca 13", ll: [47.49810, 19.03150] },
    { id: "p-vi", type: "policia", name: "Policía (Szinyei Merse utca)", address: "Szinyei Merse utca 4", ll: [47.51043, 19.06888] },
    { id: "p-viii", type: "policia", name: "Policía (Víg utca)", address: "Víg utca 36", ll: [47.49199, 19.07446] },
    { id: "s-janos", type: "salud", name: "Hospital Szent János", address: "Diós árok 1-3", ll: [47.50972, 19.00490],
      note: "Para una urgencia llamá al 104 o al 112." },
    { id: "s-peterfy", type: "salud", name: "Hospital Péterfy Sándor", address: "Bethlen Gábor utca", ll: [47.50253, 19.07930] },
    { id: "s-margit", type: "salud", name: "Hospital Szent Margit", address: "Bécsi út 132", ll: [47.53915, 19.03040] },
    { id: "s-honved", type: "salud", name: "Hospital Honvéd", address: "Róbert Károly körút 44", ll: [47.53067, 19.07265] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Vérhalom utca 12-16", ll: [47.51980, 19.03044] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Szabadság tér 7", ll: [47.50270, 19.05204] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Rózsahegy utca 1/b", ll: [47.51353, 19.03105] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Józsefhegyi út 28-30", ll: [47.52448, 19.02538] },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay (en Viena)", address: "Wallnerstraße 4, Viena", ll: [48.20961, 16.36696],
      note: "Trámites y ayuda consular." },
    { id: "c-pe", type: "consul", name: "Embajada del Perú", address: "Újpesti rakpart 3", ll: [47.51478, 19.04793] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Rómer Flóris utca 58", ll: [47.51653, 19.02780] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Eötvös utca 11/B", ll: [47.50562, 19.06501] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Kossuth Lajos tér 13-15", ll: [47.50875, 19.04717] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Úri utca 64-66", ll: [47.50304, 19.02888] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Stefánia út 95", ll: [47.50916, 19.09467] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Szabadság tér 12", ll: [47.50434, 19.05153] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Füge utca 5-7", ll: [47.51512, 19.02637] },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Ganz utca 12-14", ll: [47.51095, 19.03682] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Zalai út 7", ll: [47.51359, 18.98624] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Alkotás utca 53 (MOM Park)", ll: [47.49078, 19.02315] },
    { id: "t-bud", type: "transporte", name: "Aeropuerto Liszt Ferenc (BUD)", address: "Ferihegy", ll: [47.43340, 19.26250] },
    { id: "t-keleti", type: "transporte", name: "Estación Keleti", address: "Baross tér", ll: [47.50041, 19.08398] },
    { id: "t-nyugati", type: "transporte", name: "Estación Nyugati", address: "Teréz körút", ll: [47.51072, 19.05748] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Número único europeo.", href: "tel:112" },
    { icon: "💊", name: "Farmacias en el mapa", desc: "Busca farmacias cerca tuyo (Gyógyszertár).", href: "https://www.google.com/maps/search/?api=1&query=Gy%C3%B3gyszert%C3%A1r+Budapest" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Budapest" }
  ],
  nearby: [["💊", "Farmacia", "Gyógyszertár"], ["🏧", "Cajero", "Bankautomata"], ["🏪", "Almacén", "ABC élelmiszer"], ["📰", "Kiosco", "Trafik"], ["🛒", "Supermercado", "Szupermarket"], ["🧺", "Lavandería", "Mosoda"], ["🧳", "Guardaequipaje", "Csomagmegőrző"]],

  barrios: {
  }
};
