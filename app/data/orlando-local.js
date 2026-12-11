/* Lo que es propio de Orlando y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #405).
   Mismo formato que data/miami-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/orlando.txt).
   Detalle de fuentes en docs/fuentes-orlando.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.orlando;
  if (!X) return;
  X.local = {
    mapa: "Orlando",
    coordCentro: [28.4500, -81.4700],
    limitesMapa: [[28.28, -81.62], [28.62, -81.30]],
    zonasBase: [28, -81],
    fuera: "Fuera de Orlando",
    pasaporte: "Pasaporte de Orlando",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: parques, museos, barbacoa, manantiales, playas…",
    trasnoche: "Trasnoche en Orlando",
    interesNoche: "🎸 Bares, música y cenas con show",
    metro: "SunRail",
    sinEstacion: "Sin estación cerca: mejor en auto, app o colectivo",
    buscarEj: "¿Qué buscás? Parques, outlets, barbacoa, manantiales…",
    rutaEj: "Ej.: Disney Springs, Universal CityWalk, ICON Park…",
    rutaEj2: "Ej.: Winter Park, Kissimmee, International Drive…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, American, LATAM…",
    atajos: [["Parques", { q: "parque" }], ["Outlets", { q: "outlet" }]],
    moneda: { codigo: "USD", nombre: "Dólar", plural: "dólares", aria: "Monto en dólares", formato: "en-US" },
    centro: { q: "Lake Eola Park, Orlando", label: "Hasta el centro (lago Eola)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Orlando", q: "Orlando International Airport" },
      { label: "Desde el aeropuerto de Sanford", q: "Orlando Sanford International Airport" }
    ],
    uber: true,
    traslados: [
      ["✈️", "Aeropuerto de Orlando", "https://flyorlando.com/", "Sitio oficial del aeropuerto"],
      ["🚌", "Lynx", "https://www.golynx.com/", "Colectivos: recorridos y cómo pagar"],
      ["🚆", "SunRail", "https://sunrail.com/", "Tren entre el centro, Winter Park y Kissimmee"]
    ],
    aeropuertoTips: ["Si te alojás en Disney o Universal, mirá qué traslado ofrece tu hotel antes de viajar.",
      "Fijate a qué aeropuerto llegás: Sanford queda bastante más al norte.",
      "Si alquilás auto, preguntá cómo se cobran los peajes.",
      "Tomá taxi solo en la fila oficial: nunca aceptes a quien te ofrece viaje dentro de la terminal."],
    chips: [
      ["📱", "T-Mobile", "https://www.t-mobile.com/", "Una de las grandes compañías de celular"],
      ["📱", "AT&T", "https://www.att.com/", "Otra gran compañía, con planes prepagos"]
    ],
    chipsBuscar: "prepaid SIM card Orlando",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En las tiendas de las compañías y en algunas farmacias venden chips prepagos.",
      "Hay wifi en muchos cafés, bibliotecas y centros comerciales."],
    plataTips: ["Casi todo se paga con tarjeta sin contacto, también el transporte.",
      "Tené algo de efectivo para las propinas y los puestos chicos.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dólares."],
    transporte: {
      t: "Prepará el transporte", s: "Auto, apps, Lynx y SunRail",
      acts: [
        ["🚌", "Lynx", "https://www.golynx.com/", "Colectivos de la ciudad"],
        ["🚆", "SunRail", "https://sunrail.com/", "Tren de cercanías"],
        ["🚆", "Líneas", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Los parques están lejos entre sí: calculá el traslado.",
        "El auto es lo más cómodo si vas a hacer outlets y excursiones.",
        "Para los parques de tu mismo complejo, usá sus colectivos y barcos."]
    },
    moverseSub: "Auto, Lynx, SunRail, aeropuertos y taxis",
    autos: {
      intro: "En Orlando el auto sirve mucho: para los outlets, los supermercados y las excursiones. En los parques el estacionamiento se paga aparte.",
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
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 11/12/2026. */
    apps: [
      ["🎢", "Para los parques", [
        ["My Disney Experience", "La app de Disney: filas, mapa, reservas y entradas.", 547436543, "com.disney.wdw.android"],
        ["Universal Orlando Resort", "La app de Universal: filas, mapa y filas virtuales.", 878217080, "com.universalstudios.orlandoresort"],
        ["SeaWorld", "Mapa, horarios de shows y entradas.", 393159815, "com.seaworld.mobile"]
      ]],
      ["🚕", "Para moverse", [
        ["LYNX Paw Pass", "Pases de los colectivos de la ciudad en el celular.", 6479250050, "com.genfare.mobile2.golynx"],
        ["E-PASS Toll App", "Para los peajes de las autopistas de la zona.", 1450310543, "com.cfxway.epass"],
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
      ["🚌", "Lynx: avisos", "Cambios en los colectivos.", "https://www.golynx.com/"],
      ["📰", "Noticias de hoy", "Cortes, tormentas y cierres en las noticias del día.", "https://news.google.com/search?q=Orlando%20storm%20OR%20closure%20OR%20traffic%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    hoyNota: "⭐ Destacados de la semana. Confirmá en la página de cada lugar antes de ir.",
    agendas: [
      ["🌴", "Turismo de Orlando: qué hacer (web oficial)", "https://www.visitorlando.com/events/"]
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
    vueloAeropuertos: "La mayoría de los vuelos internacionales llegan al aeropuerto de Orlando (MCO). Algunos llegan a Sanford (SFB), más al norte. Fijate a cuál llega tu vuelo: cambia cómo vas al hotel.",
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
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "🎢 Cómo organizar los días de parques", "🛂 Visa o ESTA: qué necesitás para entrar",
      "⛈️ Cuidados con las tormentas, el calor y los huracanes", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
