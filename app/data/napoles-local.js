/* Lo propio de Nápoles que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #480).
   Detalle en docs/fuentes-napoles.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/napoles.txt). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.napoles;
  if (!X) return;
  X.local = {
    mapa: "Nápoles",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [40.8450, 14.2500],             // centro del mapa y del clima (zona de Toledo y Spaccanapoli)
    limitesMapa: [[40.805, 14.17], [40.885, 14.30]],   // lo que se ve en el mapa al abrirlo
    zonasBase: [40, 14],                         // grados enteros para data/napoles-zones.js
    regionales: ["Alrededores y excursiones"],   // barrios lejos del centro (para zz-revisar)
    fuera: "Fuera de Nápoles",
    pasaporte: "Pasaporte napolitano",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: pizza, castillos, subsuelo, Pompeya…",
    trasnoche: "Trasnoche en Nápoles",
    interesNoche: "🍕 Pizza y bares",
    metro: "Metro, funiculares y tranvía",       // igual al título del bloque de transporte
    sinEstacion: "Sin estación cerca: mejor a pie o en funicular",
    buscarEj: "¿Qué buscás? Pizza, sfogliatella, Pompeya, Spaccanapoli…",
    rutaEj: "Ej.: Castel dell'Ovo, Plebiscito, Spaccanapoli…",
    rutaEj2: "Ej.: Duomo, Napoli Centrale, Mergellina…",
    aerolineasEj: "Ej.: ITA Airways, Iberia, Ryanair…",
    atajos: [["Pizza", { q: "pizza" }], ["Subsuelo", { q: "sotterranea" }]],
    moneda: { codigo: "EUR", nombre: "Euro", plural: "euros", aria: "Monto en euros", formato: "es-ES" },
    centro: { q: "Piazza del Plebiscito, Napoli", label: "Hasta el centro (plaza del Plebiscito)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Nápoles (NAP)", q: "Aeroporto di Napoli Capodichino" },
      { label: "Desde la estación Napoli Centrale", q: "Stazione Napoli Centrale" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Nápoles", "http://www.aeroportodinapoli.it/en/", "Sitio oficial del aeropuerto"],
      ["🚆", "EAV: Circumvesuviana, Cumana y Circumflegrea", "https://www.eavsrl.it/", "Sitio oficial de los trenes locales a Pompeya, Herculano y Sorrento"],
      ["🚆", "Trenitalia: trenes", "https://www.trenitalia.com/en.html", "Sitio oficial de Trenitalia"]
    ],
    aeropuertoTips: ["El Alibus es el bus del aeropuerto: tiene solo dos paradas, la estación Centrale y la plaza Municipio, junto al puerto. Se paga a bordo.",
      "Los taxis habilitados están a la salida y tienen tarifas fijas a varios destinos, que tienen que estar a la vista en el auto. Evitá a quien te aborde dentro de la terminal.",
      "Si hacés escala en este aeropuerto, no hay un paso directo de llegadas a embarque: se vuelve a pasar el control.",
      "Si llegás en tren de alta velocidad a la estación Centrale, el metro y la Circumvesuviana salen del mismo edificio."],
    chips: [
      ["📱", "TIM", "https://www.tim.it/", "Chip prepago"],
      ["📱", "Vodafone", "https://www.vodafone.it/", "Chip prepago"],
      ["📱", "WindTre", "https://www.windtre.it/", "Chip prepago"],
      ["📱", "Iliad", "https://www.iliad.it/", "Chip prepago, se activa en máquinas de los locales"]
    ],
    chipsBuscar: "TIM Vodafone WindTre Iliad negozio",
    internetTips:
 ["En Italia, para activar un chip te piden el pasaporte.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar.",
      "Muchos bares y museos tienen Wi-Fi gratis."],
    plataTips: ["Con tarjeta podés pagar casi todo, también sin contacto.",
      "Sacá plata en cajeros de bancos (Bancomat): los cajeros sueltos de las zonas turísticas cobran más.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en euros."],
    transporte: {
      t: "Prepará el transporte", s: "Boletos, metro, funiculares y trenes locales",
      acts: [
        ["🚆", "EAV: trenes locales", "https://www.eavsrl.it/", "Sitio oficial de la Circumvesuviana y la Cumana"],
        ["🚇", "Cómo moverte", "#/info/moverse", "Metro, funiculares, tranvía, taxis y barcos"]
      ],
      tips: ["Hay un boleto integrado para todos los medios dentro de la ciudad; se compra en estaciones, tabaquerías y quioscos, y no se vende a bordo.",
        "En el metro se puede pagar con tarjeta sin contacto y hay que apoyarla también al salir.",
        "Los controles de boleto son al azar y la multa por no tenerlo es alta."]
    },
    moverseSub: "Metro, funiculares, tranvía, taxis y barcos",
    /* Alquiler de auto (tarjeta #185): agencias con oficinas en la ciudad y en el aeropuerto. Cada web se abrió y revisó el 14/11/2026. */
    autos: {
      intro: "Para moverte por Nápoles no hace falta: el tránsito es intenso y estacionar es difícil. Sirve para salir de la ciudad, por ejemplo a la costa amalfitana, a Caserta o al sur de Italia.",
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
"No entres al centro histórico: tiene zonas de tránsito limitado (ZTL) y las multas llegan después a tu tarjeta. Retirá el auto en el aeropuerto o en la estación y dejalo en un estacionamiento.",
"Las autopistas tienen peaje: se paga al salir, con tarjeta o en efectivo.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 14/11/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["Moovit", "Recorridos en metro, colectivo y tranvía, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["itTaxi", "Para pedir taxis oficiales en las ciudades de Italia.", 527559443, "it.ud.microtek.ITTaxi"],
        ["FREENOW", "Taxis y autos con chofer, con precio estimado.", 357852748, "taxi.android.client"],
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"]
      ]],
      ["🚆", "Para viajar fuera de Nápoles", [
        ["Trenitalia", "Trenes rápidos y regionales a toda Italia: horarios, boletos y demoras.", 331050847, "com.lynxspa.prontotreno"],
        ["Italo", "Trenes rápidos a las grandes ciudades de Italia: horarios y boletos.", 804056898, "it.italotreno"]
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
      ["🚆", "EAV: trenes locales", "Noticias del servicio y paros (sciopero) de la Circumvesuviana y la Cumana.", "https://www.eavsrl.it/"],
      ["📰", "Noticias de hoy", "Paros (sciopero) y manifestaciones (manifestazione) en las noticias del día.", "https://news.google.com/search?q=Napoli%20sciopero%20OR%20manifestazione%20when%3A1d&hl=it&gl=IT&ceid=IT%3Ait"]
    ],
    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["🌐", "Visit Naples: sitio de turismo", "http://www.visitnaples.eu/en/"],
      ["ℹ️", "Info Turismo Nápoles", "http://www.infoturismonapoli.it/"]
    ],
    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para París el 13/11/2026). */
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
    vueloAeropuertos: "Nápoles tiene un solo aeropuerto (NAP), también llamado Capodichino, a pocos kilómetros del centro. Desde Argentina casi siempre se llega con escala en Madrid, Roma u otra ciudad europea.",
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
    ["Una margherita, per favore.", "Para pedir la pizza clásica con tomate, mozzarella y albahaca"],
    ["Un caffè, per favore.", "En la barra: es un espresso"],
    ["Sono celiaco. Avete piatti senza glutine?", "Para pedir comida sin gluten"],
    ["Scusi, parlo poco italiano.", "Para que te hablen más despacio"],
    ["Ho bisogno di un medico.", "En una urgencia"],
    ["Grazie mille!", "Para agradecer"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y qué es el coperto", "🎫 Cómo comprar el boleto de metro y funicular",
      "⚠️ Cuidado con los carteristas y los taxis no habilitados", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };

})();
