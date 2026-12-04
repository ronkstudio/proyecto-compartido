/* Zonas de Santiago de Chile para el mapa (tarjeta #316): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, EMBAJADAS Y TERMINALES: OpenStreetMap (4/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.santiago = {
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
    { id: "i-sernatur", type: "info", name: "Oficina de información turística (centro)", address: "La Bolsa, Santiago", ll: [-33.44237, -70.65176] },
    { id: "p-central", type: "policia", name: "1ª Comisaría Santiago Central", address: "Santo Domingo 714", ll: [-33.43610, -70.64755],
      note: "Para una urgencia llamá al 133." },
    { id: "p-provi", type: "policia", name: "19ª Comisaría Providencia", address: "José Miguel Claro 300", ll: [-33.43213, -70.61964] },
    { id: "s-urgencia", type: "salud", name: "Hospital de Urgencia Asistencia Pública", address: "Curicó 345", ll: [-33.44401, -70.63810],
      note: "Para una urgencia llamá al 131." },
    { id: "s-salvador", type: "salud", name: "Hospital del Salvador", address: "Avenida Salvador 364", ll: [-33.43737, -70.62402] },
    { id: "s-santamaria", type: "salud", name: "Clínica Santa María", address: "Avenida Santa María 500", ll: [-33.43259, -70.62864] },
    { id: "s-alemana", type: "salud", name: "Clínica Alemana", address: "Avenida Vitacura 5951", ll: [-33.39248, -70.57274] },
    { id: "s-condes", type: "salud", name: "Clínica Las Condes", address: "Estoril 450", ll: [-33.38455, -70.53057] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Miraflores 285", ll: [-33.43921, -70.64529] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Avenida Apoquindo 3039", ll: [-33.41747, -70.59775] },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "Avenida Pedro de Valdivia 711", ll: [-33.42979, -70.61039] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Avenida Andrés Bello 1895", ll: [-33.42276, -70.61624] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Clemente Fabres 1050", ll: [-33.44148, -70.61868] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Condell 65", ll: [-33.43586, -70.62868] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Las Condes", ll: [-33.39665, -70.57550],
      note: "Confirmá la dirección en su web oficial antes de ir." },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Nueva Tajamar 555", ll: [-33.41603, -70.60615] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Avenida Andrés Bello 2800", ll: [-33.41256, -70.60450] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Avenida El Bosque Norte 125", ll: [-33.41587, -70.60055] },
    { id: "c-cn", type: "consul", name: "Embajada de China", address: "Avenida Pedro de Valdivia 550", ll: [-33.42804, -70.61010] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Avenida Ricardo Lyon 520", ll: [-33.42615, -70.60737] },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Nueva Tajamar 481", ll: [-33.41646, -70.60522] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Los Militares, Las Condes", ll: [-33.40588, -70.57030],
      note: "Confirmá la dirección en su web oficial antes de ir." },
    { id: "c-pe", type: "consul", name: "Embajada del Perú", address: "Avenida Andrés Bello 1751", ll: [-33.42351, -70.61819] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Félix de Amesti 128", ll: [-33.41465, -70.58178] },
    { id: "t-scl", type: "transporte", name: "Aeropuerto Arturo Merino Benítez (SCL)", address: "Pudahuel", ll: [-33.39278, -70.78556],
      note: "El aeropuerto principal de Chile." },
    { id: "t-central", type: "transporte", name: "Estación Central", address: "Alameda", ll: [-33.45194, -70.67889],
      note: "Trenes hacia el sur." },
    { id: "t-terminal", type: "transporte", name: "Terminal de buses Santiago", address: "Alameda 3850", ll: [-33.45400, -70.68820],
      note: "Buses de larga distancia." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Carabineros: 133", desc: "Policía, para urgencias.", href: "tel:133" },
    { icon: "🚑", name: "Ambulancia: 131", desc: "Urgencias médicas.", href: "tel:131" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Santiago+de+Chile" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embajada+Santiago+de+Chile" }
  ],
  nearby: [["💊", "Farmacia", "farmacia"], ["🏧", "Cajero", "cajero automático"], ["🏪", "Almacén", "almacén"], ["🍾", "Botillería", "botillería"], ["🛒", "Supermercado", "supermercado"], ["🚻", "Baño", "baños públicos"]],

  barrios: {
  }
};
