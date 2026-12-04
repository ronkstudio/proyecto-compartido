/* Zonas de Montevideo para el mapa (tarjeta #324): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, EMBAJADAS Y TERMINALES: OpenStreetMap (4/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.montevideo = {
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
    { id: "i-vieja", type: "info", name: "Centro de información turística", address: "Calle Piedras, Ciudad Vieja", ll: [-34.90581, -56.21114] },
    { id: "p-jefatura", type: "policia", name: "Jefatura de Policía de Montevideo", address: "Calle Carlos Quijano", ll: [-34.90645, -56.18891],
      note: "Para una urgencia llamá al 911." },
    { id: "s-maciel", type: "salud", name: "Hospital Maciel", address: "25 de Mayo, Ciudad Vieja", ll: [-34.90835, -56.21186],
      note: "Para una urgencia llamá al 911 o al 105." },
    { id: "s-clinicas", type: "salud", name: "Hospital de Clínicas", address: "Parque Batlle", ll: [-34.89153, -56.15178] },
    { id: "s-britanico", type: "salud", name: "Hospital Británico", address: "Avenida Italia", ll: [-34.89457, -56.16254] },
    { id: "s-italiano", type: "salud", name: "Hospital Italiano", address: "Avenida 8 de Octubre", ll: [-34.89580, -56.16432] },
    { id: "s-pasteur", type: "salud", name: "Hospital Pasteur", address: "Calle José Antonio Cabrera", ll: [-34.87506, -56.13843] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Calle Cuareim", ll: [-34.90361, -56.19034] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Bulevar General Artigas", ll: [-34.90292, -56.16366] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Calle Guipúzcoa", ll: [-34.92317, -56.15592] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Calle Juan María Pérez", ll: [-34.91717, -56.15466] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Calle Libertad 2738", ll: [-34.90938, -56.15427] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Calle José Benito Lamas 2857", ll: [-34.91275, -56.15422] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Calle 25 de Mayo", ll: [-34.90585, -56.20530] },
    { id: "c-pe", type: "consul", name: "Embajada de Perú", address: "Plaza Independencia", ll: [-34.90586, -56.20021] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Calle Lauro Muller 1776", ll: [-34.91354, -56.17624] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Calle Marco Bruto 1073", ll: [-34.90839, -56.13791] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Avenida Uruguay 853", ll: [-34.90342, -56.19819] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Calle La Cumparsita", ll: [-34.91424, -56.18401] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Avenida Doctor Francisco Soca 1128", ll: [-34.90872, -56.15348] },
    { id: "c-cn", type: "consul", name: "Embajada de China", address: "Calle Miraflores, Carrasco", ll: [-34.89000, -56.06206] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Bulevar General Artigas", ll: [-34.91156, -56.16351] },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Plaza Independencia", ll: [-34.90585, -56.19993] },
    { id: "c-py", type: "consul", name: "Embajada de Paraguay", address: "Bulevar General Artigas", ll: [-34.90459, -56.16351] },
    { id: "t-mvd", type: "transporte", name: "Aeropuerto Internacional de Carrasco (MVD)", address: "Ruta 101, Canelones", ll: [-34.83202, -56.02226],
      note: "El aeropuerto principal del país." },
    { id: "t-trescruces", type: "transporte", name: "Terminal Tres Cruces", address: "Bulevar General Artigas 1825", ll: [-34.89389, -56.16690] }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Para cualquier urgencia.", href: "tel:911" },
    { icon: "🚑", name: "Ambulancia: 105", desc: "Urgencias médicas.", href: "tel:105" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Montevideo" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embajada+Montevideo" }
  ],
  nearby: [["💊", "Farmacia", "farmacia"], ["🏧", "Cajero", "cajero automático"], ["🏪", "Almacén", "almacén"], ["🏪", "Kiosco", "kiosco"], ["🛒", "Supermercado", "supermercado"], ["💱", "Casa de cambio", "casa de cambio"], ["🚻", "Baño", "baños públicos"]],

  barrios: {
  }
};
