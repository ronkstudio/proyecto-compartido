/* Lo que es propio de Dubái y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #278).
   Mismo formato que data/estambul-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/dubai.txt).
   Datos de transporte leídos en Wikipedia el 2/12/2026. Detalle en docs/fuentes-dubai.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.dubai;
  if (!X) return;
  X.local = {
    mapa: "Dubai",                               // se agrega a las búsquedas de Google Maps
    coordCentro: [25.2048, 55.2708],             // centro del mapa y del clima (Downtown Dubai)
    limitesMapa: [[25.00, 55.05], [25.35, 55.45]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [25, 55],                         // grados enteros para data/dubai-zones.js
    fuera: "Fuera de Dubái",
    pasaporte: "Pasaporte de Dubái",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: zocos, rascacielos, playas, abras…",
    trasnoche: "Trasnoche en Dubái",
    interesNoche: "🌃 Terrazas, bares de hotel y paseos nocturnos",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en taxi",
    buscarEj: "¿Qué buscás? Zocos, playas, rascacielos, shawarma…",
    rutaEj: "Ej.: Burj Khalifa, Zoco del Oro, Dubai Marina…",
    rutaEj2: "Ej.: Deira, Jumeirah, Downtown Dubai…",
    aerolineasEj: "Ej.: Emirates, flydubai, Aerolíneas Argentinas…",
    atajos: [["Zocos", { q: "zoco" }], ["Playas", { q: "playa" }]],
    moneda: { codigo: "AED", nombre: "Dírham de los Emiratos", plural: "dírhams", aria: "Monto en dírhams", formato: "ar-AE" },
    centro: { q: "Downtown Dubai", label: "Hasta el centro (Downtown Dubai)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Dubái (DXB)", q: "Dubai International Airport" },
      { label: "Desde el aeropuerto Al Maktoum (DWC)", q: "Al Maktoum International Airport" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Dubái (DXB)", "https://www.dubaiairports.ae/", "Sitio oficial de los aeropuertos de Dubái"],
      ["🚇", "RTA (autoridad de transporte)", "https://www.rta.ae/", "Metro, tranvía, buses, abras y tarjeta Nol, en la web oficial"]
    ],
    aeropuertoTips: ["La Línea Roja del metro llega a las terminales 1 y 3 del aeropuerto de Dubái (DXB).",
      "Hay un segundo aeropuerto, Al Maktoum (DWC), hacia el sur: fijate desde cuál sale o a cuál llega tu vuelo.",
      "Tomá taxi solo en la fila oficial o con una app: no aceptes a quien te ofrece viaje dentro de la sala."],
    chips: [
      ["📱", "Etisalat (e&)", "https://www.etisalat.ae/", "Una de las dos grandes compañías de celular del país"],
      ["📱", "du", "https://www.du.ae/", "La otra gran compañía"]
    ],
    chipsBuscar: "prepaid SIM card Dubai",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En los locales de las compañías venden chips prepagos: llevá tu pasaporte.",
      "Hay wifi en muchos centros comerciales, cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en casi todos lados; en zocos y puestos chicos conviene tener efectivo.",
      "Cambiá en casas de cambio autorizadas o en cajeros de bancos, nunca en la calle.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dírhams."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, tranvía, abras, aeropuertos y apps",
      acts: [
        ["🚇", "RTA: metro, buses y tarjeta Nol", "https://www.rta.ae/", "Líneas, tarjeta y recorridos, en la web oficial"],
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["La tarjeta Nol sirve en metro, tranvía, buses, buses acuáticos y también taxis.",
        "En el metro hay que apoyar la tarjeta al subir y también al bajar.",
        "Mirá siempre la web oficial: las líneas y las tarifas cambian con el tiempo."]
    },
    moverseSub: "Metro, tranvía, abras, aeropuertos y taxis",
    /* Alquiler de auto: no conviene dentro de la ciudad. */
    autos: {
      intro: "Dentro de la ciudad conviene el metro y los taxis: las avenidas son anchas y muy rápidas, y el calor hace que no se camine entre zonas. Para salir al desierto o a otros emiratos, mirá las excursiones con guía.",
      acts: [
        ["🚗", "Sixt Emiratos", "https://www.sixt.ae/", "Web oficial para alquilar"],
        ["🚗", "Hertz Emiratos", "https://www.hertz.ae/en", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["En los Emiratos se maneja por la derecha.",
        "Para manejar, consultá en la web oficial del gobierno (u.ae) qué licencia piden a los visitantes.",
        "Las autopistas de Dubái tienen peajes automáticos (Salik): preguntá en la agencia cómo te los cobran.",
        "Hay muchos radares y las multas son altas: respetá siempre la velocidad marcada.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play revisados uno por uno el 3/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["Careem", "Autos con chofer, taxis y comida a domicilio, muy usada en Dubái.", 592978487, "com.careem.acma"],
        ["Uber", "Autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["RTA Dubai", "La app oficial del transporte: recorridos, horarios y saldo de la tarjeta Nol.", 426109507, "com.rta.rtadubai"],
        ["Citymapper", "Cómo llegar en metro, colectivo o a pie, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Google Maps", "Recorridos en metro, tranvía, colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍽️", "Para comer", [
        ["talabat", "Comida a domicilio.", 451001072, "com.talabat"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "Para hablar con tu alojamiento y con quien viajás.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["🚇", "RTA: avisos del servicio", "Obras y cambios del metro, tranvía y buses.", "https://www.rta.ae/"],
      ["📰", "Noticias de hoy", "Cortes, lluvias fuertes y cierres en las noticias del día.", "https://news.google.com/search?q=Dubai%20closure%20OR%20strike%20OR%20storm%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: van la agenda fija de data/dubai-hoy.js y agendas oficiales para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🎭", "Dubai Opera: cartelera", "https://www.dubaiopera.com/"],
      ["🏛️", "Dubai Culture: museos y sitios", "https://www.dubaiculture.gov.ae/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Emirates", "https://www.emirates.com/"],
    ["flydubai", "https://www.flydubai.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["Lufthansa", "https://www.lufthansa.com/"],
    ["Air France", "https://www.airfrance.com/"],
    ["Turkish Airlines", "https://www.turkishairlines.com/"],
    ["Qatar Airways", "https://www.qatarairways.com/"],
    ["Etihad", "https://www.etihad.com/en/manage/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["Singapore Airlines", "https://www.singaporeair.com/en_UK/us/travel-info/check-in/"]
    ],
    vueloAeropuertos: "Dubái tiene dos aeropuertos: Dubai International (DXB), el principal, con metro, y Al Maktoum (DWC), hacia el sur. Fijate a cuál llega tu vuelo: cambia cómo vas al alojamiento.",
    /* Frases útiles en árabe: la frase va como se escribe y abajo se explica. */
    idioma: "ar",
    frases: [
    ["As-salamu alaykum", "Hola (la paz sea contigo)"],
    ["Shukran", "Gracias"],
    ["Min fadlak", "Por favor"],
    ["Bikam hatha?", "¿Cuánto cuesta esto?"],
    ["Hal tatakallam al-ingliziya?", "¿Habla inglés?"],
    ["Ayna al-hammam?", "¿Dónde está el baño?"],
    ["La afham", "No entiendo"],
    ["Musa'ada!", "¡Ayuda!"],
    ["Na'am", "Sí"],
    ["La", "No"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde el aeropuerto de Dubái a tu alojamiento", "💳 Cómo pagar el transporte con la tarjeta Nol", "🛂 Visa: qué necesitás para entrar",
      "🌡️ Calor y costumbres en Emiratos", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
