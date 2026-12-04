/* Lo que es propio de Praga y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #312).
   Mismo formato que data/paris-local.js. Direcciones web revisadas el 4/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.praga;
  if (!X) return;
  X.local = {
    mapa: "Praga",                               // se agrega a las búsquedas de Google Maps
    coordCentro: [50.0875, 14.4213],             // centro del mapa y del clima (plaza de la Ciudad Vieja)
    limitesMapa: [[50.07, 14.38], [50.10, 14.45]], // lo que se ve en el mapa al abrirlo
    zonasBase: [50, 14],                         // grados enteros para data/praga-zones.js
    fuera: "Fuera de Praga",
    pasaporte: "Pasaporte praguense",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: castillos, iglesias, cervecerías, explorador de barrios…",
    trasnoche: "Trasnoche praguense",
    interesNoche: "🍺 Cervecerías y noche",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación cerca: mejor a pie o en tranvía",
    buscarEj: "¿Qué buscás? Cerveza, castillo, café, jazz…",
    rutaEj: "Ej.: Castillo, Puente de Carlos, Vyšehrad…",
    rutaEj2: "Ej.: Malá Strana, Vinohrady, Žižkov…",
    aerolineasEj: "Ej.: Ryanair, Iberia, Lufthansa…",
    atajos: [["Cerveza", { q: "cerveza" }], ["Café", { q: "café" }]],
    moneda: { codigo: "CZK", nombre: "Corona checa", plural: "coronas checas", aria: "Monto en coronas checas", formato: "es-ES" },
    centro: { q: "Staroměstské náměstí", label: "Hasta el centro (Ciudad Vieja)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto Václav Havel (PRG)", q: "Letiště Václava Havla Praha" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Václav Havel de Praga", "https://www.prg.aero/en", "Sitio oficial del aeropuerto"],
      ["🚌", "Colectivo y metro al centro", "https://www.dpp.cz/en", "Sitio oficial del transporte de Praga"],
      ["🚆", "Trenes desde la estación central", "https://www.cd.cz/en/", "Ferrocarriles checos"]
    ],
    aeropuertoTips: ["Podés ir al centro con un colectivo hasta el metro, con un colectivo directo a la estación central o en taxi.",
      "El boleto común de transporte sirve para el colectivo y el metro.",
      "En el aeropuerto cambiá lo mínimo: las casas de cambio de ahí suelen dar menos.",
      "Si tomás taxi, usá la fila oficial o pedilo con una app."],
    chips: [
      ["📱", "Vodafone", "https://www.vodafone.cz/", "Chip prepago"],
      ["📱", "T-Mobile", "https://www.t-mobile.cz/", "Chip prepago"],
      ["📱", "O2", "https://www.o2.cz/", "Chip prepago"]
    ],
    chipsBuscar: "Vodafone T-Mobile O2 prodejna",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar.",
      "Las tres operadoras principales venden chips en sus locales.",
      "Muchos cafés y hoteles tienen Wi-Fi gratis."],
    plataTips: ["La moneda es la corona checa: muchos negocios no toman euros o los toman con mal cambio.",
      "Sacá plata en cajeros de bancos y evitá los cajeros sueltos de las zonas turísticas.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en coronas."],
    transporte: {
      t: "Prepará el transporte", s: "Boletos, pases y cómo moverte",
      acts: [
        ["🎫", "Boletos y pases", "https://pid.cz/en/", "Sitio oficial del transporte integrado"],
        ["🚇", "Líneas de metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["El boleto vale por tiempo y sirve para metro, tranvía y colectivo, con combinaciones.",
        "El boleto de papel se valida apenas subís o al entrar al metro."]
    },
    moverseSub: "Boletos, metro, tranvías",
    /* Alquiler de auto (tarjeta #185): agencias con oficinas en la ciudad y en el aeropuerto. Cada web se abrió y revisó el 14/11/2026. */
    autos: {
      intro: "Para moverte por Praga no hace falta. Sirve para recorrer Bohemia y llegar a castillos con poco transporte.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.cz/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.cz/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.cz/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.cz/", "Web oficial para alquilar"],
        ["🚗", "Budget", "https://www.budget.cz/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
        "Si tu licencia no es de la Unión Europea, llevá también el Permiso Internacional de Conducir.",
        "Se maneja por la derecha, como en la Argentina.",
        "Las autopistas se pagan con una viñeta electrónica: confirmá que el auto la tenga.",
        "En el centro, estacionar es difícil: mirá bien los carteles o usá una cochera.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 4/12/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["PID Lítačka", "La app oficial del transporte: boletos y recorridos.", 983071129, "cz.dpp.praguepublictransport"],
        ["Mapy.com", "Mapas checos muy detallados, también sin conexión.", 411411020, "cz.seznam.mapy"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["Liftago", "Taxis de la ciudad, con precio antes de pedir.", 633928711, "com.adleritech.app.liftago.passenger"],
        ["Bolt", "Taxis y autos con chofer.", 675033630, "ee.mtakso.client"],
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"]
      ]],
      ["🚆", "Para viajar fuera de Praga", [
        ["IDOS", "Horarios y combinaciones de trenes y micros en todo el país.", 473503749, "cz.mafra.jizdnirady"],
        ["Můj vlak", "La app de los ferrocarriles checos: boletos y demoras.", 839519767, "cz.cd.mujvlak.an"]
      ]],
      ["🍔", "Para comer", [
        ["Wolt", "Comida y compras a domicilio.", 943905271, "com.wolt.android"],
        ["foodora", "Comida y supermercado a domicilio.", 421369701, "de.foodora.android"],
        ["Bolt Food", "Comida a domicilio.", 1451492388, "com.bolt.deliveryclient"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 4/12/2026. */
    avisosLinks: [
      ["🚇", "PID: cambios en el transporte", "Cortes, desvíos y obras de metro, tranvías y colectivos.", "https://pid.cz/en/changes/"],
      ["🚆", "Ferrocarriles checos", "Trenes y novedades del servicio. En inglés.", "https://www.cd.cz/en/"],
      ["📰", "Noticias de hoy", "Paros (stávka) y manifestaciones (demonstrace) en las noticias del día.", "https://news.google.com/search?q=Praha%20st%C3%A1vka%20OR%20demonstrace%20when%3A1d&hl=cs&gl=CZ&ceid=CZ%3Acs"]
    ],
    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["📰", "Prague City Tourism", "https://www.prague.eu/en/"],
      ["🎭", "Teatro Nacional: programación", "https://www.narodni-divadlo.cz/en"]
    ],
    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para otras ciudades). */
    aerolineas: [
    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Vueling", "https://tickets.vueling.com/manage?event=checkin&culture=en-GB"],
    ["Air Europa", "https://www.aireuropa.com/es/es/mytrips/checkin"],
    ["Ryanair", "https://www.ryanair.com/gb/en/lp/check-in"],
    ["Wizz Air", "https://www.wizzair.com/en-gb/help-centre/check-in-and-boarding"],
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
    vueloAeropuertos: "Praga tiene un solo aeropuerto, el Václav Havel (PRG), con dos terminales. Fijate de cuál sale tu vuelo: depende de si el destino está dentro o fuera del espacio Schengen.",
    /* Frases para defenderte: la frase queda en checo y abajo se explica para qué sirve */
    idioma: "cs",
    frases: [
    ["Dobrý den!", "Saludo para entrar a cualquier negocio"],
    ["Děkuji.", "Para agradecer"],
    ["Prosím.", "Por favor, y también \"de nada\""],
    ["Zaplatím, prosím.", "Para pedir la cuenta"],
    ["Můžu platit kartou?", "Antes de pedir, por si solo aceptan efectivo"],
    ["Kolik to stojí?", "Para preguntar el precio"],
    ["Kde je toaleta?", "Para encontrar el baño"],
    ["Stůl pro dva, prosím.", "Al llegar a un restaurante"],
    ["Jedno pivo, prosím.", "Para pedir una cerveza"],
    ["Mluvíte anglicky?", "Para saber si hablan inglés"],
    ["Mám celiakii. Máte bezlepkové jídlo?", "Para pedir comida sin gluten"],
    ["Potřebuji lékaře.", "En una urgencia"],
    ["Na shledanou!", "Para despedirte"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar en coronas y evitar mal cambio", "🎫 Cómo funcionan los boletos del transporte",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
