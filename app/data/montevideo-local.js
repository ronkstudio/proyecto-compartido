/* Lo que es propio de Montevideo y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #324).
   Mismo formato que data/lima-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/montevideo.txt).
   Datos de transporte leídos en Wikivoyage el 4/12/2026. Detalle en docs/fuentes-montevideo.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.montevideo;
  if (!X) return;
  X.local = {
    mapa: "Montevideo",
    coordCentro: [-34.9061, -56.1913],
    limitesMapa: [[-34.96, -56.30], [-34.80, -55.98]],
    zonasBase: [-35, -56],
    fuera: "Fuera de Montevideo",
    pasaporte: "Pasaporte de Montevideo",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: museos, parques, mercados, parrillas, barrios…",
    trasnoche: "Trasnoche en Montevideo",
    interesNoche: "🌃 Tango, candombe, bares y boliches",
    metro: "Ómnibus",
    sinEstacion: "Moverse en ómnibus, taxi o auto por app",
    buscarEj: "¿Qué buscás? Museos, rambla, parrilla, ferias…",
    rutaEj: "Ej.: Ciudad Vieja, Parque Rodó, Pocitos…",
    rutaEj2: "Ej.: Pocitos, Punta Carretas, Carrasco…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, LATAM, Paranair…",
    atajos: [["Museos", { q: "museo" }], ["Parrillas", { q: "parrilla" }]],
    moneda: { codigo: "UYU", nombre: "Peso uruguayo", plural: "pesos uruguayos", aria: "Monto en pesos uruguayos", formato: "es-UY" },
    centro: { q: "Plaza Independencia", label: "Hasta el centro (Plaza Independencia)" },
    aeropuertos: [
      { label: "Desde el aeropuerto de Montevideo (MVD)", q: "Aeropuerto Internacional de Carrasco" }
    ],
    uber: true,
    traslados: [
      ["🚌", "Terminal Tres Cruces", "https://www.trescruces.com.uy/", "Buses de larga distancia"],
      ["⛴️", "Buquebús", "https://www.buquebus.com/", "Barcos desde y hacia Buenos Aires"]
    ],
    aeropuertoTips: ["Tomá el taxi o traslado en los mostradores de la terminal: no aceptes a quien te ofrece viaje al pasar.",
      "El ómnibus es la forma más económica de llegar a la ciudad.",
      "Cambiá poca plata en el aeropuerto: en el centro rinde más."],
    chips: [
      ["📱", "Antel", "https://www.antel.com.uy/", "La empresa estatal de telefonía"],
      ["📱", "Movistar", "https://www.movistar.com.uy/", "Otra de las compañías de celular"],
      ["📱", "Claro", "https://www.claro.com.uy/", "Otra opción para chip prepago"]
    ],
    chipsBuscar: "chip prepago Antel Montevideo",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "También podés comprar un chip prepago en locales de las compañías: llevá el documento.",
      "Hay wifi en el aeropuerto, la terminal Tres Cruces, muchos cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en casi todos lados; en las ferias conviene tener efectivo.",
      "Si pagás con una tarjeta del exterior en restaurantes, preguntá si hay descuento de impuestos.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en pesos uruguayos."],
    transporte: {
      t: "Prepará el transporte", s: "Ómnibus, aeropuerto, barco y apps",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"],
        ["🌐", "Cutcsa", "https://www.cutcsa.com.uy/", "Web de la principal empresa de ómnibus"]
      ],
      tips: ["La tarjeta STM abarata el viaje.",
        "No hay metro: se viaja en ómnibus, taxi o app.",
        "Mirá siempre la web oficial: los recorridos y las tarifas cambian."]
    },
    moverseSub: "Ómnibus, aeropuerto, barco y taxis",
    autos: {
      intro: "En la ciudad no hace falta auto; sirve para recorrer la costa y las bodegas.",
      acts: [
        ["🚗", "Avis Uruguay", "https://www.avis.com.uy/", "Web oficial para alquilar"],
        ["🚗", "Hertz Uruguay", "https://www.hertz.com.uy/", "Web oficial para alquilar"],
        ["🚗", "Europcar Uruguay", "https://www.europcar.com.uy/", "Web oficial para alquilar"]
      ],
      tips: ["En Uruguay se maneja por la derecha.", "No dejes cosas a la vista dentro del auto estacionado.",
        "No se puede manejar con nada de alcohol en sangre."]
    },
    apps: [
      ["🚕", "Para moverse", [
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["Cabify", "Autos con chofer y taxis, con el precio cerrado antes de pedir.", 476087442, "com.cabify.rider"],
        ["Moovit", "Recorridos en ómnibus, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Recorridos en ómnibus y a pie.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para pedir comida", [
        ["PedidosYa", "Comida y compras a domicilio.", 490099807, "com.pedidosya"]
      ]],
      ["💬", "Para comunicarse", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]]
    ],
    avisosLinks: [
      ["📰", "Noticias de hoy", "Cortes, marchas y paros en las noticias del día.", "https://news.google.com/search?q=Montevideo%20paro%20OR%20marcha%20OR%20corte%20when%3A1d&hl=es-419&gl=UY&ceid=UY%3Aes-419"]
    ],
    hoyNota: "⭐ Destacados de la semana. Para más planes, mirá las agendas oficiales: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Descubrí Montevideo", "https://descubrimontevideo.uy/"],
      ["🏛️", "Intendencia de Montevideo", "https://montevideo.gub.uy/"]
    ],
    aerolineas: [
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/"],
    ["LATAM", "https://www.latamairlines.com/"],
    ["Paranair", "https://www.paranair.com/"],
    ["GOL", "https://www.voegol.com.br/"],
    ["Azul", "https://www.voeazul.com.br/"],
    ["JetSMART", "https://jetsmart.com/"],
    ["Sky", "https://www.skyairline.com/"],
    ["Copa Airlines", "https://www.copaair.com/"],
    ["Iberia", "https://www.iberia.com/"],
    ["Air Europa", "https://www.aireuropa.com/"],
    ["American Airlines", "https://www.aa.com/"]
    ],
    vueloAeropuertos: "Montevideo tiene un aeropuerto principal, el de Carrasco (MVD), en Canelones, al este de la ciudad.",
    idioma: "es",
    frases: [
    ["Ta", "Está bien, de acuerdo"],
    ["Bo", "Che, para llamar la atención de alguien"],
    ["Championes", "Zapatillas deportivas"],
    ["El ómnibus", "El colectivo o bus"],
    ["La vereda", "La acera"],
    ["Un medio y medio", "Mezcla de vino blanco y espumante"],
    ["Los bizcochos", "Facturas saladas y dulces para el mate"],
    ["La rambla", "La costanera de la ciudad"],
       ["¿Me trae la cuenta, por favor?", "Para pedir la cuenta"],
    ["Necesito un médico.", "En una urgencia"]
    ],
    aviso: ["🛬 Cómo llegar desde el aeropuerto a tu alojamiento", "🚌 Cómo pagar el ómnibus", "🛂 Entrada: qué necesitás según tu pasaporte",
      "☀️ Las estaciones van al revés que en el hemisferio norte", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
