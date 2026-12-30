/* Lo propio de El Calafate que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #490).
   Detalle en docs/fuentes-elcalafate.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/elcalafate.txt).
   Pendiente: confirmar en las tiendas de apps cuáles funcionan en El Calafate. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.elcalafate;
  if (!X) return;
  X.local = {
    mapa: "El Calafate",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [-50.3386, -72.2700],           // Avenida del Libertador, centro
    limitesMapa: [[-50.50, -72.60], [-50.22, -72.00]],  // el pueblo, la costa y el aeropuerto
    zonasBase: [-51, -73],                       // grados enteros para data/elcalafate-zones.js
    regionales: ["Ruta al glaciar y estancias", "Parque Nacional Los Glaciares", "Excursiones lejanas"],  // barrios lejos del centro (para zz-revisar)
    fuera: "Fuera de El Calafate",
    pasaporte: "Pasaporte de El Calafate",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: glaciares, Laguna Nimez, cordero patagónico, El Chaltén…",
    trasnoche: "Trasnoche en El Calafate",
    interesNoche: "🍺 Cervecerías y bares",
    metro: "Micros y terminal",                     // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, remís o auto",
    buscarEj: "¿Qué buscás? Cordero, glaciar, cervecería…",
    rutaEj: "Ej.: Avenida del Libertador, Laguna Nimez, Terminal…",
    rutaEj2: "Ej.: Centro, Costanera, Glaciarium…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Flybondi, JetSMART…",
    atajos: [["Glaciares", { q: "glaciar" }], ["Cordero", { q: "cordero" }]],
    moneda: { codigo: "ARS", nombre: "Peso argentino", plural: "pesos argentinos", aria: "Monto en pesos argentinos", formato: "es-AR" },
    centro: { q: "Avenida del Libertador, El Calafate", label: "Hasta el Centro" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de El Calafate (FTE)", q: "Aeropuerto Internacional Comandante Armando Tola, El Calafate" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de El Calafate", "https://www.aa2000.com.ar/elcalafate", "Web del aeropuerto"]
    ],
    aeropuertoTips: ["Al salir hay mostradores de remís y de traslado a los hoteles; el pueblo queda a unos 20 kilómetros.",
      "Si son tres personas o más, un taxi puede salir más barato que el traslado compartido.",
      "Preguntá la tarifa antes de subir a un taxi o a un remís.",
      "Al llegar revisan el equipaje para evitar que entren frutas y verduras frescas."],
    chips: [],

    chipsBuscar: "chip prepago celular El Calafate",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "En la Ruta 40, en el parque nacional y en los senderos hay poca señal: descargá los mapas antes de salir."],
    plataTips: ["La moneda es el peso argentino. Mirá la cotización y los medios de pago del momento antes de viajar.",
      "Llevá pesos en efectivo para las ferias, los kioscos y los comercios chicos.",
      "Cambiá plata solo en casas de cambio o bancos, y controlá cada billete."],
    transporte: {
      t: "Preparate para moverte", s: "Micros, remises y excursiones",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Micros, remises, excursiones y auto"]
      ],
      tips: ["Al glaciar se va en excursión de micro, en remís o en auto alquilado.",
        "Los taxis y remises se piden por teléfono: preguntá el precio aproximado antes de subir.",
        "Para ir a El Chaltén o a Puerto Natales hay micros desde la terminal de ómnibus."]
    },
    moverseSub: "Micros, remises, excursiones y auto",
    autos: {
      intro: "Con auto recorrés a tu ritmo la costa del Lago Argentino, las estancias y el camino al glaciar.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["El viento y los caminos de ripio piden manejar con cuidado: preguntá cómo están antes de salir.",
        "Llevá el tanque lleno y agua: las distancias son largas y hay pocas estaciones de servicio.",
        "Sacale fotos al auto antes de salir: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play, los mismos que usan las otras ciudades. */
    apps: [
      ["🗺️", "Para moverse", [
        ["Google Maps", "Mapas y recorridos en auto, a pie y en colectivo.", 585027354, "com.google.android.apps.maps"],
        ["Moovit", "Transporte público y horarios, donde haya datos.", 498477945, "com.tranzmate"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🍔", "Para pedir comida", [
        ["PedidosYa", "Comida, súper y farmacia a domicilio, donde hay servicio.", 490099807, "com.pedidosya"]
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
      ["📰", "Noticias de hoy", "Paros, temporales y cortes de ruta en las noticias del día.", "https://news.google.com/search?q=El%20Calafate%20paro%20OR%20temporal%20OR%20ruta%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    /* Hoy: El Calafate no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo o con tu agencia de excursiones: confirmá antes de ir.",
    agendas: [
      ["🗓️", "El Calafate: sitio oficial de turismo", "https://www.elcalafate.tur.ar/"]
    ],
    /* Tu vuelo: pantallas de check-in. Aerolíneas de uso común en la Argentina. */
    aerolineas: [
      ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
      ["Flybondi", "https://flybondi.com/"],
      ["JetSMART", "https://jetsmart.com/"],
      ["LATAM", "https://www.latamairlines.com/"],
      ["Sky Airline", "https://www.skyairline.com/"],
      ["Air Europa", "https://www.aireuropa.com/"],
      ["Copa Airlines", "https://www.copaair.com/"],
      ["Gol", "https://www.voegol.com.br/"],
      ["Azul", "https://www.voeazul.com.br/"],
      ["Paranair", "https://www.paranair.com/"]
    ],

    vueloAeropuertos: "Los vuelos llegan al Aeropuerto Internacional Comandante Armando Tola (FTE), a unos 20 kilómetros del pueblo; la mayoría sale de Buenos Aires.",
    /* Palabras propias: se habla castellano rioplatense. */
    idioma: "es",
    frases: [
      ["¿Cuánto sale?", "Para preguntar el precio antes de comprar"],
      ["Kiosco", "El negocio chico donde comprás agua y golosinas"],
      ["Despensa", "El almacén de barrio"],
      ["Colectivo", "El bus urbano"],
      ["La cuenta, por favor.", "Para pedir la cuenta"],
      ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
      ["Cordero patagónico, por favor.", "Para pedir el plato típico"],
      ["Necesito un médico.", "En una urgencia"],
      ["¿Cómo se llega al glaciar?", "Para pedir indicaciones"],
      ["Remís", "Auto con chofer que se pide por teléfono"],
      ["¿A qué hora vuelve el micro?", "Para confirmar el regreso de una excursión"]
    ],

    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚌 Cómo moverte: micros, remises y excursiones",
      "🌬️ Clima, viento y frío", "🧊 Excursiones a los glaciares", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };

})();
