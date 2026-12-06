/* Lo propio de Atenas que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #374).
   Direcciones web revisadas el 6/12/2026 (aerolíneas: las de Venecia). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.atenas;
  if (!X) return;
  X.local = {
    mapa: "Atenas",                                 // se agrega a las búsquedas de Google Maps
    coordCentro: [37.9755, 23.7349],              // centro del mapa y del clima (Plaza Syntagma)
    limitesMapa: [[37.960, 23.705], [37.995, 23.750]], // lo que se ve en el mapa al abrirlo
    zonasBase: [37, 23],                          // grados enteros para data/atenas-zones.js
    fuera: "Fuera de Atenas",
    pasaporte: "Pasaporte ateniense",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: ruinas, museos, tabernas, explorador de barrios…",
    trasnoche: "Trasnoche ateniense",
    interesNoche: "🍸 Tragos y noche",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en bus o a pie",
    buscarEj: "¿Qué buscás? Souvlaki, museo, taberna, playa…",
    rutaEj: "Ej.: Syntagma, Acrópolis, Monastiraki…",
    rutaEj2: "Ej.: Plaka, Pireo, aeropuerto…",
    aerolineasEj: "Ej.: Iberia, Ryanair, Air France…",
    atajos: [["Souvlaki", { q: "souvlaki" }], ["Taberna", { q: "taberna" }], ["Museo", { q: "museo" }]],
    moneda: { codigo: "EUR", nombre: "Euro", plural: "euros", aria: "Monto en euros", formato: "es-ES" },
    centro: { q: "Syntagma Square, Athens", label: "Hasta el centro (Syntagma)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Atenas (ATH)", q: "Athens International Airport" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["🚇", "OASA: transporte de Atenas", "https://www.oasa.gr/en/", "Sitio oficial de metro, tranvía y buses"],
      ["🚆", "Hellenic Train: tren suburbano", "https://www.hellenictrain.gr/", "Sitio oficial"],
      ["⛴️", "Ferryhopper: barcos a las islas", "https://www.ferryhopper.com/", "Buscador de pasajes"]
    ],
    aeropuertoTips: ["La línea M3 del metro y el tren suburbano llegan al aeropuerto.",
      "El taxi al centro tiene tarifa fija, distinta de día y de noche.",
      "Si llegás en horarios sin metro, hay bus exprés."],
    chips: [
      ["📱", "Cosmote", "https://www.telekom.gr/", "Chip prepago"],
      ["📱", "Vodafone", "https://www.vodafone.gr/", "Chip prepago"],
      ["📱", "Nova", "https://nova.gr/", "Chip prepago"]
    ],
    chipsBuscar: "Cosmote Vodafone Nova store",
    internetTips: ["Para activar un chip te piden un documento.",
      "Si venís de la Unión Europea, tu línea funciona como en casa.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar."],
    plataTips: ["Podés pagar el transporte con tarjeta sin contacto.",
      "Tené algo de efectivo para kioscos, propinas y peajes.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en euros."],
    transporte: {
      t: "Prepará el transporte", s: "Boletos, pases y cómo moverte",
      acts: [
        ["🎫", "Boletos y pases", "https://www.oasa.gr/en/", "Sitio oficial de OASA"],
        ["🚇", "Líneas de metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Si vas a viajar mucho, conviene un pase por días.",
        "Validá el boleto antes de entrar al andén."]
    },
    moverseSub: "Metro, tranvía, buses y a pie",

    /* Alquiler de auto (tarjeta #185). Cada web se abrió el 6/12/2026. */
    autos: {
      intro: "En el centro de Atenas el auto estorba: sirve para recorrer los alrededores o salir desde el aeropuerto.",
      acts: [
        ["🚗", "Avance", "https://avance.gr/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.gr/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.gr/", "Web oficial para alquilar"],
        ["🚗", "Budget", "https://www.budget.gr/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.gr/", "Web oficial para alquilar"]
      ],
      tips: ["Si tu licencia no es de la Unión Europea, llevá el Permiso Internacional de Conducir de tu país.",
"En el centro suele regir una restricción según la patente: preguntá a la agencia.",
"Estacionar en la calle es muy difícil: buscá una cochera.",
"La autopista al aeropuerto tiene peaje: llevá euros en efectivo.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 6/12/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["Moovit", "Recorridos en metro, bus y tranvía, con horarios.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["Bolt", "Para pedir un auto o un taxi.", 675033630, "ee.mtakso.client"],
        ["FREENOW", "Para pedir taxis.", 357852748, "taxi.android.client"]
      ]],
      ["⛴️", "Para viajar fuera de Atenas", [
        ["Hellenic Train", "Horarios y boletos de tren.", 1600289122, "com.trainose.android"],
        ["Ferryhopper", "Pasajes de barco a las islas.", 1523054442, "com.mobileferryhopperapp"]
      ]],
      ["🍔", "Para comer", [
        ["Wolt", "Comida y compras a domicilio.", 943905271, "com.wolt.android"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"],
        ["Viber", "Otra app de mensajes y llamadas.", 382617920, "com.viber.voip"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["🚇", "OASA: metro, buses y tranvía", "Noticias del servicio, cambios de recorrido y paros. En inglés.", "https://www.oasa.gr/en/"],
      ["📰", "Noticias de hoy", "Paros y manifestaciones en las noticias del día.", "https://news.google.com/search?q=Athens%20strike%20OR%20protest%20when%3A1d&hl=en&gl=GR&ceid=GR%3Aen"]
    ],

    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["🎭", "This is Athens: guía oficial", "https://www.thisisathens.org/"],
      ["🏛️", "Visit Greece", "https://www.visitgreece.gr/"],
      ["💃", "Teatro de danzas Dora Stratou", "https://www.dorastratou.gr/"]
    ],

    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para otras ciudades europeas). */
    aerolineas: [

    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Air Europa", "https://www.aireuropa.com/es/es/mytrips/checkin"],
    ["ITA Airways", "https://www.ita-airways.com/it/en/book-and-prepare/travel-information/check-in-information"],
    ["Vueling", "https://tickets.vueling.com/manage?event=checkin&culture=en-GB"],
    ["Ryanair", "https://www.ryanair.com/gb/en/lp/check-in"],
    ["Wizz Air", "https://www.wizzair.com/en-gb/help-centre/check-in-and-boarding"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["Emirates", "https://www.emirates.com/english/manage-booking/online-check-in/"],
    ["Qatar Airways", "https://cki.qatarairways.com/cki/dashboard"],
    ["United", "https://www.united.com/en/us/checkin"],
    ["Delta", "https://oci.delta.com/index.html"],
    ["American Airlines", "https://www.aa.com/check-in"]
    ],
    vueloAeropuertos: "El aeropuerto internacional de Atenas es Eleftherios Venizelos (ATH).",
    /* Frases (Wikivoyage: Greek phrasebook): la frase queda en griego y abajo se explica para qué sirve */
    idioma: "el",
    frases: [
    ["Γεια σας. (Yia sas)", "Para saludar al entrar a cualquier lugar"],
    ["Ευχαριστώ πολύ. (Efharisto poli)", "Para agradecer"],
    ["Παρακαλώ. (Parakalo)", "Para pedir algo por favor"],
    ["Συγγνώμη. (Signomi)", "Para pedir permiso o disculpas"],
    ["Μιλάτε αγγλικά; (Milate anglika?)", "Para saber si hablan inglés"],
    ["Πόσο κάνει αυτό; (Poso kani afto?)", "Para preguntar el precio"],
    ["Το λογαριασμό, παρακαλώ. (To logariasmo, parakalo)", "Para pedir la cuenta"],
    ["Που είναι η τουαλέτα; (Pou ine i toualeta?)", "Para encontrar el baño"],
    ["Μπορείτε να μου δείξετε στον χάρτη; (Borite na mou dixete ston harti?)", "Para que te muestren el lugar en el mapa"],
    ["Χρειάζομαι γιατρό. (Hriazome yiatro)", "En una urgencia"],
    ["Βοήθεια! (Voithia)", "Para pedir ayuda"],
    ["Αντίο. (Adio)", "Para despedirte"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y moverte con un solo boleto", "🚇 Cómo usar el metro y el tranvía",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
