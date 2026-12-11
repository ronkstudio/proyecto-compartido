/* Lo que es propio de Shanghái y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #399).
   Mismo formato que data/pekin-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/shanghai.txt).
   Fuentes en docs/fuentes-shanghai.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.shanghai;
  if (!X) return;
  X.local = {
    mapa: "Shanghai",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [31.2340, 121.4750],            // centro del mapa y del clima (la Plaza del Pueblo)
    limitesMapa: [[31.17, 121.41], [31.28, 121.54]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [31, 121],                        // grados enteros para data/pekin-zones.js
    fuera: "Fuera de Shanghái",
    pasaporte: "Pasaporte de Shanghái",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: el Bund, rascacielos, xiaolongbao, jardines y pueblos de agua…",
    trasnoche: "Trasnoche en Shanghái",
    interesNoche: "🍸 Terrazas, jazz y noche",
    metro: "Metro de Shanghái",                  // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de metro cerca: mejor en taxi o con DiDi",
    buscarEj: "¿Qué buscás? Xiaolongbao, el Bund, jardines, pueblos de agua…",
    rutaEj: "Ej.: El Bund, Jardín Yu, Torre de Shanghái…",
    rutaEj2: "Ej.: Lujiazui, Xintiandi, Jing'an…",
    aerolineasEj: "Ej.: China Eastern, Iberia, Air France…",
    atajos: [["Xiaolongbao", { q: "xiaolongbao" }], ["Pueblos de agua", { q: "canales" }]],
    moneda: { codigo: "CNY", nombre: "Yuan", plural: "yuanes", aria: "Monto en yuanes", formato: "zh-CN" },
    centro: { q: "People's Square, Shanghai", label: "Hasta el centro (Plaza del Pueblo)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Pudong", q: "Shanghai Pudong International Airport" },
      { label: "Desde el aeropuerto de Hongqiao", q: "Shanghai Hongqiao International Airport" }
    ],
    uber: false,                                 // Uber no funciona en China: se usa DiDi
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuertos de Shanghái", "https://www.shanghaiairport.com/", "Sitio oficial de los aeropuertos"],
      ["🚄", "Trenes de China (12306)", "https://www.12306.cn/en/index.html", "Pasajes de tren oficiales, con pasaporte"],
      ["🚕", "DiDi", "https://www.didiglobal.com/", "Autos y taxis por app"]
    ],
    aeropuertoTips: ["Desde Pudong, el tren Maglev llega a la estación Longyang Road, donde combinás con el metro.",
      "La línea 2 del metro une los aeropuertos de Pudong y Hongqiao con el centro.",
      "Con equipaje pesado, el taxi suele ser más cómodo: mostrá la dirección en chino.",
      "Tomá taxi solo en la fila oficial o pedilo con DiDi: no aceptes ofertas adentro del aeropuerto."],
    chips: [
      ["📱", "China Mobile", "https://www.10086.cn/", "La compañía de celular más grande de China"]
    ],
    chipsBuscar: "SIM card Shanghai airport",
    internetTips: ["Con un chip chino o el wifi del hotel no funcionan Google, WhatsApp ni Instagram.",
      "El roaming de tu compañía o una eSIM de viaje comprada antes de salir suelen seguir funcionando con todas tus apps.",
      "En los aeropuertos hay chips chinos para turistas: se compran con el pasaporte."],
    plataTips: ["Antes de viajar, instalá Alipay y WeChat y cargales tu tarjeta: en China casi todo se paga con el celular.",
      "Llevá algo de efectivo en billetes chicos, por si la app falla.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en yuanes."],
    transporte: {
      t: "Prepará el transporte", s: "Metro con la tarjeta del banco, DiDi y trenes",
      acts: [
        ["🚇", "Metro de Shanghái", "https://english.shanghai.gov.cn/", "La web oficial de la ciudad en inglés"],
        ["🚄", "Trenes de China (12306)", "https://www.12306.cn/en/index.html", "Pasajes de tren oficiales"],
        ["🚇", "Líneas del metro", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["En el metro se paga con Alipay, con la tarjeta de transporte o con boletos de las máquinas.",
        "Para taxis y bicis compartidas, usá DiDi o Alipay."]
    },
    moverseSub: "Metro, trenes bala, aeropuertos y DiDi",
    /* Alquiler de auto: con el permiso internacional no alcanza. Webs revisadas el 26/11/2026. */
    autos: {
      intro: "No conviene: en China el Permiso Internacional de Conducir no vale y hace falta un permiso chino. Para salir de la ciudad, mejor tren, una excursión o un auto con chofer.",
      acts: [
        ["🚗", "eHi", "https://www.1hai.cn/", "Alquiler de autos (en chino)"],
        ["🚗", "CAR Inc", "https://www.zuche.com/", "Alquiler de autos (en chino)"]
      ],
      tips: ["China no reconoce el Permiso Internacional de Conducir: para manejar hace falta un permiso temporal chino.",
"Se maneja por la derecha, pero el tránsito es intenso y las motos eléctricas aparecen por todos lados.",
"Para los pueblos de agua y otras excursiones, muchas agencias ofrecen auto con chofer por el día."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 26/11/2026. */
    apps: [
      ["💳", "Para pagar", [
        ["Alipay", "La app de pagos que se usa en todos lados. Acepta tarjetas del exterior y tiene DiDi, bicis y entradas adentro.", 333206289, "com.eg.android.AlipayGphone"],
        ["WeChat", "Mensajes y pagos: casi todos los chinos la usan.", 414478124, "com.tencent.mm"]
      ]],
      ["🚇", "Para moverse", [
        ["DiDi", "Para pedir autos y taxis, en inglés.", 554499054, "com.sdu.didi.psnger"],
        ["AMap", "Mapas y recorridos en transporte que funcionan bien en China.", 461703208, "com.autonavi.minimap"],
        ["Trip.com", "Pasajes de tren, hoteles y entradas, en inglés.", 681752345, "ctrip.english"]
      ]],
      ["🛟", "Para estar tranquilo", [
        ["IQAir AirVisual", "La calidad del aire, para saber si conviene usar barbijo.", 1048912974, "com.airvisual"]
      ]],
      ["🗣️", "Para traducir", [
        ["Pleco", "Diccionario de chino: traduce carteles con la cámara.", 341922306, "com.pleco.chinesesystem"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. Revisadas el 26/11/2026. */
    avisosLinks: [
      ["🏙️", "Gobierno de Shanghái: noticias", "Cambios en el transporte y en las atracciones.", "https://english.shanghai.gov.cn/"],
      ["📰", "Noticias de hoy", "Cortes, tormentas y cierres en las noticias del día.", "https://news.google.com/search?q=Shanghai%20metro%20OR%20closure%20OR%20typhoon%20when%3A1d&hl=en-US&gl=US&ceid=US%3Aen"]
    ],
    /* Hoy: Shanghái no tiene una agenda oficial abierta que se pueda leer de forma automática.
       Van la agenda fija de data/shanghai-hoy.js y agendas para buscar más planes. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá la web oficial de la ciudad: confirmá antes de ir.",
    agendas: [
      ["🎭", "Meet in Shanghai: eventos", "https://www.meet-in-shanghai.net/"]
    ],
    /* Tu vuelo: pantallas de check-in. */
    aerolineas: [
    ["Air China", "https://www.airchina.com.cn/en/"],
    ["China Eastern", "https://us.ceair.com/en/"],
    ["China Southern", "https://www.csair.com/en/"],
    ["Hainan Airlines", "https://www.hainanairlines.com/"],
    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["United", "https://www.united.com/en/us/checkin"]
    ],
    vueloAeropuertos: "Shanghái tiene dos aeropuertos: Pudong (PVG), el principal para vuelos internacionales, y Hongqiao (SHA), más cerca del centro. Fijate a cuál llega tu vuelo: cambia cómo vas al hotel.",
    /* Frases útiles en chino mandarín: la frase va en pinyin (como se lee) y en chino, y abajo se explica. */
    idioma: "zh",
    frases: [
    ["Nǐ hǎo · 你好", "Hola"],
    ["Xièxie · 谢谢", "Gracias"],
    ["Bù hǎo yìsi · 不好意思", "Perdón, disculpe"],
    ["Nǐ huì shuō Yīngyǔ ma? · 你会说英语吗？", "¿Habla inglés?"],
    ["Wǒ yào zhège · 我要这个", "Quiero esto (señalando)"],
    ["Duōshao qián? · 多少钱？", "¿Cuánto cuesta?"],
    ["Tài guì le · 太贵了", "Es muy caro"],
    ["Mǎidān · 买单", "La cuenta, por favor"],
    ["… zài nǎr? · …在哪儿？", "¿Dónde queda…?"],
    ["Xǐshǒujiān zài nǎr? · 洗手间在哪儿？", "¿Dónde está el baño?"],
    ["Bú yào là · 不要辣", "Sin picante, por favor"],
    ["Wǒ tīng bù dǒng · 我听不懂", "No entiendo"],
    ["Wǒ xūyào yīshēng · 我需要医生", "Necesito un médico"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo llegar desde los aeropuertos Pudong u Hongqiao a tu alojamiento", "💳 Cómo pagar con Alipay o WeChat en el metro y en la calle", "📵 Qué apps no funcionan en China y cómo prepararte",
      "🛂 Cuándo podés entrar sin visa", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
