/* Zonas de San Pablo para el mapa (tarjeta #388): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, INFORMACIÓN, ESTACIONES Y AEROPUERTOS: OpenStreetMap (8/12/2026).
   CONSULADOS: lista de Wikivoyage (San Pablo), ubicaciones de OpenStreetMap (8/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.sanpablo = {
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
    { id: "i-paulista", type: "info", name: "Información turística de la Avenida Paulista", address: "Avenida Paulista", ll: [-23.56010, -46.65842] },
    { id: "i-republica", type: "info", name: "Central de Información Turística República", address: "Praça da República", ll: [-23.54437, -46.64302] },
    { id: "p-primera", type: "policia", name: "1ª Delegacia de Polícia", address: "Centro", ll: [-23.55700, -46.63432],
      note: "Para una urgencia llamá al 190." },
    { id: "p-tercera", type: "policia", name: "3ª Delegacia de Polícia", address: "Rua Aurora, Centro", ll: [-23.53935, -46.63969] },
    { id: "p-base-paulista", type: "policia", name: "Base Comunitaria de Seguridad", address: "Avenida Paulista", ll: [-23.56184, -46.65632] },
    { id: "p-posto-paulista", type: "policia", name: "Puesto policial de la Avenida Paulista", address: "Avenida Paulista", ll: [-23.55821, -46.66044] },
    { id: "s-sirio", type: "salud", name: "Hospital Sírio-Libanês", address: "Bela Vista", ll: [-23.55746, -46.65377],
      note: "Para una urgencia médica llamá al 192 (SAMU)." },
    { id: "s-santa-catarina", type: "salud", name: "Hospital Santa Catarina", address: "Avenida Paulista", ll: [-23.56962, -46.64533] },
    { id: "s-clinicas", type: "salud", name: "Hospital das Clínicas (Universidad de San Pablo)", address: "Cerqueira César", ll: [-23.55702, -46.66993] },
    { id: "s-brigadeiro", type: "salud", name: "Hospital Municipal Brigadeiro", address: "Bela Vista", ll: [-23.58287, -46.66738] },
    { id: "s-alemao", type: "salud", name: "Hospital Alemão Oswaldo Cruz", address: "Paraíso", ll: [-23.56929, -46.64300] },
    { id: "s-beneficencia", type: "salud", name: "Hospital Beneficência Portuguesa", address: "Bela Vista", ll: [-23.56739, -46.64154] },
    { id: "cons-ar", type: "consul", name: "Argentina · Consulado General", address: "Avenida Paulista 2313", ll: [-23.55719, -46.66179] },
    { id: "cons-cn", type: "consul", name: "China · Consulado General", address: "Rua Estados Unidos 1071", ll: [-23.56947, -46.6655] },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Consulado General", address: "Rua Henri Dunant 500", ll: [-23.62906, -46.69674] },
    { id: "cons-fr", type: "consul", name: "Francia · Consulado General", address: "Avenida Paulista 1842", ll: [-23.55965, -46.65801] },
    { id: "cons-jp", type: "consul", name: "Japón · Consulado General", address: "Avenida Paulista 854", ll: [-23.56567, -46.65073] },
    { id: "cons-gb", type: "consul", name: "Reino Unido · Consulado", address: "Rua Ferreira de Araújo 741", ll: [-23.56415, -46.69798] },
    { id: "cons-ch", type: "consul", name: "Suiza · Consulado", address: "Avenida Paulista 1754", ll: [-23.56023, -46.65748] },
    { id: "cons-ca", type: "consul", name: "Canadá · Consulado General", address: "Avenida das Nações Unidas 12901", ll: [-23.61042, -46.697] },
    { id: "t-cgh", type: "transporte", name: "Aeropuerto de Congonhas (CGH)", address: "Zona sur", ll: [-23.62745, -46.65753] },
    { id: "t-gru", type: "transporte", name: "Aeropuerto Internacional de Guarulhos (GRU)", address: "Guarulhos", ll: [-23.43784, -46.46577] },
    { id: "t-se", type: "transporte", name: "Estación Sé (metro)", address: "Centro", ll: [-23.55044, -46.63345] },
    { id: "t-luz", type: "transporte", name: "Estación Luz (metro y trenes)", address: "Luz", ll: [-23.53539, -46.63444] },
    { id: "t-barrafunda", type: "transporte", name: "Estación Palmeiras-Barra Funda", address: "Barra Funda", ll: [-23.52546, -46.66751] },
    { id: "t-paulista", type: "transporte", name: "Estación Paulista (metro)", address: "Avenida Paulista", ll: [-23.55532, -46.66195] },
    { id: "t-julioprestes", type: "transporte", name: "Estación Júlio Prestes", address: "Campos Elíseos", ll: [-23.53322, -46.64056] }
  ],
  channels: [
    { icon: "🗺️", name: "Visite São Paulo", desc: "La web oficial de turismo de la ciudad.", href: "https://www.visitesaopaulo.com/" },
    { icon: "🚇", name: "Metro de San Pablo", desc: "Líneas, estado del servicio y avisos.", href: "https://www.metro.sp.gov.br/" },
    { icon: "💊", name: "Farmacias", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Consulado de Chile", desc: "Buscalo en el mapa y confirmá la dirección y los días de atención en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Chile+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Consulado de Colombia", desc: "Buscalo en el mapa y confirmá la dirección y los días de atención en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Colombia+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Consulado de España", desc: "Buscalo en el mapa y confirmá la dirección y los días de atención en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Espa%C3%B1a+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Consulado de Italia", desc: "Buscalo en el mapa y confirmá la dirección y los días de atención en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Italia+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Consulado de México", desc: "Buscalo en el mapa y confirmá la dirección y los días de atención en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=consulado+M%C3%A9xico+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Consulado de Perú", desc: "Buscalo en el mapa y confirmá la dirección y los días de atención en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Per%C3%BA+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Consulado de Uruguay", desc: "Buscalo en el mapa y confirmá la dirección y los días de atención en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Uruguay+S%C3%A3o+Paulo" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas y consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulado+S%C3%A3o+Paulo" }
  ],
  nearby: [["💊", "Farmacia", "farmácia"], ["🏧", "Cajero", "caixa eletrônico"], ["🏪", "Almacén o kiosco", "mercadinho"], ["🛒", "Supermercado", "supermercado"], ["🥖", "Panadería", "padaria"], ["🧺", "Lavandería", "lavanderia"], ["🚻", "Baño", "banheiro público"]],

  barrios: {
  }
};
