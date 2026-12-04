/* Lo que es propio de Milán y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #301).
   Mismo formato que data/paris-local.js. Direcciones web revisadas el 3/12/2026 (aerolíneas, chips y alquiler: las de Roma). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.milan;
  if (!X) return;
  X.local = {
    mapa: "Milán",                               // se agrega a las búsquedas de Google Maps
    coordCentro: [45.4642, 9.1900],              // centro del mapa y del clima (Duomo)
    limitesMapa: [[45.43, 9.14], [45.50, 9.23]], // lo que se ve en el mapa al abrirlo
    zonasBase: [45, 9],                          // grados enteros para data/milan-zones.js
    fuera: "Fuera de Milán",
    pasaporte: "Pasaporte milanés",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: iglesias, museos, risotto, explorador de barrios…",
    trasnoche: "Trasnoche milanesa",
    interesNoche: "🍸 Aperitivo y noche",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación cerca: mejor a pie, colectivo o tranvía",
    buscarEj: "¿Qué buscás? Risotto, aperitivo, museo, Navigli…",
    rutaEj: "Ej.: Duomo, Castello, Navigli…",
    rutaEj2: "Ej.: Duomo, Brera, Centrale…",
    aerolineasEj: "Ej.: ITA Airways, Iberia, Ryanair…",
    atajos: [["Aperitivo", { q: "aperitivo" }], ["Helado", { q: "helado" }]],
    moneda: { codigo: "EUR", nombre: "Euro", plural: "euros", aria: "Monto en euros", formato: "es-ES" },
    centro: { q: "Duomo di Milano", label: "Hasta el centro (Duomo)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Malpensa (MXP)", q: "Aeroporto di Milano-Malpensa" },
      { label: "Desde el aeropuerto de Linate (LIN)", q: "Aeroporto di Milano-Linate" },
      { label: "Desde el aeropuerto de Bérgamo (BGY)", q: "Aeroporto di Bergamo Orio al Serio" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuertos de Milán: Malpensa y Linate", "https://milanairports.com/en", "Sitio oficial de los aeropuertos"],
      ["🚆", "Malpensa: tren Malpensa Express", "https://www.malpensaexpress.it/en/", "Trenes al centro"],
      ["🚇", "Linate: metro M4", "https://www.atm.it/en", "Sitio oficial de ATM"],
      ["🚌", "Bérgamo (Orio al Serio)", "https://www.milanbergamoairport.it/en/", "Sitio oficial del aeropuerto"]
    ],
    aeropuertoTips: ["Desde Linate, el metro M4 te deja en el centro al precio de un viaje común.",
      "Desde Malpensa, el tren Malpensa Express llega a Cadorna, Garibaldi y Centrale.",
      "Desde Bérgamo hay colectivos directos a Milano Centrale.",
      "Los taxis desde Malpensa al centro tienen tarifa fija. Usá la fila oficial."],
    chips: [
      ["📱", "Vodafone", "https://www.vodafone.it/", "Chip prepago"],
      ["📱", "WindTre", "https://www.windtre.it/", "Chip prepago"],
      ["📱", "Iliad", "https://www.iliad.it/", "Chip prepago, se activa en máquinas de los locales"]
    ],
    chipsBuscar: "TIM Vodafone WindTre Iliad negozio",
    internetTips: ["En Italia, para activar un chip te piden el pasaporte.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar.",
      "Muchos bares y museos tienen Wi-Fi gratis."],
    plataTips: ["Con tarjeta podés pagar casi todo, también sin contacto.",
      "Sacá plata en cajeros de bancos (Bancomat): los cajeros sueltos de las zonas turísticas cobran más.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en euros."],
    transporte: {
      t: "Prepará el transporte", s: "Boletos, pases y cómo moverte",
      acts: [
        ["🎫", "Boletos y pases", "https://www.atm.it/en", "Sitio oficial de ATM"],
        ["🚇", "Líneas de metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["En el metro, los colectivos y los tranvías podés pagar apoyando tu tarjeta sin contacto: no hace falta comprar boleto.",
        "En el metro, apoyá la tarjeta al entrar y también al salir."]
    },
    moverseSub: "Boletos, metro, taxis",
    /* Alquiler de auto (tarjeta #185): agencias con oficinas en la ciudad y en el aeropuerto. Cada web se abrió y revisó el 14/11/2026. */
    autos: {
      intro: "Para moverte por Milán no hace falta, y entrar al centro con auto tiene cargo. Sirve para salir de la ciudad, por ejemplo a los lagos o a la montaña.",
      acts: [
        ["🚗", "Maggiore", "https://www.maggiore.it/", "Web oficial para alquilar"],
        ["🚗", "Locauto", "https://www.locautorent.com/it/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.it/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avisautonoleggio.it/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.it/it-it", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.it/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
"Si tu licencia no es de la Unión Europea, en Italia tenés que llevar también el Permiso Internacional de Conducir o una traducción oficial.",
"El centro es Area C: entrar con auto se paga y lo controlan cámaras. Retirá el auto en el aeropuerto o fuera del centro.",
"Las autopistas tienen peaje: se paga al salir, con tarjeta o en efectivo.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 14/11/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["ATM Milano", "La app oficial del transporte: recorridos, boletos y avisos del servicio.", 415637297, "it.atm.appmobile"],
        ["Moovit", "Recorridos en metro, colectivo y tranvía, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["itTaxi", "Para pedir taxis oficiales.", 527559443, "it.ud.microtek.ITTaxi"],
        ["FREENOW", "Taxis y autos con chofer, con precio estimado.", 357852748, "taxi.android.client"],
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"]
      ]],
      ["🚆", "Para viajar fuera de Milán", [
        ["Trenitalia", "Trenes rápidos y regionales a toda Italia: horarios, boletos y demoras.", 331050847, "com.lynxspa.prontotreno"],
        ["Italo", "Trenes rápidos a las grandes ciudades de Italia: horarios y boletos.", 804056898, "it.italotreno"],
        ["Trenord", "Trenes regionales de Lombardía, incluido el Malpensa Express.", 973483529, "it.nordcom.app"]
      ]],
      ["🍔", "Para comer", [
        ["TheFork", "Reservas en restaurantes, a veces con descuento.", 424850908, "com.lafourchette.lafourchette"],
        ["Glovo", "Comida y compras a domicilio.", 951812684, "com.glovo"],
        ["Just Eat", "Comida a domicilio.", 566347057, "com.justeat.app.it"],
        ["Deliveroo", "Comida a domicilio.", 1001501844, "com.deliveroo.orderapp"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 14/11/2026. */
    avisosLinks: [
      ["🚇", "ATM: metro, colectivos y tranvías", "Noticias del servicio, obras y paros (sciopero). En italiano e inglés.", "https://www.atm.it/en"],
      ["🚆", "Trenord: trenes regionales", "Estado de los trenes y paros. En italiano e inglés.", "https://www.trenord.it/en/"],
      ["📰", "Noticias de hoy", "Paros (sciopero) y manifestaciones (manifestazione) en las noticias del día.", "https://news.google.com/search?q=Milano%20sciopero%20OR%20manifestazione%20when%3A1d&hl=it&gl=IT&ceid=IT%3Ait"]
    ],
    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["📰", "YesMilano: eventos", "https://www.yesmilano.it/en/whats-on/all-events"],
      ["🎭", "Teatro alla Scala: programación", "https://www.teatroallascala.org/en/index.html"]
    ],
    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para Roma). */
    aerolineas: [

    ["ITA Airways", "https://www.ita-airways.com/it/en/book-and-prepare/travel-information/check-in-information"],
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
    vueloAeropuertos: "Milán usa tres aeropuertos: Malpensa (MXP), el principal; Linate (LIN), muy cerca del centro, y Orio al Serio (BGY), junto a Bérgamo, de aerolíneas de bajo costo. Fijate bien cuál es el tuyo y de qué terminal sale tu vuelo.",
    /* Frases para defenderte: la frase queda en italiano y abajo se explica para qué sirve */
    idioma: "it",
    frases: [
    ["Buongiorno!", "Saludo para entrar a cualquier negocio (a la tarde, \"Buonasera\")"],
    ["Il conto, per favore.", "Para pedir la cuenta en un bar o restaurante"],
    ["Posso pagare con la carta?", "Antes de pedir, por si solo aceptan efectivo"],
    ["Quanto costa?", "Para preguntar el precio"],
    ["Per andare a…?", "Para pedir indicaciones en la calle"],
    ["Dov'è il bagno?", "Para encontrar el baño"],
    ["Un tavolo per due, per favore.", "Al llegar a un restaurante"],
    ["Cosa mi consiglia?", "Para pedir una sugerencia al mozo"],
    ["Un caffè, per favore.", "En la barra: es un espresso"],
    ["Sono celiaco. Avete piatti senza glutine?", "Para pedir comida sin gluten"],
    ["Scusi, parlo poco italiano.", "Para que te hablen más despacio"],
    ["Ho bisogno di un medico.", "En una urgencia"],
    ["Grazie mille!", "Para agradecer"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y qué es el cubierto", "🎫 Cómo pagar el metro y el colectivo con la tarjeta",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
