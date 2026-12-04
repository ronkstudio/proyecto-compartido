/* Lo que es propio de Lima y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #318).
   Mismo formato que data/santiago-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/lima.txt).
   Datos de transporte leídos en Wikivoyage el 4/12/2026. Detalle en docs/fuentes-lima.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.lima;
  if (!X) return;
  X.local = {
    mapa: "Lima",
    coordCentro: [-12.0464, -77.0300],
    limitesMapa: [[-12.18, -77.17], [-12.02, -76.94]],
    zonasBase: [-12, -77],
    fuera: "Fuera de Lima",
    pasaporte: "Pasaporte de Lima",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, huacas, mercados, cebicherías, barrios…",
    trasnoche: "Trasnoche en Lima",
    interesNoche: "🌃 Bares, peñas y música",
    metro: "Metropolitano y metro",
    sinEstacion: "Sin estación cerca: mejor en auto por app",
    buscarEj: "¿Qué buscás? Museos, huacas, cebiche, mercados…",
    rutaEj: "Ej.: Plaza Mayor, Miraflores, Barranco…",
    rutaEj2: "Ej.: Miraflores, Barranco, San Isidro…",
    aerolineasEj: "Ej.: LATAM, Sky, JetSMART…",
    atajos: [["Museos", { q: "museo" }], ["Cebiche", { q: "cebiche" }]],
    moneda: { codigo: "PEN", nombre: "Sol peruano", plural: "soles", aria: "Monto en soles", formato: "es-PE" },
    centro: { q: "Plaza Mayor de Lima", label: "Hasta el centro (Plaza Mayor)" },
    aeropuertos: [
      { label: "Desde el aeropuerto de Lima (LIM)", q: "Aeropuerto Internacional Jorge Chávez" }
    ],
    uber: true,
    traslados: [
      ["✈️", "Aeropuerto Jorge Chávez (LIM)", "https://www.lima-airport.com/", "Sitio oficial del aeropuerto"],
      ["🚌", "Airport Express Lima", "https://www.airportexpresslima.com/", "Bus entre el aeropuerto y Miraflores"]
    ],
    aeropuertoTips: ["Tomá el taxi o traslado en los mostradores de la terminal: no aceptes a quien te ofrece viaje al pasar.",
      "El tránsito hacia y desde el Callao puede ser muy lento: salí con mucho margen.",
      "Hay bus directo a Miraflores, más económico que el taxi."],
    chips: [
      ["📱", "Claro", "https://www.claro.com.pe/", "Una de las compañías de celular del país"],
      ["📱", "Movistar", "https://www.movistar.com.pe/", "Otra de las compañías de celular"],
      ["📱", "Entel", "https://www.entel.pe/", "Otra opción para chip prepago"]
    ],
    chipsBuscar: "chip prepago Claro Lima",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "También podés comprar un chip prepago en tiendas de las compañías: llevá el pasaporte.",
      "Hay wifi en muchos cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en locales grandes; en mercados y bodegas conviene tener efectivo.",
      "Revisá los billetes: a veces circulan falsos.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en soles."],
    transporte: {
      t: "Prepará el transporte", s: "Metropolitano, metro, aeropuerto y apps",
      acts: [
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"],
        ["🌐", "Línea 1 del Metro", "https://www.lineauno.pe/", "Web oficial"]
      ],
      tips: ["El Metropolitano usa tarjeta recargable.",
        "En hora pico todo va muy lleno: si podés, viajá en otro momento.",
        "Mirá siempre la web oficial: los recorridos y las tarifas cambian."]
    },
    moverseSub: "Metropolitano, metro, aeropuerto y taxis",
    autos: {
      intro: "Dentro de la ciudad conviene moverse con apps: el tránsito es difícil. El auto sirve para escapadas por la costa.",
      acts: [
        ["🚗", "Avis Perú", "https://www.avisperu.com/", "Web oficial para alquilar"],
        ["🚗", "Hertz Perú", "https://hertzperu.com.pe/", "Web oficial para alquilar"],
        ["🚗", "Budget Perú", "https://www.budgetperu.com/", "Web oficial para alquilar"]
      ],
      tips: ["En Perú se maneja por la derecha.", "No dejes cosas a la vista dentro del auto estacionado.",
        "Para la sierra, preguntá por el estado de la ruta antes de salir."]
    },
    apps: [
      ["🚕", "Para moverse", [
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["Cabify", "Autos con chofer y taxis, con el precio cerrado antes de pedir.", 476087442, "com.cabify.rider"],
        ["DiDi", "Autos con chofer y taxis, suele ser la más barata.", 1362398401, "com.didiglobal.passenger"],
        ["Moovit", "Recorridos en metro y colectivo, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Recorridos en metro, colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para pedir comida", [
        ["Rappi", "Comida y compras a domicilio.", 984044296, "com.grability.rappi"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]]
    ],
    avisosLinks: [
      ["📰", "Noticias de hoy", "Cortes, marchas y paros en las noticias del día.", "https://news.google.com/search?q=Lima%20paro%20OR%20marcha%20OR%20corte%20when%3A1d&hl=es-419&gl=PE&ceid=PE%3Aes-419"]
    ],
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Perú Travel", "https://www.peru.travel/"],
      ["🏛️", "Y tú qué planes", "https://www.ytuqueplanes.com/"]
    ],
    aerolineas: [
    ["LATAM", "https://www.latamairlines.com/"],
    ["Sky", "https://www.skyairline.com/"],
    ["JetSMART", "https://jetsmart.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Avianca", "https://www.avianca.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["Air Europa", "https://www.aireuropa.com/"],
    ["American Airlines", "https://www.aa.com/"],
    ["Delta", "https://www.delta.com/"]
    ],
    vueloAeropuertos: "Lima tiene un aeropuerto principal, el Jorge Chávez (LIM), en el Callao.",
    idioma: "es",
    frases: [
    ["Chévere", "Muy bueno"],
    ["Al toque", "Enseguida"],
    ["Pata", "Amigo"],
    ["Chamba", "Trabajo"],
    ["La combi", "Camioneta o bus chico del transporte"],
    ["Una china", "Una moneda de cincuenta céntimos"],
    ["Lonche", "La merienda"],
    ["¡Qué roche!", "¡Qué vergüenza!"],
    ["Chela", "Una cerveza"],
    ["¿Me trae la cuenta, por favor?", "Para pedir la cuenta"],
    ["Necesito un médico.", "En una urgencia"]
    ],
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "🚌 Cómo pagar el Metropolitano y el metro", "🛂 Entrada: qué necesitás según tu pasaporte",
      "☀️ Las estaciones van al revés que en el hemisferio norte", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
