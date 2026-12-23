/* Lo propio de Bariloche que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #428).
   Detalle en docs/fuentes-bariloche.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/bariloche.txt).
   Pendiente: confirmar en las tiendas de apps cuáles funcionan en Bariloche. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.bariloche;
  if (!X) return;
  X.local = {
    mapa: "Bariloche",                           // se agrega a las búsquedas de Google Maps
    coordCentro: [-41.1335, -71.3103],           // Centro Cívico
    limitesMapa: [[-41.25, -71.65], [-41.0, -71.1]],  // de Dina Huapi a Llao Llao y Catedral
    zonasBase: [-41, -71],                       // grados enteros para data/bariloche-zones.js
    fuera: "Fuera de Bariloche",
    pasaporte: "Pasaporte de Bariloche",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: miradores, lagos, chocolate, cervecerías, trekking, nieve…",
    trasnoche: "Trasnoche en Bariloche",
    interesNoche: "🍺 Cervecerías y boliches",
    metro: "Colectivos urbanos",              // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, remis o auto",
    buscarEj: "¿Qué buscás? Chocolate, cerveza, miradores, esquí…",
    rutaEj: "Ej.: Campanario, Llao Llao, Catedral…",
    rutaEj2: "Ej.: Centro, Circuito Chico, Cerro Otto…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Flybondi, JetSMART…",
    atajos: [["Chocolate", { q: "chocolate" }], ["Cerveza", { q: "cerveza" }]],
    moneda: { codigo: "ARS", nombre: "Peso argentino", plural: "pesos argentinos", aria: "Monto en pesos argentinos", formato: "es-AR" },
    centro: { q: "Centro Cívico, Bariloche", label: "Hasta el Centro Cívico" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Bariloche (BRC)", q: "Aeropuerto Internacional de Bariloche" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Bariloche", "https://www.aa2000.com.ar/BRC", "Web oficial del aeropuerto"]
    ],
    aeropuertoTips: ["El colectivo 72 une el aeropuerto con la terminal de buses y el Centro.",
      "También hay minibuses que te dejan en el hotel: preguntá en el mostrador de la salida.",
      "Los taxis y remises esperan afuera: preguntá la tarifa antes de subir.",
      "Si llegás en invierno, llevá el abrigo en la mano: en la pista suele hacer frío."],
    chips: [],
    chipsBuscar: "chip prepago celular Bariloche",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "En los cerros y en las rutas hay poca señal: descargá los mapas antes de salir."],
    plataTips: ["La moneda es el peso argentino. Mirá la cotización y los medios de pago del momento antes de viajar.",
      "Sacá efectivo en el Centro antes de subir a los cerros: arriba hay pocos cajeros.",
      "Los kioscos y los lugares chicos suelen preferir efectivo."],
    transporte: {
      t: "Preparate para moverte", s: "Colectivos, taxis, buses y auto",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Colectivos, buses de larga distancia, taxis y auto"]
      ],
      tips: ["El colectivo urbano se paga con la tarjeta SUBE o con una tarjeta sin contacto.",
        "Para el Circuito Chico y Llao Llao salen colectivos desde el Centro por la avenida Bustillo.",
        "Los taxis y remises salen de paradas en el Centro: preguntá la tarifa antes de subir."]
    },
    moverseSub: "Colectivos, buses, taxis y auto",
    autos: {
      intro: "Con auto recorrés el Circuito Chico, el Camino de los Siete Lagos y los cerros a tu ritmo.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["En invierno, con nieve y hielo, algunos caminos piden cadenas: preguntá en el alquiler.",
        "Mirá el estado de las rutas antes de salir hacia otros pueblos.",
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
      ["📰", "Noticias de hoy", "Paros, nevadas y cortes de ruta en las noticias del día.", "https://news.google.com/search?q=Bariloche%20paro%20OR%20nevada%20OR%20ruta%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    /* Hoy: Bariloche no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo o con tu tour operador: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Aeropuerto de Bariloche: información para viajeros", "https://www.aa2000.com.ar/BRC"]
    ],
    /* Tu vuelo: pantallas de check-in. Aerolíneas con vuelos a Bariloche según Wikivoyage, más las de la región. */
    aerolineas: [
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["Flybondi", "https://flybondi.com/"],
    ["JetSMART", "https://jetsmart.com/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Gol", "https://www.voegol.com.br/"],
    ["Azul", "https://www.voeazul.com.br/"],
    ["Sky Airline", "https://www.skyairline.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["American Airlines", "https://www.aa.com/"]
    ],
    vueloAeropuertos: "Los vuelos llegan al Aeropuerto Internacional de Bariloche (BRC), a unos 13 kilómetros del Centro.",
    /* Palabras propias: se habla castellano rioplatense. */
    idioma: "es",
    frases: [
    ["¿Cuánto sale?", "Para preguntar el precio antes de comprar"],
    ["Kiosco", "El negocio chico donde comprás agua y golosinas"],
    ["Colectivo", "El bus urbano"],
    ["La cuenta, por favor.", "Para pedir la cuenta"],
    ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
    ["Una cerveza artesanal, por favor.", "Para pedir una cerveza de la zona"],
    ["Necesito un médico.", "En una urgencia"],
    ["¿Cómo se llega al cerro?", "Para pedir indicaciones"],
    ["Cabaña", "Casa de madera que se alquila por días"],
    ["Refugio", "Alojamiento de montaña al que se llega caminando"],
    ["Chocolate caliente", "La bebida clásica para el frío"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚌 Cómo moverte: colectivos, buses y auto", "❄️ Frío, sol y lagos",
      "🥾 Caminatas y montaña", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
