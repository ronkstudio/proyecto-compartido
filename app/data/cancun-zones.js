/* Zonas de Cancún para el mapa (tarjeta #378): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS Y TERMINALES: OpenStreetMap (6/12/2026). Embajadas en Ciudad de México: las ya
   verificadas para esa ciudad. LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.cancun = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Ayuda al turista", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y terminales", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-playa", type: "info", name: "Módulo de información turística (Playa del Carmen)", address: "Playa del Carmen", ll: [20.62384, -87.07716] },
    { id: "p-playa", type: "policia", name: "Módulo de policía turística (Playa del Carmen)", address: "Playa del Carmen", ll: [20.62225, -87.07538] },
    { id: "s-hospiten", type: "salud", name: "Hospiten Cancún", address: "Avenida Bonampak", ll: [21.13832, -86.82319], note: "Para una urgencia llamá al 911." },
    { id: "s-galenia", type: "salud", name: "Hospital Galenia", address: "Centro", ll: [21.13646, -86.82757] },
    { id: "s-americano", type: "salud", name: "Hospital Americano", address: "Centro", ll: [21.15213, -86.82359] },
    { id: "s-regional", type: "salud", name: "Hospital General Regional 17", address: "Avenida Politécnico Nacional", ll: [21.13587, -86.85511] },
    { id: "s-tcms", type: "salud", name: "International Medical Center", address: "Boulevard Kukulcán, Zona Hotelera", ll: [21.09132, -86.77022] },
    { id: "p-centro", type: "policia", name: "Policía Federal Cancún Centro", address: "Centro", ll: [21.17023, -86.82678], note: "Para una urgencia llamá al 911." },
    { id: "c-de-h", type: "consul", name: "Cónsul honorario de Alemania", address: "Calle Punta Conoco 36", ll: [21.16355, -86.83114] },
    { id: "c-gb-h", type: "consul", name: "Consulado General Británico", address: "Boulevard Kukulcán, Zona Hotelera", ll: [21.10577, -86.76439] },
    { id: "c-co-h", type: "consul", name: "Consulado de Colombia", address: "Centro", ll: [21.15629, -86.82040] },
    { id: "c-cz-h", type: "consul", name: "Consulado honorario de la República Checa", address: "Relámpago 24", ll: [21.15051, -86.82869] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina (en Ciudad de México)", address: "Paseo de las Palmas", ll: [19.41627, -99.22924] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-br", type: "consul", name: "Embajada de Brasil (en Ciudad de México)", address: "Lope Díaz de Armendáriz", ll: [19.41528, -99.21383] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-cl", type: "consul", name: "Embajada de Chile (en Ciudad de México)", address: "Andrés Bello, Polanco", ll: [19.42683, -99.19595] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay (en Ciudad de México)", address: "Hegel, Polanco", ll: [19.43600, -99.18817] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-es", type: "consul", name: "Embajada de España (en Ciudad de México)", address: "Galileo, Polanco", ll: [19.43321, -99.19278] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-it", type: "consul", name: "Embajada de Italia (en Ciudad de México)", address: "Paseo de las Palmas", ll: [19.40957, -99.22931] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-fr", type: "consul", name: "Embajada de Francia (en Ciudad de México)", address: "Campos Elíseos, Polanco", ll: [19.42817, -99.19954] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal (en Ciudad de México)", address: "Avenida de los Alpes", ll: [19.41122, -99.22347] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos (en Ciudad de México)", address: "Paseo de la Reforma, Juárez", ll: [19.42850, -99.16621] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-cn", type: "consul", name: "Embajada de China (en Ciudad de México)", address: "Avenida San Jerónimo", ll: [19.33603, -99.19720] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-jp", type: "consul", name: "Embajada de Japón (en Ciudad de México)", address: "Paseo de la Reforma", ll: [19.42626, -99.17081] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá (en Ciudad de México)", address: "Schiller, Polanco", ll: [19.42897, -99.18609] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "c-pe", type: "consul", name: "Embajada del Perú (en Ciudad de México)", address: "Paseo de la Reforma", ll: [19.39589, -99.23893] , note: "Está en Ciudad de México. Antes de ir, mirá en su web si atiende en Cancún." },
    { id: "t-cun", type: "transporte", name: "Aeropuerto Internacional de Cancún (CUN)", address: "Sur de la ciudad", ll: [21.04074, -86.87595], note: "Fijate de qué terminal sale tu vuelo." },
    { id: "t-ado", type: "transporte", name: "Terminal de autobuses ADO", address: "Centro", ll: [21.16436, -86.82664] },
    { id: "t-juarez", type: "transporte", name: "Terminal marítima de Puerto Juárez (ferry a Isla Mujeres)", address: "Puerto Juárez", ll: [21.18374, -86.80695] },
    { id: "t-isla", type: "transporte", name: "Terminal marítima de Isla Mujeres", address: "Avenida Rueda Medina", ll: [21.25415, -86.74674] }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Policía, bomberos y ambulancia.", href: "tel:911" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Canc%C3%BAn" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embajada+Canc%C3%BAn" }
  ],
  nearby: [["💊", "Farmacia", "farmacia"], ["🏧", "Cajero", "cajero automático"], ["🏪", "Tiendita", "tiendita abarrotes"], ["🛒", "Supermercado", "supermercado"], ["🧺", "Lavandería", "lavandería"], ["🚻", "Baño", "baños públicos"]],

  barrios: {
  }
};
