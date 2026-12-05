/* Lo que es propio de Miami y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #363).
   Mismo formato que data/nuevayork-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/miami.txt).
   Detalle de fuentes en docs/fuentes-miami.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.miami;
  if (!X) return;
  X.local = {
    mapa: "Miami",
    coordCentro: [25.7743, -80.1937],
    limitesMapa: [[25.68, -80.30], [25.88, -80.11]],
    zonasBase: [25, -80],
    fuera: "Fuera de Miami",
    pasaporte: "Pasaporte de Miami",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: playa, art déco, comida cubana, murales, parques…",
    trasnoche: "Trasnoche en Miami",
    interesNoche: "💃 Música latina, bares y terrazas",
    metro: "Metrorail y Metromover",
    sinEstacion: "Sin estación cerca: mejor en colectivo, app o taxi",
    buscarEj: "¿Qué buscás? Playa, art déco, comida cubana, murales…",
    rutaEj: "Ej.: Ocean Drive, Calle Ocho, Wynwood…",
    rutaEj2: "Ej.: South Beach, Brickell, Coral Gables…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, American, LATAM…",
    atajos: [["Playa", { q: "playa" }], ["Cubano", { q: "cubano" }]],
    moneda: { codigo: "USD", nombre: "Dólar", plural: "dólares", aria: "Monto en dólares", formato: "en-US" },
    centro: { q: "Bayside Marketplace, Miami", label: "Hasta el centro (Bayside)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Miami", q: "Miami International Airport" },
      { label: "Desde el aeropuerto de Fort Lauderdale", q: "Fort Lauderdale-Hollywood International Airport" }
    ],
    uber: true,
    traslados: [
      ["✈️", "Aeropuerto de Miami", "https://www.miami-airport.com/", "Sitio oficial del aeropuerto"],
      ["🚆", "Transporte de Miami-Dade", "https://www.miamidade.gov/global/transportation/home.page", "Recorridos, cambios y cómo pagar"],
      ["🚆", "Tri-Rail", "https://www.tri-rail.com/", "Tren entre Miami, Fort Lauderdale y West Palm Beach"]
    ],
    aeropuertoTips: ["Desde el aeropuerto de Miami, el tren MIA Mover te lleva a la estación donde salen el Metrorail y Tri-Rail.",
      "El Metrorail no llega a Miami Beach: para ir a la playa usá colectivo, app o taxi.",
      "Si llegás a Fort Lauderdale, calculá más tiempo: queda al norte, en otro condado.",
      "Tomá taxi solo en la fila oficial: nunca aceptes a quien te ofrece viaje dentro de la terminal."],
    chips: [
      ["📱", "T-Mobile", "https://www.t-mobile.com/", "Una de las grandes compañías de celular"],
      ["📱", "AT&T", "https://www.att.com/", "Otra gran compañía, con planes prepagos"]
    ],
    chipsBuscar: "prepaid SIM card Miami",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En las tiendas de las compañías y en algunas farmacias venden chips prepagos.",
      "Hay wifi en muchos cafés, bibliotecas y centros comerciales."],
    plataTips: ["Casi todo se paga con tarjeta sin contacto, también el transporte.",
      "Tené algo de efectivo para las propinas y los puestos chicos.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dólares."],
    transporte: {
      t: "Prepará el transporte", s: "Metrorail, Metromover, auto y apps",
      acts: [
        ["🚆", "Transporte de Miami-Dade", "https://www.miamidade.gov/global/transportation/home.page", "Web oficial del condado"],
        ["🚆", "Tri-Rail", "https://www.tri-rail.com/", "Tren a Fort Lauderdale y West Palm Beach"],
        ["🚆", "Líneas", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Pasás el molinete del Metrorail apoyando tu tarjeta sin contacto o el celular.",
        "El Metromover es gratis y sirve para moverte por el centro.",
        "Para los Everglades o los Cayos, conviene alquilar auto o contratar una excursión."]
    },
    moverseSub: "Metrorail, colectivos, aeropuertos, auto y taxis",
    autos: {
      intro: "En Miami el auto sirve mucho para salir: a los Everglades, los Cayos y los outlets. En South Beach y en el centro, estacionar es caro y difícil.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.com/", "Web oficial para alquilar"]
      ],
      tips: ["En Estados Unidos se maneja por la derecha.",
        "Para manejar alcanza con tu licencia vigente por un tiempo; muchas agencias piden también el Permiso Internacional de Conducir.",
        "Muchas autopistas cobran peaje electrónico: preguntá a la agencia cómo se cobra.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato.",
        "No dejes nada a la vista cuando estaciones."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 2/12/2026 y el 5/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["GO Miami-Dade Transit", "La app oficial del transporte: recorridos, cuándo llega y pases en el celular.", 464426407, "gov.miamidade.MDTTracker"],
        ["Citymapper", "Cómo llegar en tren, colectivo, bici o a pie, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Uber", "Autos por app en toda la zona.", 368677368, "com.ubercab"],
        ["Lyft", "Otra app para pedir autos.", 529379082, "me.lyft.android"],
        ["Google Maps", "Recorridos en transporte, en auto y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍽️", "Para comer", [
        ["OpenTable", "Para reservar mesa en restaurantes.", 296581815, "com.opentable"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "Para hablar con tu alojamiento y con quien viajás.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    avisosLinks: [
      ["🚆", "Transporte de Miami-Dade: avisos", "Cambios en el Metrorail, el Metromover y los colectivos.", "https://www.miamidade.gov/global/transportation/home.page"],
      ["📰", "Noticias de hoy", "Cortes, tormentas y cierres en las noticias del día.", "https://news.google.com/search?q=Miami%20storm%20OR%20closure%20OR%20transit%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    hoyNota: "⭐ Destacados de la semana. Confirmá en la página de cada lugar antes de ir.",
    agendas: [
      ["🌴", "Turismo de Miami: qué hacer (web oficial)", "https://www.miamiandbeaches.com/events"]
    ],
    aerolineas: [
      ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
      ["American Airlines", "https://www.aa.com/"],
      ["Delta", "https://www.delta.com/"],
      ["United", "https://www.united.com/"],
      ["JetBlue", "https://www.jetblue.com/"],
      ["LATAM", "https://www.latamairlines.com/"],
      ["Avianca", "https://www.avianca.com/"],
      ["Copa Airlines", "https://www.copaair.com/"],
      ["Iberia", "https://www.iberia.com/"],
      ["Aeroméxico", "https://aeromexico.com/"]
    ],
    vueloAeropuertos: "La mayoría de los vuelos internacionales llegan al aeropuerto de Miami (MIA). Otros llegan a Fort Lauderdale (FLL), más al norte. Fijate a cuál llega tu vuelo: cambia cómo vas al hotel.",
    idioma: "en",
    frases: [
      ["Hi! / Hello", "Hola"],
      ["Thank you", "Gracias"],
      ["Excuse me", "Perdón, disculpe"],
      ["Do you speak Spanish?", "¿Habla castellano?"],
      ["How much is it?", "¿Cuánto cuesta?"],
      ["Can I pay by card?", "¿Puedo pagar con tarjeta?"],
      ["The check, please", "La cuenta, por favor"],
      ["Where is…?", "¿Dónde queda…?"],
      ["Where is the restroom?", "¿Dónde está el baño?"],
      ["To go, please", "Para llevar, por favor"],
      ["I don't understand", "No entiendo"],
      ["Help!", "¡Ayuda!"]
    ],
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "💳 Cómo pagar el transporte con la tarjeta o el celular", "🛂 Visa o ESTA: qué necesitás para entrar",
      "🌊 Cuidados con el mar, el sol y los huracanes", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
