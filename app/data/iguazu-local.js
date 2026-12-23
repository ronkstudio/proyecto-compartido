/* Lo propio de Puerto Iguazú que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #440).
   Detalle en docs/fuentes-iguazu.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/iguazu.txt).
   Pendiente: confirmar en las tiendas de apps cuáles funcionan en Puerto Iguazú. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.iguazu;
  if (!X) return;
  X.local = {
    mapa: "Puerto Iguazú",                       // se agrega a las búsquedas de Google Maps
    coordCentro: [-25.5997, -54.5735],           // Centro, avenida Victoria Aguirre
    limitesMapa: [[-25.75, -54.65], [-25.50, -54.40]],  // de la ciudad al Parque Nacional y a Foz do Iguaçu
    zonasBase: [-25, -54],                       // grados enteros para data/iguazu-zones.js
    regionales: ["Paraguay y misiones"],         // barrios lejos del centro (para zz-revisar)
    fuera: "Fuera de Puerto Iguazú",
    pasaporte: "Pasaporte de Iguazú",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: cataratas, selva, aves, frontera, pescado de río…",
    trasnoche: "Trasnoche en Puerto Iguazú",
    interesNoche: "🍺 Bares y cervecerías",
    metro: "Buses locales y a las Cataratas",              // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, remis o auto",
    buscarEj: "¿Qué buscás? Cataratas, pescado de río, aves…",
    rutaEj: "Ej.: Garganta del Diablo, Hito Tres Fronteras…",
    rutaEj2: "Ej.: Centro, Ruta 12, Parque Nacional…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Flybondi, JetSMART…",
    atajos: [["Cataratas", { q: "cataratas" }], ["Pescado de río", { q: "pescado" }]],
    moneda: { codigo: "ARS", nombre: "Peso argentino", plural: "pesos argentinos", aria: "Monto en pesos argentinos", formato: "es-AR" },
    centro: { q: "Avenida Victoria Aguirre, Puerto Iguazú", label: "Hasta el Centro" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Iguazú (IGR)", q: "Aeropuerto Internacional Cataratas del Iguazú" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Cataratas del Iguazú", "https://www.aa2000.com.ar/IGR", "Web oficial del aeropuerto"]
    ],
    aeropuertoTips: ["Del aeropuerto al Centro hay un bus público (se paga en efectivo), minibuses que te dejan en el hotel y remises.",
      "En la sala de llegadas hay un mostrador para contratar un remis a cualquier hotel de la ciudad.",
      "Preguntá la tarifa antes de subir a un taxi o a un remis.",
      "Si llegás en verano, el calor y la humedad se sienten apenas salís: tené agua a mano."],
    chips: [],

    chipsBuscar: "chip prepago celular Puerto Iguazú",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "En el Parque Nacional y en la selva hay poca señal: descargá los mapas antes de salir.",
      "Al cruzar a Brasil o a Paraguay, revisá el roaming: puede cambiar la tarifa."],
    plataTips: ["La moneda es el peso argentino. Mirá la cotización y los medios de pago del momento antes de viajar.",
      "Llevá pesos en efectivo para los buses, los kioscos y la feria.",
      "Cambiá plata solo en casas de cambio o bancos, y controlá cada billete."],
    transporte: {
      t: "Preparate para moverte", s: "Buses, taxis y cruces de frontera",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Buses, taxis, buses de larga distancia y auto"]
      ],
      tips: ["Los buses al Parque Nacional salen de la terminal; avisale al conductor si querés bajar antes.",
        "Los taxis tienen tarifas fijas por viaje: preguntá antes de subir.",
        "Para cruzar a Brasil o a Paraguay llevá el documento que pida cada país."]
    },
    moverseSub: "Buses, taxis, cruces de frontera y auto",
    autos: {
      intro: "Con auto recorrés la ruta 12 hacia el Parque Nacional y las excursiones de la región a tu ritmo.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["Si pensás cruzar a Brasil o a Paraguay con el auto alquilado, preguntá antes si la agencia lo permite.",
        "En la ruta 12 hay controles de documentación: llevá siempre el documento.",
        "Sacale fotos al auto antes de salir: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps
 útiles: número del App Store y nombre en Google Play, los mismos que usan las otras ciudades. */
    apps: [
      ["🗺️", "Para moverse", [
        ["Google Maps", "Mapas y recorridos en auto, a pie y en colectivo.", 585027354, "com.google.android.apps.maps"],
        ["Moovit", "Qué colectivo tomar, con horarios en vivo.", 498477945, "com.tranzmate"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🍔", "Para pedir comida", [
        ["PedidosYa", "Comida, súper y farmacia a domicilio. La más usada.", 490099807, "com.pedidosya"]
      ]],
      ["💳", "Para pagar", [
        ["Mercado Pago", "Muchos comercios cobran con su QR.", 925436649, "com.mercadopago.wallet"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["📰", "Noticias de hoy", "Paros, tormentas y cortes de ruta o de frontera en las noticias del día.", "https://news.google.com/search?q=Puerto%20Iguaz%C3%BA%20paro%20OR%20tormenta%20OR%20frontera%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    /* Hoy: Puerto Iguazú no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo o con tu agencia de excursiones: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Aeropuerto de Iguazú: información para viajeros", "https://www.aa2000.com.ar/IGR"]
    ],
    /* Tu vuelo: pantallas de check-in. Aerolíneas con vuelos a Puerto Iguazú según Wikivoyage, más las de la región. */
    aerolineas: [
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["Flybondi", "https://flybondi.com/"],
    ["JetSMART", "https://jetsmart.com/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Air Europa", "https://www.aireuropa.com/"],
    ["Paranair", "https://www.paranair.com/"],
    ["Gol", "https://www.voegol.com.br/"],
    ["Azul", "https://www.voeazul.com.br/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Sky Airline", "https://www.skyairline.com/"]
    ],

    vueloAeropuertos: "Los vuelos llegan al Aeropuerto Internacional Cataratas del Iguazú (IGR), a unos 20 kilómetros del Centro; muchos viajeros llegan por Foz do Iguaçu (IGU), del lado brasileño.",
    /* Palabras propias: se habla castellano rioplatense. */
    idioma: "es",
    frases: [
    ["¿Cuánto sale?", "Para preguntar el precio antes de comprar"],
    ["Kiosco", "El negocio chico donde comprás agua y golosinas"],
    ["Despensa", "El almacén de barrio"],
    ["Colectivo", "El bus urbano"],
    ["La cuenta, por favor.", "Para pedir la cuenta"],
    ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
    ["Un surubí a la parrilla, por favor.", "Para pedir el pescado típico del río"],
    ["Necesito un médico.", "En una urgencia"],
    ["¿Cómo se llega a las Cataratas?", "Para pedir indicaciones"],
    ["Remis", "Auto con chofer que se pide por teléfono"],
    ["Tereré", "Mate con agua fría, muy común en el calor"]
    ],

    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚌 Cómo moverte: buses, taxis y fronteras",
      "🦟 Mosquitos, calor y sol", "🐒 Animales de la selva", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };

})();
