/* Lo que es propio de Florianópolis y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #415).
   Mismo formato que data/amsterdam-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/florianopolis.txt).
   Direcciones web revisadas el 22/12/2026 (algunas bloquean a los robots, pero abren en el navegador). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.florianopolis;
  if (!X) return;
  X.local = {
    mapa: "Florianópolis",                      // se agrega a las búsquedas de Google Maps
    coordCentro: [-27.595, -48.548],         // Centro, en la isla
    limitesMapa: [[-27.85, -48.70], [-27.35, -48.35]],  // la isla entera
    zonasBase: [-27, -48],                       // grados enteros para data/florianopolis-zones.js
    fuera: "Fuera de Florianópolis",
    pasaporte: "Pasaporte de Floripa",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: playas, dunas, ostras, surf, explorador de barrios…",
    trasnoche: "Trasnoche en Floripa",
    interesNoche: "🍹 Bares de playa y noche",
    metro: "Colectivos",                          // no hay metro: el bloque de transporte donde van las líneas
    sinEstacion: "Lejos de las terminales: mejor en app, en auto o a pie",
    buscarEj: "¿Qué buscás? Playas, ostras, surf, dunas, Lagoa…",
    rutaEj: "Ej.: Joaquina, Lagoa da Conceição, Mercado Público…",
    rutaEj2: "Ej.: Centro, Lagoa, Campeche…",
    aerolineasEj: "Ej.: LATAM, GOL, Aerolíneas Argentinas…",
    atajos: [["Playas", { q: "playa" }], ["Ostras", { q: "ostras" }]],
    moneda: { codigo: "BRL", nombre: "Real", plural: "reales", aria: "Monto en reales", formato: "pt-BR" },
    centro: { q: "Praça XV de Novembro, Florianópolis", label: "Hasta el Centro" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto Hercílio Luz", q: "Aeroporto Internacional de Florianópolis Hercílio Luz" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Hercílio Luz: cómo llegar a la ciudad", "https://floripa-airport.com/", "Sitio del aeropuerto"],
      ["🚌", "Mapa de colectivos de la ciudad", "https://www.google.com/maps/@-27.5949,-48.5482,12z/data=!5m1!1e2", "Líneas de transporte en Google Maps"]
    ],
    aeropuertoTips: ["El aeropuerto está en el sur de la isla, a unos 12 km del Centro. Lo más simple es pedir un auto por app (Uber o 99) o un taxi de la fila oficial.",
      "En colectivo llegás al Centro con las líneas 183 y 186, pero hay que caminar hasta la parada fuera de la terminal y la 186 no circula los domingos.",
      "No aceptes viajes de gente que te ofrece auto en el hall de llegadas.",
      "Si tu alojamiento está en el norte o en el este de la isla, el viaje en auto es largo: avisale a quien te recibe a qué hora llegás.",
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
      t: "Prepará el transporte", s: "Colectivos con tarjeta o Pix, y apps",
      acts: [
        ["🚌", "Colectivos y pagos", "#/info/moverse", "Cómo se paga y cómo se combinan las líneas"],
        ["🚕", "Uber y 99", "#/info/moverse", "Para volver de las playas de noche"]
      ],
      tips: ["Desde 2026 los colectivos municipales ya no aceptan efectivo: se paga con tarjeta de transporte, Pix o la app.",
        "La isla es larga y de noche hay pocos colectivos hacia las playas: para volver, mejor en app."]
    },
    moverseSub: "Colectivos, apps y auto",

    /* Alquiler de auto: agencias con oficinas en la ciudad y en los aeropuertos. Webs revisadas el 18/11/2026. */
    autos: {
      intro: "En Floripa muchos alquilan auto: las playas del sur y del este tienen pocos colectivos. En verano el tránsito y el estacionamiento en las playas complican, y las filas en los puentes son largas. También sirve para salir a Garopaba, Bombinhas o Balneário Camboriú.",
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
"Usá Waze o Google Maps, pero de noche evitá los atajos por caminos de tierra o calles que no conocés.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 18/11/2026. */
    apps: [
      ["🚌", "Para moverse", [
        ["Uber", "Autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["99", "La otra app de autos con chofer muy usada en Brasil, con taxis también.", 553663691, "com.taxis99"],
        ["Moovit", "Recorridos en colectivo, con horarios en vivo.", 498477945, "com.tranzmate"],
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
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 18/11/2026. */
    avisosLinks: [
      ["📰", "Noticias de hoy", "Paros (greve), cortes de ruta y manifestaciones en las noticias del día.", "https://news.google.com/search?q=Florian%C3%B3polis%20greve%20OR%20interdi%C3%A7%C3%A3o%20when%3A1d&hl=pt-BR&gl=BR&ceid=BR%3Apt-419"]
    ],
    /* Hoy: Florianópolis no tiene una agenda oficial abierta que se pueda leer de forma automática.
       Van la agenda fija de data/florianopolis-hoy.js y agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. La agenda de la ciudad está en la web de turismo: confirmá antes de ir.",
    agendas: [
      ["🎭", "Floripa: qué hacer (web de turismo)", "https://visitefloripa.com.br/"]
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
    vueloAeropuertos: "Florianópolis tiene un solo aeropuerto de pasajeros: el Hercílio Luz (FLN), en el sur de la isla. Fijate en tu pasaje que el destino sea ese.",
    /* Frases para defenderte: en Floripa se habla portugués; con castellano lento muchos te entienden, pero unas palabras ayudan. La frase queda en portugués y abajo se explica. */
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
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar el colectivo sin efectivo", "📱 Cómo cuidar el celular en la calle y en la playa",
      "🌊 Cómo bañarte seguro en el mar y en las lagunas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
