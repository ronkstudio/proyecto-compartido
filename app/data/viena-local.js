/* Lo que es propio de Viena y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #314).
   Mismo formato que data/paris-local.js. Direcciones web revisadas el 4/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.viena;
  if (!X) return;
  X.local = {
    mapa: "Viena",                               // se agrega a las búsquedas de Google Maps
    coordCentro: [48.2085, 16.3731],             // centro del mapa y del clima (catedral)
    limitesMapa: [[48.17, 16.31], [48.24, 16.43]], // lo que se ve en el mapa al abrirlo
    zonasBase: [48, 16],                         // grados enteros para data/viena-zones.js
    fuera: "Fuera de Viena",
    pasaporte: "Pasaporte vienés",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: palacios, museos, cafés, explorador de barrios…",
    trasnoche: "Trasnoche vienesa",
    interesNoche: "🍷 Tabernas de vino y noche",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación cerca: mejor a pie, colectivo o tranvía",
    buscarEj: "¿Qué buscás? Schnitzel, café, museo, Prater…",
    rutaEj: "Ej.: Catedral, Hofburg, Ópera…",
    rutaEj2: "Ej.: Schönbrunn, Belvedere, Prater…",
    aerolineasEj: "Ej.: Austrian, Iberia, Ryanair…",
    atajos: [["Café", { q: "café" }], ["Heuriger", { q: "heuriger" }]],
    moneda: { codigo: "EUR", nombre: "Euro", plural: "euros", aria: "Monto en euros", formato: "es-ES" },
    centro: { q: "Stephansplatz Wien", label: "Hasta el centro (catedral)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Viena (VIE)", q: "Flughafen Wien" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Viena", "https://www.viennaairport.com/en/passengers", "Sitio oficial del aeropuerto"],
      ["🚆", "City Airport Train (CAT)", "https://www.cityairporttrain.com/en/home", "Tren directo a Wien Mitte"],
      ["🚆", "ÖBB: trenes", "https://www.oebb.at/en/", "Trenes desde el aeropuerto"]
    ],
    aeropuertoTips: ["El CAT va sin paradas hasta Wien Mitte; los trenes S-Bahn tardan un poco más y suelen costar bastante menos.",
      "Con un boleto de ciudad solo no alcanza: el aeropuerto está fuera de la zona de Viena.",
      "Usá la fila oficial de taxis o pedí uno con una app."],
    chips: [
      ["📱", "A1", "https://www.a1.net/", "Chip prepago"],
      ["📱", "Magenta", "https://www.magenta.at/", "Chip prepago"],
      ["📱", "Drei", "https://www.drei.at/", "Chip prepago"]
    ],
    chipsBuscar: "A1 Magenta Drei Shop",
    internetTips: ["En Austria, para activar un chip prepago te piden identificarte.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar.",
      "Muchos cafés y museos tienen Wi-Fi gratis."],
    plataTips: ["Con tarjeta podés pagar en muchos lugares, pero llevá algo de efectivo para puestos y bares chicos.",
      "Sacá plata en cajeros de bancos: los cajeros sueltos de las zonas turísticas cobran más.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en euros."],
    transporte: {
      t: "Prepará el transporte", s: "Boletos, pases y cómo moverte",
      acts: [
        ["🎫", "Boletos y pases", "https://www.wienerlinien.at/en", "Sitio oficial de Wiener Linien"],
        ["🚇", "Líneas de metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Comprá el boleto en las máquinas, en una Trafik o en la app WienMobil.",
        "El boleto de papel sin fecha se valida antes de entrar al andén."]
    },
    moverseSub: "Boletos, metro, taxis",
    autos: {
      intro: "Para moverte por Viena no hace falta, y estacionar en el centro es complicado. Sirve para salir de la ciudad, por ejemplo a los viñedos o a los pueblos.",
      acts: [
        ["🚗", "Sixt", "https://www.sixt.at/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.at/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.at/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.at/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
        "Si tu licencia no es de la Unión Europea, llevá también el Permiso Internacional de Conducir.",
        "Se maneja por la derecha. Para las autopistas hace falta la viñeta: confirmá que el auto la tenga.",
        "En muchos barrios el estacionamiento en la calle es pago.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 4/12/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["WienMobil", "La app oficial del transporte: recorridos, boletos y avisos del servicio.", 1107918142, "at.wienerlinien.wienmobillab"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["Taxi 40100", "Para pedir taxis de Viena.", 445839260, "at.austrosoft.t4me.MB_Wien40100"],
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["Bolt", "Autos con chofer.", 675033630, "ee.mtakso.client"]
      ]],
      ["🚆", "Para viajar fuera de Viena", [
        ["ÖBB Scotty", "Horarios y recorridos de trenes y colectivos de Austria.", 315497345, "de.hafas.android.oebb"],
        ["ÖBB Tickets", "Boletos de tren.", 1041401604, "at.oebb.ts"],
        ["Westbahn", "Trenes privados hacia el oeste.", 1289155633, "at.westbahn.app"]
      ]],
      ["🍔", "Para comer", [
        ["TheFork", "Reservas en restaurantes, a veces con descuento.", 424850908, "com.lafourchette.lafourchette"],
        ["Lieferando", "Comida a domicilio.", 362764499, "com.yopeso.lieferando"]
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
      ["🚇", "Wiener Linien: metro, tranvías y colectivos", "Cortes y obras del transporte. En alemán e inglés.", "https://www.wienerlinien.at/en"],
      ["🚆", "ÖBB: trenes", "Estado de los trenes. En alemán e inglés.", "https://www.oebb.at/en/"],
      ["📰", "Noticias de hoy", "Manifestaciones (Demonstration) y paros (Streik) en las noticias del día.", "https://news.google.com/search?q=Wien%20Demonstration%20OR%20Streik%20when%3A1d&hl=de&gl=AT&ceid=AT%3Ade"]
    ],
    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["📰", "vienna.info: eventos", "https://events.wien.info/en/"],
      ["🎭", "Wiener Staatsoper: programación", "https://www.wiener-staatsoper.at/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [

    ["Austrian Airlines", "https://www.austrian.com/"],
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
    vueloAeropuertos: "Viena usa el aeropuerto de Viena (VIE), en Schwechat. Algunos vuelos baratos salen del aeropuerto de Bratislava, en Eslovaquia: fijate bien cuál es el tuyo.",
    /* Frases para defenderte: la frase queda en alemán y abajo se explica para qué sirve */
    idioma: "de",
    frases: [
    ["Grüß Gott!", "Saludo austríaco para entrar a cualquier lugar"],
    ["Die Rechnung, bitte.", "Para pedir la cuenta"],
    ["Zahlen, bitte.", "La forma vienesa de decir que querés pagar"],
    ["Kann ich mit Karte zahlen?", "Antes de pedir, por si solo aceptan efectivo"],
    ["Was kostet das?", "Para preguntar el precio"],
    ["Wie komme ich nach …?", "Para pedir indicaciones en la calle"],
    ["Wo ist die Toilette?", "Para encontrar el baño"],
    ["Einen Tisch für zwei, bitte.", "Al llegar a un restaurante"],
    ["Was empfehlen Sie?", "Para pedir una sugerencia al mozo"],
    ["Eine Melange, bitte.", "El café con leche espumada típico de Viena"],
    ["Ich habe Zöliakie. Gibt es etwas Glutenfreies?", "Para pedir comida sin gluten"],
    ["Entschuldigung, ich spreche nur wenig Deutsch.", "Para que te hablen más despacio"],
    ["Ich brauche einen Arzt.", "En una urgencia"],
    ["Danke schön!", "Para agradecer"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y las propinas", "🎫 Cómo pagar el metro y el tranvía",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
