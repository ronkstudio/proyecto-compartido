/* Lo que es propio de Salvador de Bahía y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #438).
   Mismo formato que data/florianopolis-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/salvador.txt).
   Datos de transporte leídos en Wikivoyage el 23/12/2026. Detalle en docs/fuentes-salvador.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.salvador;
  if (!X) return;
  X.local = {
    mapa: "Salvador, Bahía",
    coordCentro: [-12.9714, -38.5108],
    limitesMapa: [[-13.10, -38.60], [-12.75, -38.25]],
    zonasBase: [-12, -38],
    fuera: "Fuera de Salvador",
    regionales: ["Fuera de Salvador"],
    pasaporte: "Pasaporte de Salvador",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: iglesias, fuertes, playas, museos, acarajé, explorador de barrios…",
    trasnoche: "Trasnoche en Salvador",
    interesNoche: "🥁 Bares con música y boliches",
    metro: "Metro y buses",
    sinEstacion: "Lejos del metro: mejor en taxi o app",
    buscarEj: "¿Qué buscás? Iglesias, playas, acarajé, museos…",
    rutaEj: "Ej.: Pelourinho, Farol da Barra, Mercado Modelo…",
    rutaEj2: "Ej.: Pelourinho, Barra, Rio Vermelho…",
    aerolineasEj: "Ej.: LATAM, GOL, Aerolíneas Argentinas…",
    atajos: [["Playas", { q: "playa" }], ["Acarajé", { q: "acarajé" }]],
    moneda: { codigo: "BRL", nombre: "Real", plural: "reales", aria: "Monto en reales", formato: "pt-BR" },
    centro: { q: "Pelourinho, Salvador", label: "Hasta el Pelourinho" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Salvador (SSA)", q: "Aeroporto Internacional de Salvador Deputado Luís Eduardo Magalhães" }
    ],
    uber: true,
    traslados: [
      ["🚇", "Metro de Salvador", "https://trilhos.motiva.com.br/metrobahia/", "Líneas y estaciones"],
      ["✈️", "Aeropuerto de Salvador", "https://www.aeroportosalvador.net/en/", "Web del aeropuerto"]
    ],
    aeropuertoTips: ["El aeropuerto queda unos 28 kilómetros del centro. El metro es una buena opción: un bus gratuito lleva de la terminal a la estación.",
      "El metro llega al centro: se combinan las líneas 1 y 2 en Acesso Norte.",
      "Para la Barra o Ondina, bajá en la estación Lapa y seguí en bus.",
      "Los taxis ejecutivos (blancos y azules) tienen tarifa en una tabla; los comunes pueden no usar taxímetro: acordá el precio antes de subir.",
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
      "Llevá algo de efectivo para los puestos callejeros y las bancas, pero poco: el cuidado del dinero importa acá.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en reales."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, buses, taxis y apps",
      acts: [
        ["🚇", "Metro y buses", "#/info/moverse", "Cómo moverte entre barrios"],
        ["🚕", "Taxis y apps", "#/info/moverse", "Para volver de noche"]
      ],
      tips: ["Usá siempre el Elevador Lacerda para subir y bajar entre la ciudad alta y la baja.",
        "Los buses paran a la medianoche: para volver de noche, mejor taxi o app.",
        "Mirá siempre la web oficial del metro y de la movilidad de la ciudad: las tarifas y los recorridos cambian."]
    },
    moverseSub: "Metro, buses, taxis y auto",

    /* Alquiler de auto: agencias con oficinas en el país. Webs revisadas el 22/12/2026. */
    autos: {
      intro: "En el centro histórico no hace falta auto. Sirve para ir a las playas del norte o a Praia do Forte, pero el tránsito es agresivo y los peatones cruzan de golpe.",
      acts: [
        ["🚗", "Localiza", "https://www.localiza.com/brasil/pt-br", "Web oficial para alquilar"],
        ["🚗", "Movida", "https://www.movida.com.br/", "Web oficial para alquilar"],
        ["🚗", "Unidas", "https://www.unidas.com.br/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.com.br/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
"Con licencia de un país del Mercosur alcanza para manejar como turista; si no, llevá también el Permiso Internacional de Conducir.",
"No dejes nada a la vista dentro del auto y no te quedes mucho tiempo adentro con el motor apagado en la calle.",
"Usá Waze o Google Maps, pero de noche evitá calles que no conocés.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 18/11/2026. */
    apps: [
      ["🚌", "Para moverse", [
        ["Uber", "Autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["99", "La otra app de autos con chofer muy usada en Brasil, con taxis también.", 553663691, "com.taxis99"],
        ["Moovit", "Recorridos en bus y metro, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte, a pie y en bici.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para comer", [
        ["iFood", "La app de comida a domicilio más usada de Brasil.", 483017239, "br.com.brainweb.ifood"],
        ["Rappi", "Comida, supermercado y farmacia a domicilio.", 984044296, "com.grability.rappi"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "En Brasil se usa para todo: reservas, consultas y hasta para pedir.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["📰", "Noticias de hoy", "Paros (greve), cortes de ruta y manifestaciones en las noticias del día.", "https://news.google.com/search?q=Salvador%20Bahia%20greve%20OR%20paralisa%C3%A7%C3%A3o%20when%3A1d&hl=pt-BR&gl=BR&ceid=BR%3Apt-419"]
    ],
    /* Hoy: la ciudad no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo: confirmá antes de ir.",
    agendas: [
      ["🎭", "Bahia: qué hacer (web de turismo)", "https://bahia.com.br/"]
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
    vueloAeropuertos: "Salvador tiene un aeropuerto principal: el Deputado Luís Eduardo Magalhães (SSA), a unos 28 kilómetros del centro. Fijate en tu pasaje que el destino sea ese.",
    /* Frases para defenderte: en Salvador se habla portugués; con castellano lento muchos te entienden. La frase queda en portugués y abajo se explica. */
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
    ["Um acarajé, por favor.", "Para pedir el bocado típico de Bahía"],
    ["Preciso de um médico.", "En una urgencia"],
    ["Fala espanhol?", "Para preguntar si te pueden atender en castellano"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "🛗 Cómo subir y bajar entre la ciudad alta y la baja", "📱 Cómo cuidar el celular en la calle y en la playa",
      "🌊 Cómo bañarte seguro: qué playas conviene mirar", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
