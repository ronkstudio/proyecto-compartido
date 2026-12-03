/* Lo que es propio de Ciudad de México y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #284).
   Mismo formato que data/seul-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/cdmx.txt).
   Datos de transporte leídos en Wikipedia y Wikivoyage el 3/12/2026. Detalle en docs/fuentes-cdmx.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cdmx;
  if (!X) return;
  X.local = {
    mapa: "Ciudad de México",                    // se agrega a las búsquedas de Google Maps
    coordCentro: [19.4326, -99.1332],            // centro del mapa y del clima (Zócalo)
    limitesMapa: [[19.20, -99.32], [19.55, -99.00]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [19, -99],                        // grados enteros para data/cdmx-zones.js
    fuera: "Fuera del centro",
    pasaporte: "Pasaporte de Ciudad de México",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, mercados, pirámides, barrios…",
    trasnoche: "Trasnoche en Ciudad de México",
    interesNoche: "🌃 Cantinas, mariachis y clubes",
    metro: "Metro",                              // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en Metrobús o taxi por app",
    buscarEj: "¿Qué buscás? Museos, mercados, tacos, mariachis…",
    rutaEj: "Ej.: Zócalo, Colonia Roma, Coyoacán…",
    rutaEj2: "Ej.: Polanco, Reforma, Xochimilco…",
    aerolineasEj: "Ej.: Aeroméxico, Copa, Aerolíneas Argentinas…",
    atajos: [["Museos", { q: "museo" }], ["Mercados", { q: "mercado" }]],
    moneda: { codigo: "MXN", nombre: "Peso mexicano", plural: "pesos mexicanos", aria: "Monto en pesos mexicanos", formato: "es-MX" },
    centro: { q: "Zócalo, Ciudad de México", label: "Hasta el centro (Zócalo)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto Benito Juárez (MEX)", q: "Aeropuerto Internacional Benito Juárez Ciudad de México" },
      { label: "Desde el aeropuerto Felipe Ángeles (NLU)", q: "Aeropuerto Internacional Felipe Ángeles" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Benito Juárez (MEX)", "https://www.aicm.com.mx/", "Sitio oficial del aeropuerto"],
      ["✈️", "Aeropuerto Felipe Ángeles (NLU)", "https://www.aifa.aero/", "Sitio oficial del aeropuerto"]
    ],
    aeropuertoTips: ["Mirá bien de qué aeropuerto sale tu vuelo: Felipe Ángeles queda mucho más lejos que Benito Juárez.",
      "Tomá taxi solo en los mostradores o paradas oficiales, o con una app: no aceptes a quien te ofrece viaje en la terminal.",
      "El tránsito es pesado: salí hacia el aeropuerto con mucho margen."],
    chips: [
      ["📱", "Telcel", "https://www.telcel.com/", "Una de las compañías de celular del país"],
      ["📱", "AT&T México", "https://www.att.com.mx/", "Otra de las compañías de celular"]
    ],
    chipsBuscar: "chip prepago Telcel Ciudad de México",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "También podés comprar un chip prepago en tiendas de celulares y de conveniencia.",
      "Hay wifi en muchos cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en muchos lugares; en puestos y mercados conviene tener efectivo.",
      "Cambiá en bancos o casas de cambio autorizadas, nunca en la calle.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en pesos mexicanos."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, Metrobús, aeropuertos y apps",
      acts: [
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["La Tarjeta de Movilidad Integrada sirve en el metro y el Metrobús.",
        "En hora pico el metro va muy lleno: si podés, viajá en otro momento.",
        "Mirá siempre la web oficial: las líneas y las tarifas cambian con el tiempo."]
    },
    moverseSub: "Metro, Metrobús, aeropuertos y taxis",
    /* Alquiler de auto: no conviene dentro de la ciudad. */
    autos: {
      intro: "Dentro de la ciudad conviene el metro, el Metrobús y los viajes por app: el tránsito es muy pesado y estacionar es complicado.",
      acts: [
        ["🚗", "Avis México", "https://avis.mx/", "Web oficial para alquilar"],
        ["🚗", "Sixt México", "https://www.sixt.com.mx/", "Web oficial para alquilar"],
        ["🚗", "Alamo México", "https://www.alamo.com.mx/", "Web oficial para alquilar"]
      ],
      tips: ["En México se maneja por la derecha.", "Antes de manejar, averiguá qué días puede circular el auto que alquilás.",
        "Preguntá en la agencia por el seguro obligatorio y los peajes."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play, los mismos que usan las otras ciudades. */
    apps: [
      ["🚕", "Para moverse", [
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["DiDi", "Autos con chofer y taxis, suele ser la más barata.", 1362398401, "com.didiglobal.passenger"],
        ["Citymapper", "Cómo llegar en metro, colectivo o a pie, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Google Maps", "Recorridos en metro, colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para pedir comida", [
        ["Rappi", "Comida y compras a domicilio.", 984044296, "com.grability.rappi"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["📰", "Noticias de hoy", "Cortes, marchas y lluvias fuertes en las noticias del día.", "https://news.google.com/search?q=CDMX%20marcha%20OR%20cierre%20OR%20lluvias%20when%3A1d&hl=es-419&gl=MX&ceid=MX%3Aes-419"]
    ],
    /* Hoy: van la agenda fija de data/cdmx-hoy.js y agendas oficiales para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Mexico City: web oficial de turismo", "https://mexicocity.cdmx.gob.mx/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Aeroméxico", "https://www.aeromexico.com/"],
    ["Volaris", "https://www.volaris.com/"],
    ["Viva Aerobus", "https://www.vivaaerobus.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Avianca", "https://www.avianca.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["American Airlines", "https://www.aa.com/"],
    ["Delta", "https://www.delta.com/"]
    ],
    vueloAeropuertos: "Ciudad de México tiene dos aeropuertos: Benito Juárez (MEX), dentro de la ciudad, y Felipe Ángeles (NLU), lejos, al norte.",
    /* Palabras propias: se habla castellano, pero hay expresiones de México. La frase queda como se dice allá y abajo se explica. */
    idioma: "es",
    frases: [
    ["¿Mande?", "Forma amable de decir \"¿qué?\" o \"¿cómo?\""],
    ["¡Qué padre!", "¡Qué bueno!"],
    ["Ahorita", "En un rato, no necesariamente ahora"],
    ["¿Pica?", "Para preguntar si algo es picante"],
    ["Con todo", "Al pedir tacos: con cebolla, cilantro y lo demás"],
    ["Para llevar", "Para llevarte la comida"],
    ["¿Me trae la cuenta?", "Para pedir la cuenta"],
    ["Necesito un médico.", "En una urgencia"],
    ["¡Aguas!", "¡Cuidado!"],
    ["¿Neta?", "¿En serio?"],
    ["¿Me regala un agua?", "Forma común de pedir algo en un local; se paga igual"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "💳 Cómo pagar el transporte con la tarjeta de movilidad", "🛂 Entrada: qué necesitás según tu pasaporte",
      "🌧️ Lluvias fuertes en verano y noches frescas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
