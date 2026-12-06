/* Lo propio de Cancún que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #378).
   Detalle en docs/fuentes-cancun.md. Aerolíneas, chips y alquiler: los de Ciudad de México. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cancun;
  if (!X) return;
  X.local = {
    mapa: "Cancún",                              // se agrega a las búsquedas de Google Maps
    coordCentro: [21.1610, -86.8276],            // centro del mapa y del clima (Parque de las Palapas)
    limitesMapa: [[21.00, -86.92], [21.28, -86.70]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [21, -87],                        // grados enteros para data/cancun-zones.js
    fuera: "Fuera de Cancún",
    pasaporte: "Pasaporte de Cancún",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: ruinas, playas, cenotes, mercados…",
    trasnoche: "Trasnoche en Cancún",
    interesNoche: "🌃 Discotecas, bares y música",
    metro: "Ferries a las islas",                // igual al título del bloque de transporte
    sinEstacion: "Sin muelle de ferry cerca: mirá los colectivos, taxis o apps",
    buscarEj: "¿Qué buscás? Playas, ruinas, cenotes, tacos…",
    rutaEj: "Ej.: Zona Hotelera, Centro, Isla Mujeres…",
    rutaEj2: "Ej.: Puerto Juárez, Tulum, Playa del Carmen…",
    aerolineasEj: "Ej.: Aeroméxico, Copa, Aerolíneas Argentinas…",
    atajos: [["Playas", { q: "playa" }], ["Cenotes", { q: "cenote" }]],
    moneda: { codigo: "MXN", nombre: "Peso mexicano", plural: "pesos mexicanos", aria: "Monto en pesos mexicanos", formato: "es-MX" },
    centro: { q: "Parque de las Palapas, Cancún", label: "Hasta el centro (Parque de las Palapas)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Cancún (CUN)", q: "Aeropuerto Internacional de Cancún" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["🚌", "Buses ADO desde el aeropuerto", "https://www.ado.com.mx/", "Empresa de buses al centro y a otras ciudades"]
    ],
    aeropuertoTips: ["Mirá bien en qué terminal aterrizás y de cuál sale tu vuelo de vuelta.",
      "No aceptes a quien te ofrece transporte o descuentos apenas salís: usá el bus, un traslado reservado o los mostradores oficiales.",
      "Los taxis del aeropuerto suelen ser caros y las apps no son prácticas para salir de ahí."],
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
      t: "Prepará el transporte", s: "Colectivos, taxis, ferries y apps",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["En la Zona Hotelera los colectivos R1 y R2 pasan muy seguido.",
        "Los taxis no usan taxímetro: acordá el valor antes de subir.",
        "Para las islas se cruza en ferry: mirá los horarios antes de salir."]
    },
    moverseSub: "Colectivos, taxis, ferries y aeropuerto",
    autos: {
      intro: "Dentro de Cancún no hace falta auto; puede servir para recorrer la península por tu cuenta.",
      acts: [
        ["🚗", "Avis México", "https://avis.mx/", "Web oficial para alquilar"],
        ["🚗", "Sixt México", "https://www.sixt.com.mx/", "Web oficial para alquilar"],
        ["🚗", "Alamo México", "https://www.alamo.com.mx/", "Web oficial para alquilar"]
      ],
      tips: ["En México se maneja por la derecha.", "Revisá reseñas de la agencia y sacá fotos del auto antes de salir.",
        "Preguntá en la agencia por el seguro obligatorio y los peajes."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play, los mismos que usan las otras ciudades. */
    apps: [
      ["🚕", "Para moverse", [
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["DiDi", "Autos con chofer y taxis, suele ser la más barata.", 1362398401, "com.didiglobal.passenger"],
        ["Moovit", "Recorridos en metro, bus y tranvía, con horarios.", 498477945, "com.tranzmate"],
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
      ["📰", "Noticias de hoy", "Ciclones, cortes y estado de las playas en las noticias del día.", "https://news.google.com/search?q=Canc%C3%BAn%20ciclon%20OR%20sargazo%20OR%20cierre%20when%3A1d&hl=es-419&gl=MX&ceid=MX%3Aes-419"]
    ],
    /* Hoy: van la agenda fija de data/cdmx-hoy.js y agendas oficiales para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Caribe Mexicano: web oficial de turismo", "https://mexicancaribbean.travel/"]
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
    vueloAeropuertos: "Casi todos los vuelos llegan al aeropuerto de Cancún (CUN), al sur de la ciudad.",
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
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "🚌 Cómo usar los colectivos de la Zona Hotelera", "🛂 Entrada: qué necesitás según tu pasaporte",
      "🌀 Ciclones, sargazo y sol fuerte", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
