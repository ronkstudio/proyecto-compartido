/* Lo que es propio de Sídney y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #407).
   Mismo formato que data/orlando-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/sidney.txt).
   Detalle de fuentes en docs/fuentes-sidney.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.sidney;
  if (!X) return;
  X.local = {
    mapa: "Sydney",
    coordCentro: [-33.8700, 151.2100],
    limitesMapa: [[-33.95, 151.15], [-33.77, 151.31]],
    zonasBase: [-34, 151],
    fuera: "Fuera del centro",
    regionales: ["Fuera del centro"],
    pasaporte: "Pasaporte de Sídney",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, playas, jardines, pubs, ferries…",
    trasnoche: "Trasnoche en Sídney",
    interesNoche: "🍺 Pubs, cócteles y música en vivo",
    metro: "Tren",
    sinEstacion: "Sin estación cerca: mejor en colectivo, tranvía o ferry",
    buscarEj: "¿Qué buscás? Playas, mariscos, ferries, museos…",
    rutaEj: "Ej.: Sydney Opera House, Bondi Beach, Taronga Zoo…",
    rutaEj2: "Ej.: Manly, Surry Hills, Newtown…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, LATAM, Qantas…",
    atajos: [["Playas", { q: "playa" }], ["Gratis", { q: "gratis" }]],
    moneda: { codigo: "AUD", nombre: "Dólar australiano", plural: "dólares australianos", aria: "Monto en dólares australianos", formato: "en-AU" },
    centro: { q: "Circular Quay, Sydney", label: "Hasta el centro (Circular Quay)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Sídney", q: "Sydney Kingsford Smith Airport" }
    ],
    uber: true,
    traslados: [
      ["✈️", "Aeropuerto de Sídney", "https://www.sydneyairport.com.au/", "Sitio oficial del aeropuerto"],
      ["🚆", "Transporte de Nueva Gales del Sur", "https://transportnsw.info/", "Trenes, metro, colectivos y ferries: recorridos y cómo pagar"]
    ],
    aeropuertoTips: ["El tren es la forma más rápida de llegar al centro; las estaciones del aeropuerto cobran un cargo aparte.",
      "Con varias personas o muchas valijas puede convenir un taxi o un auto por app.",
      "Declará la comida en la aduana, aunque venga cerrada.",
      "Tomá taxi solo en la fila oficial: nunca aceptes a quien te ofrece viaje dentro de la terminal."],
    chips: [
      ["📱", "Telstra", "https://www.telstra.com.au/", "Una de las grandes compañías de celular"],
      ["📱", "Optus", "https://www.optus.com.au/", "Otra gran compañía, con planes prepagos"]
    ],
    chipsBuscar: "prepaid SIM card Sydney",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En el aeropuerto y en los supermercados venden chips prepagos.",
      "Hay wifi en muchos cafés, bibliotecas y centros comerciales."],
    plataTips: ["Casi todo se paga con tarjeta sin contacto, también el transporte.",
      "Con poco efectivo alcanza: algunas ferias lo piden.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dólares australianos."],
    transporte: {
      t: "Prepará el transporte", s: "Tarjeta o celular, trenes y ferries",
      acts: [
        ["🚆", "Transporte de Nueva Gales del Sur", "https://transportnsw.info/", "Recorridos y horarios"],
        ["🎫", "Opal", "https://transportnsw.info/tickets-opal/opal", "Cómo pagar los viajes"],
        ["🚆", "Líneas", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Apoyá la tarjeta al subir y al bajar.",
        "El ferry es parte del transporte público: aprovechalo para ver el puerto.",
        "Los fines de semana puede haber obras en las vías: mirá antes de salir."]
    },
    moverseSub: "Trenes, ferries, tranvía, aeropuerto y taxis",
    autos: {
      intro: "En Sídney el auto casi no hace falta: sirve para las excursiones a las montañas, los viñedos y la costa.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com.au/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com.au/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com.au/", "Web oficial para alquilar"]
      ],
      tips: ["En Australia se maneja por la izquierda.",
        "Con licencia de otro idioma suelen pedir el Permiso Internacional de Conducir o una traducción.",
        "Hay peajes electrónicos y cámaras de velocidad.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato.",
        "No dejes nada a la vista cuando estaciones."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados el 11/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["Opal Travel", "La app oficial del transporte: recorridos y tu tarjeta.", 941006607, "au.com.opal.travel"],
        ["TripView Lite", "Horarios de trenes, ferries y colectivos.", 312389512, "com.grofsoft.tripview.lite"],
        ["Uber", "Autos por app en toda la ciudad.", 368677368, "com.ubercab"],
        ["DiDi", "Otra app para pedir autos.", 1362398401, "com.didiglobal.passenger"],
        ["Google Maps", "Recorridos en transporte, en auto y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["☀️", "Para el clima", [
        ["BOM Weather", "El pronóstico oficial de Australia.", 1100096880, "au.gov.bom.metview"]
      ]],
      ["🍽️", "Para comer", [
        ["OpenTable", "Para reservar mesa en restaurantes.", 296581815, "com.opentable"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "Para hablar con tu alojamiento y con quien viajás.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    avisosLinks: [
      ["🚆", "Transporte: avisos", "Cortes y cambios en trenes, colectivos y ferries.", "https://transportnsw.info/alerts"],
      ["📰", "Noticias de hoy", "Cortes, tormentas, incendios y cierres en las noticias del día.", "https://news.google.com/search?q=Sydney%20storm%20OR%20closure%20OR%20bushfire%20when%3A1d&hl=en-AU&gl=AU&ceid=AU%3Aen"]
    ],
    hoyNota: "⭐ Destacados de la semana. Confirmá en la página de cada lugar antes de ir.",
    agendas: [
      ["🌉", "Turismo de Sídney: qué hacer (web oficial)", "https://www.sydney.com/events"]
    ],
    aerolineas: [
      ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
      ["LATAM", "https://www.latamairlines.com/"],
      ["Qantas", "https://www.qantas.com/"],
      ["Air New Zealand", "https://www.airnewzealand.com/"],
      ["Emirates", "https://www.emirates.com/"],
      ["Qatar Airways", "https://www.qatarairways.com/"],
      ["Singapore Airlines", "https://www.singaporeair.com/"],
      ["United", "https://www.united.com/"],
      ["American Airlines", "https://www.aa.com/"],
      ["Delta", "https://www.delta.com/"]
    ],
    vueloAeropuertos: "Los vuelos llegan al aeropuerto Kingsford Smith (SYD), cerca del centro. Desde Sudamérica suele haber escala en Santiago de Chile, Auckland u otras ciudades.",
    idioma: "en",
    frases: [
      ["Hi! / G'day", "Hola"],
      ["Thank you", "Gracias"],
      ["Excuse me", "Perdón, disculpe"],
      ["Do you speak Spanish?", "¿Habla castellano?"],
      ["How much is it?", "¿Cuánto cuesta?"],
      ["Can I pay by card?", "¿Puedo pagar con tarjeta?"],
      ["The bill, please", "La cuenta, por favor"],
      ["Where is…?", "¿Dónde queda…?"],
      ["Where is the toilet?", "¿Dónde está el baño?"],
      ["Takeaway, please", "Para llevar, por favor"],
      ["I don't understand", "No entiendo"],
      ["Help!", "¡Ayuda!"]
    ],
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "⛴️ Cómo moverte en tren y ferry", "🛂 Visa o autorización: qué necesitás para entrar",
      "🌊 Cuidados con el mar y el sol", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
