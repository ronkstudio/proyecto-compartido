/* Zonas de Marrakech para el mapa (tarjeta #412): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   AYUDA AL TURISTA, POLICÍA, HOSPITALES Y CONSULADOS: ubicaciones de OpenStreetMap (11/12/2026). Las embajadas están en Rabat y
   los consulados de Estados Unidos y España en Casablanca: no hay representaciones de los países de la región en Marrakech.
   Confirmá la dirección en la web oficial de tu consulado antes de ir. Para emergencias, 19 (policía) o 15 (ambulancia).

   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.marrakech = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con urgencias", icon: "🏥", color: "#e03131" },
    consul: { name: "Embajadas y consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuerto, tren y buses", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-gueliz", type: "info", name: "Información turística · Guéliz", address: "Rue de Yougoslavie", ll: [31.63567, -8.01427] },
    { id: "p-turistica", type: "policia", name: "Policía turística · Yamaa el Fna", address: "Plaza Yamaa el Fna", ll: [31.62603, -7.98993],
      note: "Ahí se hace la denuncia si te roban en la medina. Para emergencias, llamá al 19." },
    { id: "p-gueliz", type: "policia", name: "Comisaría de Guéliz", address: "Rue Ibn Hanbal", ll: [31.63000, -8.00809] },
    { id: "p-prefectura", type: "policia", name: "Prefectura de Policía", address: "Boulevard Abou Oubeida Al Jarah", ll: [31.64701, -7.98759] },
    { id: "s-ibn-tofail", type: "salud", name: "Hospital Ibn Tofail", address: "Guéliz", ll: [31.64155, -8.01574] },
    { id: "s-ibn-zohr", type: "salud", name: "Hospital Ibn Zohr", address: "Boulevard El Yarmouk", ll: [31.61815, -7.99556] },
    { id: "s-antaki", type: "salud", name: "Hospital El Antaki", address: "Avenida Antaki", ll: [31.63666, -7.98475] },
    { id: "s-chu", type: "salud", name: "Centro Hospitalario Universitario Mohammed VI", address: "Boulevard Al Kouliyate", ll: [31.66335, -7.99563] },
    { id: "s-polyclinique", type: "salud", name: "Polyclínica del Sur", address: "Rue de Yougoslavie, Guéliz", ll: [31.63778, -8.01465] },
    { id: "cons-ar", type: "consul", name: "Argentina · Embajada en Rabat", address: "4, Avenue Mehdi Ben Barka, Rabat", ll: [33.96839, -6.84712], far: true,
      note: "Pasaportes, trámites y ayuda si te roban los documentos. Queda a unas horas de Marrakech." },
    { id: "cons-br", type: "consul", name: "Brasil � Embajada en Rabat", address: "38, Rue Hssain, Souissi, Rabat", ll: [33.95131, -6.84870], far: true,
      note: "Tr�mites y ayuda consular." },
    { id: "cons-co", type: "consul", name: "Colombia � Embajada en Rabat", address: "66, Rue Bani Aarouss, Rabat", ll: [33.95297, -6.82117], far: true,
      note: "Tr�mites y ayuda consular." },
    { id: "cons-it", type: "consul", name: "Italia � Embajada en Rabat", address: "Rue Idriss Al Azhar, Quartier Administratif, Rabat", ll: [34.02087, -6.82104], far: true,
      note: "Tr�mites y ayuda consular." },
    { id: "cons-mx", type: "consul", name: "M�xico � Embajada en Rabat", address: "Rabat", ll: [34.02090, -6.84160], far: true, aprox: true,
      note: "Tr�mites y ayuda consular. Confirm� la direcci�n en la web de la embajada." },
    { id: "cons-uy", type: "consul", name: "Uruguay � Embajada en Rabat", address: "Rabat", ll: [34.02090, -6.84160], far: true, aprox: true,
      note: "Tr�mites y ayuda consular. Confirm� la direcci�n en la web de la embajada." },
    { id: "cons-cl", type: "consul", name: "Chile · Embajada en Rabat", address: "66, Rue Bani Aarouss, Rabat", ll: [33.95292, -6.82103], far: true,
      note: "Trámites y ayuda consular." },
    { id: "cons-es", type: "consul", name: "España · Embajada en Rabat", address: "Avenue Mohammed VI, Rabat", ll: [33.96008, -6.82389], far: true,
      note: "Para trámites consulares, mirá antes en la web de la embajada." },
    { id: "cons-pe", type: "consul", name: "Perú · Embajada en Rabat", address: "16, Rue Ifrane, Rabat", ll: [34.01673, -6.82570], far: true,
      note: "Trámites y ayuda consular." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Consulado General en Casablanca", address: "Rue de la Mer, Casablanca", ll: [33.56663, -7.66330], far: true,
      note: "Atención a ciudadanos con turno." },
    { id: "t-aeropuerto", type: "transporte", name: "Aeropuerto Marrakech-Menara", address: "Menara", ll: [31.60587, -8.03246] },
    { id: "t-parada19", type: "transporte", name: "Parada del bus 19 al aeropuerto", address: "Aeropuerto", ll: [31.60042, -8.02622] },
    { id: "t-tren", type: "transporte", name: "Estación de tren de Marrakech", address: "Place de la Gare, Guéliz", ll: [31.63043, -8.01767] },
    { id: "t-buses", type: "transporte", name: "Terminal de buses de larga distancia", address: "Avenida de las Naciones Unidas", ll: [31.63607, -7.99896] },
    { id: "t-ctm", type: "transporte", name: "Estación CTM", address: "Rue Abou Bakr Seddik, Guéliz", ll: [31.62676, -8.02028] }
  ],
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa. Hay en todos los barrios.", href: "https://www.google.com/maps/search/?api=1&query=pharmacie+Marrakech" },
    { icon: "👮", name: "Policía turística", desc: "Emergencias: 19. En la medina hay policía turística.", href: "https://www.visitmorocco.com/es" },
    { icon: "📞", name: "Turismo de Marruecos", desc: "Información turística oficial del país.", href: "https://www.visitmorocco.com/es" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca embajadas y consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulat+Marrakech" }
  ],
  nearby: [["💊", "Farmacia", "pharmacie"], ["🏧", "Cajero", "ATM"], ["🏪", "Tienda (hanut)", "hanut"], ["🛒", "Supermercado", "supermarché"], ["🧺", "Lavandería", "laverie"], ["☕", "Café", "café"], ["🛁", "Hammam", "hammam"], ["👮", "Estación de policía", "police"]],

  barrios: {
  }
};
