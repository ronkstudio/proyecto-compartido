/* Zonas de Viena para el mapa (tarjeta #314): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS E INFORMACIÓN: OpenStreetMap (4/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.viena = {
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
    { id: "i-albertina", type: "info", name: "Tourist-Info Wien (Albertinaplatz)", address: "Albertinaplatz 1", ll: [48.20451, 16.36933] },
    { id: "p-brandstatte", type: "policia", name: "Policía (Brandstätte)", address: "Brandstätte 4", ll: [48.20963, 16.37216],
      note: "Para una urgencia llamá al 133 o al 112." },
    { id: "p-karlsplatz", type: "policia", name: "Policía (Karlsplatz)", address: "Kärntnertorpassage", ll: [48.20009, 16.36875] },
    { id: "p-stiftgasse", type: "policia", name: "Policía (Stiftgasse)", address: "Stiftgasse 2a", ll: [48.20197, 16.35509] },
    { id: "s-ottakring", type: "salud", name: "Klinik Ottakring", address: "Montleartstraße 37", ll: [48.21086, 16.30046],
      note: "Para una urgencia llamá al 144 o al 112." },
    { id: "s-favoriten", type: "salud", name: "Klinik Favoriten", address: "Kundratstraße 3", ll: [48.17355, 16.35102] },
    { id: "s-barmherzigen", type: "salud", name: "Hospital de las Hermanas de la Caridad", address: "Stumpergasse 13", ll: [48.19235, 16.34547] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Lugeck 2", ll: [48.20999, 16.37490] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Pestalozzigasse 4", ll: [48.20127, 16.37570] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Lugeck 1", ll: [48.20996, 16.37494] },
    { id: "c-co", type: "consul", name: "Embajada de Colombia", address: "Stadiongasse 6-8", ll: [48.20928, 16.35637] },
    { id: "c-uy", type: "consul", name: "Embajada de Uruguay", address: "Wallnerstraße 4", ll: [48.20961, 16.36696] },
    { id: "c-pe", type: "consul", name: "Embajada del Perú", address: "Mahlerstraße 7", ll: [48.20282, 16.37155] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "Renngasse 5", ll: [48.21262, 16.36678] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Argentinierstraße 34", ll: [48.19157, 16.37486] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Technikerstraße 2", ll: [48.19871, 16.37447] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Metternichgasse 3", ll: [48.19767, 16.38302] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Rennweg 27", ll: [48.19616, 16.38272] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Boltzmanngasse 16", ll: [48.22291, 16.35677] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Jaurèsgasse 12", ll: [48.19747, 16.38138] },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Laurenzerberg 2", ll: [48.21070, 16.37840] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Heßgasse 6", ll: [48.21418, 16.36427] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Opernring 3", ll: [48.20220, 16.36850] },
    { id: "t-vie", type: "transporte", name: "Aeropuerto de Viena (VIE)", address: "Schwechat", ll: [48.11030, 16.56970],
      note: "Se llega al centro con el tren CAT, trenes S-Bahn, colectivos o taxi." },
    { id: "t-hbf", type: "transporte", name: "Estación central (Wien Hauptbahnhof)", address: "Am Hauptbahnhof 1", ll: [48.18520, 16.37600] },
    { id: "t-west", type: "transporte", name: "Estación del Oeste (Westbahnhof)", address: "Europaplatz", ll: [48.19640, 16.33770] },
    { id: "t-mitte", type: "transporte", name: "Wien Mitte (tren CAT)", address: "Landstraßer Hauptstraße", ll: [48.20620, 16.38480] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Número único europeo.", href: "tel:112" },
    { icon: "💊", name: "Farmacias en el mapa", desc: "Busca farmacias cerca tuyo (Apotheke).", href: "https://www.google.com/maps/search/?api=1&query=Apotheke+Wien" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Vienna" }
  ],
  nearby: [["💊", "Farmacia", "Apotheke"], ["🏧", "Cajero", "Bankomat"], ["🏪", "Almacén", "Greißlerei"], ["📰", "Kiosco", "Trafik"], ["🛒", "Supermercado", "Supermarkt"], ["🧺", "Lavandería", "Waschsalon"], ["🧳", "Guardaequipaje", "Gepäckaufbewahrung"], ["🍨", "Heladería", "Eissalon"]],

  barrios: {
  }
};
