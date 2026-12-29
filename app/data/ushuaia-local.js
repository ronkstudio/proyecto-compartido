/* Lo propio de Ushuaia que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #442).
   Detalle en docs/fuentes-ushuaia.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/ushuaia.txt).
   Pendiente: confirmar en las tiendas de apps cuáles funcionan en Ushuaia. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.ushuaia;
  if (!X) return;
  X.local = {
    mapa: "Ushuaia",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [-54.8069, -68.3040],           // Centro, calle San Martín y avenida Maipú
    limitesMapa: [[-54.95, -68.65], [-54.70, -68.10]],  // de la ciudad al Parque Nacional y a Cerro Castor
    zonasBase: [-55, -69],                       // grados enteros para data/ushuaia-zones.js
    regionales: ["Canal Beagle y alrededores"],  // barrios lejos del centro (para zz-revisar)
    fuera: "Fuera de Ushuaia",
    pasaporte: "Pasaporte del Fin del Mundo",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: canal, pingüinos, glaciar, parque nacional, centolla…",
    trasnoche: "Trasnoche en Ushuaia",
    interesNoche: "🍺 Cervecerías y bares",
    metro: "Buses y combis",                     // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, remís o auto",
    buscarEj: "¿Qué buscás? Pingüinos, centolla, glaciar…",
    rutaEj: "Ej.: Parque Nacional, Glaciar Martial, Muelle…",
    rutaEj2: "Ej.: Centro, Puerto, Zona oeste…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Flybondi, JetSMART…",
    atajos: [["Navegaciones", { q: "canal" }], ["Centolla", { q: "centolla" }]],
    moneda: { codigo: "ARS", nombre: "Peso argentino", plural: "pesos argentinos", aria: "Monto en pesos argentinos", formato: "es-AR" },
    centro: { q: "Avenida San Martín, Ushuaia", label: "Hasta el Centro" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Ushuaia (USH)", q: "Aeropuerto Internacional Malvinas Argentinas, Ushuaia" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Malvinas Argentinas", "https://aeropuertoushuaia.com/", "Web oficial del aeropuerto"]
    ],
    aeropuertoTips: ["Del aeropuerto al Centro hay taxis, remises y minibuses que te dejan en el hotel: el viaje es corto.",
      "En la sala de llegadas hay mostradores para contratar un remís o un traslado al hotel.",
      "Preguntá la tarifa antes de subir a un taxi o a un remís.",
      "Aunque llegues en verano, abrigate: el viento y el frío se sienten apenas salís."],
    chips: [],

    chipsBuscar: "chip prepago celular Ushuaia",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "En el Parque Nacional, en los senderos y en el canal hay poca señal: descargá los mapas antes de salir.",
      "Si cruzás a Chile, revisá el roaming: puede cambiar la tarifa."],
    plataTips: ["La moneda es el peso argentino. Mirá la cotización y los medios de pago del momento antes de viajar.",
      "Llevá pesos en efectivo para las combis, los kioscos y los comercios chicos.",
      "Cambiá plata solo en casas de cambio o bancos, y controlá cada billete."],
    transporte: {
      t: "Preparate para moverte", s: "Buses, combis, taxis y barcos",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Buses, combis, taxis, barcos y auto"]
      ],
      tips: ["Las combis al Parque Nacional y al Glaciar Martial salen de paradas del Centro: comprá ida y vuelta y fijate cuándo regresan.",
        "Los taxis usan taxímetro: preguntá el precio aproximado antes de subir.",
        "Para cruzar a Chile llevá el documento que pida cada país."]
    },
    moverseSub: "Buses, combis, taxis, barcos y auto",
    autos: {
      intro: "Con auto recorrés la Ruta 3 hacia el Parque Nacional y las excursiones al lago Escondido y a Tolhuin a tu ritmo.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["Con hielo o nieve las rutas de montaña pueden estar cortadas: preguntá antes de salir.",
        "En las calles empinadas tiene prioridad el que sube.",
        "Sacale fotos al auto antes de salir: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play, los mismos que usan las otras ciudades. */
    apps: [
      ["🗺️", "Para moverse", [
        ["Google Maps", "Mapas y recorridos en auto, a pie y en colectivo.", 585027354, "com.google.android.apps.maps"],
        ["Moovit", "Qué colectivo tomar, con horarios en vivo.", 498477945, "com.tranzmate"]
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
      ["📰", "Noticias de hoy", "Paros, temporales y cortes de ruta en las noticias del día.", "https://news.google.com/search?q=Ushuaia%20paro%20OR%20temporal%20OR%20ruta%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    /* Hoy: Ushuaia no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo o con tu agencia de excursiones: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Aeropuerto de Ushuaia: información para viajeros", "https://aeropuertoushuaia.com/"]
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

    vueloAeropuertos: "Los vuelos llegan al Aeropuerto Internacional Malvinas Argentinas (USH), a pocos kilómetros del Centro; la mayoría sale de Buenos Aires.",
    /* Palabras propias: se habla castellano rioplatense. */
    idioma: "es",
    frases: [
      ["¿Cuánto sale?", "Para preguntar el precio antes de comprar"],
      ["Kiosco", "El negocio chico donde comprás agua y golosinas"],
      ["Despensa", "El almacén de barrio"],
      ["Colectivo", "El bus urbano"],
      ["La cuenta, por favor.", "Para pedir la cuenta"],
      ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
      ["Una centolla, por favor.", "Para pedir el marisco típico del sur"],
      ["Necesito un médico.", "En una urgencia"],
      ["¿Cómo se llega al Parque Nacional?", "Para pedir indicaciones"],
      ["Remís", "Auto con chofer que se pide por teléfono"],
      ["¿A qué hora vuelve la combi?", "Para confirmar el regreso de una excursión"]
    ],

    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚌 Cómo moverte: buses, combis, taxis y barcos",
      "🧥 Frío, viento y clima cambiante", "🥾 Senderos y montaña", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };

})();
