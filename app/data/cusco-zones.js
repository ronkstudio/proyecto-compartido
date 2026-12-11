/* Zonas de Cusco para el mapa (tarjeta #401): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS Y TERMINALES: OpenStreetMap (11/12/2026). Las embajadas están en Lima.
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.cusco = {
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
    { id: "i-iperu", type: "info", name: "iPerú, información turística (centro)", address: "Plaza de Armas", ll: [-13.51586, -71.97902] },
    { id: "i-pisac", type: "info", name: "Información turística de Pisac", address: "Pisac", ll: [-13.42132, -71.85018] },
    { id: "i-urubamba", type: "info", name: "Información turística de Urubamba", address: "Urubamba", ll: [-13.30547, -72.11644] },
    { id: "p-cusco", type: "policia", name: "Comisaría de Cusco", address: "Calle Saphi 510", ll: [-13.51450, -71.98124], note: "Para una urgencia llamá al 105." },
    { id: "p-wanchaq", type: "policia", name: "Comisaría de Wanchaq", address: "Wanchaq", ll: [-13.53212, -71.95954] },
    { id: "p-pisac", type: "policia", name: "Comisaría de Pisac", address: "Pisac", ll: [-13.42319, -71.85105] },
    { id: "p-urubamba", type: "policia", name: "Comisaría de Urubamba", address: "Urubamba", ll: [-13.30556, -72.11942] },
    { id: "p-ollanta", type: "policia", name: "Comisaría de Ollantaytambo", address: "Ollantaytambo", ll: [-13.25868, -72.26403], far: true },
    { id: "p-machupicchu", type: "policia", name: "Comisaría de Machu Picchu", address: "Machu Picchu Pueblo", ll: [-13.15427, -72.52610], far: true },
    { id: "s-regional", type: "salud", name: "Hospital Regional del Cusco", address: "Avenida de la Cultura", ll: [-13.52352, -71.95504], note: "Para una urgencia llamá al 106." },
    { id: "s-essalud", type: "salud", name: "Hospital Adolfo Guevara Velasco (EsSalud)", address: "Avenida Anselmo Álvarez", ll: [-13.52532, -71.95935] },
    { id: "s-lorena", type: "salud", name: "Hospital Antonio Lorena", address: "Cusco", ll: [-13.52757, -71.98007] },
    { id: "s-pardo", type: "salud", name: "Clínica Pardo", address: "Avenida de la Cultura 710", ll: [-13.52171, -71.96575] },
    { id: "s-machupicchu", type: "salud", name: "Centro de Salud de Machu Picchu", address: "Machu Picchu Pueblo", ll: [-13.15538, -72.52485], far: true },
    { id: "c-bo", type: "consul", name: "Consulado de Bolivia", address: "Avenida Oswaldo Baca Mendoza 101", ll: [-13.52581, -71.94793], note: "Trámites y ayuda consular." },
    { id: "c-es-cusco", type: "consul", name: "Viceconsulado honorario de España", address: "Calle Belén 307", ll: [-13.52151, -71.97889], note: "Trámites y ayuda consular." },
    { id: "c-nl", type: "consul", name: "Consulado honorario de Países Bajos", address: "Calle Lechugal 405", ll: [-13.52255, -71.97845], note: "Trámites y ayuda consular." },
    { id: "c-ch", type: "consul", name: "Consulado de Suiza", address: "Calle Ahuacpinta 563", ll: [-13.52039, -71.97485], note: "Trámites y ayuda consular." },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Avenida Las Flores 326, Lima", ll: [-12.09490, -77.04753], far: true, note: "Trámites y ayuda consular." },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Avenida José Pardo 850, Lima", ll: [-12.11845, -77.03759], far: true, note: "Trámites y ayuda consular." },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "Calle José Dionisio Anchorena 084, Lima", ll: [-12.09991, -77.05349], far: true, note: "Trámites y ayuda consular." },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Avenida Javier Prado Oeste 790, Lima", ll: [-12.09272, -77.03936], far: true, note: "Trámites y ayuda consular." },
    { id: "c-co", type: "consul", name: "Consulado de Colombia", address: "Calle Clemente X 355, Lima", ll: [-12.09479, -77.05638], far: true, note: "Trámites y ayuda consular." },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Avenida Jorge Basadre 710, Lima", ll: [-12.09488, -77.03952], far: true, note: "Trámites y ayuda consular." },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Avenida Jorge Basadre 498, Lima", ll: [-12.09441, -77.03700], far: true, note: "Trámites y ayuda consular." },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Avenida Giuseppe Garibaldi 298, Lima", ll: [-12.08351, -77.05034], far: true, note: "Trámites y ayuda consular." },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Avenida Arequipa 3415, Lima", ll: [-12.09984, -77.03177], far: true, note: "Trámites y ayuda consular." },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Avenida Dionisio Derteano 144, Lima", ll: [-12.09592, -77.02197], far: true, note: "Trámites y ayuda consular." },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Avenida Francisco Pardo y Aliaga 640, Lima", ll: [-12.10642, -77.03847], far: true, note: "Trámites y ayuda consular." },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Avenida La Encalada, Surco, Lima", ll: [-12.10091, -76.96852], far: true, note: "Trámites y ayuda consular." },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Avenida José Larco 1301, Lima", ll: [-12.13121, -77.02958], far: true, note: "Trámites y ayuda consular." },
    { id: "c-cn", type: "consul", name: "Embajada de China", address: "Calle José Granda 150, Lima", ll: [-12.09679, -77.04844], far: true, note: "Trámites y ayuda consular." },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Avenida San Felipe 356, Lima", ll: [-12.08275, -77.05638], far: true, note: "Trámites y ayuda consular." },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Calle Bolognesi 228, Lima", ll: [-12.12081, -77.03611], far: true, note: "Trámites y ayuda consular." },
    { id: "t-cuz", type: "transporte", name: "Aeropuerto Velasco Astete (CUZ)", address: "Cusco", ll: [-13.53630, -71.93726], note: "El aeropuerto de la ciudad." },
    { id: "t-terminal", type: "transporte", name: "Terminal terrestre de Cusco", address: "Cusco", ll: [-13.53460, -71.96574] },
    { id: "t-wanchaq", type: "transporte", name: "Estación Wanchaq", address: "Cusco", ll: [-13.52544, -71.97116] },
    { id: "t-poroy", type: "transporte", name: "Estación de Poroy", address: "Poroy", ll: [-13.49463, -72.04234] },
    { id: "t-ollanta", type: "transporte", name: "Estación de Ollantaytambo", address: "Ollantaytambo", ll: [-13.26307, -72.27050], far: true }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 105", desc: "Policía, para urgencias.", href: "tel:105" },
    { icon: "🚑", name: "Ambulancia: 106", desc: "Urgencias médicas.", href: "tel:106" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=botica+Cusco" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Cusco" }
  ],
  nearby: [["💊", "Farmacia", "botica"], ["🏧", "Cajero", "cajero automático"], ["🏪", "Bodega", "bodega"], ["🛒", "Supermercado", "supermercado"], ["💱", "Casa de cambio", "casa de cambio"], ["🚻", "Baño", "baños públicos"]],

  barrios: {
  }
};
