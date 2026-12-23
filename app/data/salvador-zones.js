/* Zonas de Salvador de Bahía para el mapa (tarjeta #438): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, TERMINALES, OFICINAS DE TURISMO Y CONSULADOS: OpenStreetMap (23/12/2026); las direcciones de los
   consulados salen de la ubicación en el mapa y son aproximadas.
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.salvador = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Ayuda al turista", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales", icon: "🏥", color: "#e03131" },
    transporte: { name: "Aeropuerto y terminales", icon: "🚉", color: "#5f3dc4" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" }
  },
  help: [
    { id: "i-saltur", type: "info", name: "Información turística del Elevador Lacerda", address: "Praça Visconde de Cayru, Comércio", ll: [-12.97315, -38.51362] },
    { id: "i-barra", type: "info", name: "Información turística de la Barra", address: "Barra", ll: [-13.00982, -38.53090] },
    { id: "i-cruceros", type: "info", name: "Terminal de Cruceros", address: "Comércio", ll: [-12.96872, -38.51214] },
    { id: "p-turista", type: "policia", name: "Comisaría de protección al turista", address: "Pelourinho", ll: [-12.97406, -38.50924],
      note: "Comisaría especializada en turistas, en el centro histórico. Para una urgencia llamá al 190." },
    { id: "p-pmbarra", type: "policia", name: "Policía Militar de la Barra", address: "Barra", ll: [-13.00048, -38.50335], far: true },
    { id: "p-pmrv", type: "policia", name: "Policía Militar de Rio Vermelho", address: "Rio Vermelho", ll: [-13.00955, -38.49132], far: true },
    { id: "p-federal", type: "policia", name: "Policía Federal", address: "Salvador", ll: [-12.96264, -38.50760], far: true,
      note: "Es donde se tramita la extensión de la estadía en Brasil." },
    { id: "s-portugues", type: "salud", name: "Hospital Português", address: "Barra", ll: [-13.00304, -38.52487],
      note: "Hospital privado cerca de la Barra. Pedí el seguro de viaje antes de que te atiendan." },
    { id: "s-2julho", type: "salud", name: "Hospital 2 de Julho", address: "Barra", ll: [-13.00588, -38.53260],
      note: "Hospital cerca de la Barra. Para una urgencia llamá al 192." },
    { id: "s-alianca", type: "salud", name: "Hospital Aliança", address: "Rio Vermelho", ll: [-13.00079, -38.48024], far: true,
      note: "Hospital privado en la costa." },
    { id: "s-hge", type: "salud", name: "Hospital Geral do Estado", address: "Brotas", ll: [-12.99491, -38.48825], far: true,
      note: "Hospital público con guardia." },
    { id: "s-bahia", type: "salud", name: "Hospital da Bahia", address: "Pituba", ll: [-12.98769, -38.45078], far: true,
      note: "Hospital privado en la zona de la Pituba." },
    { id: "cons-es", type: "consul", name: "España · Consulado General en Salvador", address: "Avenida Oceânica, Barra", ll: [-13.00978, -38.53103], aprox: true,
      note: "Pasaportes, trámites y ayuda si te roban los documentos. Dirección según la ubicación en el mapa." },
    { id: "cons-it", type: "consul", name: "Italia · Consulado en Salvador", address: "Avenida Sete de Setembro 1238, Centro", ll: [-12.98583, -38.52033], aprox: true,
      note: "Pasaportes, trámites y ayuda si te roban los documentos. Dirección según la ubicación en el mapa." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Consulado en Salvador", address: "Rua Frei Vicente 20, Centro Histórico", ll: [-12.97313, -38.50852], aprox: true,
      note: "Pasaportes, trámites y ayuda si te roban los documentos. Dirección según la ubicación en el mapa." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado Honorario en Salvador", address: "Avenida Tancredo Neves, Caminho das Árvores", ll: [-12.98144, -38.45607], far: true, aprox: true,
      note: "Consulado honorario: para trámites y ayuda mayor consultá a la embajada de Chile en Brasilia. Dirección según la ubicación en el mapa." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Agencia Consular en Salvador", address: "Avenida Tancredo Neves, Caminho das Árvores", ll: [-12.98405, -38.45340], far: true, aprox: true,
      note: "Agencia consular: para pasaportes y trámites mayores consultá al consulado de Estados Unidos más cercano. Dirección según la ubicación en el mapa." },
    { id: "t-aeropuerto", type: "transporte", name: "Aeropuerto de Salvador (SSA)", address: "Aeroporto", ll: [-12.91444, -38.33406], far: true,
      note: "Está unos 28 kilómetros del centro; hay metro y taxis." },
    { id: "t-rodoviaria", type: "transporte", name: "Terminal de buses de larga distancia", address: "Rodoviária", ll: [-12.89669, -38.44490], far: true },
    { id: "t-lapa", type: "transporte", name: "Estación Lapa", address: "Lapa", ll: [-12.98295, -38.51149],
      note: "Terminal de buses y metro; desde acá salen buses a la Barra." },
    { id: "t-ferry", type: "transporte", name: "Terminal de ferris a Itaparica", address: "São Joaquim", ll: [-12.95211, -38.50358], far: true },
    { id: "t-nautico", type: "transporte", name: "Terminal Turístico Náutico", address: "Comércio", ll: [-12.97164, -38.51529] }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Policía: 190", desc: "Para cualquier urgencia policial.", href: "tel:190" },
    { icon: "🚑", name: "Ambulancia: 192", desc: "Urgencias médicas.", href: "tel:192" },
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farm%C3%A1cia+Salvador+Bahia" },
    { icon: "🛂", name: "Embajada o consulado de Argentina", desc: "Busca la sede más cercana en el mapa; la embajada está en Brasilia.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Argentina+Salvador+Bahia" },
    { icon: "🛂", name: "Embajada o consulado de Colombia", desc: "Busca la sede más cercana en el mapa; la embajada está en Brasilia.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Col%C3%B4mbia+Salvador+Bahia" },
    { icon: "🛂", name: "Embajada o consulado de México", desc: "Busca la sede más cercana en el mapa; la embajada está en Brasilia.", href: "https://www.google.com/maps/search/?api=1&query=consulado+M%C3%A9xico+Salvador+Bahia" },
    { icon: "🛂", name: "Embajada o consulado de Perú", desc: "Busca la sede más cercana en el mapa; la embajada está en Brasilia.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Peru+Salvador+Bahia" }
  ],
  nearby: [["💊", "Farmacia", "Farmácia"], ["🏧", "Cajero", "Caixa eletrônico"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Almacén (mercadinho)", "Mercadinho"], ["📰", "Kiosco (banca)", "Banca de jornal"], ["🥖", "Panadería", "Padaria"], ["☕", "Café", "Café"], ["👮", "Comisaría", "Delegacia"]],

  barrios: {
  }
};
