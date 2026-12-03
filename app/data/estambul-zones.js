/* Zonas de Estambul para el mapa (tarjeta #274): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA: oficina de información de OpenStreetMap (tourism=information, 2/12/2026).
   POLICÍA: comisarías de OpenStreetMap (amenity=police, 2/12/2026). Para emergencias, siempre el 112.
   HOSPITALES: hospitales de OpenStreetMap del 2/12/2026. Antes de ir, llamá al 112 o consultá por teléfono si atienden urgencias.
   CONSULADOS: consulados de OpenStreetMap (office=diplomatic, 2/12/2026), con la calle que figura en el mapa. Chile, Colombia, Uruguay y Perú
   figuran solo como consulados honorarios: confirmá en la web oficial de tu cancillería si atienden a viajeros.

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.estambul = {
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
    { id: "i-aksaray", type: "info", name: "Oficina de información turística de Aksaray", address: "Plaza de Aksaray", ll: [41.01130, 28.94897],
      note: "Punto de información turística; confirmá en el lugar cómo atienden." },
    { id: "p-beyoglu", type: "policia", name: "Comisaría de Beyoğlu", address: "Koca Ağa Sokak, Beyoğlu", ll: [41.03411, 28.98073] },
    { id: "p-kadikoy", type: "policia", name: "Comisaría del muelle de Kadıköy", address: "Rıhtım Caddesi, Kadıköy", ll: [40.99050, 29.01997] },
    { id: "s-sisli", type: "salud", name: "Hospital Şişli Hamidiye Etfal", address: "Şişli", ll: [41.03750, 28.99001],
      note: "Hospital público. Llamá al 112 para una urgencia." },
    { id: "s-aktif", type: "salud", name: "Aktif International Hospital", address: "Üsküdar", ll: [41.02302, 29.01741] },
    { id: "s-florence", type: "salud", name: "Hospital Florence Nightingale", address: "Şişli", ll: [41.06321, 29.00424] },
    { id: "s-uskudar", type: "salud", name: "Hospital público de Üsküdar", address: "Üsküdar", ll: [41.01576, 29.03890] },
    { id: "s-goztepe", type: "salud", name: "Hospital de la ciudad de Göztepe", address: "Göztepe, Kadıköy", ll: [40.98715, 29.05652] },
    { id: "s-acibadem", type: "salud", name: "Hospital Acıbadem Kadıköy", address: "Kadıköy", ll: [41.00727, 29.04289] },
    { id: "c-argentina", type: "consul", name: "Consulado General de Argentina", address: "Asker Ocağı Caddesi, Şişli", ll: [41.04002, 28.99206] },
    { id: "c-brasil", type: "consul", name: "Consulado General de Brasil", address: "Asker Ocağı Caddesi, Şişli", ll: [41.04007, 28.99200] },
    { id: "c-espana", type: "consul", name: "Consulado General de España", address: "Karanfil Aralığı, Levent", ll: [41.08145, 29.01616] },
    { id: "c-italia", type: "consul", name: "Consulado General de Italia", address: "Tom Tom Kaptan Sokak, Beyoğlu", ll: [41.02973, 28.97734] },
    { id: "c-mexico", type: "consul", name: "Consulado General de México", address: "Lale Sokağı, Levent", ll: [41.07914, 29.01634] },
    { id: "c-chile", type: "consul", name: "Consulado honorario de Chile", address: "Ahi Evran Caddesi", ll: [41.11256, 29.02023],
      note: "Consulado honorario: confirmá si atiende a viajeros." },
    { id: "c-colombia", type: "consul", name: "Consulado honorario de Colombia", address: "Ali Kaya Sokağı", ll: [41.07922, 29.01037],
      note: "Consulado honorario: confirmá si atiende a viajeros." },
    { id: "c-uruguay", type: "consul", name: "Consulado honorario de Uruguay", address: "Muallim Naci Caddesi", ll: [41.05072, 29.03193],
      note: "Consulado honorario: confirmá si atiende a viajeros." },
    { id: "c-peru", type: "consul", name: "Consulado honorario del Perú", address: "Büyükdere Caddesi", ll: [41.06624, 28.99671],
      note: "Consulado honorario: confirmá si atiende a viajeros." },
    { id: "t-ist", type: "transporte", name: "Aeropuerto de Estambul (IST)", address: "Arnavutköy", ll: [41.27487, 28.73227],
      note: "El aeropuerto principal, en el lado europeo, lejos del centro." },
    { id: "t-saw", type: "transporte", name: "Aeropuerto Sabiha Gökçen (SAW)", address: "Pendik", ll: [40.89433, 29.31181],
      note: "El segundo aeropuerto, en el lado asiático." },
    { id: "t-sirkeci", type: "transporte", name: "Estación de Sirkeci", address: "Sirkeci, Eminönü", ll: [41.01521, 28.97635],
      note: "Estación histórica junto al tranvía y el muelle de Eminönü." },
    { id: "t-yenikapi", type: "transporte", name: "Estación de Yenikapı", address: "Yenikapı, Fatih", ll: [41.00477, 28.95240],
      note: "Nudo de metro y Marmaray en el lado europeo." },
    { id: "t-eminonu", type: "transporte", name: "Muelle de Eminönü", address: "Eminönü, Fatih", ll: [41.01758, 28.97518],
      note: "Ferries y paseos en barco hacia Kadıköy y el Bósforo." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren el mapa). */
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Policía, ambulancia y bomberos en Turquía.", href: "tel:112" },
    { icon: "🇨🇱", name: "Consulado de Chile", desc: "Buscalo en el mapa y confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=Consulate+of+Chile+Istanbul" },
    { icon: "🇨🇴", name: "Consulado de Colombia", desc: "Buscalo en el mapa y confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=Consulate+of+Colombia+Istanbul" },
    { icon: "🇺🇾", name: "Consulado de Uruguay", desc: "Buscalo en el mapa y confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=Consulate+of+Uruguay+Istanbul" },
    { icon: "💊", name: "Farmacias (eczane)", desc: "Farmacias cerca, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=eczane+Istanbul" },
    { icon: "🇺🇸", name: "Consulado de Estados Unidos", desc: "Buscalo en el mapa y confirmá la dirección en su web oficial.", href: "https://www.google.com/maps/search/?api=1&query=US+Consulate+General+Istanbul" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulate+Istanbul" }
  ],
  nearby: [["💊", "Farmacia (eczane)", "eczane"], ["🏧", "Cajero", "ATM"], ["🏪", "Almacén (bakkal)", "bakkal"], ["🛒", "Supermercado", "market"], ["🧺", "Lavandería", "çamaşırhane"], ["🚻", "Baño", "public toilet"]],

  barrios: {
  }
};
