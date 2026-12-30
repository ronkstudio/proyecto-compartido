/* Lo propio de Salta que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #484).
   Detalle en docs/fuentes-elcalafate.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/elcalafate.txt).
   Pendiente: confirmar en las tiendas de apps cuáles funcionan en Salta. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.elcalafate;
  if (!X) return;
  X.local = {
    mapa: "Salta",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [-24.7892, -65.4103],           // Plaza 9 de Julio
    limitesMapa: [[-24.95, -65.60], [-24.65, -65.30]],  // la ciudad y el valle de Lerma
    zonasBase: [-25, -66],                       // grados enteros para data/elcalafate-zones.js
    regionales: ["Valles Calchaquíes y Quebrada"],  // barrios lejos del centro (para zz-revisar)
    fuera: "Fuera de Salta",
    pasaporte: "Pasaporte de Salta",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: casco histórico, cerro San Bernardo, museos, peñas, valles…",
    trasnoche: "Trasnoche en Salta",
    interesNoche: "🪕 Peñas y bares",
    metro: "Colectivos y micros",                     // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, remís o auto",
    buscarEj: "¿Qué buscás? Empanadas, peñas, museo…",
    rutaEj: "Ej.: Plaza 9 de Julio, Cerro San Bernardo, Terminal…",
    rutaEj2: "Ej.: Centro, Balcarce, Parque San Martín…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Flybondi, JetSMART…",
    atajos: [["Empanadas", { q: "empanadas" }], ["Peñas", { q: "peña" }]],
    moneda: { codigo: "ARS", nombre: "Peso argentino", plural: "pesos argentinos", aria: "Monto en pesos argentinos", formato: "es-AR" },
    centro: { q: "Plaza 9 de Julio, Salta", label: "Hasta el Centro" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Salta (SLA)", q: "Aeropuerto Internacional Martín Miguel de Güemes, Salta" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Salta", "https://www.aa2000.com.ar/elcalafate", "Web del aeropuerto"]
    ],
    aeropuertoTips: ["Del aeropuerto al Centro hay taxis y remises que te dejan en el hotel: el viaje es corto.",
      "En la sala de llegadas hay mostradores para contratar un remís o un traslado al hotel.",
      "Preguntá la tarifa antes de subir a un taxi o a un remís.",
      "Si llegás de noche, pedí el remís en el mostrador y no con desconocidos."],
    chips: [],

    chipsBuscar: "chip prepago celular Salta",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "En los valles, en la Quebrada y en la Puna hay poca señal: descargá los mapas antes de salir."],
    plataTips: ["La moneda es el peso argentino. Mirá la cotización y los medios de pago del momento antes de viajar.",
      "Llevá pesos en efectivo para las ferias, los kioscos y los comercios chicos.",
      "Cambiá plata solo en casas de cambio o bancos, y controlá cada billete."],
    transporte: {
      t: "Preparate para moverte", s: "Colectivos, remises y excursiones",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Colectivos, remises, buses de larga distancia y auto"]
      ],
      tips: ["El colectivo urbano no recibe efectivo: se paga con tarjeta SAETA o con tarjeta de débito.",
        "Los taxis usan taxímetro: preguntá el precio aproximado antes de subir.",
        "Para ir a Cafayate, Cachi o Jujuy hay buses de larga distancia desde la terminal de ómnibus."]
    },
    moverseSub: "Colectivos, remises, buses de larga distancia y auto",
    autos: {
      intro: "Con auto recorrés a tu ritmo la Quebrada de las Conchas, los valles Calchaquíes y la Quebrada de Humahuaca.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["Los caminos de montaña y de ripio piden manejar con cuidado: preguntá cómo están antes de salir.",
        "Llevá el tanque lleno y agua: en los valles hay tramos largos sin estaciones de servicio.",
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
      ["📰", "Noticias de hoy", "Paros, temporales y cortes de ruta en las noticias del día.", "https://news.google.com/search?q=Salta%20paro%20OR%20temporal%20OR%20ruta%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    /* Hoy: Salta no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo o con tu agencia de excursiones: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Salta Travel: sitio de turismo de la ciudad", "https://www.saltaciudad.travel/"]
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

    vueloAeropuertos: "Los vuelos llegan al Aeropuerto Internacional Martín Miguel de Güemes (SLA), a unos kilómetros al sur del Centro; la mayoría sale de Buenos Aires.",
    /* Palabras propias: se habla castellano rioplatense. */
    idioma: "es",
    frases: [
      ["¿Cuánto sale?", "Para preguntar el precio antes de comprar"],
      ["Kiosco", "El negocio chico donde comprás agua y golosinas"],
      ["Despensa", "El almacén de barrio"],
      ["Colectivo", "El bus urbano"],
      ["La cuenta, por favor.", "Para pedir la cuenta"],
      ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
      ["Una empanada salteña, por favor.", "Para pedir la empanada típica"],
      ["Necesito un médico.", "En una urgencia"],
      ["¿Cómo se llega al cerro San Bernardo?", "Para pedir indicaciones"],
      ["Remís", "Auto con chofer que se pide por teléfono"],
      ["¿A qué hora vuelve el micro?", "Para confirmar el regreso de una excursión"]
    ],

    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚌 Cómo moverte: colectivos, remises y buses",
      "🌤️ Clima, tormentas de verano y altura", "🍷 Excursiones a los valles", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };

})();
