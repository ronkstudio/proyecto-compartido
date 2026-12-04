/* Lo que es propio de Nueva York y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #272).
   Mismo formato que data/bangkok-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/nuevayork.txt).
   Direcciones web abiertas el 2/12/2026 (mta.info bloquea a los programas: se revisó en el navegador). Detalle en docs/fuentes-nuevayork.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.nuevayork;
  if (!X) return;
  X.local = {
    mapa: "New York",                            // se agrega a las búsquedas de Google Maps
    coordCentro: [40.7580, -73.9855],            // centro del mapa y del clima (Times Square)
    limitesMapa: [[40.68, -74.04], [40.82, -73.92]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [40, -73],                        // grados enteros para data/nuevayork-zones.js
    fuera: "Fuera de Nueva York",
    pasaporte: "Pasaporte de Nueva York",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, pizza, jazz, Broadway, miradores…",
    trasnoche: "Trasnoche en Nueva York",
    interesNoche: "🎷 Jazz, bares y Broadway",
    metro: "Subte",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de subte cerca: mejor en colectivo, ferry o taxi",
    buscarEj: "¿Qué buscás? Pizza, museos, Broadway, miradores…",
    rutaEj: "Ej.: Central Park, Empire State, Puente de Brooklyn…",
    rutaEj2: "Ej.: Midtown, SoHo, Brooklyn…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, American, Delta…",
    atajos: [["Pizza", { q: "pizza" }], ["Broadway", { q: "broadway" }]],
    moneda: { codigo: "USD", nombre: "Dólar", plural: "dólares", aria: "Monto en dólares", formato: "en-US" },
    centro: { q: "Times Square, New York", label: "Hasta el centro (Times Square)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto JFK", q: "John F. Kennedy International Airport" },
      { label: "Desde el aeropuerto LaGuardia", q: "LaGuardia Airport" },
      { label: "Desde el aeropuerto de Newark", q: "Newark Liberty International Airport" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto JFK", "https://www.jfkairport.com/", "Sitio oficial del aeropuerto"],
      ["✈️", "Aeropuerto LaGuardia", "https://www.laguardiaairport.com/", "Sitio oficial del aeropuerto"],
      ["✈️", "Aeropuerto de Newark", "https://www.newarkairport.com/", "Sitio oficial del aeropuerto"],
      ["🚇", "MTA (subte y colectivos)", "https://www.mta.info/", "Recorridos, cambios y cómo pagar"]
    ],
    aeropuertoTips: ["Desde JFK, el AirTrain te lleva al subte (líneas A y E) o al tren LIRR en Jamaica, que llega más rápido a Penn Station.",
      "Desde LaGuardia no hay tren: el colectivo Q70 LaGuardia Link es gratis hasta el subte en Jackson Heights.",
      "Desde Newark, el AirTrain te lleva a la estación del aeropuerto, y de ahí el tren de NJ Transit va a Penn Station.",
      "Tomá taxi solo en la fila oficial: nunca aceptes a quien te ofrece viaje dentro de la terminal."],
    chips: [
      ["📱", "T-Mobile", "https://www.t-mobile.com/", "Una de las grandes compañías de celular"],
      ["📱", "AT&T", "https://www.att.com/", "Otra gran compañía, con planes prepagos"]
    ],
    chipsBuscar: "prepaid SIM card New York",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "En las tiendas de las compañías y en algunas farmacias venden chips prepagos.",
      "Hay wifi gratis en muchas estaciones de subte, parques, bibliotecas y cafés."],
    plataTips: ["Casi todo se paga con tarjeta sin contacto, también el subte.",
      "Tené algo de efectivo para las propinas y los puestos chicos.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dólares."],
    transporte: {
      t: "Prepará el transporte", s: "Subte, ferries, aeropuertos y apps",
      acts: [
        ["🚇", "MTA", "https://www.mta.info/", "Recorridos y cambios del día, en la web oficial"],
        ["⛴️", "NYC Ferry", "https://www.ferry.nyc/", "Recorridos de los ferries"],
        ["🚇", "Líneas de subte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Pasás el molinete apoyando tu tarjeta sin contacto o el celular: usá siempre la misma para llegar al tope semanal.",
        "El subte anda toda la noche, pero los fines de semana hay cambios por obras.",
        "El ferry a Staten Island es gratis y pasa frente a la Estatua de la Libertad."]
    },
    moverseSub: "Subte, ferries, aeropuertos y taxis",
    /* Alquiler de auto: no conviene en la ciudad. */
    autos: {
      intro: "No conviene dentro de la ciudad: el tránsito es lento, estacionar es carísimo y el subte llega a todos lados. Para salir de Nueva York, mejor tren o micro.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.com/", "Web oficial para alquilar"]
      ],
      tips: ["En Estados Unidos se maneja por la derecha.",
        "Para manejar alcanza con tu licencia vigente por un tiempo; muchas agencias piden también el Permiso Internacional de Conducir.",
        "En los puentes y túneles se paga peaje electrónico: preguntá a la agencia cómo se cobra.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 2/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["The Official MTA App", "La app oficial del subte y los colectivos: recorridos, cambios y cuándo llega el próximo.", 1297605670, "info.mta.mymta"],
        ["Citymapper", "Cómo llegar en subte, colectivo, ferry o bici, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Uber", "Autos por app en toda la ciudad.", 368677368, "com.ubercab"],
        ["Lyft", "Otra app para pedir autos.", 529379082, "me.lyft.android"],
        ["Curb", "Para pedir y pagar los taxis amarillos desde el celular.", 299226386, "com.ridecharge.android.taximagic"],
        ["Google Maps", "Recorridos en subte, colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "Para hablar con tu alojamiento y con quien viajás.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["🚇", "MTA: cambios en el servicio", "Obras y desvíos del subte y los colectivos.", "https://www.mta.info/"],
      ["📰", "Noticias de hoy", "Cortes, tormentas y cierres en las noticias del día.", "https://news.google.com/search?q=New%20York%20subway%20OR%20closure%20OR%20storm%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: la agenda fija de data/nuevayork-hoy.js y los eventos públicos de los parques que arma herramientas/armar-hoy-nuevayork.ps1
       (NYC Parks, datos abiertos; tarjeta #304), y agendas oficiales para buscar más planes. */
    hoy: "data/hoy-nuevayork.json",
    hoyNota: "⭐ Destacados de la semana. 📅 Eventos públicos de los parques de la Ciudad. Confirmá en su página antes de ir.",
    agendas: [
      ["🗽", "Turismo de Nueva York: qué hacer (web oficial)", "https://www.nyctourism.com/"],
      ["🌳", "Parques de Nueva York: eventos", "https://www.nycgovparks.org/events"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["American Airlines", "https://www.aa.com/"],
    ["Delta", "https://www.delta.com/"],
    ["United", "https://www.united.com/"],
    ["JetBlue", "https://www.jetblue.com/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Avianca", "https://www.avianca.com/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["Aeroméxico", "https://aeromexico.com/"]
    ],
    vueloAeropuertos: "Nueva York tiene tres aeropuertos grandes: JFK, en Queens, para la mayoría de los vuelos internacionales; LaGuardia (LGA), también en Queens, para vuelos dentro del país; y Newark (EWR), en Nueva Jersey. Fijate a cuál llega tu vuelo: cambia cómo vas al hotel.",
    /* Frases útiles en inglés: la frase va como se escribe y abajo se explica. */
    idioma: "en",
    frases: [
    ["Hi! / Hello", "Hola"],
    ["Thank you", "Gracias"],
    ["Excuse me", "Perdón, disculpe"],
    ["Do you speak Spanish?", "¿Habla castellano?"],
    ["How much is it?", "¿Cuánto cuesta?"],
    ["Can I pay by card?", "¿Puedo pagar con tarjeta?"],
    ["The check, please", "La cuenta, por favor"],
    ["Where is…?", "¿Dónde queda…?"],
    ["Where is the restroom?", "¿Dónde está el baño?"],
    ["Uptown / Downtown", "Hacia el norte / hacia el sur (en el subte)"],
    ["To go, please", "Para llevar, por favor"],
    ["I don't understand", "No entiendo"],
    ["Help!", "¡Ayuda!"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde JFK, LaGuardia o Newark a tu alojamiento", "💳 Cómo pagar el subte con la tarjeta o el celular", "🛂 Visa o ESTA: qué necesitás para entrar",
      "🎭 Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
