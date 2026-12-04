/* Lo que es propio de Santiago de Chile y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #316).
   Mismo formato que data/cdmx-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/santiago.txt).
   Datos de transporte leídos en Wikipedia y Wikivoyage el 4/12/2026. Detalle en docs/fuentes-santiago.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.santiago;
  if (!X) return;
  X.local = {
    mapa: "Santiago de Chile",
    coordCentro: [-33.4378, -70.6505],
    limitesMapa: [[-33.55, -70.75], [-33.35, -70.50]],
    zonasBase: [-34, -71],
    fuera: "Fuera de Santiago",
    pasaporte: "Pasaporte de Santiago",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, mercados, viñas, cerros, barrios…",
    trasnoche: "Trasnoche en Santiago",
    interesNoche: "🌃 Bares, terrazas y clubes",
    metro: "Metro",
    sinEstacion: "Sin estación de metro cerca: mejor en bus o auto por app",
    buscarEj: "¿Qué buscás? Museos, mercados, empanadas, viñas…",
    rutaEj: "Ej.: Plaza de Armas, Lastarria, Bellavista…",
    rutaEj2: "Ej.: Providencia, Barrio Italia, Vitacura…",
    aerolineasEj: "Ej.: LATAM, Sky, JetSMART…",
    atajos: [["Museos", { q: "museo" }], ["Viñas", { q: "vino" }]],
    moneda: { codigo: "CLP", nombre: "Peso chileno", plural: "pesos chilenos", aria: "Monto en pesos chilenos", formato: "es-CL" },
    centro: { q: "Plaza de Armas, Santiago de Chile", label: "Hasta el centro (Plaza de Armas)" },
    aeropuertos: [
      { label: "Desde el aeropuerto de Santiago (SCL)", q: "Aeropuerto Arturo Merino Benítez Santiago" }
    ],
    uber: true,
    traslados: [
      ["✈️", "Aeropuerto Arturo Merino Benítez (SCL)", "https://www.nuevopudahuel.cl/", "Sitio oficial del aeropuerto"],
      ["🚐", "Transvip", "https://www.transvip.cl/", "Traslados compartidos y privados"]
    ],
    aeropuertoTips: ["Tomá el traslado o taxi en los mostradores oficiales: no aceptes a quien te ofrece viaje en la terminal.",
      "Hay buses desde el aeropuerto hasta estaciones de metro, la opción más económica.",
      "En horas pico salí hacia el aeropuerto con margen."],
    chips: [
      ["📱", "Entel", "https://www.entel.cl/", "Una de las compañías de celular del país"],
      ["📱", "WOM", "https://www.wom.cl/", "Otra de las compañías de celular"]
    ],
    chipsBuscar: "chip prepago Entel Santiago",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "También podés comprar un chip prepago en tiendas de las compañías.",
      "Hay wifi en muchos cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en muchos lugares; en ferias y puestos conviene tener efectivo.",
      "Cambiá en bancos o casas de cambio, nunca en la calle.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en pesos chilenos."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, buses, aeropuerto y apps",
      acts: [
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"],
        ["🌐", "Metro de Santiago", "https://www.metro.cl/", "Web oficial"]
      ],
      tips: ["La tarjeta bip! sirve en el metro y en los buses.",
        "En hora pico el metro va muy lleno: si podés, viajá en otro momento.",
        "Mirá siempre la web oficial: los recorridos y las tarifas cambian."]
    },
    moverseSub: "Metro, buses, aeropuerto y taxis",
    autos: {
      intro: "Dentro de la ciudad conviene el metro y los viajes por app. El auto sirve para las viñas, la costa o la cordillera.",
      acts: [
        ["🚗", "Avis Chile", "https://www.avis.cl/", "Web oficial para alquilar"],
        ["🚗", "Hertz Chile", "https://www.hertz.cl/", "Web oficial para alquilar"],
        ["🚗", "Europcar Chile", "https://www.europcar.cl/", "Web oficial para alquilar"],
        ["🚗", "Econorent", "https://www.econorent.cl/", "Web oficial para alquilar"]
      ],
      tips: ["En Chile se maneja por la derecha.", "Las autopistas urbanas cobran peaje electrónico: preguntá en la agencia cómo se paga.",
        "Para ir a la montaña en invierno, averiguá si hacen falta cadenas."]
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
      ["📰", "Noticias de hoy", "Cortes, marchas y lluvias fuertes en las noticias del día.", "https://news.google.com/search?q=Santiago%20Chile%20marcha%20OR%20corte%20OR%20lluvias%20when%3A1d&hl=es-419&gl=CL&ceid=CL%3Aes-419"]
    ],
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Chile Travel: eventos", "https://chile.travel/eventos/"],
      ["🏛️", "Sernatur: turismo de Chile", "https://www.sernatur.cl/"]
    ],
    aerolineas: [
    ["LATAM", "https://www.latamairlines.com/"],
    ["Sky", "https://www.skyairline.com/"],
    ["JetSMART", "https://jetsmart.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Avianca", "https://www.avianca.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["Air France", "https://www.airfrance.com/"],
    ["American Airlines", "https://www.aa.com/"],
    ["Delta", "https://www.delta.com/"]
    ],
    vueloAeropuertos: "Santiago tiene un aeropuerto principal, el Arturo Merino Benítez (SCL), al noroeste de la ciudad.",
    idioma: "es",
    frases: [
    ["¿Cachai?", "¿Entendés?"],
    ["Al tiro", "Enseguida"],
    ["¡Bacán!", "¡Qué bueno!"],
    ["Fome", "Aburrido"],
    ["La micro", "El colectivo o bus"],
    ["Una luca", "Mil pesos"],
    ["La once", "La merienda, que a veces reemplaza la cena"],
    ["Un completo", "Un pancho con palta, tomate y mayonesa"],
    ["Una chela", "Una cerveza"],
    ["¿Me trae la cuenta, por favor?", "Para pedir la cuenta"],
    ["Necesito un médico.", "En una urgencia"]
    ],
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "💳 Cómo pagar el transporte con la tarjeta bip!", "🛂 Entrada: qué necesitás según tu pasaporte",
      "☀️ Las estaciones van al revés que en el hemisferio norte", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
