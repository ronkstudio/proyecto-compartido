/* Zonas de Ciudad de México para el mapa (tarjeta #284): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, EMBAJADAS Y TERMINALES: OpenStreetMap (3/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.cdmx = {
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
    { id: "i-templo", type: "info", name: "Módulo de información turística (Templo Mayor)", address: "Plaza Seminario, Centro Histórico", ll: [19.43500, -99.13200] },
    { id: "p-aux", type: "policia", name: "Policía Auxiliar", address: "Avenida Insurgentes Norte", ll: [19.45358, -99.15230],
      note: "Para una urgencia llamá al 911." },
    { id: "s-abc", type: "salud", name: "Hospital ABC (Observatorio)", address: "Avenida Observatorio", ll: [19.40114, -99.20472],
      note: "Para una urgencia llamá al 911." },
    { id: "s-espanol", type: "salud", name: "Hospital Español", address: "Avenida Ejército Nacional", ll: [19.43951, -99.19638] },
    { id: "s-general", type: "salud", name: "Hospital General de México", address: "Doctor Lucio", ll: [19.41308, -99.15230] },
    { id: "s-angeles", type: "salud", name: "Hospital Ángeles del Pedregal", address: "Camino a Santa Teresa", ll: [19.31274, -99.22116] },
    { id: "s-medicasur", type: "salud", name: "Médica Sur", address: "Puente de Piedra, Tlalpan", ll: [19.29724, -99.16139] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Paseo de las Palmas", ll: [19.41627, -99.22924] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Lope Díaz de Armendáriz", ll: [19.41528, -99.21383] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Andrés Bello, Polanco", ll: [19.42683, -99.19595] },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "Hegel, Polanco", ll: [19.43600, -99.18817] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Galileo, Polanco", ll: [19.43321, -99.19278] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Paseo de las Palmas", ll: [19.40957, -99.22931] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Campos Elíseos, Polanco", ll: [19.42817, -99.19954] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Horacio, Polanco", ll: [19.43470, -99.20521] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Avenida de los Alpes", ll: [19.41122, -99.22347] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Paseo de la Reforma, Juárez", ll: [19.42850, -99.16621] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Río Lerma, Cuauhtémoc", ll: [19.43034, -99.16574] },
    { id: "c-cn", type: "consul", name: "Embajada de China", address: "Avenida San Jerónimo", ll: [19.33603, -99.19720] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Paseo de la Reforma", ll: [19.42626, -99.17081] },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Schiller, Polanco", ll: [19.42897, -99.18609] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Paseo de la Reforma 412, Juárez", ll: [19.42478, -99.17087],
      note: "Confirmá la dirección en su web oficial antes de ir." },
    { id: "c-pe", type: "consul", name: "Embajada del Perú", address: "Paseo de la Reforma", ll: [19.39589, -99.23893] },
    { id: "t-mex", type: "transporte", name: "Aeropuerto Benito Juárez (MEX)", address: "Venustiano Carranza", ll: [19.43423, -99.07331],
      note: "El aeropuerto principal. Fijate de qué terminal sale tu vuelo." },
    { id: "t-tapo", type: "transporte", name: "Terminal de Autobuses de Oriente (TAPO)", address: "Calzada Ignacio Zaragoza", ll: [19.43007, -99.11228],
      note: "Autobuses de larga distancia hacia el oriente." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Policía, bomberos y ambulancia.", href: "tel:911" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Ciudad+de+M%C3%A9xico" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embajada+Ciudad+de+M%C3%A9xico" }
  ],
  nearby: [["💊", "Farmacia", "farmacia"], ["🏧", "Cajero", "cajero automático"], ["🏪", "Tienda de abarrotes", "abarrotes"], ["🛒", "Supermercado", "supermercado"], ["🧺", "Lavandería", "lavandería"], ["🚻", "Baño", "baños públicos"]],

  barrios: {
  }
};
