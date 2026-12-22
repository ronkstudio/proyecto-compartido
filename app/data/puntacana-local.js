/* Lo propio de Punta Cana que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #426).
   Detalle en docs/fuentes-puntacana.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/puntacana.txt).
   Pendiente: confirmar en las tiendas de apps que Uber, DiDi y Rappi funcionan en la zona. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.puntacana;
  if (!X) return;
  X.local = {
    mapa: "Punta Cana",                          // se agrega a las búsquedas de Google Maps
    coordCentro: [18.6800, -68.4300],            // Bávaro, centro de la zona turística
    limitesMapa: [[18.45, -68.62], [18.85, -68.30]],  // de Cap Cana a Macao
    zonasBase: [18, -68],                        // grados enteros para data/puntacana-zones.js
    fuera: "Fuera de Punta Cana",
    pasaporte: "Pasaporte de Punta Cana",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: playas, mariscos, snorkel, golf, escapadas…",
    trasnoche: "Trasnoche en Punta Cana",
    interesNoche: "🍹 Bares de playa y discotecas",
    metro: "Guaguas y buses",              // igual al título del bloque de transporte
    sinEstacion: "Lejos de las paradas: mejor en taxi, traslado o auto",
    buscarEj: "¿Qué buscás? Playas, langosta, snorkel, golf…",
    rutaEj: "Ej.: Cortecito, Cap Cana, Marinarium…",
    rutaEj2: "Ej.: Bávaro, Uvero Alto, Macao…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, Copa, JetBlue…",
    atajos: [["Playas", { q: "playa" }], ["Mariscos", { q: "mariscos" }]],
    moneda: { codigo: "DOP", nombre: "Peso dominicano", plural: "pesos dominicanos", aria: "Monto en pesos dominicanos", formato: "es-DO" },
    centro: { q: "Plaza Bávaro, Punta Cana", label: "Hasta Bávaro (Plaza Bávaro)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Punta Cana (PUJ)", q: "Aeropuerto Internacional de Punta Cana" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Punta Cana", "https://puntacanaairport.com", "Web oficial del aeropuerto"],
      ["🚌", "Expreso Bávaro: bus desde Santo Domingo", "http://expresobavaro.com/", "Empresa de buses entre Santo Domingo y Punta Cana"]
    ],
    aeropuertoTips: ["Al llegar, tenés que pagar la tasa de turista antes de migraciones, que suele venir incluida en el pasaje.",
      "Con un paquete, buscá a la derecha de la salida de aduana el cartel con el nombre de tu hotel: ahí te indican el bus.",
      "Los taxis esperan afuera y conocen los resorts grandes; acordá el precio antes de subir y pagás al llegar.",
      "El aeropuerto es de techo de paja y casi sin aire acondicionado: llevá ropa liviana."],
    chips: [],
    chipsBuscar: "chip prepago celular Punta Cana",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "Los resorts suelen tener wifi, pero es mejor tener datos para moverte afuera."],
    plataTips: ["La moneda es el peso dominicano; los taxistas aceptan también dólares y euros.",
      "Gastá los pesos que te sobren antes de irte: es casi imposible cambiarlos de vuelta en otro lado.",
      "Los comercios fuera de los resorts regatean: pedí el precio antes y no aceptes lo primero que te dicen."],
    transporte: {
      t: "Prepará el transporte", s: "Traslados, taxis, guaguas y motoconchos",
      acts: [
        ["🚕", "Cómo moverte", "#/info/moverse", "Taxis, guaguas, motoconchos y auto"]
      ],
      tips: ["La mayoría llega con un traslado del hotel o del tour operador.",
        "Los taxis tienen tarifas fijas: acordá el destino y el precio antes de subir.",
        "El motoconcho (mototaxi) es el más barato, pero no dan casco: no lo uses si tomaste alcohol."]
    },
    moverseSub: "Traslados, taxis, guaguas, motoconchos y auto",
    autos: {
      intro: "Con un paquete todo incluido no hace falta auto; sirve para recorrer por tu cuenta, llegar a las playas del norte o hacer excursiones.",
      acts: [
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"],
        ["🚗", "Budget", "https://www.budget.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"]
      ],
      tips: ["Tomá el seguro máximo disponible y llevá un mapa de la zona.",
        "Las reglas y costumbres de manejo son distintas: manejá con cuidado, sobre todo de noche.",
        "Muchos hoteles tienen mostradores de alquiler en el predio.",
        "Sacale fotos al auto antes de salir: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play, los mismos que usan las otras ciudades. */
    apps: [
      ["🚕", "Para moverse", [
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["DiDi", "Autos con chofer y taxis, suele ser la más barata.", 1362398401, "com.didiglobal.passenger"],
        ["Google Maps", "Mapas y recorridos en auto y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para pedir comida", [
        ["Rappi", "Comida y compras a domicilio.", 984044296, "com.grability.rappi"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["📰", "Noticias de hoy", "Tormentas, huracanes y cortes en las noticias del día.", "https://news.google.com/search?q=Punta%20Cana%20tormenta%20OR%20hurac%C3%A1n%20OR%20paro%20when%3A1d&hl=es-419&gl=DO&ceid=DO%3Aes-419"]
    ],
    /* Hoy: Punta Cana no tiene una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en tu hotel o con tu tour operador: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Aeropuerto de Punta Cana: información para viajeros", "https://puntacanaairport.com"]
    ],
    /* Tu vuelo: pantallas de check-in. Aerolíneas con vuelos a Punta Cana según Wikivoyage, más las de la región. */
    aerolineas: [
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Avianca", "https://www.avianca.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["Air Europa", "https://www.aireuropa.com/"],
    ["JetBlue", "https://www.jetblue.com/"],
    ["American Airlines", "https://www.aa.com/"],
    ["Delta", "https://www.delta.com/"],
    ["United", "https://www.united.com/"],
    ["Frontier", "https://www.flyfrontier.com/"],
    ["Air Canada", "https://www.aircanada.com/"]
    ],
    vueloAeropuertos: "Casi todos los vuelos llegan al Aeropuerto Internacional de Punta Cana (PUJ). El de Santo Domingo está a unas tres horas en auto.",
    /* Palabras propias: se habla castellano, con expresiones dominicanas. */
    idioma: "es",
    frases: [
    ["¿Cuánto cuesta?", "Para preguntar el precio antes de comprar"],
    ["Colmado", "El almacén de barrio donde comprás agua y bebidas"],
    ["Guagua", "El colectivo o minibús local"],
    ["Motoconcho", "El mototaxi, el transporte más barato"],
    ["Una Presidente, por favor.", "Para pedir la cerveza nacional más conocida"],
    ["Sin hielo, por favor.", "Para evitar el hielo si no es de un lugar de confianza"],
    ["Agua embotellada", "Para pedir agua segura para tomar"],
    ["La cuenta, por favor.", "Para pedir la cuenta"],
    ["¿Aceptan tarjeta?", "Para preguntar si aceptan tarjeta"],
    ["Necesito un médico.", "En una urgencia"],
    ["No, gracias.", "Para rechazar con firmeza a los vendedores de la playa"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu hotel", "🚕 Cómo moverte: taxis, guaguas y motoconchos", "💧 Agua, sol y mosquitos",
      "🌀 Temporada de huracanes", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
