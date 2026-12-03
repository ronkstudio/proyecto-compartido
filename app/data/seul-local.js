/* Lo que es propio de Seúl y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #282).
   Mismo formato que data/singapur-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/seul.txt).
   Datos de transporte leídos en Wikipedia y frases en Wikivoyage el 3/12/2026. Detalle en docs/fuentes-seul.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.seul;
  if (!X) return;
  X.local = {
    mapa: "Seoul",                               // se agrega a las búsquedas de Google Maps
    coordCentro: [37.5665, 126.9780],            // centro del mapa y del clima (City Hall)
    limitesMapa: [[37.20, 126.40], [37.80, 127.35]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [37, 126],                        // grados enteros para data/seul-zones.js
    fuera: "Fuera del centro",
    pasaporte: "Pasaporte de Seúl",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: palacios, templos, mercados, miradores…",
    trasnoche: "Trasnoche en Seúl",
    interesNoche: "🌃 Bares, música en vivo y clubes",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en colectivo o taxi",
    buscarEj: "¿Qué buscás? Palacios, mercados, templos, kimchi…",
    rutaEj: "Ej.: Palacio Gyeongbokgung, Insadong, Hongdae…",
    rutaEj2: "Ej.: Myeongdong, Itaewon, Gangnam…",
    aerolineasEj: "Ej.: Korean Air, Asiana, Aerolíneas Argentinas…",
    atajos: [["Palacios", { q: "palacio" }], ["Mercados", { q: "mercado" }]],
    moneda: { codigo: "KRW", nombre: "Won surcoreano", plural: "wones", aria: "Monto en wones", formato: "en-GB" },
    centro: { q: "Seoul City Hall", label: "Hasta el centro (City Hall)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Incheon (ICN)", q: "Incheon International Airport" },
      { label: "Desde el aeropuerto de Gimpo (GMP)", q: "Gimpo International Airport" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Incheon (ICN)", "https://www.airport.kr/", "Sitio oficial del aeropuerto"],
      ["🚆", "AREX (tren del aeropuerto)", "https://www.airportrailroad.com/", "Tren entre los aeropuertos y Seúl, en la web oficial"]
    ],
    aeropuertoTips: ["El tren del aeropuerto (AREX) sale de las dos terminales de Incheon y llega hasta Seoul Station.",
      "Tomá taxi solo en la parada oficial o con una app: no aceptes a quien te ofrece viaje dentro de la terminal.",
      "Para el metro y los colectivos conviene una tarjeta T-money."],
    chips: [
      ["📱", "KT", "https://roaming.kt.com/", "Una de las compañías de celular del país"],
      ["📱", "SK Telecom", "https://www.skroaming.com/", "Otra de las compañías de celular"]
    ],
    chipsBuscar: "prepaid SIM card Seoul",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En los aeropuertos hay mostradores de las compañías: llevá tu pasaporte.",
      "Hay wifi en muchos cafés, estaciones y hoteles."],
    plataTips: ["Se paga con tarjeta en casi todos lados; en mercados y puestos conviene tener efectivo.",
      "Cambiá en bancos o casas de cambio autorizadas, nunca en la calle.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en wones."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, colectivos, aeropuerto y apps",
      acts: [
        ["🚇", "Seoul Metro", "http://www.seoulmetro.co.kr/", "Líneas y estaciones, en la web oficial"],
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["La tarjeta T-money sirve en el metro y los colectivos: apoyala al subir y también al bajar.",
        "Las salidas del metro están numeradas: anotá el número de la salida que te conviene.",
        "Mirá siempre la web oficial: las líneas y las tarifas cambian con el tiempo."]
    },
    moverseSub: "Metro, colectivos, aeropuertos y taxis",
    /* Alquiler de auto: no conviene dentro de la ciudad. */
    autos: {
      intro: "Dentro de la ciudad conviene el metro, los colectivos y los taxis: el tránsito es pesado y estacionar es complicado.",
      acts: [
        ["🚗", "Lotte Rent-a-car", "https://www.lotterentacar.net/", "Web oficial para alquilar"],
        ["🚗", "SK Rent-a-car", "https://www.skcarrental.com/", "Web oficial para alquilar"],
        ["🚗", "Sixt Corea", "https://www.sixt.co.kr/", "Web oficial para alquilar"]
      ],
      tips: ["En Corea del Sur se maneja por la derecha.",
        "Para manejar, consultá en la web oficial del gobierno qué licencia piden a los visitantes.",
        "Preguntá en la agencia cómo se cobran los peajes.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play revisados uno por uno el 3/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["Naver Map", "El mapa más usado en Corea: recorridos en metro, colectivo y a pie, con opción en inglés.", 311867728, "com.nhn.android.nmap"],
        ["KakaoMap", "Otro mapa coreano muy completo para moverte en transporte público.", 304608425, "net.daum.android.map"],
        ["Kakao T", "La app de taxis más usada en Corea.", 981110422, "com.kakao.taxi"],
        ["Citymapper", "Cómo llegar en metro, colectivo o a pie, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Google Maps", "Sirve para el transporte público, pero en Corea no da recorridos a pie ni en auto.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "Para hablar con tu alojamiento y con quien viajás.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Papago", "Traductor coreano muy usado: traduce texto, voz y carteles con la cámara.", 1147874819, "com.naver.labs.translator"],
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["🚇", "Seoul Metro: avisos del servicio", "Obras y cambios del metro.", "http://www.seoulmetro.co.kr/"],
      ["📰", "Noticias de hoy", "Cortes, lluvias fuertes y cierres en las noticias del día.", "https://news.google.com/search?q=Seoul%20closure%20OR%20strike%20OR%20typhoon%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: van la agenda fija de data/seul-hoy.js y agendas oficiales para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🎭", "Sejong Center: cartelera", "https://www.sejongpac.or.kr/"],
      ["🗓️", "Visit Seoul: web oficial de turismo", "https://english.visitseoul.net/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Korean Air", "https://www.koreanair.com/"],
    ["Asiana Airlines", "https://flyasiana.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Qatar Airways", "https://www.qatarairways.com/"],
    ["Emirates", "https://www.emirates.com/"],
    ["Turkish Airlines", "https://www.turkishairlines.com/"],
    ["Lufthansa", "https://www.lufthansa.com/"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["Delta", "https://www.delta.com/us/en/check-in-security/overview"],
    ["United", "https://www.united.com/en/us/checkin"],
    ["Singapore Airlines", "https://www.singaporeair.com/en_UK/us/travel-info/check-in/"]
    ],
    vueloAeropuertos: "Seúl tiene dos aeropuertos: Incheon (ICN), a unos 48 km al oeste y principal para vuelos internacionales, y Gimpo (GMP), más cerca del centro.",
    /* Frases útiles (Wikivoyage, Korean phrasebook). */
    idioma: "ko-Latn",
    frases: [
    ["Annyeonghaseyo", "Hola"],
    ["Gamsahamnida", "Gracias"],
    ["Butakamnida", "Por favor"],
    ["Sillyehamnida", "Disculpe"],
    ["Igeoseun eolmaimnikka?", "¿Cuánto cuesta esto?"],
    ["Hwajangsiri eodie itseumnikka?", "¿Dónde está el baño?"],
    ["Ihaega an gamnida", "No entiendo"],
    ["Dowajuseyo!", "¡Ayuda!"],
    ["Ne", "Sí"],
    ["Aniyo", "No"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde el aeropuerto de Incheon a tu alojamiento", "💳 Cómo pagar el transporte con la tarjeta T-money", "🛂 Entrada: qué necesitás según tu pasaporte",
      "🌧️ Veranos lluviosos e inviernos fríos", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
