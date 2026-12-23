/* Lo propio de Mendoza que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #433).
   Detalle en docs/fuentes-mendoza.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/mendoza.txt).
   Pendiente: confirmar en las tiendas de apps cuáles funcionan en Mendoza. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.mendoza;
  if (!X) return;
  X.local = {
    mapa: "Mendoza",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [-32.8897, -68.8445],           // Plaza Independencia
    limitesMapa: [[-33.12, -68.98], [-32.82, -68.70]],  // la ciudad, Maipú y Luján de Cuyo
    zonasBase: [-32, -68],                       // grados enteros para data/mendoza-zones.js
    fuera: "Fuera de la ciudad",
    regionales: ["Valle de Uco", "Cordillera"],   // barrios del destino lejos del centro (para zz-revisar)
    pasaporte: "Pasaporte de Mendoza",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: plazas, museos, bodegas, vinotecas, parrillas, montaña…",
    trasnoche: "Trasnoche en Mendoza",
    interesNoche: "🍷 Vinotecas y boliches",
    metro: "Transporte urbano",               // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, remís o auto",
    buscarEj: "¿Qué buscás? Bodegas, parrilla, plazas, montaña…",
    rutaEj: "Ej.: Plaza Independencia, Parque San Martín, Maipú…",
    rutaEj2: "Ej.: Centro, Luján de Cuyo, Valle de Uco…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Flybondi, JetSMART…",
    atajos: [["Bodegas", { q: "bodega" }], ["Parrilla", { q: "parrilla" }]],
    moneda: { codigo: "ARS", nombre: "Peso argentino", plural: "pesos argentinos", aria: "Monto en pesos argentinos", formato: "es-AR" },
    centro: { q: "Plaza Independencia, Mendoza", label: "Hasta la Plaza Independencia" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Mendoza (MDZ)", q: "Aeropuerto Internacional El Plumerillo" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Mendoza", "https://www.aa2000.com.ar/MDZ", "Web oficial del aeropuerto"]
    ],
    aeropuertoTips: ["Del aeropuerto al Centro hay remises y taxis con tarifa fija, y también colectivos urbanos.",
      "Para el colectivo hace falta la tarjeta de transporte, que no se vende en el aeropuerto.",
      "En la ciudad funciona Uber, y suele ser más cómodo que el taxi.",
      "Si llegás en verano, llevá agua: el calor es fuerte y seco."],
    chips: [],
    chipsBuscar: "chip prepago celular Mendoza",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "En las bodegas lejanas y en la montaña hay poca señal: descargá los mapas antes de salir."],
    plataTips: ["La moneda es el peso argentino. Mirá la cotización y los medios de pago del momento antes de viajar.",
      "Sacá efectivo en el Centro antes de salir a las bodegas o a la montaña: allá hay pocos cajeros.",
      "Los kioscos y los lugares chicos suelen preferir efectivo."],
    transporte: {
      t: "Preparate para moverte", s: "Colectivos, tranvía, taxis, buses y auto",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Colectivos, tranvía, buses de larga distancia, taxis y auto"]
      ],
      tips: ["El colectivo y el tranvía se pagan con una tarjeta recargable: no se paga con efectivo.",
        "Para Maipú podés ir en tranvía y alquilar una bici para las bodegas.",
        "Uber funciona en la ciudad y suele ser más cómodo que el taxi."]
    },
    moverseSub: "Colectivos, tranvía, buses, taxis y auto",
    autos: {
      intro: "Con auto recorrés las bodegas de Luján de Cuyo, el Valle de Uco y la alta montaña a tu ritmo.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"]
      ],
      tips: ["Si vas a probar vinos, que maneje alguien que no tome.",
        "Mirá el estado de la ruta y del paso a Chile antes de salir hacia la cordillera.",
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
      ["📰", "Noticias de hoy", "Paros, cortes de ruta y estado del paso a Chile en las noticias del día.", "https://news.google.com/search?q=Mendoza%20paro%20OR%20corte%20OR%20Cristo%20Redentor%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    /* Hoy: Mendoza no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo o con tu tour operador: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Aeropuerto de Mendoza: información para viajeros", "https://www.aa2000.com.ar/MDZ"]
    ],
    /* Tu vuelo: pantallas de check-in. Aerolíneas con vuelos a Mendoza según Wikivoyage, más las de la región. */
    aerolineas: [
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["Flybondi", "https://flybondi.com/"],
    ["JetSMART", "https://jetsmart.com/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Sky Airline", "https://www.skyairline.com/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Gol", "https://www.voegol.com.br/"],
    ["Azul", "https://www.voeazul.com.br/"],
    ["Iberia", "https://www.iberia.com/"],
    ["American Airlines", "https://www.aa.com/"]
    ],
    vueloAeropuertos: "Los vuelos llegan al Aeropuerto Internacional El Plumerillo (MDZ), a unos 11 kilómetros del Centro.",
    /* Palabras propias: se habla castellano rioplatense. */
    idioma: "es",
    frases: [
    ["¿Cuánto sale?", "Para preguntar el precio antes de comprar"],
    ["Kiosco", "El negocio chico donde comprás agua y golosinas"],
    ["Colectivo", "El bus urbano"],
    ["La cuenta, por favor.", "Para pedir la cuenta"],
    ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
    ["Una copa de Malbec, por favor.", "Para pedir el vino típico de la zona"],
    ["Necesito un médico.", "En una urgencia"],
    ["¿Cómo se llega a la bodega?", "Para pedir indicaciones"],
    ["Bodega", "La fábrica de vino que se visita"],
    ["Degustación", "Probar varios vinos en una visita"],
    ["Acequia", "El canal de riego al costado de la calle"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚌 Cómo moverte: colectivos, tranvía, buses y auto",
      "☀️ Calor, sol y altura", "🕘 Horarios y siesta", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
