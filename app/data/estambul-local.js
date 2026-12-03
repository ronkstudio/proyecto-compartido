/* Lo que es propio de Estambul y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #274).
   Mismo formato que data/nuevayork-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/estambul.txt).
   Direcciones web abiertas el 2/12/2026. Detalle en docs/fuentes-estambul.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.estambul;
  if (!X) return;
  X.local = {
    mapa: "Istanbul",                            // se agrega a las búsquedas de Google Maps
    coordCentro: [41.0082, 28.9784],             // centro del mapa y del clima (Sultanahmet)
    limitesMapa: [[40.96, 28.90], [41.12, 29.10]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [41, 28],                         // grados enteros para data/estambul-zones.js
    fuera: "Fuera de Estambul",
    pasaporte: "Pasaporte de Estambul",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: mezquitas, hammams, bazares, ferris…",
    trasnoche: "Trasnoche en Estambul",
    interesNoche: "🌃 Bares, terrazas y música",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en tranvía, ferry o taxi",
    buscarEj: "¿Qué buscás? Mezquitas, hammams, bazares, pescado…",
    rutaEj: "Ej.: Santa Sofía, Gran Bazar, Torre de Gálata…",
    rutaEj2: "Ej.: Sultanahmet, Beyoğlu, Kadıköy…",
    aerolineasEj: "Ej.: Turkish Airlines, Pegasus, Aerolíneas Argentinas…",
    atajos: [["Mezquitas", { q: "mezquita" }], ["Hammam", { q: "hammam" }]],
    moneda: { codigo: "TRY", nombre: "Lira turca", plural: "liras turcas", aria: "Monto en liras turcas", formato: "tr-TR" },
    centro: { q: "Sultanahmet, Istanbul", label: "Hasta el centro (Sultanahmet)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Estambul (IST)", q: "Istanbul Airport" },
      { label: "Desde el aeropuerto Sabiha Gökçen (SAW)", q: "Sabiha Gökçen International Airport" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Estambul (IST)", "https://www.istairport.com/", "Sitio oficial del aeropuerto"],
      ["✈️", "Aeropuerto Sabiha Gökçen (SAW)", "https://www.sgairport.com/", "Sitio oficial del aeropuerto"],
      ["🚌", "Havaist (micros del aeropuerto)", "https://www.havaist.com/", "Micros desde y hacia los aeropuertos"],
      ["🚌", "İETT (colectivos)", "https://www.iett.istanbul/", "Líneas y recorridos de los colectivos de la ciudad"]
    ],
    aeropuertoTips: ["Desde el aeropuerto de Estambul sale la línea de metro M11 hacia Gayrettepe y también hay micros Havaist y colectivos de la ciudad.",
      "Desde Sabiha Gökçen, la línea M4 llega hasta el aeropuerto, y los micros Havaist van hacia Taksim y Kadıköy.",
      "Tomá taxi solo en la fila oficial frente a las terminales: nunca aceptes a quien te ofrece viaje dentro del edificio.",
      "El viaje en taxi desde el aeropuerto de Estambul hasta el centro lleva aproximadamente una hora."],
    chips: [
      ["📱", "Turkcell", "https://www.turkcell.com.tr/", "Una de las grandes compañías de celular"],
      ["📱", "Vodafone Turquía", "https://www.vodafone.com.tr/", "Otra gran compañía"],
      ["📱", "Türk Telekom", "https://www.turktelekom.com.tr/", "La tercera gran compañía"]
    ],
    chipsBuscar: "prepaid SIM card Istanbul",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En los locales de las compañías venden chips prepagos: llevá tu pasaporte.",
      "Hay wifi en muchos cafés y hoteles."],
    plataTips: ["Las tarjetas sin contacto se aceptan en la mayoría de los lugares.",
      "Tené algo de efectivo para puestos chicos y bazares.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en liras."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, tranvía, ferris, aeropuertos y apps",
      acts: [
        ["🚌", "İETT", "https://www.iett.istanbul/", "Líneas y recorridos de los colectivos, en la web oficial"],
        ["⛴️", "Şehir Hatları (ferris)", "https://sehirhatlari.istanbul/", "Recorridos y horarios de los ferris"],
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Los ferris cruzan entre Europa y Asia y se pagan con la misma tarjeta Istanbulkart que el resto del transporte.",
        "Mirá las pantallas de cada estación: los valores y las líneas cambian con el tiempo.",
        "Los fines de semana puede haber cambios en el servicio: fijate en la web oficial."]
    },
    moverseSub: "Metro, tranvía, ferris, aeropuertos y taxis",
    /* Alquiler de auto: no conviene en la ciudad. */
    autos: {
      intro: "No conviene dentro de la ciudad: el tránsito es denso y el transporte público (metro, tranvía y ferris) llega a casi todos los lugares turísticos. Para salir de Estambul, mirá las opciones de micro.",
      acts: [
        ["🚗", "Europcar Turquía", "https://www.europcar.com.tr/", "Web oficial para alquilar"],
        ["🚗", "Sixt Turquía", "https://www.sixt.com.tr/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"]
      ],
      tips: ["En Turquía se maneja por la derecha.",
        "Para manejar alcanza con tu licencia vigente por un tiempo; muchas agencias piden también el Permiso Internacional de Conducir.",
        "Los puentes del Bósforo y muchas autopistas cobran peaje electrónico (HGS): preguntá a la agencia si el auto tiene el adhesivo y cómo te lo cobran.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play revisados uno por uno el 3/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["BiTaksi", "Para pedir un taxi amarillo con la app y ver el recorrido.", 589500723, "com.bitaksi.musteri"],
        ["İstanbulkart", "La app oficial de la tarjeta de transporte: cargás saldo y ves tus viajes.", 1352307391, "com.belbim.istanbulkart"],
        ["Moovit", "Horarios y recorridos de colectivos, metro, tranvía y ferris.", 498477945, "com.tranzmate"],
        ["Citymapper", "Cómo llegar en metro, colectivo, ferry o a pie, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Google Maps", "Recorridos en metro, tranvía, colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍽️", "Para comer", [
        ["Yemeksepeti", "Comida a domicilio.", 373034841, "com.inovel.app.yemeksepeti"]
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
      ["🚌", "İETT: anuncios del servicio", "Obras y desvíos de los colectivos.", "https://www.iett.istanbul/"],
      ["📰", "Noticias de hoy", "Cortes, tormentas y cierres en las noticias del día.", "https://news.google.com/search?q=Istanbul%20closure%20OR%20strike%20OR%20storm%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: van la agenda fija de data/estambul-hoy.js y agendas oficiales para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🎭", "Biletix: espectáculos en Estambul", "https://www.biletix.com/"],
      ["🏛️", "Museos de Turquía: sitio oficial", "https://muze.gov.tr/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Turkish Airlines", "https://www.turkishairlines.com/"],
    ["Pegasus", "https://www.pegasus.com.tr/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["Lufthansa", "https://www.lufthansa.com/"],
    ["Air France", "https://www.airfrance.com/"],
    ["Emirates", "https://www.emirates.com/"],
    ["Qatar Airways", "https://www.qatarairways.com/"],
    ["KLM", "https://www.klm.com/check-in"],
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["Delta", "https://www.delta.com/us/en/check-in-security/overview"],
    ["United", "https://www.united.com/en/us/checkin"]
    ],
    vueloAeropuertos: "Estambul tiene dos aeropuertos grandes: el de Estambul (IST), en el lado europeo y lejos del centro, y Sabiha Gökçen (SAW), en el lado asiático. Fijate a cuál llega tu vuelo: cambia cómo vas al alojamiento.",
    /* Frases útiles en turco: la frase va como se escribe y abajo se explica. */
    idioma: "tr",
    frases: [
    ["Merhaba", "Hola"],
    ["Teşekkür ederim", "Gracias"],
    ["Pardon", "Perdón, disculpe"],
    ["İspanyolca biliyor musunuz?", "¿Habla castellano?"],
    ["Ne kadar?", "¿Cuánto cuesta?"],
    ["Kartla ödeyebilir miyim?", "¿Puedo pagar con tarjeta?"],
    ["Hesap, lütfen", "La cuenta, por favor"],
    ["... nerede?", "¿Dónde queda…?"],
    ["Tuvalet nerede?", "¿Dónde está el baño?"],
    ["Anlamıyorum", "No entiendo"],
    ["Yardım edin!", "¡Ayuda!"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde el aeropuerto de Estambul o Sabiha Gökçen a tu alojamiento", "💳 Cómo pagar el transporte con la tarjeta Istanbulkart", "🛂 Visa: qué necesitás para entrar",
      "🎭 Cuidados en las zonas turísticas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
