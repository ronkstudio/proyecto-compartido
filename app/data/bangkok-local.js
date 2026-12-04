/* Lo que es propio de Bangkok y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #258).
   Mismo formato que data/pekin-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/bangkok.txt).
   Todas las direcciones web se abrieron el 1/12/2026 (las que bloquean a los programas, en el navegador). Detalle en docs/fuentes-bangkok.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.bangkok;
  if (!X) return;
  X.local = {
    mapa: "Bangkok",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [13.7466, 100.5393],            // centro del mapa y del clima (Siam)
    limitesMapa: [[13.69, 100.47], [13.80, 100.60]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [13, 100],                        // grados enteros para data/bangkok-zones.js
    fuera: "Fuera de Bangkok",
    pasaporte: "Pasaporte de Bangkok",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: templos, comida callejera, barcos, mercados, muay thai…",
    trasnoche: "Trasnoche en Bangkok",
    interesNoche: "🌃 Terrazas y mercados nocturnos",
    metro: "Tren aéreo y metro",                 // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de tren cerca: mejor en barco, taxi o con Grab",
    buscarEj: "¿Qué buscás? Templos, pad thai, mercados, río…",
    rutaEj: "Ej.: Gran Palacio, Wat Pho, Wat Arun…",
    rutaEj2: "Ej.: Siam, Silom, Sukhumvit…",
    aerolineasEj: "Ej.: Thai Airways, Emirates, Qatar…",
    atajos: [["Comida callejera", { q: "al paso" }], ["Templos", { q: "templo" }]],
    moneda: { codigo: "THB", nombre: "Baht", plural: "bahts", aria: "Monto en bahts", formato: "th-TH" },
    centro: { q: "Siam Station, Bangkok", label: "Hasta el centro (Siam)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto Suvarnabhumi", q: "Suvarnabhumi Airport" },
      { label: "Desde el aeropuerto Don Mueang", q: "Don Mueang International Airport" }
    ],
    uber: false,                                 // Uber no funciona en Tailandia: se usan Grab y Bolt
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Suvarnabhumi", "https://suvarnabhumi.airportthai.co.th/", "Sitio oficial del aeropuerto"],
      ["✈️", "Aeropuerto Don Mueang", "https://donmueang.airportthai.co.th/", "Sitio oficial del aeropuerto"],
      ["🚆", "Línea Roja (SRT)", "https://www.srtet.co.th/en/", "El tren de Don Mueang a Krung Thep Aphiwat"],
      ["🚕", "Grab", "https://www.grab.com/th/en/", "Autos y taxis por app"]
    ],
    aeropuertoTips: ["Desde Suvarnabhumi, el Airport Rail Link sale del subsuelo y te deja en Makkasan (metro) o Phaya Thai (tren aéreo).",
      "Desde Don Mueang, la Línea Roja Oscura sale de la pasarela frente a la terminal y va hasta Krung Thep Aphiwat, donde combinás con el metro.",
      "Tomá taxi solo en la fila oficial de la planta baja de llegadas y pedí que pongan el reloj.",
      "En la sala de llegadas hay puestos de las compañías de celular que venden chips para turistas con el pasaporte."],
    chips: [
      ["📱", "AIS", "https://www.ais.th/en/", "La compañía de celular más grande de Tailandia"],
      ["📱", "True", "https://www.true.th/en/", "La otra gran compañía, con chips para turistas"]
    ],
    chipsBuscar: "tourist SIM card Suvarnabhumi",
    internetTips: ["En los aeropuertos y en los 7-Eleven venden chips para turistas con datos: se compran con el pasaporte.",
      "Una eSIM de viaje comprada antes de salir te deja conectado apenas aterrizás.",
      "Casi todos los cafés, hoteles y shoppings tienen wifi gratis."],
    plataTips: ["Llevá algo de efectivo en billetes chicos: los puestos, los barcos y los tuk-tuks no aceptan tarjeta.",
      "Los cajeros cobran un cargo fijo por cada extracción con tarjeta del exterior: conviene sacar pocas veces y más plata cada vez.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en bahts."],
    transporte: {
      t: "Prepará el transporte", s: "Tren aéreo, metro, barcos y Grab",
      acts: [
        ["🚝", "Tren aéreo BTS", "https://www.bts.co.th/eng/", "Recorridos y boletos, en la web oficial"],
        ["🚇", "Metro MRT", "https://metro.bemplc.co.th/?lang=en", "Recorridos y cómo pagar, en la web oficial"],
        ["🚇", "Líneas de tren y metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["En el metro MRT pasás el molinete apoyando tu tarjeta de crédito sin contacto.",
        "En el tren aéreo BTS se paga con boleto o con la tarjeta Rabbit, en efectivo.",
        "Para ir a los templos del río, el barco es más rápido que el auto."]
    },
    moverseSub: "Tren aéreo, metro, barcos, aeropuertos y Grab",
    /* Alquiler de auto: no conviene en la ciudad. Webs revisadas el 1/12/2026. */
    autos: {
      intro: "No conviene dentro de la ciudad: el tránsito es lentísimo y estacionar es difícil. Para salir de Bangkok, mejor tren, una excursión o un auto con chofer.",
      acts: [
        ["🚗", "Avis Tailandia", "https://www.avisthailand.com/", "Alquiler de autos"],
        ["🚗", "Hertz Tailandia", "https://www.hertzthailand.com/", "Alquiler de autos"]
      ],
      tips: ["Para manejar hace falta el Permiso Internacional de Conducir, además de tu licencia.",
"En Tailandia se maneja por la izquierda.",
"Las motos aparecen por todos lados: manejá con mucho cuidado y nunca alquiles una moto sin licencia."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 1/12/2026. */
    apps: [
      ["🚕", "Para moverse", [
        ["Grab", "Autos, taxis, motos y comida a domicilio, en inglés y con tarjeta del exterior.", 647268330, "com.grabtaxi.passenger"],
        ["Bolt", "Otra app para pedir autos y tuk-tuks, a veces más barata.", 675033630, "ee.mtakso.client"],
        ["Google Maps", "Recorridos en tren aéreo, metro y barco.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["💬", "Para comunicarte", [
        ["LINE", "La app de mensajes que usan todos en Tailandia, incluidos hoteles y restaurantes.", 443904275, "jp.naver.line.android"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]],
      ["🛟", "Para estar tranquilo", [
        ["IQAir AirVisual", "La calidad del aire, para saber si conviene usar barbijo.", 1048912974, "com.airvisual"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 1/12/2026. */
    avisosLinks: [
      ["🏙️", "Autoridad de Turismo de Tailandia: noticias", "Cambios en las atracciones y en el transporte.", "https://www.tatnews.org/"],
      ["📰", "Noticias de hoy", "Cortes, inundaciones y cierres en las noticias del día.", "https://news.google.com/search?q=Bangkok%20BTS%20OR%20MRT%20OR%20flood%20OR%20closure%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: Bangkok no tiene una agenda oficial abierta que se pueda leer de forma automática.
       Van la agenda fija de data/bangkok-hoy.js y agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá la agenda de la Autoridad de Turismo de Tailandia: confirmá antes de ir.",
    agendas: [
      ["🎭", "Turismo de Tailandia: eventos (web oficial)", "https://www.tourismthailand.org/Events-and-Festivals"],
      ["🎨", "Centro de Arte y Cultura de Bangkok: muestras", "https://www.bacc.or.th/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Thai Airways", "https://www.thaiairways.com/en/manage/check-in.page"],
    ["Emirates", "https://www.emirates.com/english/manage-booking/online-check-in/"],
    ["Qatar Airways", "https://cki.qatarairways.com/cki/dashboard"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["Etihad", "https://www.etihad.com/en/manage/check-in"],
    ["Singapore Airlines", "https://www.singaporeair.com/en_UK/us/travel-info/check-in/"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["AirAsia", "https://www.airasia.com/check-in/en/gb"]
    ],
    vueloAeropuertos: "Bangkok tiene dos aeropuertos: Suvarnabhumi (BKK), al este, para la mayoría de los vuelos internacionales, y Don Mueang (DMK), al norte, para las aerolíneas de bajo costo. Fijate a cuál llega tu vuelo: cambia cómo vas al hotel.",
    /* Frases útiles en tailandés: la frase va como se lee y en tailandés, y abajo se explica.
       Los hombres terminan las frases con "khrap" y las mujeres con "kha", por cortesía. */
    idioma: "th",
    frases: [
    ["Sawasdee khrap / kha · สวัสดีครับ / ค่ะ", "Hola (y chau)"],
    ["Khop khun khrap / kha · ขอบคุณครับ / ค่ะ", "Gracias"],
    ["Kho thot · ขอโทษ", "Perdón, disculpe"],
    ["Phut phasa angkrit dai mai? · พูดภาษาอังกฤษได้ไหม", "¿Habla inglés?"],
    ["Ao an ni · เอาอันนี้", "Quiero esto (señalando)"],
    ["Tao rai? · เท่าไร", "¿Cuánto cuesta?"],
    ["Phaeng pai · แพงไป", "Es muy caro"],
    ["Check bin · เช็คบิล", "La cuenta, por favor"],
    ["… yu thi nai? · …อยู่ที่ไหน", "¿Dónde queda…?"],
    ["Hong nam yu thi nai? · ห้องน้ำอยู่ที่ไหน", "¿Dónde está el baño?"],
    ["Mai phet · ไม่เผ็ด", "Sin picante, por favor"],
    ["Mai khao jai · ไม่เข้าใจ", "No entiendo"],
    ["Mai pen rai · ไม่เป็นไร", "No pasa nada"],
    ["Chuay duay! · ช่วยด้วย", "¡Ayuda!"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde Suvarnabhumi o Don Mueang a tu alojamiento", "💳 Cómo pagar el tren aéreo, el metro y los barcos", "🛂 La tarjeta de llegada digital y cuántos días podés quedarte sin visa",
      "🎭 Las estafas más comunes y cómo evitarlas", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
