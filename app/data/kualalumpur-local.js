/* Lo que es propio de Kuala Lumpur y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #310).
   Mismo formato que data/paris-local.js. Direcciones web y apps revisadas el 3/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.kualalumpur;
  if (!X) return;
  X.local = {
    mapa: "Kuala Lumpur",
    coordCentro: [3.1478, 101.6935],
    limitesMapa: [[3.12, 101.66], [3.18, 101.74]],
    zonasBase: [3, 101],
    fuera: "Fuera de Kuala Lumpur",
    pasaporte: "Pasaporte de Kuala Lumpur",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: torres, templos, comida callejera, explorador de barrios…",
    trasnoche: "Trasnoche en KL",
    interesNoche: "🍸 Bares y noche",
    metro: "Metro",
    sinEstacion: "Sin estación cerca: mejor en auto por aplicación o colectivo",
    buscarEj: "¿Qué buscás? Nasi lemak, templo, mirador, mercado…",
    rutaEj: "Ej.: Petronas, Chinatown, Batu Caves…",
    rutaEj2: "Ej.: KL Sentral, Bukit Bintang, KLCC…",
    aerolineasEj: "Ej.: Malaysia Airlines, AirAsia, Emirates…",
    atajos: [["Comida callejera", { q: "comida callejera" }], ["Templos", { q: "templo" }]],
    moneda: { codigo: "MYR", nombre: "Ringgit", plural: "ringgits", aria: "Monto en ringgits", formato: "en-GB" },
    centro: { q: "Dataran Merdeka", label: "Hasta el centro (Plaza Merdeka)" },
    aeropuertos: [
      { label: "Desde el aeropuerto internacional (KLIA, terminal 1)", q: "Kuala Lumpur International Airport" },
      { label: "Desde la terminal 2 (KLIA2)", q: "KLIA Terminal 2" },
      { label: "Desde el aeropuerto de Subang (SZB)", q: "Sultan Abdul Aziz Shah Airport" }
    ],
    uber: false,
    traslados: [
      ["🚆", "Tren KLIA Ekspres", "https://www.kliaekspres.com/", "Del aeropuerto a KL Sentral"],
      ["✈️", "Terminal 2 del aeropuerto", "https://www.klia2.info/", "Guía de la terminal (en inglés)"],
      ["🚇", "Rapid KL: metro y colectivos", "https://www.myrapid.com.my/", "Sitio oficial del transporte"],
      ["🚆", "KTM: trenes", "https://www.ktmb.com.my/", "Sitio oficial"]
    ],
    aeropuertoTips: ["El tren KLIA Ekspres va del aeropuerto a KL Sentral sin paradas.",
      "Si viajás en grupo, un auto por aplicación puede convenir.",
      "Fijate si tu vuelo sale de la terminal 1 o de la 2: están separadas.",
      "Los colectivos al aeropuerto son la opción más barata, pero tardan más."],
    chips: [
      ["📱", "Maxis (Hotlink)", "https://www.hotlink.com.my", "Chip prepago"],
      ["📱", "CelcomDigi", "https://www.celcomdigi.com", "Chip prepago"],
      ["📱", "U Mobile", "https://www.u.com.my", "Chip prepago"]
    ],
    chipsBuscar: "Hotlink CelcomDigi U Mobile store",
    internetTips: ["Para activar un chip te piden el pasaporte.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar.",
      "Los centros comerciales y cafés suelen tener Wi-Fi."],
    plataTips: ["Llevá efectivo para puestos callejeros y mercados.",
      "Sacá plata en cajeros de bancos.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en ringgit."],
    transporte: {
      t: "Prepará el transporte", s: "Tarjeta, metro y cómo moverte",
      acts: [
        ["🎫", "Metro y colectivos", "https://www.myrapid.com.my/", "Sitio oficial de Rapid KL"],
        ["🚇", "Líneas de metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Comprá una tarjeta Touch 'n Go si vas a usar mucho el transporte.",
        "En horas pico, el tren es más rápido que el auto."]
    },
    moverseSub: "Metro, monorriel, Grab",
    /* Alquiler de auto: webs abiertas el 3/12/2026. */
    autos: {
      intro: "Para moverte por Kuala Lumpur no hace falta, y el tránsito es pesado. Sirve para salir hacia las montañas o la costa.",
      acts: [
        ["🚗", "Hawk", "https://www.hawk.com.my", "Agencia local"],
        ["🚗", "Avis", "https://www.avis.com.my", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com.my", "Web oficial para alquilar"]
      ],
      tips: ["Se maneja por la izquierda, con el volante a la derecha.",
        "Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito para la garantía.",
        "Llevá el Permiso Internacional de Conducir además de tu licencia.",
        "Las autopistas tienen peaje: preguntá en la agencia cómo se paga.",
        "Antes de salir, revisá el auto y sacale fotos."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 3/12/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["Grab", "Autos y taxis con precio antes de pedir; también comida.", 647268330, "com.grabtaxi.passenger"],
        ["MyRapid PULSE", "La app del metro y los colectivos de Rapid KL.", 6736607730, "com.prasarana.pulse.v4"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["Waze", "Mapa con tránsito en vivo, muy usado para manejar.", 323229106, "com.waze"],
        ["Touch 'n Go eWallet", "Pagos y recarga de la tarjeta de transporte.", 1344696702, "my.com.tngdigital.ewallet"]
      ]],
      ["🚆", "Para viajar fuera de Kuala Lumpur", [
        ["KTMB Mobile", "Boletos de los trenes de larga distancia.", 1527902857, "com.ktmb.user.mobile"],
        ["AirAsia MOVE", "Vuelos y hoteles de bajo costo.", 565050268, "com.airasia.mobile"]
      ]],
      ["🍔", "Para comer", [
        ["foodpanda", "Comida a domicilio.", 758103884, "com.global.foodpanda.android"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    avisosLinks: [
      ["🚇", "Rapid KL: avisos del servicio", "Noticias y cortes del metro y los colectivos. En inglés y malayo.", "https://www.myrapid.com.my/"],
      ["🚆", "KTM: trenes", "Estado y noticias de los trenes.", "https://www.ktmb.com.my/"],
      ["📰", "Noticias de hoy", "Cortes y manifestaciones en las noticias del día.", "https://news.google.com/search?q=Kuala%20Lumpur%20traffic%20closure%20OR%20protest%20when%3A1d&hl=en&gl=MY&ceid=MY%3Aen"]
    ],
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["📰", "Turismo de Malasia", "https://www.malaysia.travel"],
      ["🎭", "Filarmónica de Malasia: conciertos", "https://www.mpo.com.my/"]
    ],
    aerolineas: [
    ["Malaysia Airlines", "https://www.malaysiaairlines.com/my/en/plan/check-in.html"],
    ["AirAsia", "https://www.airasia.com/check-in/en/gb"],
    ["Singapore Airlines", "https://www.singaporeair.com/"],
    ["Qatar Airways", "https://www.qatarairways.com/"],
    ["Emirates", "https://www.emirates.com/"],
    ["Turkish Airlines", "https://www.turkishairlines.com/"],
    ["Lufthansa", "https://www.lufthansa.com/"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["Thai Airways", "https://www.thaiairways.com/en/manage/check-in.page"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"]
    ],
    vueloAeropuertos: "El aeropuerto principal es KLIA (KUL), con dos terminales separadas (la 1 y la 2, de bajo costo). Subang (SZB) tiene pocos vuelos regionales. Fijate bien de qué terminal sale tu vuelo.",
    idioma: "ms",
    frases: [
    ["Selamat pagi", "Buenos días"],
    ["Selamat petang", "Buenas tardes"],
    ["Terima kasih", "Gracias"],
    ["Sama-sama", "De nada"],
    ["Tolong", "Por favor (para pedir ayuda)"],
    ["Maaf", "Perdón"],
    ["Berapa harga ini?", "Para preguntar el precio"],
    ["Di mana tandas?", "Para encontrar el baño"],
    ["Saya mahu ini.", "Para pedir: \"Quiero esto\""],
    ["Tidak pedas, ya.", "Para pedir sin picante"],
    ["Boleh cakap bahasa Inggeris?", "Para saber si hablan inglés"],
    ["Saya perlukan doktor.", "En una urgencia: necesito un médico"],
    ["Selamat tinggal", "Adiós"]
    ],
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y qué tarjeta de transporte usar", "🚇 Cómo moverte en metro y en Grab",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
