/* Lo que es propio de Budapest y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #393).
   Mismo formato que data/paris-local.js. Direcciones web revisadas el 10/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.budapest;
  if (!X) return;
  X.local = {
    mapa: "Budapest",
    coordCentro: [47.4979, 19.0540],
    limitesMapa: [[47.47, 19.01], [47.53, 19.09]],
    zonasBase: [47, 19],
    fuera: "Fuera de Budapest",
    pasaporte: "Pasaporte budapestino",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: termas, museos, cafés, explorador de barrios…",
    trasnoche: "Trasnoche en ruinas",
    interesNoche: "🍸 Bares en ruinas y noche",
    metro: "Metro",
    sinEstacion: "Sin estación cerca: mejor a pie, colectivo o tranvía",
    buscarEj: "¿Qué buscás? Gulyás, termas, museo, Gellért…",
    rutaEj: "Ej.: Parlamento, Basílica, Castillo…",
    rutaEj2: "Ej.: Széchenyi, Plaza de los Héroes, Andrássy…",
    aerolineasEj: "Ej.: Wizz Air, Iberia, Ryanair…",
    atajos: [["Termas", { q: "termas" }], ["Ruinas", { q: "ruin" }]],
    moneda: { codigo: "HUF", nombre: "Forinto húngaro", plural: "forintos", aria: "Monto en forintos", formato: "es-ES" },
    centro: { q: "Deák Ferenc tér Budapest", label: "Hasta el centro (Deák Ferenc tér)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Budapest (BUD)", q: "Budapest Liszt Ferenc Airport" }
    ],
    uber: false,
    traslados: [
      ["✈️", "Aeropuerto de Budapest", "https://www.bud.hu/en", "Sitio oficial del aeropuerto"],
      ["🚌", "BKK: colectivos al centro", "https://bkk.hu/en/", "Transporte público de la ciudad"],
      ["🚆", "MÁV: trenes", "https://www.mavcsoport.hu/en", "Trenes dentro de Hungría"]
    ],
    aeropuertoTips: ["El colectivo 100E va directo al centro y usa un boleto especial.",
      "Con el 200E llegás hasta el metro M3 y seguís con un boleto común.",
      "Usá el taxi oficial del aeropuerto o una app; no aceptes ofertas en los pasillos."],
    chips: [
      ["📱", "Yettel", "https://www.yettel.hu/", "Chip prepago"],
      ["📱", "Telekom", "https://www.telekom.hu/", "Chip prepago"],
      ["📱", "One", "https://www.one.hu/", "Chip prepago"]
    ],
    chipsBuscar: "Yettel Telekom One shop",
    internetTips: ["En Hungría, para activar un chip prepago te piden identificarte.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar.",
      "Muchos cafés tienen Wi-Fi gratis."],
    plataTips: ["Con tarjeta podés pagar en muchos lugares, pero llevá algo de forintos para puestos y mercados.",
      "Sacá plata en cajeros de bancos: los cajeros sueltos de las zonas turísticas cobran más.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en forintos."],
    transporte: {
      t: "Prepará el transporte", s: "Boletos, pases y cómo moverte",
      acts: [
        ["🎫", "Boletos y pases", "https://bkk.hu/en/", "Sitio oficial de BKK"],
        ["🚇", "Líneas de metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Comprá el boleto en las máquinas o en la app BudapestGO.",
        "El boleto de papel se valida antes de entrar al metro o al subir."]
    },
    moverseSub: "Boletos, metro, taxis",
    autos: {
      intro: "Para moverte por Budapest no hace falta, y estacionar en el centro es complicado. Sirve para salir de la ciudad, por ejemplo al lago Balaton.",
      acts: [
        ["🚗", "Sixt", "https://www.sixt.hu/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.hu/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.hu/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.hu/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
        "Si tu licencia no es de la Unión Europea, llevá también el Permiso Internacional de Conducir.",
        "Se maneja por la derecha. Para las autopistas hace falta la viñeta: confirmá que el auto la tenga.",
        "En muchos barrios el estacionamiento en la calle es pago.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 10/12/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["BudapestGO", "La app oficial del transporte: recorridos, boletos y avisos del servicio.", 916193835, "hu.webvalto.bkkfutar"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["Főtaxi", "Para pedir taxis de Budapest.", 794447291, "com.nerddevelopments.taxidriver.orderapp"],
        ["Bolt", "Autos con chofer. Ves el precio antes de pedir.", 675033630, "ee.mtakso.client"]
      ]],
      ["🚆", "Para viajar fuera de Budapest", [
        ["MÁV", "Boletos e información de trenes.", 969467518, "hu.mav.emmapp"]
      ]],
      ["🍔", "Para comer", [
        ["TheFork", "Reservas en restaurantes, a veces con descuento.", 424850908, "com.lafourchette.lafourchette"],
        ["Wolt", "Comida a domicilio.", 943905271, "com.wolt.android"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 10/12/2026. */
    avisosLinks: [
      ["🚇", "BKK: metro, tranvías y colectivos", "Cortes y obras del transporte. En húngaro e inglés.", "https://bkk.hu/en/"],
      ["🚆", "MÁV: trenes", "Estado de los trenes. En húngaro e inglés.", "https://www.mavcsoport.hu/en"],
      ["📰", "Noticias de hoy", "Manifestaciones y paros en las noticias del día.", "https://news.google.com/search?q=Budapest%20t%C3%BCntet%C3%A9s%20OR%20sztr%C3%A1jk%20when%3A1d&hl=hu&gl=HU&ceid=HU%3Ahu"]
    ],
    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["📰", "Budapest Info: eventos", "https://www.budapestinfo.hu/en"],
      ["🎭", "Ópera de Hungría: programación", "https://www.opera.hu/en/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [

    ["Wizz Air", "https://www.wizzair.com/en-gb/help-centre/check-in-and-boarding"],
    ["Austrian Airlines", "https://www.austrian.com/"],
    ["ITA Airways", "https://www.ita-airways.com/it/en/book-and-prepare/travel-information/check-in-information"],
    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Vueling", "https://tickets.vueling.com/manage?event=checkin&culture=en-GB"],
    ["Air Europa", "https://www.aireuropa.com/es/es/mytrips/checkin"],
    ["Ryanair", "https://www.ryanair.com/gb/en/lp/check-in"],
    ["LATAM", "https://www.latamairlines.com/es/es/check-in"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["TAP Air Portugal", "https://www.flytap.com/en-us/check-in-information"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["Emirates", "https://www.emirates.com/english/manage-booking/online-check-in/"],
    ["Qatar Airways", "https://cki.qatarairways.com/cki/dashboard"],
    ["United", "https://www.united.com/en/us/checkin"],
    ["Delta", "https://oci.delta.com/index.html"],
    ["American Airlines", "https://www.aa.com/check-in"]
    ],
    vueloAeropuertos: "Budapest usa el aeropuerto Liszt Ferenc (BUD), al sudeste de la ciudad.",
    /* Frases para defenderte: la frase queda en húngaro y abajo se explica para qué sirve */
    idioma: "hu",
    frases: [
    ["Jó napot!", "Saludo para entrar a cualquier lugar"],
    ["Kérem a számlát.", "Para pedir la cuenta"],
    ["Fizethetek kártyával?", "Antes de pedir, por si solo aceptan efectivo"],
    ["Mennyibe kerül?", "Para preguntar el precio"],
    ["Hogy jutok el …?", "Para pedir indicaciones en la calle"],
    ["Hol van a mosdó?", "Para encontrar el baño"],
    ["Egy asztalt két főre, kérem.", "Al llegar a un restaurante"],
    ["Mit ajánl?", "Para pedir una sugerencia al mozo"],
    ["Egészségére!", "Para brindar"],
    ["Beszél angolul?", "Para preguntar si hablan inglés"],
    ["Orvosra van szükségem.", "En una urgencia"],
    ["Köszönöm!", "Para agradecer"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y las propinas", "🎫 Cómo pagar el metro y el tranvía",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
