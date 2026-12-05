/* Lo que es propio de Florencia y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #368).
   Mismo formato que data/paris-local.js. Direcciones web revisadas el 5/12/2026 (aerolíneas, chips y alquiler: las de Milán y Roma). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.florencia;
  if (!X) return;
  X.local = {
    mapa: "Florencia",                               // se agrega a las búsquedas de Google Maps
    coordCentro: [43.7731, 11.2558],              // centro del mapa y del clima (Duomo)
    limitesMapa: [[43.755, 11.225], [43.790, 11.285]], // lo que se ve en el mapa al abrirlo
    zonasBase: [43, 11],                          // grados enteros para data/florencia-zones.js
    fuera: "Fuera de Florencia",
    pasaporte: "Pasaporte florentino",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, miradores, gelato, explorador de barrios…",
    trasnoche: "Trasnoche florentina",
    interesNoche: "🍸 Aperitivo y noche",
    metro: "Tranvías y colectivos",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin parada de tranvía cerca: mejor a pie o en colectivo",
    buscarEj: "¿Qué buscás? Bistecca, aperitivo, museo, Oltrarno…",
    rutaEj: "Ej.: Duomo, Uffizi, Ponte Vecchio…",
    rutaEj2: "Ej.: Duomo, Santa Croce, estación…",
    aerolineasEj: "Ej.: ITA Airways, Iberia, Ryanair…",
    atajos: [["Aperitivo", { q: "aperitivo" }], ["Helado", { q: "helado" }], ["Mirador", { q: "mirador" }]],
    moneda: { codigo: "EUR", nombre: "Euro", plural: "euros", aria: "Monto en euros", formato: "es-ES" },
    centro: { q: "Duomo di Firenze", label: "Hasta el centro (Duomo)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Florencia (FLR)", q: "Aeroporto di Firenze Peretola" },
      { label: "Desde el aeropuerto de Pisa (PSA)", q: "Aeroporto di Pisa" },
      { label: "Desde el aeropuerto de Bolonia (BLQ)", q: "Aeroporto di Bologna" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuertos de la Toscana: Florencia y Pisa", "https://www.toscana-aeroporti.com/", "Sitio oficial de los aeropuertos"],
      ["🚋", "Florencia: tranvía T2", "https://www.gestramvia.it/", "Sitio oficial del tranvía"],
      ["✈️", "Aeropuerto de Bolonia", "https://www.bologna-airport.it/en/", "Sitio oficial del aeropuerto"],
      ["🚆", "Trenes", "https://www.trenitalia.com/en.html", "Sitio oficial de Trenitalia"]
    ],
    aeropuertoTips: ["Desde el aeropuerto de Florencia, el tranvía T2 llega al centro.",
      "Los taxis del aeropuerto de Florencia al centro tienen tarifa fija. Usá la fila oficial.",
      "Desde Pisa y Bolonia se llega a Santa Maria Novella en tren."],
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
        ["🎫", "Boletos y pases", "https://www.at-bus.it/en", "Sitio oficial de Autolinee Toscane"],
        ["🚋", "Líneas de tranvía", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["En los colectivos y tranvías podés pagar apoyando tu tarjeta sin contacto.",
        "Si comprás boleto de papel, validalo al subir."]
    },
    moverseSub: "A pie, tranvías, taxis",
    /* Alquiler de auto (tarjeta #185): agencias con oficinas en la ciudad y en el aeropuerto. Cada web se abrió y revisó el 14/11/2026. */
    autos: {
      intro: "Para moverte por Florencia no hace falta, y el centro está cerrado a los autos sin permiso. Sirve para recorrer la Toscana, por ejemplo el Chianti.",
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
"El centro histórico es zona de tráfico limitado: sin permiso no se puede entrar y las cámaras multan. Retirá el auto en el aeropuerto o fuera del centro.",
"Las autopistas tienen peaje: se paga al salir, con tarjeta o en efectivo.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 14/11/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["at bus", "La app oficial de los colectivos de la Toscana: recorridos, boletos y avisos.", 1636455849, "com.ratp.toscane"],
        ["Moovit", "Recorridos en metro, colectivo y tranvía, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["appTaxi", "Para pedir y pagar taxis oficiales.", 537167043, "it.ud.microtek.AppTaxi"],
        ["FREENOW", "Taxis y autos con chofer, con precio estimado.", 357852748, "taxi.android.client"],
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"]
      ]],
      ["🚆", "Para viajar fuera de Florencia", [
        ["Trenitalia", "Trenes rápidos y regionales a toda Italia: horarios, boletos y demoras.", 331050847, "com.lynxspa.prontotreno"],
        ["Italo", "Trenes rápidos a las grandes ciudades de Italia: horarios y boletos.", 804056898, "it.italotreno"]
      ]],
      ["🗺️", "Para recorrer", [
        ["Destination Florence", "La app oficial de turismo de la ciudad: lugares, recorridos y eventos.", 1496331305, "it.silfi.feelflorence"]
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
      ["🚌", "Autolinee Toscane: colectivos", "Noticias del servicio, obras y paros (sciopero). En italiano e inglés.", "https://www.at-bus.it/en"],
      ["🚋", "Tranvía de Florencia", "Noticias del servicio de tranvías. En italiano e inglés.", "https://www.gestramvia.it/"],
      ["📰", "Noticias de hoy", "Paros (sciopero) y manifestaciones (manifestazione) en las noticias del día.", "https://news.google.com/search?q=Firenze%20sciopero%20OR%20manifestazione%20when%3A1d&hl=it&gl=IT&ceid=IT%3Ait"]
    ],
    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["📰", "Turismo de Florencia: eventos", "https://www.feelflorence.it/en"],
      ["🎭", "Maggio Musicale: programación", "https://www.maggiofiorentino.com/"]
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
    vueloAeropuertos: "Florencia tiene su aeropuerto (FLR), con pocos vuelos; muchos viajeros llegan por Pisa (PSA) o Bolonia (BLQ) y siguen en tren. Fijate bien cuál es el tuyo.",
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
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y qué es el cubierto", "🎫 Cómo pagar el tranvía y el colectivo con la tarjeta",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
