/* Lo que es propio de Osaka y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #381).
   Mismo formato que data/lisboa-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/osaka.txt).
   Todas las direcciones web se abrieron y revisaron el 8/12/2026 (algunas bloquean a los robots, pero abren en el navegador). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.osaka;
  if (!X) return;
  X.local = {
    mapa: "Osaka",                               // se agrega a las búsquedas de Google Maps
    coordCentro: [34.7025, 135.4959],            // centro del mapa y del clima (Umeda)
    limitesMapa: [[34.63, 135.44], [34.74, 135.55]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [34, 135],                        // grados enteros para data/osaka-zones.js
    fuera: "Fuera de Osaka",
    pasaporte: "Pasaporte de Osaka",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: castillo, takoyaki, okonomiyaki, spas, animé, explorador de barrios…",
    trasnoche: "Trasnoche en Osaka",
    interesNoche: "🏮 Izakayas y noche",
    metro: "Metro de Osaka",                     // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en colectivo, taxi o app",
    buscarEj: "¿Qué buscás? Takoyaki, castillo, animé, Nara…",
    rutaEj: "Ej.: Castillo de Osaka, Dotonbori, Umeda…",
    rutaEj2: "Ej.: Namba, Umeda, Tennoji…",
    aerolineasEj: "Ej.: JAL, ANA, Aeroméxico…",
    atajos: [["Takoyaki", { q: "takoyaki" }], ["Okonomiyaki", { q: "okonomiyaki" }], ["Animé", { q: "anime" }]],
    moneda: { codigo: "JPY", nombre: "Yen", plural: "yenes", aria: "Monto en yenes", formato: "ja-JP" },
    centro: { q: "Osaka Station", label: "Hasta el centro (estación de Osaka-Umeda)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Kansai (KIX)", q: "Kansai International Airport" },
      { label: "Desde el aeropuerto de Itami (ITM)", q: "Osaka International Airport, Itami" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Kansai", "https://www.kansai-airport.or.jp/en/", "Sitio oficial del aeropuerto"],
      ["✈️", "Aeropuerto de Itami", "https://www.osaka-airport.co.jp/en/", "Sitio oficial del aeropuerto"],
      ["🚄", "Tren Haruka (JR Oeste)", "https://www.haruka-express.com/", "Del aeropuerto de Kansai a Osaka y Kioto"],
      ["🚆", "JR Oeste", "https://www.westjr.co.jp/global/en/", "Sitio oficial de los trenes"]
    ],
    aeropuertoTips: ["Del aeropuerto de Kansai salen trenes directos al centro de Osaka; mirá en la estación el cartel de cada uno.",
      "El aeropuerto de Itami recibe los vuelos dentro de Japón y está más cerca de la ciudad.",
      "Si vas con mucho equipaje, hay servicios que mandan las valijas al hotel."],
    chips: [
      ["📱", "b-mobile Visitor SIM", "https://www.bmobile.ne.jp/english/", "Chip prepago para turistas"],
      ["📱", "IIJmio", "https://www.iijmio.jp/", "Chips y eSIM prepagos"],
      ["📱", "docomo", "https://www.docomo.ne.jp/english/", "Compañía de celular"],
      ["📱", "SoftBank", "https://www.softbank.jp/en/", "Compañía de celular"]
    ],
    chipsBuscar: "pocket wifi SIM rental airport",
    internetTips: ["Lo más cómodo es una eSIM de datos que activás antes de viajar.",
      "En los aeropuertos hay mostradores para alquilar un router wifi de bolsillo, ideal si viajan varios.",
      "Muchas estaciones, konbini y cafés tienen wifi gratis, pero es mejor no depender de eso."],
    plataTips: ["Llevá siempre algo de efectivo: muchos lugares chicos, templos y puestos no aceptan tarjeta.",
      "Los cajeros de 7-Eleven y del correo aceptan tarjetas extranjeras.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en yenes."],
    transporte: {
      t: "Prepará el transporte", s: "ICOCA, tarjeta del banco y pase de metro",
      acts: [
        ["🚇", "Osaka Metro", "https://subway.osakametro.co.jp/en/", "Sitio oficial del metro"],
        ["🎫", "Osaka Info: pases de transporte", "https://osaka-info.jp/en/", "Web oficial de turismo de Osaka"],
        ["🚇", "Líneas del metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Con una tarjeta ICOCA (o una Suica de Tokio) te movés en metro, trenes y buses sin pensar en boletos.",
        "En el metro de Osaka también podés pagar apoyando la tarjeta del banco sin contacto, si la tarjeta lo permite."]
    },
    moverseSub: "Metro, la línea circular de JR y aeropuertos",
    /* Alquiler de auto: agencias con oficinas en la ciudad y en los aeropuertos. Webs revisadas el 8/12/2026. */
    autos: {
      intro: "Para moverte por Osaka no conviene: muchas calles tienen carteles solo en japonés y estacionar es caro. Se pide licencia internacional.",
      acts: [
        ["🚗", "Toyota Rent a Car", "https://rent.toyota.co.jp/eng/", "Web oficial para alquilar"],
        ["🚗", "Nippon Rent-A-Car", "https://www.nipponrentacar.co.jp/english/", "Web oficial para alquilar"],
        ["🚗", "ORIX Rent-A-Car", "https://car.orix.co.jp/eng/", "Web oficial para alquilar"]
      ],
      tips: ["En Japón se maneja por la izquierda.",
"Solo vale el Permiso Internacional de Conducir de la Convención de Ginebra de 1949: algunos países no lo emiten, así que consultá antes de viajar.",
"Las autopistas tienen peaje: pedí en la agencia una tarjeta ETC para pasar sin frenar.",
"Los carteles de las rutas principales están también en inglés.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 8/12/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["Google Maps", "Qué tren o metro tomar, con horarios y andenes.", 585027354, "com.google.android.apps.maps"],
        ["Japan Travel by NAVITIME", "Recorridos en transporte y pases de tren para turistas.", 686373726, "com.navitime.inbound.walk"],
        ["GO", "Para pedir taxis desde el celular.", 1254341709, "com.dena.automotive.taxibell"],
        ["Uber", "Taxis y autos con chofer.", 368677368, "com.ubercab"]
      ]],
      ["🛟", "Para estar tranquilo", [
        ["Safety tips", "La app oficial con alertas de terremotos, tifones y otras emergencias, en varios idiomas.", 858357174, "jp.co.rcsc.safetyTips.android"]
      ]],
      ["💬", "Para comunicarte", [
        ["LINE", "La app de mensajes que se usa en Japón.", 443904275, "jp.naver.line.android"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 8/12/2026. */
    avisosLinks: [
      ["🚇", "Osaka Metro: el servicio hoy", "Demoras y cambios en las líneas.", "https://subway.osakametro.co.jp/en/"],
      ["🚆", "JR Oeste: estado de los trenes", "Demoras de la línea circular y otros trenes.", "https://www.westjr.co.jp/global/en/"],
      ["📰", "Noticias de hoy", "Terremotos, tifones y cortes en las noticias del día.", "https://news.google.com/search?q=Osaka%20train%20OR%20typhoon%20OR%20earthquake%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: Osaka no tiene una agenda oficial abierta que se pueda leer de forma automática.
       Van la agenda fija de data/osaka-hoy.js y agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. La agenda completa de la ciudad está en Osaka Info: confirmá en su página antes de ir.",
    agendas: [
      ["🎭", "Osaka Info: eventos (web oficial de turismo)", "https://osaka-info.jp/en/"],
      ["🥋", "Sumo: calendario de torneos", "https://www.sumo.or.jp/En/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["JAL (Japan Airlines)", "https://www.jal.co.jp/en-jp/my-booking.html"],
    ["ANA", "https://www.ana.co.jp/en/jp/guide/boarding-procedures/checkin/international/"],
    ["Aeroméxico", "https://www.aeromexico.com/es-mx/check-in"],
    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["United", "https://www.united.com/en/us/checkin"],
    ["American Airlines", "https://www.aa.com/check-in"],
    ["Delta", "https://www.delta.com/us/en/check-in-security/overview"],
    ["Air Canada", "https://www.aircanada.com/ca/en/aco/home/fly/check-in.html"]
    ],
    vueloAeropuertos: "Osaka tiene dos aeropuertos: Kansai (KIX), el internacional, y Itami (ITM), con vuelos dentro de Japón. Fijate a cuál llega tu vuelo: cambia cómo vas al hotel.",
    /* Frases útiles en japonés: la frase va en romaji (como se lee) y en japonés, y abajo se explica. */
    idioma: "ja",
    frases: [
    ["Konnichiwa · こんにちは", "Hola"],
    ["Arigatō gozaimasu · ありがとうございます", "Muchas gracias"],
    ["Sumimasen · すみません", "Perdón, disculpe (también para llamar al mozo)"],
    ["Onegaishimasu · お願いします", "Por favor (al pedir algo)"],
    ["Eigo wa hanasemasu ka? · 英語は話せますか？", "¿Habla inglés?"],
    ["Kore o kudasai · これをください", "Esto, por favor (señalando)"],
    ["Okaikei onegaishimasu · お会計お願いします", "La cuenta, por favor"],
    ["… wa doko desu ka? · …はどこですか？", "¿Dónde queda…?"],
    ["Toire wa doko desu ka? · トイレはどこですか？", "¿Dónde está el baño?"],
    ["Wakarimasen · わかりません", "No entiendo"],
    ["Kādo de ii desu ka? · カードでいいですか？", "¿Puedo pagar con tarjeta?"],
    ["Isha ga hitsuyō desu · 医者が必要です", "Necesito un médico"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde el aeropuerto de Kansai a tu alojamiento", "🎫 Cómo pagar el metro y los trenes con ICOCA o la tarjeta del banco", "💴 Cuándo llevar efectivo y dónde sacar yenes",
      "🍜 Cómo se pide en un restaurante con máquina de tickets", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
