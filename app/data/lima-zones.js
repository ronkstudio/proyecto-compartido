/* Zonas de Lima para el mapa (tarjeta #318): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, EMBAJADAS Y TERMINALES: OpenStreetMap (4/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.lima = {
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
    { id: "i-centro", type: "info", name: "Oficina de información turística (centro)", address: "Pasaje Los Escribanos 145", ll: [-12.04525, -77.03142] },
    { id: "p-turismo", type: "policia", name: "Departamento de Turismo de la Policía", address: "Centro de Lima", ll: [-12.05740, -77.04064],
      note: "Para una urgencia llamá al 105." },
    { id: "p-miraflores", type: "policia", name: "Comisaría de Miraflores", address: "Calle General Vidal 230", ll: [-12.11477, -77.02794] },
    { id: "p-barranco", type: "policia", name: "Comisaría de Barranco", address: "Barranco", ll: [-12.14633, -77.02256] },
    { id: "s-casimiro", type: "salud", name: "Hospital de Emergencias José Casimiro Ulloa", address: "Avenida Roosevelt, Miraflores", ll: [-12.12810, -77.01774],
      note: "Para una urgencia llamá al 106." },
    { id: "s-loayza", type: "salud", name: "Hospital Nacional Arzobispo Loayza", address: "Avenida Alfonso Ugarte 848", ll: [-12.04955, -77.04462] },
    { id: "s-dosdemayo", type: "salud", name: "Hospital Nacional Dos de Mayo", address: "Avenida Miguel Grau", ll: [-12.05588, -77.01541] },
    { id: "s-internacional", type: "salud", name: "Clínica Internacional", address: "Avenida Garcilaso de la Vega 1420", ll: [-12.05846, -77.03867] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Avenida Las Flores 326", ll: [-12.09490, -77.04753] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Avenida José Pardo 850", ll: [-12.11845, -77.03759] },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "Calle José Dionisio Anchorena 084", ll: [-12.09991, -77.05349] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Avenida Javier Prado Oeste 790", ll: [-12.09272, -77.03936] },
    { id: "c-co", type: "consul", name: "Consulado de Colombia", address: "Calle Clemente X 355", ll: [-12.09479, -77.05638] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Avenida Jorge Basadre 710", ll: [-12.09488, -77.03952] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Avenida Jorge Basadre 498", ll: [-12.09441, -77.03700] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Avenida Giuseppe Garibaldi 298", ll: [-12.08351, -77.05034] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Avenida Arequipa 3415", ll: [-12.09984, -77.03177] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Avenida Dionisio Derteano 144", ll: [-12.09592, -77.02197] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Avenida Francisco Pardo y Aliaga 640", ll: [-12.10642, -77.03847] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Avenida La Encalada, Surco", ll: [-12.10091, -76.96852] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Avenida José Larco 1301", ll: [-12.13121, -77.02958] },
    { id: "c-cn", type: "consul", name: "Embajada de China", address: "Calle José Granda 150", ll: [-12.09679, -77.04844] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Avenida San Felipe 356", ll: [-12.08275, -77.05638] },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Calle Bolognesi 228", ll: [-12.12081, -77.03611] },
    { id: "t-lim", type: "transporte", name: "Aeropuerto Internacional Jorge Chávez (LIM)", address: "Callao", ll: [-12.02190, -77.11430],
      note: "El aeropuerto principal del Perú." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 105", desc: "Policía, para urgencias.", href: "tel:105" },
    { icon: "🚑", name: "Ambulancia: 106", desc: "Urgencias médicas.", href: "tel:106" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=botica+Lima" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embajada+Lima" }
  ],
  nearby: [["💊", "Farmacia", "botica"], ["🏧", "Cajero", "cajero automático"], ["🏪", "Bodega", "bodega"], ["🛒", "Supermercado", "supermercado"], ["💱", "Casa de cambio", "casa de cambio"], ["🚻", "Baño", "baños públicos"]],

  barrios: {
  }
};
