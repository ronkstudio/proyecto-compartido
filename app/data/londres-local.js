/* Lo que es propio de Londres y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #246).
   Mismo formato que data/lisboa-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/londres.txt).
   Direcciones web revisadas el 25/11/2026 (detalle en docs/fuentes-londres.md). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.londres;
  if (!X) return;
  X.local = {
    mapa: "London",                              // se agrega a las búsquedas de Google Maps
    coordCentro: [51.5074, -0.1278],             // centro del mapa y del clima (Trafalgar Square)
    limitesMapa: [[51.47, -0.22], [51.54, -0.04]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [51, 0],                          // grados enteros para data/londres-zones.js (Londres no tiene capas de zonas)
    fuera: "Fuera de Londres",
    pasaporte: "Pasaporte de Londres",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos gratis, pubs, té de la tarde, musicales, explorador de barrios…",
    trasnoche: "Trasnoche en Londres",
    interesNoche: "🍺 Pubs y musicales",
    metro: "Metro de Londres",                   // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en colectivo, tren o app",
    buscarEj: "¿Qué buscás? Museos gratis, fish and chips, pubs, musicales…",
    rutaEj: "Ej.: Torre de Londres, Museo Británico, London Eye…",
    rutaEj2: "Ej.: Westminster, Soho, Camden…",
    aerolineasEj: "Ej.: British Airways, Iberia, LATAM…",
    atajos: [["Museos gratis", { q: "museo gratis" }], ["Pubs", { q: "pub" }]],
    moneda: { codigo: "GBP", nombre: "Libra esterlina", plural: "libras", aria: "Monto en libras", formato: "en-GB" },
    centro: { q: "Trafalgar Square, London", label: "Hasta el centro (Trafalgar Square)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Heathrow", q: "Heathrow Airport, London" },
      { label: "Desde el aeropuerto de Gatwick", q: "Gatwick Airport" },
      { label: "Desde el aeropuerto de Stansted", q: "Stansted Airport" },
      { label: "Desde el aeropuerto de Luton", q: "Luton Airport" },
      { label: "Desde el aeropuerto London City", q: "London City Airport" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Heathrow", "https://www.heathrow.com/", "Sitio oficial del aeropuerto"],
      ["✈️", "Aeropuerto de Gatwick", "https://www.gatwickairport.com/", "Sitio oficial del aeropuerto"],
      ["🚇", "Transport for London (TfL)", "https://tfl.gov.uk/", "Metro, colectivos y trenes de la ciudad"],
      ["🚆", "National Rail", "https://www.nationalrail.co.uk/", "Trenes de todo el país"]
    ],
    aeropuertoTips: ["Desde Heathrow, la Elizabeth line es rápida y directa al centro; la línea Piccadilly del metro es más barata pero tarda más.",
      "El Heathrow Express va sin paradas a Paddington y es lo más caro: comprá el pasaje antes, que sale menos.",
      "Desde Gatwick, Stansted y Luton hay trenes rápidos al centro; los micros son más baratos pero tardan más.",
      "En todos los trenes de la ciudad se puede pagar con la tarjeta del banco sin contacto, como en el metro.",
      "Los taxis negros tienen fila en llegadas y usan reloj; las apps (Uber, Bolt, FREENOW) tienen un punto de encuentro señalado."],
    chips: [
      ["📱", "EE", "https://ee.co.uk/", "Chip prepago"],
      ["📱", "O2", "https://www.o2.co.uk/", "Chip prepago"],
      ["📱", "Vodafone", "https://www.vodafone.co.uk/", "Chip prepago"],
      ["📱", "Three", "https://www.three.co.uk/", "Chip prepago"]
    ],
    chipsBuscar: "EE O2 Vodafone Three store",
    internetTips: ["El Reino Unido no está en la Unión Europea: aunque tengas un chip europeo, fijate antes si tu compañía cobra roaming.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "Los chips prepagos se venden en las tiendas de las compañías, en el aeropuerto y en supermercados."],
    plataTips: ["Con tarjeta sin contacto pagás en casi todos lados, también el transporte: casi no vas a necesitar efectivo.",
      "Sacá plata en los cajeros de los bancos, que suelen ser gratis.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en libras."],
    transporte: {
      t: "Prepará el transporte", s: "Tarjeta sin contacto, tope diario y Oyster",
      acts: [
        ["🚇", "Transport for London", "https://tfl.gov.uk/", "Sitio oficial del transporte"],
        ["💳", "Cómo pagar", "https://tfl.gov.uk/fares/how-to-pay-and-where-to-buy-tickets-and-oyster", "Tarjeta sin contacto y Oyster"],
        ["🚇", "Líneas del metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Lo más fácil es pagar todo con la tarjeta del banco sin contacto o el celular: es lo mismo que la Oyster y tiene tope diario y semanal.",
        "Usá siempre la misma tarjeta, y una por persona."]
    },
    moverseSub: "Metro, colectivos de dos pisos, trenes y barcos",
    /* Alquiler de auto: agencias con oficinas en la ciudad y en los aeropuertos. */
    autos: {
      intro: "Para moverte por Londres no conviene: hay mucho tránsito, se maneja por la izquierda, estacionar es caro y el centro cobra un peaje por entrar. Sirve para salir, por ejemplo a los Cotswolds o a la costa.",
      acts: [
        ["🚗", "Europcar", "https://www.europcar.co.uk/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.co.uk/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.co.uk/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.co.uk/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
"Se maneja por la izquierda y la mayoría de los autos son con cambios manuales: si no estás acostumbrado, pedí uno automático.",
"El centro de Londres cobra un peaje por entrar en auto (Congestion Charge) y otro por contaminación (ULEZ): mejor sacar el auto desde un aeropuerto.",
"En las rotondas se gira hacia la izquierda y tiene prioridad el que viene por la derecha.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 25/11/2026 (los de UK ETA, en gov.uk). */
    apps: [
      ["🚇", "Para moverse", [
        ["Citymapper", "Nació en Londres: qué metro, colectivo o tren tomar, con horarios en vivo.", 469463298, "com.citymapper.app.release"],
        ["Uber", "Autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["Bolt", "Autos con chofer, suele ser más barata.", 675033630, "ee.mtakso.client"],
        ["FREENOW", "Para pedir taxis negros desde el celular.", 357852748, "taxi.android.client"],
        ["Google Maps", "Mapas y recorridos en transporte, a pie y en bici.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para comer", [
        ["OpenTable", "La app más usada en Londres para reservar en restaurantes.", 296581815, "com.opentable"],
        ["Deliveroo", "Comida a domicilio.", 1001501844, "com.deliveroo.orderapp"],
        ["Uber Eats", "Comida a domicilio.", 1058959277, "com.ubercab.eats"],
        ["Too Good To Go", "Comida que sobró en panaderías y restaurantes, a precio rebajado.", 1060683933, "com.app.tgtg"]
      ]],
      ["🛂", "Para entrar al país", [
        ["UK ETA", "La app oficial del gobierno británico para sacar la autorización de viaje (ETA).", 6444912481, "uk.gov.HomeOffice.ho3"]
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
      ["🚇", "TfL: estado de las líneas", "Metro, colectivos y trenes de la ciudad, hoy.", "https://tfl.gov.uk/tube-bus-overground/status/"],
      ["🚆", "National Rail: problemas en los trenes", "Paros y obras en los trenes de larga distancia.", "https://www.nationalrail.co.uk/status-and-disruptions/"],
      ["📰", "Noticias de hoy", "Huelgas y cortes en las noticias del día.", "https://news.google.com/search?q=London%20strike%20OR%20closure%20when%3A1d&hl=en-GB&gl=GB&ceid=GB%3Aen"]
    ],
    /* Hoy: Londres no tiene una agenda oficial abierta que se pueda leer de forma automática.
       Van la agenda fija de data/londres-hoy.js y agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. La agenda completa de la ciudad está en Visit London y en Time Out: confirmá en su página antes de ir.",
    agendas: [
      ["🎭", "Visit London: qué hacer (agenda oficial)", "https://www.visitlondon.com/things-to-do/whats-on"],
      ["📰", "Time Out London", "https://www.timeout.com/london"]
    ],
    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para las otras ciudades). */
    aerolineas: [
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Air Europa", "https://www.aireuropa.com/es/es/mytrips/checkin"],
    ["LATAM", "https://www.latamairlines.com/es/es/check-in"],
    ["Avianca", "https://www.avianca.com/es/mi-reserva/servicios/check-in-online"],
    ["TAP Air Portugal", "https://www.flytap.com/en-pt/check-in"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["Emirates", "https://www.emirates.com/english/manage-booking/online-check-in/"],
    ["Qatar Airways", "https://cki.qatarairways.com/cki/dashboard"],
    ["United", "https://www.united.com/en/us/checkin"],
    ["American Airlines", "https://www.aa.com/check-in"],
    ["Ryanair", "https://www.ryanair.com/gb/en/lp/check-in"],
    ["Vueling", "https://tickets.vueling.com/manage?event=checkin&culture=en-GB"],
    ["Wizz Air", "https://www.wizzair.com/en-gb/help-centre/check-in-and-boarding"]
    ],
    vueloAeropuertos: "Londres tiene seis aeropuertos. Heathrow (LHR), al oeste, es el principal y la base de British Airways; Gatwick (LGW), al sur, es el segundo. Stansted (STN), Luton (LTN) y Southend (SEN) reciben sobre todo vuelos low cost, y London City (LCY), junto a Canary Wharf, es el más cercano al centro. Fijate bien de cuál sale tu vuelo: están lejos entre sí.",
    /* Frases útiles en inglés: la frase queda como se dice allá y abajo se explica. */
    idioma: "en",
    frases: [
    ["Hello! · Hi!", "Hola"],
    ["Good morning!", "Buen día"],
    ["Thank you! · Cheers!", "Gracias (\"cheers\" también se usa como gracias)"],
    ["Please.", "Por favor"],
    ["Sorry!", "Perdón (se dice todo el tiempo)"],
    ["Excuse me.", "Disculpe, para pasar o para llamar la atención"],
    ["Do you speak Spanish?", "¿Habla castellano?"],
    ["A pint of ale, please.", "Una pinta de cerveza ale, por favor"],
    ["Could I have the bill, please?", "¿Me trae la cuenta, por favor?"],
    ["Where is…?", "¿Dónde queda…?"],
    ["I don't understand.", "No entiendo"],
    ["I need a doctor.", "Necesito un médico"],
    ["Mind the gap.", "Cuidado con el espacio entre el tren y el andén (lo vas a escuchar en el metro)"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛂 La autorización de viaje (ETA) que hay que sacar antes de llegar", "🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar el metro y los colectivos con tu tarjeta",
      "🚦 Por qué tenés que mirar a la derecha antes de cruzar", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
