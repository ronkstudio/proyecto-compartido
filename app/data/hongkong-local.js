/* Lo que es propio de Hong Kong y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #296).
   Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/hongkong.txt).
   Datos leídos el 3/12/2026. Detalle en docs/fuentes-hongkong.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.hongkong;
  if (!X) return;
  X.local = {
    mapa: "Hong Kong",
    coordCentro: [22.2819, 114.1583],
    limitesMapa: [[22.15, 113.82], [22.56, 114.45]],
    zonasBase: [22, 113],
    fuera: "Fuera de Hong Kong",
    pasaporte: "Pasaporte de Hong Kong",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: templos, museos, senderos, mercados…",
    trasnoche: "Trasnoche en Hong Kong",
    interesNoche: "🌃 Bares, música en vivo y puestos callejeros",
    metro: "Metro (MTR)",
    sinEstacion: "Sin estación de metro cerca: mejor en colectivo, minibús o taxi",
    buscarEj: "¿Qué buscás? Templos, dim sum, miradores, mercados…",
    rutaEj: "Ej.: Central, Tsim Sha Tsui, Mong Kok…",
    rutaEj2: "Ej.: Lantau, Stanley, Sai Kung…",
    aerolineasEj: "Ej.: Cathay Pacific, Qatar, Emirates…",
    atajos: [["Templos", { q: "templo" }], ["Mercados", { q: "mercado" }]],
    moneda: { codigo: "HKD", nombre: "Dólar de Hong Kong", plural: "dólares de Hong Kong", aria: "Monto en dólares de Hong Kong", formato: "en-HK" },
    centro: { q: "Central, Hong Kong", label: "Hasta el centro (Central)" },
    aeropuertos: [
      { label: "Desde el aeropuerto de Hong Kong (HKG)", q: "Hong Kong International Airport" }
    ],
    uber: true,
    traslados: [
      ["✈️", "Aeropuerto de Hong Kong (HKG)", "https://www.hongkongairport.com/", "Sitio oficial del aeropuerto"],
      ["🚆", "MTR y Airport Express", "https://www.mtr.com.hk/", "Sitio oficial del metro"]
    ],
    aeropuertoTips: ["El tren Airport Express es la forma más rápida y cómoda de llegar al centro.",
      "Si tomás taxi, hacé la fila oficial: hay un color de taxi para cada zona.",
      "Los túneles y peajes se suman al precio del taxi."],
    chips: [
      ["📱", "csl", "https://www.hkcsl.com/", "Una de las compañías de celular"],
      ["📱", "3 Hong Kong", "https://www.three.com.hk/", "Otra de las compañías de celular"]
    ],
    chipsBuscar: "tourist SIM card Hong Kong",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir.",
      "También hay chips prepago para turistas en el aeropuerto y en tiendas de conveniencia.",
      "Hay wifi en muchos cafés, hoteles y centros comerciales."],
    plataTips: ["La tarjeta Octopus sirve para viajar y comprar cosas chicas.",
      "En puestos y comedores chicos conviene tener efectivo.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dólares de Hong Kong."],
    transporte: {
      t: "Prepará el transporte", s: "Metro, tranvía, ferris, taxis y apps",
      acts: [
        ["🚇", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["La tarjeta Octopus sirve en casi todo el transporte público.",
        "En hora pico el metro va muy lleno.",
        "Mirá siempre la web oficial: los horarios y las tarifas cambian."]
    },
    moverseSub: "Metro, tranvía, ferris y taxis",
    autos: {
      intro: "Casi nunca conviene: se maneja por la izquierda, estacionar es escaso y caro, y el transporte público llega a casi todos lados.",
      acts: [
        ["🚗", "Avis Hong Kong", "https://www.avis.com.hk/", "Web oficial para alquilar"],
        ["🚗", "Hertz Hong Kong", "https://www.hertz.com/p/car-rental-locations/hong-kong", "Web oficial para alquilar"],
        ["🚗", "Europcar Hong Kong", "https://www.europcar.com/en-hk", "Web oficial para alquilar"]
      ],
      tips: ["En Hong Kong se maneja por la izquierda.", "Preguntá en la agencia qué licencia aceptan para tu país.",
        "Los túneles se pagan aparte."]
    },
    /* Apps: número del App Store (búsqueda de iTunes, tienda de Hong Kong) y paquete de Google Play. */
    apps: [
      ["🚕", "Para moverse", [
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["MTR Mobile", "La app oficial del metro: recorridos y horarios.", 369295276, "com.mtr.mtrmobile"],
        ["Citymapper", "Cómo llegar en metro, colectivo o a pie, paso a paso.", 469463298, "com.citymapper.app.release"],
        ["Google Maps", "Recorridos en metro, colectivo y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para comer", [
        ["foodpanda", "Comida y compras a domicilio.", 758103884, "com.global.foodpanda.android"],
        ["Keeta", "Pedidos de comida para entregar o retirar.", 1662451643, "com.sankuai.sailor.afooddelivery"],
        ["OpenRice", "Buscador de restaurantes con opiniones.", 310663323, "com.openrice.android"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"],
        ["Pleco", "Diccionario de chino: traduce carteles con la cámara.", 341922306, "com.pleco.chinesesystem"]
      ]]
    ],
    avisosLinks: [
      ["📰", "Noticias de hoy", "Cortes, marchas y tormentas en las noticias del día.", "https://news.google.com/search?q=Hong%20Kong%20typhoon%20OR%20MTR%20OR%20closure%20when%3A1d&hl=en-HK&gl=HK&ceid=HK%3Aen"],
      ["🌀", "Observatorio de Hong Kong", "Avisos oficiales de tifón y lluvia.", "https://www.hko.gov.hk/"]
    ],
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Discover Hong Kong: web oficial de turismo", "https://www.discoverhongkong.com/"]
    ],
    aerolineas: [
      ["Cathay Pacific", "https://www.cathaypacific.com/"],
      ["HK Express", "https://www.hkexpress.com/"],
      ["Hong Kong Airlines", "https://www.hongkongairlines.com/"],
      ["Greater Bay Airlines", "https://www.greaterbay-airlines.com/"],
      ["Qatar Airways", "https://www.qatarairways.com/"],
      ["Emirates", "https://www.emirates.com/"],
      ["Air France", "https://www.airfrance.com/"],
      ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
      ["LATAM", "https://www.latamairlines.com/"],
      ["Iberia", "https://www.iberia.com/"],
      ["American Airlines", "https://www.aa.com/"]
    ],
    vueloAeropuertos: "Hong Kong tiene un aeropuerto internacional (HKG), en la isla de Lantau.",
    /* Frases en cantonés (Wikivoyage: Cantonese phrasebook, leído el 3/12/2026). */
    idioma: "zh-HK",
    frases: [
      ["你好 (néih hóu)", "Hola"],
      ["早晨 (jóusàhn)", "Buen día"],
      ["唔該 (m̀h'gōi)", "Gracias por un favor, o por favor"],
      ["多謝 (dōjeh)", "Gracias por un regalo"],
      ["唔好意思 (m̀h'hóu yisi)", "Perdón, para llamar la atención"],
      ["再見 (joigin)", "Adiós"],
      ["幾多錢呀？(géidō chín a)", "¿Cuánto cuesta?"],
      ["唔該, 埋單 (m̀h'gōi, màaihdāan)", "La cuenta, por favor"],
      ["好食 (hóu sihk)", "Rico (comida)"],
      ["我唔要 (ngóh m̀h yiu)", "No lo quiero"],
      ["救命呀！(gau mehng ā)", "¡Auxilio!"],
      ["唔該幫我叫醫生 (m̀h'gōi bōng ngóh giu yīsāng)", "Por favor, llame a un médico"]
    ],
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "💳 Cómo usar la tarjeta Octopus", "🛂 Entrada: qué necesitás según tu pasaporte",
      "🌀 Tifones y lluvias fuertes", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
