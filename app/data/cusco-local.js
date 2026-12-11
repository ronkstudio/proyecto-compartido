/* Lo que es propio de Cusco y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #401).
   Mismo formato que data/lima-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/cusco.txt).
   Datos de transporte leídos en Wikivoyage el 11/12/2026. Detalle en docs/fuentes-cusco.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cusco;
  if (!X) return;
  X.local = {
    mapa: "Cusco",
    coordCentro: [-13.5167, -71.9788],
    limitesMapa: [[-13.58, -72.06], [-13.47, -71.90]],
    zonasBase: [-13, -72],
    fuera: "Fuera de Cusco",
    regionales: ["Ollantaytambo", "Machu Picchu Pueblo"],   // barrios del destino lejos del centro (para zz-revisar)
    pasaporte: "Pasaporte de Cusco",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: ruinas, iglesias, museos, mercados, barrios…",
    trasnoche: "Trasnoche en Cusco",
    interesNoche: "🌃 Bares, pisco y música en vivo",
    metro: "Tren a Machu Picchu",
    sinEstacion: "Sin estación cerca: mejor a pie o en taxi",
    buscarEj: "¿Qué buscás? Ruinas, museos, mercados, alpaca…",
    rutaEj: "Ej.: Plaza de Armas, San Blas, Sacsayhuamán…",
    rutaEj2: "Ej.: Pisac, Urubamba, Ollantaytambo…",
    aerolineasEj: "Ej.: LATAM, Sky, JetSMART…",
    atajos: [["Sitios incas", { q: "inca" }], ["Cafés", { q: "café" }]],
    moneda: { codigo: "PEN", nombre: "Sol peruano", plural: "soles", aria: "Monto en soles", formato: "es-PE" },
    centro: { q: "Plaza de Armas del Cusco", label: "Hasta el centro (Plaza de Armas)" },
    aeropuertos: [
      { label: "Desde el aeropuerto de Cusco (CUZ)", q: "Aeropuerto Internacional Alejandro Velasco Astete" }
    ],
    uber: true,
    traslados: [
      ["🚆", "PeruRail", "https://www.perurail.com/", "Tren a Machu Picchu, Puno y Arequipa"],
      ["🚆", "Inca Rail", "https://incarail.com/", "Tren a Machu Picchu"],
      ["🎟️", "Entradas de Machu Picchu", "https://tuboleto.cultura.pe/", "Venta oficial del Ministerio de Cultura"]
    ],
    aeropuertoTips: ["Acordá el precio del taxi antes de subir o pedí el traslado a tu alojamiento.",
      "Al aterrizar movete despacio: se siente la altura.",
      "El aeropuerto está dentro de la ciudad y el viaje al centro es corto."],
    chips: [
      ["📱", "Claro", "https://www.claro.com.pe/", "Una de las compañías de celular del país"],
      ["📱", "Movistar", "https://www.movistar.com.pe/", "Otra de las compañías de celular"],
      ["📱", "Entel", "https://www.entel.pe/", "Otra opción para chip prepago"]
    ],
    chipsBuscar: "chip prepago Claro Cusco",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "También podés comprar un chip prepago en tiendas de las compañías: llevá el pasaporte.",
      "Hay wifi en muchos cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en locales grandes; en mercados y bodegas conviene tener efectivo.",
      "Revisá los billetes: a veces circulan falsos.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en soles."],
    transporte: {
      t: "Prepará el transporte", s: "Tren a Machu Picchu, combis, taxis y aeropuerto",
      acts: [
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"],
        ["🌐", "PeruRail", "https://www.perurail.com/", "Web oficial"]
      ],
      tips: ["Comprá el tren a Machu Picchu con anticipación.",
        "En los taxis se acuerda el precio antes de subir.",
        "Mirá siempre la web oficial: los recorridos y las tarifas cambian."]
    },
    moverseSub: "Tren, combis, taxis y aeropuerto",
    autos: {
      intro: "En el centro no conviene: calles angostas y poco lugar. Para el Valle Sagrado, mejor combi, excursión o auto con chofer.",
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
                ["Google Maps", "Recorridos en colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para pedir comida", [
        ["Rappi", "Comida y compras a domicilio.", 984044296, "com.grability.rappi"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]]
    ],
    avisosLinks: [
      ["📰", "Noticias de hoy", "Cortes, marchas y paros en las noticias del día.", "https://news.google.com/search?q=Cusco%20paro%20OR%20marcha%20OR%20corte%20when%3A1d&hl=es-419&gl=PE&ceid=PE%3Aes-419"]
    ],
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Perú Travel", "https://www.peru.travel/"],
      ["🎉", "EMUFEC: fiestas del Cusco", "https://www.emufec.gob.pe/"]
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
    vueloAeropuertos: "Cusco tiene un aeropuerto, el Velasco Astete (CUZ), dentro de la ciudad. Muchos viajes pasan antes por Lima.",
    idioma: "es",
    frases: [
    ["Allillanchu", "¿Cómo estás? (en quechua)"],
    ["Allillanmi", "Estoy bien (en quechua)"],
    ["Sulpayki", "Gracias (en quechua)"],
    ["Añay", "Gracias, entre conocidos (en quechua)"],
    ["Arí / Manam", "Sí / No (en quechua)"],
    ["Soroche", "El mal de altura"],
    ["Boleto turístico", "La entrada que sirve para varios sitios"],
    ["Al toque", "Enseguida"],
    ["La combi", "Camioneta o bus chico del transporte"],
    ["¿Me trae la cuenta, por favor?", "Para pedir la cuenta"],
    ["Necesito un médico.", "En una urgencia"]
    ],
    aviso: ["⛰️ Cómo llevar la altura los primeros días", "🚆 Cómo ir a Machu Picchu", "🛂 Entrada: qué necesitás según tu pasaporte",
      "☀️ Las estaciones van al revés que en el hemisferio norte", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
