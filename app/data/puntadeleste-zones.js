/* Zonas de Punta del Este para el mapa (tarjeta #436): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, TERMINALES Y OFICINAS DE TURISMO: OpenStreetMap (23/12/2026).
   En Punta del Este no hay embajadas: están en Montevideo. Van en el canal de búsqueda.
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.puntadeleste = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Ayuda al turista", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales", icon: "🏥", color: "#e03131" },
    transporte: { name: "Aeropuertos y terminales", icon: "🚉", color: "#5f3dc4" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" }
  },
  help: [
    { id: "cons-ar", type: "consul", name: "Argentina · Embajada en Montevideo", address: "Cuareim 1470, Centro, Montevideo", ll: [-34.90361, -56.19034], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-br", type: "consul", name: "Brasil · Embajada en Montevideo", address: "Bulevar General Artigas 1394, Parque Rodó, Montevideo", ll: [-34.90292, -56.16366], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-cl", type: "consul", name: "Chile · Embajada en Montevideo", address: "Guipúzcoa 455, Punta Carretas, Montevideo", ll: [-34.92317, -56.15592], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-co", type: "consul", name: "Colombia · Embajada en Montevideo", address: "Juan María Pérez 2706, Punta Carretas, Montevideo", ll: [-34.91717, -56.15466], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-es", type: "consul", name: "España · Embajada en Montevideo", address: "Libertad 2738, Pocitos, Montevideo", ll: [-34.90938, -56.15427], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-it", type: "consul", name: "Italia · Embajada en Montevideo", address: "José Benito Lamas 2857, Pocitos, Montevideo", ll: [-34.91275, -56.15422], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-mx", type: "consul", name: "México · Embajada en Montevideo", address: "25 de Mayo 512, Ciudad Vieja, Montevideo", ll: [-34.90585, -56.2053], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-pe", type: "consul", name: "Perú · Embajada en Montevideo", address: "Plaza Independencia 737, Ciudad Vieja, Montevideo", ll: [-34.90586, -56.20021], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada en Montevideo", address: "Doctor Lauro Muller 1776, Parque Rodó, Montevideo", ll: [-34.91354, -56.17624], far: true,
      note: "Está en Montevideo, a unas dos horas en bus. Ayuda a sus ciudadanos: pasaportes y documentos." },
    { id: "i-peninsula", type: "info", name: "Información turística", address: "Península", ll: [-34.96429, -54.95101] },
    { id: "i-maldonado", type: "info", name: "Información turística de Maldonado", address: "Maldonado", ll: [-34.92097, -54.97023] },
    { id: "p-seccional10", type: "policia", name: "Policía de la península", address: "Calle 10, Península", ll: [-34.96500, -54.95092],
      note: "Para una urgencia llamá al 911." },
    { id: "p-jefatura", type: "policia", name: "Jefatura de Policía de Maldonado", address: "25 de Mayo, Maldonado", ll: [-34.90968, -54.95842], far: true },
    { id: "p-labarra", type: "policia", name: "Comisaría de La Barra", address: "La Barra", ll: [-34.91131, -54.86454], far: true },
    { id: "p-jignacio", type: "policia", name: "Policía de José Ignacio", address: "José Ignacio", ll: [-34.84580, -54.63702], far: true },
    { id: "s-cantegril", type: "salud", name: "Sanatorio Cantegril", address: "Punta del Este", ll: [-34.92998, -54.94338],
      note: "Para una urgencia llamá al 911 o al 105." },
    { id: "s-mautone", type: "salud", name: "Sanatorio Mautone", address: "Maldonado", ll: [-34.91433, -54.96199] },
    { id: "s-maldonado", type: "salud", name: "Hospital de Maldonado", address: "Maldonado", ll: [-34.90609, -54.96720] },
    { id: "s-britanico", type: "salud", name: "Hospital Británico", address: "Avenida Orlando Pedragosa Sierra", ll: [-34.93084, -54.92329] },
    { id: "s-casmu", type: "salud", name: "CASMU", address: "Maldonado", ll: [-34.90675, -54.96353] },
    { id: "t-terminal", type: "transporte", name: "Terminal de ómnibus", address: "Boulevar Artigas", ll: [-34.95704, -54.93897] },
    { id: "t-maldonado", type: "transporte", name: "Terminal de Maldonado", address: "Maldonado", ll: [-34.91696, -54.95789], far: true },
    { id: "t-pdp", type: "transporte", name: "Aeropuerto de Punta del Este (PDP)", address: "Laguna del Sauce", ll: [-34.85469, -55.10415], far: true,
      note: "Está unos 20 kilómetros al oeste de la península." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Emergencias: 911", desc: "Para cualquier urgencia.", href: "tel:911" },
    { icon: "🚑", name: "Ambulancia: 105", desc: "Urgencias médicas.", href: "tel:105" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Punta+del+Este" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas en el mapa. La mayoría está en Montevideo.", href: "https://www.google.com/maps/search/?api=1&query=embajada+Montevideo" }
  ],
  nearby: [["💊", "Farmacia", "farmacia"], ["🏧", "Cajero", "cajero automático"], ["🏪", "Almacén", "almacén"], ["🏪", "Kiosco", "kiosco"], ["🛒", "Supermercado", "supermercado"], ["💱", "Casa de cambio", "casa de cambio"], ["🚻", "Baño", "baños públicos"]],

  barrios: {
  }
};
