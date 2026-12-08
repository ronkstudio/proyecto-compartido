/* Lo que es propio de San Pablo y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #388).
   Mismo formato que data/osaka-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/sanpablo.txt).
   Todas las direcciones web se abrieron y revisaron el 8/12/2026 (algunas bloquean a los robots, pero abren en el navegador). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.sanpablo;
  if (!X) return;
  X.local = {
    mapa: "São Paulo",                      // se agrega a las búsquedas de Google Maps
    coordCentro: [-23.5614, -46.6559],            // centro del mapa y del clima (Avenida Paulista)
    limitesMapa: [[-23.62, -46.72], [-23.50, -46.60]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [-23, -46],                       // grados enteros para data/sanpablo-zones.js
    fuera: "Fuera de San Pablo",
    pasaporte: "Pasaporte de San Pablo",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, pizza, barrio japonés, bares, explorador de barrios…",
    trasnoche: "Trasnoche en San Pablo",
    interesNoche: "🎶 Bares y noche",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en app, en colectivo o a pie",
    buscarEj: "¿Qué buscás? Paulista, museos, pizza, mercadão, Vila Madalena…",
    rutaEj: "Ej.: MASP, Parque Ibirapuera, Beco do Batman…",
    rutaEj2: "Ej.: Avenida Paulista, Centro, Liberdade…",
    aerolineasEj: "Ej.: LATAM, GOL, Aerolíneas Argentinas…",
    atajos: [["Museos", { q: "museo" }], ["Pizza", { q: "pizza" }], ["Mercadão", { q: "mercadão" }]],
    moneda: { codigo: "BRL", nombre: "Real", plural: "reales", aria: "Monto en reales", formato: "pt-BR" },
    centro: { q: "Avenida Paulista, São Paulo", label: "Hasta la Avenida Paulista" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Guarulhos (GRU)", q: "Aeroporto Internacional de Guarulhos" },
      { label: "Desde el aeropuerto de Congonhas (CGH)", q: "Aeroporto de Congonhas" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Guarulhos: cómo llegar a la ciudad", "https://www.gru.com.br/en", "Sitio oficial del aeropuerto"],
      ["🚇", "Metrô de São Paulo", "https://www.metro.sp.gov.br/", "Sitio oficial del metro"],
      ["🚆", "CPTM: trenes de cercanías", "https://www.cptm.sp.gov.br/", "Sitio oficial de los trenes"],
      ["🚌", "SPTrans: los colectivos", "https://www.sptrans.com.br/", "Sitio oficial de los colectivos"]
    ],
    aeropuertoTips: ["Desde Guarulhos, la forma más simple es un auto por app (Uber o 99) en el punto de encuentro señalado, o un taxi de la cooperativa oficial, que tiene su mostrador afuera de la terminal.",
      "El bus que va a la estación de metro y la línea 13 de tren son más baratos, pero más lentos y poco cómodos con valijas.",
      "Congonhas queda mucho más cerca del centro: de ahí a la Avenida Paulista es un viaje corto en app.",
      "No aceptes viajes de gente que te ofrece auto en el hall de llegadas.",
      "Antes de salir, guardá el celular: no lo lleves en la mano en la calle."],
    chips: [
      ["📱", "Vivo", "https://www.vivo.com.br/", "Chip prepago"],
      ["📱", "Claro", "https://www.claro.com.br/", "Chip prepago"],
      ["📱", "TIM", "https://www.tim.com.br/", "Chip prepago"]
    ],
    chipsBuscar: "loja Vivo Claro TIM",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "Para comprar un chip en Brasil te piden el pasaporte, y a veces un CPF (número de contribuyente): en las tiendas de las compañías lo resuelven.",
      "Muchos bares, hoteles y shoppings tienen Wi-Fi gratis."],
    plataTips: ["Con tarjeta podés pagar casi todo, también sin contacto.",
      "Llevá algo de efectivo para la playa, los kioscos y los puestos chicos.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en reales."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, trenes, colectivos y apps",
      acts: [
        ["🚇", "Metrô de São Paulo", "https://www.metro.sp.gov.br/", "Sitio oficial del metro"],
        ["🚌", "SPTrans", "https://www.sptrans.com.br/", "Sitio oficial de los colectivos"],
        ["🚇", "Líneas de metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["El metro y los trenes llegan a casi todo lo turístico; los colectivos sirven para completar.",
        "Para moverte de noche o a zonas sin metro, mejor en app."]
    },
    moverseSub: "Metro, trenes, colectivos y apps",
    /* Alquiler de auto: agencias con oficinas en la ciudad y en los aeropuertos. Webs revisadas el 8/12/2026. */
    autos: {
      intro: "Para moverte por San Pablo no hace falta: el tránsito es pesado, estacionar es caro y en la ciudad todo se resuelve con metro y apps. Sirve para salir, por ejemplo a la costa o a Campos do Jordão.",
      acts: [
        ["🚗", "Localiza", "https://www.localiza.com/brasil/pt-br", "Web oficial para alquilar"],
        ["🚗", "Movida", "https://www.movida.com.br/", "Web oficial para alquilar"],
        ["🚗", "Unidas", "https://www.unidas.com.br/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.com.br/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
"Con licencia de un país del Mercosur alcanza para manejar como turista; si no, llevá también el Permiso Internacional de Conducir.",
"Hay peajes en las rutas: muchos autos de alquiler tienen el pago automático incluido, preguntá al retirarlo.",
"No dejes nada a la vista dentro del auto y estacioná en lugares con cuidador o en estacionamientos.",
"Usá Waze o Google Maps, pero evitá los atajos que te mandan por calles que no conocés de noche.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 8/12/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["Uber", "Autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["99", "La otra app de autos con chofer muy usada en Brasil, con taxis también.", 553663691, "com.taxis99"],
        ["Moovit", "Recorridos en colectivo y metro, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte, a pie y en bici.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para comer", [
        ["iFood", "La app de comida a domicilio más usada de Brasil.", 483017239, "br.com.brainweb.ifood"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "En Brasil se usa para todo: reservas, consultas y hasta para pedir.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 8/12/2026. */
    avisosLinks: [
      ["🚇", "Metrô de São Paulo: el servicio hoy", "Avisos de demoras y cambios en las líneas del metro.", "https://www.metro.sp.gov.br/"],
      ["🌧️", "Defensa Civil de San Pablo", "Alertas de tormentas e inundaciones, sobre todo de diciembre a marzo.", "https://www.defesacivil.sp.gov.br/"],
      ["📰", "Noticias de hoy", "Paros (greve), cortes y manifestaciones en las noticias del día.", "https://news.google.com/search?q=S%C3%A3o%20Paulo%20greve%20OR%20interdi%C3%A7%C3%A3o%20when%3A1d&hl=pt-BR&gl=BR&ceid=BR%3Apt-419"]
    ],
    /* Hoy: San Pablo no tiene una agenda oficial abierta que se pueda leer de forma automática.
       Van la agenda fija de data/sanpablo-hoy.js y agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. La agenda completa de la ciudad está en la web oficial de turismo: confirmá en su página antes de ir.",
    agendas: [
      ["🎭", "Virada Cultural (agenda oficial)", "https://viradasp.prefeitura.sp.gov.br/"],
      ["🏛️", "Gobierno de San Pablo: cultura y turismo", "https://www.saopaulo.sp.gov.br/"]
    ],
    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para las otras ciudades, más GOL y Azul). */
    aerolineas: [
    ["LATAM", "https://www.latamairlines.com/es/es/check-in"],
    ["GOL", "https://www.voegol.com.br/check-in"],
    ["Azul", "https://www.voeazul.com.br/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/?activeTab=checkIn"],
    ["Avianca", "https://www.avianca.com/es/mi-reserva/servicios/check-in-online"],
    ["Copa Airlines", "https://checkin.copaair.com/"],
    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Air Europa", "https://www.aireuropa.com/es/es/mytrips/checkin"],
    ["TAP Air Portugal", "https://www.flytap.com/en-us/check-in-information"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["ITA Airways", "https://www.ita-airways.com/it/en/book-and-prepare/travel-information/check-in-information"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["Emirates", "https://www.emirates.com/english/manage-booking/online-check-in/"],
    ["Qatar Airways", "https://cki.qatarairways.com/cki/dashboard"],
    ["United", "https://www.united.com/en/us/checkin"],
    ["Delta", "https://oci.delta.com/index.html"],
    ["American Airlines", "https://www.aa.com/check-in"]
    ],
    vueloAeropuertos: "San Pablo tiene dos aeropuertos principales: Guarulhos (GRU), el internacional, y Congonhas (CGH), de vuelos dentro de Brasil y mucho más cerca del centro. Fijate bien en tu pasaje de cuál sale tu vuelo.",
    /* Frases para defenderte: en San Pablo se habla portugués; con castellano lento muchos te entienden, pero unas palabras ayudan. La frase queda en portugués y abajo se explica. */
    idioma: "pt",
    frases: [
    ["Bom dia!", "Buen día (a la tarde, \"Boa tarde\"; a la noche, \"Boa noite\")"],
    ["Oi!", "Hola, para cualquier momento"],
    ["Obrigado! · Obrigada!", "Gracias (\"obrigado\" si sos hombre, \"obrigada\" si sos mujer)"],
    ["Por favor.", "Por favor"],
    ["Tchau!", "Chau"],
    ["A conta, por favor.", "Para pedir la cuenta"],
    ["Quanto custa?", "Para preguntar el precio"],
    ["Aceita cartão?", "Para preguntar si aceptan tarjeta"],
    ["Onde fica o banheiro?", "Para encontrar el baño"],
    ["Um chope, por favor.", "Para pedir una cerveza tirada"],
    ["Preciso de um médico.", "En una urgencia"],
    ["Fala espanhol?", "Para preguntar si te pueden atender en castellano"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto de Guarulhos y llegar a tu alojamiento", "🚇 Cómo moverte en metro, tren y colectivo", "📱 Cómo cuidar el celular en la calle",
      "🌧️ Qué hacer con las tormentas de verano", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
