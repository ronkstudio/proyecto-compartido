/* Lo propio de Venecia que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #370).
   Direcciones web revisadas el 5/12/2026 (aerolíneas, chips y alquiler: las de Milán y Roma). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.venecia;
  if (!X) return;
  X.local = {
    mapa: "Venecia",                                 // se agrega a las búsquedas de Google Maps
    coordCentro: [45.4343, 12.3388],              // centro del mapa y del clima (Piazza San Marco)
    limitesMapa: [[45.420, 12.305], [45.450, 12.365]], // lo que se ve en el mapa al abrirlo
    zonasBase: [45, 12],                          // grados enteros para data/venecia-zones.js
    fuera: "Fuera de Venecia",
    pasaporte: "Pasaporte veneciano",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: iglesias, bacari, islas, explorador de barrios…",
    trasnoche: "Trasnoche veneciana",
    interesNoche: "🍸 Aperitivo y noche",
    metro: "Vaporetto",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin parada de las líneas 1 y 2 cerca: mejor a pie",
    buscarEj: "¿Qué buscás? Cicchetti, góndola, museo, Murano…",
    rutaEj: "Ej.: San Marco, Rialto, Accademia…",
    rutaEj2: "Ej.: Rialto, Ghetto, estación…",
    aerolineasEj: "Ej.: ITA Airways, Iberia, Ryanair…",
    atajos: [["Cicchetti", { q: "cicchetti" }], ["Góndola", { q: "gondola" }], ["Murano", { q: "murano" }]],
    moneda: { codigo: "EUR", nombre: "Euro", plural: "euros", aria: "Monto en euros", formato: "es-ES" },
    centro: { q: "Piazza San Marco, Venezia", label: "Hasta el centro (San Marco)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto Marco Polo (VCE)", q: "Aeroporto di Venezia Marco Polo" },
      { label: "Desde el aeropuerto de Treviso (TSF)", q: "Aeroporto di Treviso" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["🚤", "Alilaguna: barco desde el aeropuerto", "https://www.alilaguna.it/", "Sitio oficial"],
      ["🚌", "ATVO: bus del aeropuerto a Piazzale Roma", "https://www.atvo.it/", "Sitio oficial"],
      ["🚌", "ACTV: buses y vaporetti", "https://actv.avmspa.it/", "Sitio oficial del transporte público"],
      ["🚆", "Trenes", "https://www.trenitalia.com/en.html", "Sitio oficial de Trenitalia"]
    ],
    aeropuertoTips: ["Desde Marco Polo se llega en bus hasta Piazzale Roma o en barco directo a la laguna.",
      "El taxi por tierra llega solo hasta Piazzale Roma: después se sigue a pie o en barco.",
      "Elegí el alojamiento pensando en los puentes si viajás con valijas."],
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
        ["🎫", "Boletos y pases", "https://www.veneziaunica.it/", "Sitio oficial de Venezia Unica"],
        ["🚤", "Líneas de vaporetto", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Si vas a tomar varios barcos, conviene un pase por días.",
        "Validá el boleto antes de subir al vaporetto."]
    },
    moverseSub: "A pie, vaporetto y puentes",

    /* Alquiler de auto (tarjeta #185): agencias con oficinas en la ciudad y en el aeropuerto. Cada web se abrió y revisó el 14/11/2026. */
    autos: {
      intro: "En Venecia no se circula en auto: sirve para recorrer el Véneto desde Piazzale Roma o el aeropuerto.",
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
"En la ciudad histórica no hay calles para autos: se dejan en Piazzale Roma o en Tronchetto, o se retiran en el aeropuerto.",
"Las autopistas tienen peaje: se paga al salir, con tarjeta o en efectivo.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 14/11/2026. */
    apps: [
      ["🚇", "Para moverse", [
        ["CheBateo?", "Horarios de los vaporetti y cómo llegar de una parada a otra.", 1097333647, "it.chebateo.app"],
        ["Moovit", "Recorridos en barco, colectivo y tren, con horarios.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🚆", "Para viajar fuera de Venecia", [
        ["Trenitalia", "Trenes rápidos y regionales a toda Italia: horarios, boletos y demoras.", 331050847, "com.lynxspa.prontotreno"],
        ["Italo", "Trenes rápidos a las grandes ciudades de Italia: horarios y boletos.", 804056898, "it.italotreno"]
      ]],
      ["🍔", "Para comer", [
        ["TheFork", "Reservas en restaurantes, a veces con descuento.", 424850908, "com.lafourchette.lafourchette"],
        ["Glovo", "Comida y compras a domicilio, sobre todo en tierra firme.", 951812684, "com.glovo"]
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
      ["🚤", "ACTV: vaporetti y buses", "Noticias del servicio, cambios de recorrido y paros (sciopero). En italiano e inglés.", "https://actv.avmspa.it/"],
      ["📰", "Noticias de hoy", "Acqua alta, paros (sciopero) y manifestaciones en las noticias del día.", "https://news.google.com/search?q=Venezia%20sciopero%20OR%20%22acqua%20alta%22%20when%3A1d&hl=it&gl=IT&ceid=IT%3Ait"]
    ],

    /* Hoy: agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en su página antes de ir.",
    agendas: [
      ["🎭", "La Fenice: programación", "https://www.teatrolafenice.it/"],
      ["🎨", "Biennale de Venecia", "https://www.labiennale.org/it"],
      ["🎉", "Carnaval de Venecia", "https://carnevale.venezia.it/"]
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
    vueloAeropuertos: "Venecia tiene el aeropuerto Marco Polo (VCE); algunas aerolíneas llegan a Treviso (TSF). Fijate bien cuál es el tuyo.",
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
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar y qué es el cubierto", "🚤 Cómo usar el vaporetto sin gastar de más",
      "⚠️ Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
