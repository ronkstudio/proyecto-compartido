/* Lo que es propio de Singapur y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #280).
   Mismo formato que data/dubai-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/singapur.txt).
   Datos de transporte leídos en Wikipedia el 3/12/2026. Detalle en docs/fuentes-singapur.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.singapur;
  if (!X) return;
  X.local = {
    mapa: "Singapore",                           // se agrega a las búsquedas de Google Maps
    coordCentro: [1.2903, 103.8520],             // centro del mapa y del clima (Marina Bay)
    limitesMapa: [[1.15, 103.60], [1.48, 104.05]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [1, 103],                         // grados enteros para data/singapur-zones.js
    fuera: "Fuera del centro",
    pasaporte: "Pasaporte de Singapur",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: hawker centres, jardines, templos, miradores…",
    trasnoche: "Trasnoche en Singapur",
    interesNoche: "🌃 Terrazas, bares sobre el río y paseos nocturnos",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en bus o taxi",
    buscarEj: "¿Qué buscás? Hawker centres, jardines, templos, laksa…",
    rutaEj: "Ej.: Gardens by the Bay, Chinatown, Sentosa…",
    rutaEj2: "Ej.: Chinatown, Orchard Road, Marina Bay…",
    aerolineasEj: "Ej.: Singapore Airlines, Scoot, Aerolíneas Argentinas…",
    atajos: [["Hawker", { q: "hawker" }], ["Jardines", { q: "jardín" }]],
    moneda: { codigo: "SGD", nombre: "Dólar de Singapur", plural: "dólares de Singapur", aria: "Monto en dólares de Singapur", formato: "en-SG" },
    centro: { q: "Marina Bay", label: "Hasta el centro (Marina Bay)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Changi (SIN)", q: "Changi Airport" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Changi (SIN)", "https://www.changiairport.com/", "Sitio oficial del aeropuerto"],
      ["🚇", "LTA (autoridad de transporte)", "https://www.lta.gov.sg/", "Metro, buses y tarjetas de transporte, en la web oficial"]
    ],
    aeropuertoTips: ["La Línea Este–Oeste del metro llega al aeropuerto de Changi con un ramal.",
      "Tomá taxi solo en la parada oficial o con una app: no aceptes a quien te ofrece viaje dentro de la terminal.",
      "En el metro se paga con tarjeta bancaria sin contacto o con una tarjeta de transporte: mirá la web oficial de la LTA."],
    chips: [
      ["📱", "Singtel", "https://www.singtel.com/", "Una de las compañías de celular del país"],
      ["📱", "StarHub", "https://www.starhub.com/", "Otra de las compañías de celular"]
    ],
    chipsBuscar: "prepaid SIM card Singapore",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En los locales de las compañías venden chips prepagos: llevá tu pasaporte.",
      "Hay wifi en muchos centros comerciales, cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en casi todos lados; en los hawker centres y puestos chicos conviene tener efectivo.",
      "Cambiá en casas de cambio autorizadas o en cajeros de bancos, nunca en la calle.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dólares de Singapur."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, buses, aeropuerto y apps",
      acts: [
        ["🚇", "LTA: metro, buses y tarjetas", "https://www.lta.gov.sg/", "Líneas, tarjetas y recorridos, en la web oficial"],
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["El metro y los buses aceptan tarjetas sin contacto: apoyala al subir y también al bajar.",
        "Muchas estaciones y centros comerciales se conectan por pasajes bajo techo.",
        "Mirá siempre la web oficial: las líneas y las tarifas cambian con el tiempo."]
    },
    moverseSub: "Metro, buses, aeropuerto y taxis",
    /* Alquiler de auto: no conviene dentro de la ciudad. */
    autos: {
      intro: "Dentro de la ciudad conviene el metro, los buses y los taxis: la red de transporte llega a casi todos lados y estacionar es complicado.",
      acts: [
        ["🚗", "Hertz Singapur", "https://www.hertz.com.sg/", "Web oficial para alquilar"],
        ["🚗", "Avis Singapur", "https://www.avis.com.sg/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.com/", "Web oficial para alquilar"]
      ],
      tips: ["En Singapur se maneja por la izquierda.",
        "Para manejar, consultá en la web oficial del gobierno qué licencia piden a los visitantes.",
        "Algunas calles y autopistas cobran un peaje automático (ERP) según la hora: preguntá en la agencia cómo se paga.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play revisados uno por uno el 3/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["Grab", "Autos con chofer, taxis y comida a domicilio, la app más usada en el sudeste asiático.", 647268330, "com.grabtaxi.passenger"],
        ["Gojek", "Otra app de autos con chofer. Ves el precio antes de pedir.", 944875099, "com.gojek.app"],
        ["SimplyGo", "Para revisar los viajes y el saldo de tu tarjeta en el metro y los buses.", 667933103, "sg.com.transitlink"],
        ["Citymapper", "Cómo llegar en metro, colectivo o a pie, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Google Maps", "Recorridos en metro, colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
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
      ["🚇", "LTA: avisos del servicio", "Obras y cambios del metro y los buses.", "https://www.lta.gov.sg/"],
      ["📰", "Noticias de hoy", "Cortes, lluvias fuertes y cierres en las noticias del día.", "https://news.google.com/search?q=Singapore%20closure%20OR%20strike%20OR%20storm%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: van la agenda fija de data/singapur-hoy.js y agendas oficiales para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🎭", "Esplanade: cartelera", "https://www.esplanade.com/"],
      ["🏛️", "Museos nacionales de Singapur", "https://www.nhb.gov.sg/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Singapore Airlines", "https://www.singaporeair.com/"],
    ["Scoot", "https://www.flyscoot.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Qatar Airways", "https://www.qatarairways.com/"],
    ["Emirates", "https://www.emirates.com/"],
    ["Turkish Airlines", "https://www.turkishairlines.com/"],
    ["Lufthansa", "https://www.lufthansa.com/"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["Thai Airways", "https://www.thaiairways.com/en/manage/check-in.page"],
    ["AirAsia", "https://www.airasia.com/check-in/en/gb"]
    ],
    vueloAeropuertos: "Singapur tiene un aeropuerto principal, Changi (SIN), a unos 24 km al este del centro. La Línea Este–Oeste del metro llega hasta ahí.",
    /* Frases útiles: en Singapur se usa inglés en todos lados; frases en mandarín. */
    idioma: "zh-Latn",
    frases: [
    ["Nǐ hǎo", "Hola (mandarín)"],
    ["Xièxie", "Gracias"],
    ["Qǐng", "Por favor"],
    ["Zhè ge duōshao qián?", "¿Cuánto cuesta esto?"],
    ["Nǐ huì shuō yīngyǔ ma?", "¿Habla inglés?"],
    ["Cèsuǒ zài nǎlǐ?", "¿Dónde está el baño?"],
    ["Wǒ tīng bù dǒng", "No entiendo"],
    ["Jiùmìng!", "¡Ayuda!"],
    ["Shì", "Sí"],
    ["Bù shì", "No"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde el aeropuerto de Changi a tu alojamiento", "💳 Cómo pagar el transporte con tarjeta sin contacto", "🛂 Entrada: qué necesitás según tu pasaporte",
      "🌧️ Calor, humedad y reglas estrictas en Singapur", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
