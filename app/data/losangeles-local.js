/* Lo que es propio de Los Ángeles y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #397).
   Mismo formato que data/nuevayork-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/losangeles.txt).
   Detalle de fuentes en docs/fuentes-losangeles.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.losangeles;
  if (!X) return;
  X.local = {
    mapa: "Los Angeles",
    coordCentro: [34.0522, -118.2437],
    limitesMapa: [[33.90, -118.55], [34.20, -118.10]],
    zonasBase: [34, -118],
    fuera: "Fuera de Los Ángeles",
    pasaporte: "Pasaporte de Los Ángeles",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: cine, playas, museos, tacos, miradores…",
    trasnoche: "Trasnoche en Los Ángeles",
    interesNoche: "🎸 Rock, bares y terrazas",
    metro: "Metro",
    sinEstacion: "Sin estación cerca: mejor en colectivo, app o taxi",
    buscarEj: "¿Qué buscás? Playa, cine, tacos, miradores…",
    rutaEj: "Ej.: Hollywood Boulevard, Santa Monica Pier, Griffith…",
    rutaEj2: "Ej.: Santa Mónica, Hollywood, Downtown…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, American, LATAM…",
    atajos: [["Playa", { q: "playa" }], ["Cine", { q: "cine" }]],
    moneda: { codigo: "USD", nombre: "Dólar", plural: "dólares", aria: "Monto en dólares", formato: "en-US" },
    centro: { q: "Union Station, Los Angeles", label: "Hasta el centro (Union Station)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto internacional (LAX)", q: "Los Angeles International Airport" },
      { label: "Desde el aeropuerto de Burbank", q: "Hollywood Burbank Airport" }
    ],
    uber: true,
    traslados: [
      ["✈️", "Aeropuerto LAX", "https://www.flylax.com/", "Sitio oficial del aeropuerto"],
      ["🚆", "Metro", "https://www.metro.net/", "Recorridos, cambios y cómo pagar"],
      ["🚆", "Metrolink", "https://metrolinktrains.com/", "Trenes a las ciudades de alrededor"]
    ],
    aeropuertoTips: ["Desde LAX, un servicio gratis te lleva a la estación LAX/Metro Transit Center para tomar el tren.",
      "Los buses LAX FlyAway van desde las terminales a Union Station y al valle.",
      "El tránsito puede ser muy pesado: salí con mucho margen para volver al aeropuerto.",
      "Tomá taxi solo en la fila oficial: nunca aceptes a quien te ofrece viaje dentro de la terminal."],
    chips: [
      ["📱", "T-Mobile", "https://www.t-mobile.com/", "Una de las grandes compañías de celular"],
      ["📱", "AT&T", "https://www.att.com/", "Otra gran compañía, con planes prepagos"]
    ],
    chipsBuscar: "prepaid SIM card Los Angeles",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En las tiendas de las compañías y en algunas farmacias venden chips prepagos.",
      "Hay wifi en muchos cafés, bibliotecas y centros comerciales."],
    plataTips: ["Casi todo se paga con tarjeta sin contacto, también el transporte.",
      "Tené algo de efectivo para las propinas y los puestos chicos.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dólares."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, colectivos, auto y apps",
      acts: [
        ["🚆", "Metro", "https://www.metro.net/", "Web oficial"],
        ["💳", "Tarjeta TAP", "https://www.taptogo.net/", "La tarjeta del transporte"],
        ["🚆", "Líneas", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Pasás apoyando tu tarjeta sin contacto, el celular o la tarjeta TAP.",
        "El tren llega a Hollywood, Santa Mónica, Pasadena y Long Beach.",
        "Para las playas de Malibú, los parques y el desierto, conviene auto o excursión."]
    },
    moverseSub: "Metro, colectivos, aeropuertos, auto y taxis",
    autos: {
      intro: "En Los Ángeles el auto ayuda muchísimo: las distancias son enormes. El tránsito es pesado y estacionar puede ser caro.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.com/", "Web oficial para alquilar"],
        ["🚗", "Enterprise", "https://www.enterprise.com/", "Web oficial para alquilar"]
      ],
      tips: ["En Estados Unidos se maneja por la derecha.",
        "Para manejar alcanza con tu licencia vigente por un tiempo; muchas agencias piden también el Permiso Internacional de Conducir.",
        "Algunos carriles de autopista son para autos con dos o más personas: entrá y salí solo donde está permitido.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato.",
        "No dejes nada a la vista cuando estaciones."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 10/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["LA Metro - Official", "La app oficial del transporte: recorridos, cuándo llega y avisos.", 6759013582, "com.lacmta.lametro"],
        ["TAP LA", "Para cargar y usar la tarjeta TAP desde el celular.", 1505839730, "net.metro.tap"],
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
      ["🚆", "Metro: avisos", "Cambios en el tren y los colectivos.", "https://www.metro.net/"],
      ["📰", "Noticias de hoy", "Cortes, incendios y cierres en las noticias del día.", "https://news.google.com/search?q=Los%20Angeles%20fire%20OR%20closure%20OR%20transit%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    hoyNota: "⭐ Destacados de la semana. Confirmá en la página de cada lugar antes de ir.",
    agendas: [
      ["🎬", "Turismo de Los Ángeles: qué hacer (web oficial)", "https://www.discoverlosangeles.com/"]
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
    vueloAeropuertos: "La mayoría de los vuelos internacionales llegan a LAX. También hay vuelos a Burbank, Long Beach, Ontario y Orange County. Fijate a cuál llega tu vuelo: cambia cómo vas al hotel.",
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
      "🌊 Cuidados con el mar, el sol, los incendios y los sismos", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
