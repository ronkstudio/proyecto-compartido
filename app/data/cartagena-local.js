/* Lo que es propio de Cartagena de Indias y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #409).
   Mismo formato que data/bogota-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/cartagena.txt).
   Detalle de fuentes en docs/fuentes-cartagena.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cartagena;
  if (!X) return;
  X.local = {
    mapa: "Cartagena",                              // se agrega a las búsquedas de Google Maps
    coordCentro: [10.4230, -75.5480],            // centro del mapa y del clima (ciudad amurallada)
    limitesMapa: [[10.38, -75.57], [10.45, -75.50]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [10, -75],                        // grados enteros para data/cartagena-zones.js
    fuera: "Fuera de Cartagena",
    regionales: ["Islas y Barú", "Fuera de Cartagena"],
    pasaporte: "Pasaporte de Cartagena",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: murallas, museos, playas, salsa, islas…",
    trasnoche: "Trasnoche en Cartagena",
    interesNoche: "💃 Salsa y noche",
    metro: "Transcaribe",                        // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin estación de Transcaribe cerca: mejor a pie, en taxi o en app",
    buscarEj: "¿Qué buscás? Murallas, ceviche, islas, salsa…",
    rutaEj: "Ej.: Castillo de San Felipe, Torre del Reloj, Getsemaní…",
    rutaEj2: "Ej.: San Diego, Bocagrande, Manga…",
    aerolineasEj: "Ej.: Avianca, LATAM, Copa…",
    atajos: [["Playas", { q: "playa" }], ["Gratis", { q: "gratis" }]],
    moneda: { codigo: "COP", nombre: "Peso colombiano", plural: "pesos colombianos", aria: "Monto en pesos colombianos", formato: "es-CO" },
    centro: { q: "Torre del Reloj, Cartagena", label: "Hasta el centro (Torre del Reloj)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto Rafael Núñez", q: "Aeropuerto Internacional Rafael Núñez" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Rafael Núñez", "https://www.sacsa.com.co/", "Sitio oficial del aeropuerto"],
      ["🚌", "Transcaribe", "https://www.transcaribe.gov.co/", "Sitio oficial de Transcaribe"]
    ],
    aeropuertoTips: ["Usá la fila oficial de taxis: te dan un papel impreso con el destino y la tarifa, que es la que tenés que pagar.",
      "También podés pedir un auto por app (Uber, Cabify o DiDi) desde la zona señalada.",
      "No aceptes viajes de gente que te ofrece auto en el hall de llegadas."],
    chips: [
      ["📱", "Claro", "https://www.claro.com.co/", "Chip prepago"],
      ["📱", "Movistar", "https://www.movistar.co/", "Chip prepago"],
      ["📱", "Tigo", "https://www.tigo.com.co/", "Chip prepago"]
    ],
    chipsBuscar: "tienda Claro Movistar Tigo",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "Para comprar un chip te piden el pasaporte. Se compran en las tiendas de las compañías y en los centros comerciales.",
      "Muchos cafés, restaurantes y centros comerciales tienen Wi-Fi gratis."],
    plataTips: ["Con tarjeta podés pagar en casi todos los restaurantes, hoteles y comercios.",
      "Llevá algo de efectivo para taxis, mercados y puestos chicos.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en pesos colombianos."],
    transporte: {
      t: "Prepará el transporte", s: "Taxis, apps y lanchas",
      acts: [
        ["🚌", "Transcaribe", "https://www.transcaribe.gov.co/", "Sitio oficial de Transcaribe"],
        ["🚌", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Los taxis no usan taxímetro: acordá el valor antes de subir.",
        "El centro histórico se recorre caminando."]
    },
    moverseSub: "Taxis, Transcaribe, lanchas y apps",
    /* Alquiler de auto: agencias con oficinas en la ciudad y en el aeropuerto. Webs revisadas el 18/11/2026. */
    autos: {
      intro: "Dentro de Cartagena no conviene alquilar auto: las calles son angostas y estacionar es difícil. Sirve para ir a la zona norte o a Barú.",
      acts: [
        ["🚗", "Localiza", "https://www.localiza.com/colombia/es-co", "Web oficial para alquilar"],
        ["🚗", "Budget", "https://www.budget.com.co/", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
"Como turista podés manejar con la licencia de tu país; llevá también el Permiso Internacional de Conducir por las dudas.",
"Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato.",
"No dejes nada a la vista cuando estaciones."]
    },
    /* Apps útiles. Número del App Store y nombre en Google Play revisados uno por uno el 18/11/2026. */
    apps: [
      ["🚌", "Para moverse", [
        ["Uber", "Autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["Cabify", "Autos con chofer, con el precio cerrado antes de pedir.", 476087442, "com.cabify.rider"],
        ["DiDi", "Autos con chofer y taxis, suele ser la más barata.", 1362398401, "com.didiglobal.passenger"],
        ["Moovit", "Qué colectivo tomar, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte, a pie y en bici.", 585027354, "com.google.android.apps.maps"]
      ]],
      ["🍔", "Para comer", [
        ["Rappi", "La app colombiana de comida, supermercado y farmacia a domicilio.", 984044296, "com.grability.rappi"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "En Colombia se usa para todo: reservas, consultas y pedidos.", 310633997, "com.whatsapp"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["🚌", "Transcaribe: el servicio hoy", "Cierres de estaciones y desvíos por obras, marchas o eventos.", "https://www.transcaribe.gov.co/"],
      ["📰", "Noticias de hoy", "Paros, lluvias fuertes y cortes en las noticias del día.", "https://news.google.com/search?q=Cartagena%20paro%20OR%20lluvias%20OR%20cierre%20when%3A1d&hl=es-419&gl=CO&ceid=CO%3Aes-419"]
    ],
    /* Hoy: Cartagena no tiene una agenda oficial abierta que se pueda leer sola. */
    hoyNota: "⭐ Destacados de la semana. Confirmá en la página de cada lugar antes de ir.",
    agendas: [
      ["🎭", "Turismo de Cartagena (web oficial)", "https://www.cartagenadeindias.travel/"]
    ],
    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para las otras ciudades). */
    aerolineas: [
    ["Avianca", "https://www.avianca.com/es/mi-reserva/servicios/check-in-online"],
    ["LATAM", "https://www.latamairlines.com/es/es/check-in"],
    ["Wingo", "https://www.wingo.com/"],
    ["Copa Airlines", "https://checkin.copaair.com/"],
    ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/?activeTab=checkIn"],
    ["GOL", "https://www.voegol.com.br/check-in"],
    ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
    ["Air Europa", "https://www.aireuropa.com/es/es/mytrips/checkin"],
    ["Air France", "https://wwws.airfrance.fr/check-in"],
    ["KLM", "https://www.klm.com/check-in"],
    ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
    ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
    ["United", "https://www.united.com/en/us/checkin"],
    ["Delta", "https://oci.delta.com/index.html"],
    ["American Airlines", "https://www.aa.com/check-in"]
    ],
    vueloAeropuertos: "Cartagena tiene un aeropuerto, Rafael Núñez (CTG), muy cerca del centro. Desde Sudamérica suele haber escala en Bogotá o Panamá.",
    /* Frases y palabras de Bogotá: se habla castellano, pero hay expresiones propias. La frase queda como se dice allá y abajo se explica. */
    idioma: "es",
    frases: [
    ["¿Me regala…?", "La forma amable de pedir algo en un negocio, aunque lo pagues"],
    ["¡Qué chévere!", "¡Qué bueno!"],
    ["Ajá", "Saludo y comodín de la costa: \"¿y entonces?\""],
    ["¡Eche!", "Expresión costeña de sorpresa o queja"],
    ["A la orden.", "Lo dicen los vendedores: \"¿en qué te puedo ayudar?\""],
    ["Tinto", "Un café negro chico, no vino tinto"],
    ["Tienda", "El kiosco o almacén de barrio"],
    ["Rumba", "Salida de noche, fiesta"],
    ["Un tris", "Un poquito"],
    ["¡Qué pena!", "Perdón, disculpá"],
    ["¿La cuenta, por favor?", "Para pedir la cuenta; te preguntan si querés sumar la propina"],
    ["Necesito un médico.", "En una urgencia"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "🚕 Cómo moverte en taxi, apps y lanchas", "🏖️ Cómo cuidarte en la playa y de noche",
      "☀️ Cómo llevar el calor", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
