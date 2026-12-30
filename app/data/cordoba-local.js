/* Lo propio de Córdoba que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #492).
   Detalle en docs/fuentes-cordoba.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/cordoba.txt).
   Pendiente: confirmar en las tiendas de apps cuáles funcionan en Córdoba. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cordoba;
  if (!X) return;
  X.local = {
    mapa: "Córdoba, Argentina",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [-31.4167, -64.1836],           // Plaza San Martín
    limitesMapa: [[-31.50, -64.30], [-31.33, -64.12]],  // la ciudad y el aeropuerto
    zonasBase: [-32, -65],                       // grados enteros para data/cordoba-zones.js
    regionales: ["Sierras del norte", "Alta Gracia y Calamuchita"],  // barrios lejos del centro (para zz-revisar)
    fuera: "Fuera de Córdoba",
    pasaporte: "Pasaporte de Córdoba",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: Manzana Jesuítica, iglesias, museos, Güemes, sierras…",
    trasnoche: "Trasnoche en Córdoba",
    interesNoche: "🍻 Bares y boliches",
    metro: "Colectivos y orientación",                     // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, remís o auto",
    buscarEj: "¿Qué buscás? Lomito, museo, parrilla…",
    rutaEj: "Ej.: Plaza San Martín, Parque Sarmiento, Terminal…",
    rutaEj2: "Ej.: Centro, Güemes, Nueva Córdoba…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Flybondi, JetSMART…",
    atajos: [["Lomitos", { q: "lomito" }], ["Museos", { q: "museo" }]],
    moneda: { codigo: "ARS", nombre: "Peso argentino", plural: "pesos argentinos", aria: "Monto en pesos argentinos", formato: "es-AR" },
    centro: { q: "Plaza San Martín, Córdoba, Argentina", label: "Hasta el Centro" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Córdoba (COR)", q: "Aeropuerto Internacional Ingeniero Ambrosio Taravella, Córdoba" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Córdoba", "https://www.aa2000.com.ar/", "Web del aeropuerto"]
    ],
    aeropuertoTips: ["Del aeropuerto al Centro hay un colectivo urbano, un servicio especial hacia puntos clave de la ciudad, taxis y remises.",
      "Con mucho equipaje, algunos choferes no te dejan subir al colectivo: un taxi o un remís es más simple.",
      "Preguntá la tarifa antes de subir a un taxi o a un remís.",
      "Si llegás de noche, pedí el remís en el mostrador y no con desconocidos."],
    chips: [],

    chipsBuscar: "chip prepago celular Córdoba Argentina",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "En los cerros y en los caminos de las sierras hay poca señal: descargá los mapas antes de salir."],
    plataTips: ["La moneda es el peso argentino. Mirá la cotización y los medios de pago del momento antes de viajar.",
      "Llevá pesos en efectivo para las ferias, los kioscos y los comercios chicos.",
      "Cambiá plata solo en casas de cambio o bancos, y controlá cada billete."],
    transporte: {
      t: "Preparate para moverte", s: "Colectivos, remises y excursiones",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Colectivos, remises, micros de larga distancia y auto"]
      ],
      tips: ["El colectivo urbano se paga con una tarjeta recargable que se compra en kioscos adheridos, por ejemplo en la terminal.",
        "Los taxis y remises se piden por teléfono o por aplicación: preguntá el precio aproximado antes de subir.",
        "Para ir a Alta Gracia, Villa Carlos Paz o Capilla del Monte hay micros desde la terminal de ómnibus y desde Mercado Sur."]
    },
    moverseSub: "Colectivos, remises, micros de larga distancia y auto",
    autos: {
      intro: "Con auto recorrés a tu ritmo las estancias jesuíticas, los diques y los pueblos de las sierras.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["Los caminos de montaña piden manejar con cuidado, sobre todo si llovió: preguntá cómo están antes de salir.",
        "Llevá el tanque lleno y agua antes de subir a las sierras.",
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
      ["📰", "Noticias de hoy", "Paros, temporales y cortes de ruta en las noticias del día.", "https://news.google.com/search?q=C%C3%B3rdoba%20Argentina%20paro%20OR%20temporal%20OR%20ruta%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    /* Hoy: Córdoba no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo o con tu agencia de excursiones: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Municipalidad de Córdoba: sitio oficial de la ciudad", "https://cordoba.gob.ar/"]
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

    vueloAeropuertos: "Los vuelos llegan al Aeropuerto Internacional Ingeniero Ambrosio Taravella (COR), a unos diez kilómetros al norte del Centro; la mayoría sale de Buenos Aires.",
    /* Palabras propias: se habla castellano rioplatense. */
    idioma: "es",
    frases: [
      ["¿Cuánto sale?", "Para preguntar el precio antes de comprar"],
      ["Kiosco", "El negocio chico donde comprás agua y golosinas"],
      ["Despensa", "El almacén de barrio"],
      ["Colectivo", "El bus urbano"],
      ["La cuenta, por favor.", "Para pedir la cuenta"],
      ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
      ["Un lomito, por favor.", "Para pedir el sándwich típico"],
      ["Necesito un médico.", "En una urgencia"],
      ["¿Cómo se llega a la Manzana Jesuítica?", "Para pedir indicaciones"],
      ["Remís", "Auto con chofer que se pide por teléfono"],
      ["¿A qué hora vuelve el micro?", "Para confirmar el regreso de una excursión"]
    ],

    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚌 Cómo moverte: colectivos, remises y micros",
      "🌤️ Clima, calor y tormentas de verano", "⛰️ Excursiones a las sierras", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };

})();
