/* Lo que es propio de Punta del Este y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #436).
   Mismo formato que data/montevideo-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/puntadeleste.txt).
   Datos de transporte leídos en Wikivoyage el 23/12/2026. Detalle en docs/fuentes-puntadeleste.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.puntadeleste;
  if (!X) return;
  X.local = {
    mapa: "Punta del Este",
    coordCentro: [-34.9631, -54.9439],
    limitesMapa: [[-35.05, -55.12], [-34.75, -54.55]],
    zonasBase: [-35, -55],
    fuera: "Fuera de Punta del Este",
    regionales: ["José Ignacio y la costa", "Punta Ballena y Maldonado"],
    pasaporte: "Pasaporte de Punta del Este",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: playas, museos, paseos en barco, pescados, faros…",
    trasnoche: "Trasnoche en Punta del Este",
    interesNoche: "🌃 Bares, boliches y casinos",
    metro: "Ómnibus de la ciudad",
    sinEstacion: "Lejos de las paradas: mejor en taxi o auto",
    buscarEj: "¿Qué buscás? Playas, pescado, museos, lobos marinos…",
    rutaEj: "Ej.: Península, Playa Brava, Casapueblo…",
    rutaEj2: "Ej.: Península, La Barra, José Ignacio…",
    aerolineasEj: "Ej.: Aerolíneas Argentinas, LATAM, Paranair…",
    atajos: [["Playas", { q: "playa" }], ["Pescados", { q: "pescado" }]],
    moneda: { codigo: "UYU", nombre: "Peso uruguayo", plural: "pesos uruguayos", aria: "Monto en pesos uruguayos", formato: "es-UY" },
    centro: { q: "Puerto de Punta del Este", label: "Hasta el puerto de Punta del Este" },
    aeropuertos: [
      { label: "Desde el aeropuerto de Punta del Este (PDP)", q: "Aeropuerto Internacional de Punta del Este Laguna del Sauce" },
      { label: "Desde el aeropuerto de Montevideo (MVD)", q: "Aeropuerto Internacional de Carrasco" }
    ],
    uber: true,
    traslados: [
      ["🚌", "Terminal de ómnibus de Punta del Este", "https://www.trescruces.com.uy/", "Horarios de los buses desde Montevideo"],
      ["✈️", "Aeropuerto de Punta del Este", "https://www.puntadeleste.aero/", "Web del aeropuerto"]
    ],
    aeropuertoTips: ["Fuera de temporada hay pocos vuelos al aeropuerto de Punta del Este: mirá también los de Montevideo.",
      "Desde Montevideo se sigue en ómnibus unas dos horas.",
      "Cuando comprás el pasaje de ómnibus, fijate que baje en Punta del Este y no solo en Maldonado."],
    chips: [
      ["📱", "Antel", "https://www.antel.com.uy/", "La empresa estatal de telefonía"],
      ["📱", "Movistar", "https://www.movistar.com.uy/", "Otra de las compañías de celular"],
      ["📱", "Claro", "https://www.claro.com.uy/", "Otra opción para chip prepago"]
    ],
    chipsBuscar: "chip prepago Antel Punta del Este",
    internetTips: ["Lo más fácil es una eSIM de viaje comprada antes de salir: te deja conectado apenas aterrizás.",
      "También podés comprar un chip prepago en locales de las compañías: llevá el documento.",
      "Hay wifi en muchos cafés y hoteles."],
    plataTips: ["Se paga con tarjeta en casi todos lados; en las ferias conviene tener efectivo.",
      "Si el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en pesos uruguayos.",
      "Los precios suben en enero: mirá las tarifas antes de reservar."],
    transporte: {
      t: "Prepará el transporte", s: "Ómnibus, aeropuerto, auto y apps",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"],
        ["🌐", "Tres Cruces", "https://www.trescruces.com.uy/", "Horarios de los buses desde Montevideo"]
      ],
      tips: ["La península se recorre a pie.",
        "Para La Barra y José Ignacio conviene tener auto o llamar un taxi.",
        "Mirá siempre la web de la empresa: los recorridos y las tarifas cambian."]
    },
    moverseSub: "Ómnibus, aeropuertos y auto",
    autos: {
      intro: "En la península no hace falta auto, pero sirve para ir a La Barra, José Ignacio y Punta Ballena.",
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
      ["📰", "Noticias de hoy", "Cortes, marchas y paros en las noticias del día.", "https://news.google.com/search?q=Punta%20del%20Este%20paro%20OR%20corte%20OR%20temporal%20when%3A1d&hl=es-419&gl=UY&ceid=UY%3Aes-419"]
    ],
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo: confirmá antes de ir.",
    agendas: [
      ["🗓️", "Turismo de Uruguay: Punta del Este", "https://turismo.gub.uy/index.php/lugares-para-ir/region-este/ciudades/punta-del-este"]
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
    vueloAeropuertos: "Punta del Este tiene su aeropuerto (PDP), a unos 20 kilómetros al oeste de la península, con pocos vuelos fuera de temporada. El aeropuerto de Montevideo (MVD) tiene más vuelos.",
    idioma: "es",
    frases: [
    ["Ta", "Está bien, de acuerdo"],
    ["Bo", "Che, para llamar la atención de alguien"],
    ["Championes", "Zapatillas deportivas"],
    ["El ómnibus", "El colectivo o bus"],
    ["La vereda", "La acera"],
    ["La rambla", "La costanera de la ciudad"],
    ["La parada", "Cada playa de Playa Brava tiene un número de parada"],
    ["¿Me trae la cuenta, por favor?", "Para pedir la cuenta"],
    ["¿Cuánto sale?", "Para preguntar el precio"],
    ["Necesito un médico.", "En una urgencia"]
    ],
    aviso: ["🛬 Cómo llegar desde el aeropuerto o la terminal a tu alojamiento", "🚌 Cómo moverte: ómnibus, a pie y auto",
      "☀️ Las estaciones van al revés que en el hemisferio norte", "🛂 Entrada: qué necesitás según tu pasaporte",
      "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
