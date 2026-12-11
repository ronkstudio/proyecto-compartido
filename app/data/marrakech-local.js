/* Lo que es propio de Marrakech y la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y el aviso de bienvenida (tarjeta #412).
   Mismo formato que data/cartagena-local.js. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/marrakech.txt).
   Detalle de fuentes en docs/fuentes-marrakech.md. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.marrakech;
  if (!X) return;
  X.local = {
    mapa: "Marrakech",                              // se agrega a las búsquedas de Google Maps
    coordCentro: [31.6258, -7.9892],             // centro del mapa y del clima (plaza Yamaa el Fna)
    limitesMapa: [[31.59, -8.05], [31.68, -7.93]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [31, -8],                         // grados enteros para data/marrakech-zones.js
    fuera: "Fuera de Marrakech",
    regionales: ["Fuera de Marrakech"],
    pasaporte: "Pasaporte de Marrakech",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: palacios, zocos, jardines, hammams, desierto…",
    trasnoche: "Trasnoche en Marrakech",
    interesNoche: "🌙 Terrazas y noche",
    metro: "Tren y buses de larga distancia",                          // igual al título del bloque de transporte donde van las líneas
    sinEstacion: "Sin parada de bus cerca: mejor a pie o en taxi petit",
    buscarEj: "¿Qué buscás? Palacios, tajín, hammam, jardines…",
    rutaEj: "Ej.: Plaza Yamaa el Fna, Jardín Majorelle, Palacio de la Bahía…",
    rutaEj2: "Ej.: Medina, Guéliz, Hivernage…",
    aerolineasEj: "Ej.: Royal Air Maroc, Ryanair, Air Arabia…",
    atajos: [["Gratis", { q: "gratis" }], ["Hammams", { q: "hammam" }]],
    moneda: { codigo: "MAD", nombre: "Dírham marroquí", plural: "dírhams marroquíes", aria: "Monto en dírhams marroquíes", formato: "fr-MA" },
    centro: { q: "Plaza Yamaa el Fna, Marrakech", label: "Hasta el centro (plaza Yamaa el Fna)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto Marrakech-Menara", q: "Aeropuerto Marrakech-Menara" }
    ],
    uber: false,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto Marrakech-Menara", "https://www.onda.ma/", "Sitio oficial de los aeropuertos de Marruecos"],
      ["🚆", "ONCF (trenes)", "https://www.oncf-voyages.ma/", "Sitio oficial de los trenes"]
    ],
    aeropuertoTips: ["Acordá el precio del taxi antes de subir: el taxi grande del aeropuerto cobra tarifa fija y suele ser más caro que uno chico de la calle.",
      "El bus expreso del aeropuerto llega al centro y es la opción más económica.",
      "Pedile a tu riad u hotel que te mande a buscar: en la medina los autos no llegan hasta la puerta y alguien te acompaña con las valijas."],
    chips: [
      ["📱", "Maroc Telecom", "https://www.iam.ma/", "Chip prepago"],
      ["📱", "Orange Maroc", "https://www.orange.ma/", "Chip prepago"],
      ["📱", "inwi", "https://www.inwi.ma/", "Chip prepago"]
    ],
    chipsBuscar: "tienda Maroc Telecom Orange inwi",
    internetTips: ["Si tu celular acepta eSIM, podés activarla antes de viajar: es lo más cómodo.",
      "Para comprar un chip te piden el pasaporte. Se compran en las tiendas de las compañías.",
      "Muchos cafés, riads y hoteles tienen Wi-Fi gratis."],
    plataTips: ["El dírham es una moneda cerrada: se cambia o se saca en cajeros dentro del país.",
      "En zocos, taxis y puestos se paga en efectivo: llevá billetes chicos.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en dírhams."],
    transporte: {
      t: "Prepará el transporte", s: "Taxis, buses y calesas",
      acts: [
        ["🚌", "Cómo moverte", "#/info/moverse", "Recorridos y consejos"]
      ],
      tips: ["Los taxis chicos tienen taxímetro, pero muchos conductores no lo usan: pedí que lo prendan o acordá el precio antes de subir.",
        "La medina se recorre caminando."]
    },
    moverseSub: "Taxis, buses, calesas y a pie",
    autos: {
      intro: "Dentro de la medina no conviene alquilar auto: las calles son angostas y casi no se puede estacionar. Sirve para ir al Atlas o a la costa.",
      acts: [
        ["🚗", "Hertz", "https://www.hertz.com/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.com/", "Web oficial para alquilar"],
        ["🚗", "Europcar", "https://www.europcar.com/", "Web oficial para alquilar"],
        ["🚗", "Budget", "https://www.budget.com/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
        "Llevá también el Permiso Internacional de Conducir.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato.",
        "En las rutas de montaña manejá despacio: hay curvas cerradas y animales."]
    },
    apps: [
      ["🚌", "Para moverse", [        ["Moovit", "Qué bus tomar, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Google Maps", "Mapas y recorridos en transporte, a pie y en bici.", 585027354, "com.google.android.apps.maps"],
        ["MAPS.ME", "Mapas que funcionan sin internet: útiles en los callejones de la medina.", 510623322, "com.mapswithme.maps.pro"],
        ["inDrive", "Pedís un auto y proponés el precio del viaje.", 780125801, "sinet.startup.inDriver"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "Se usa para reservas, consultas y avisos con riads y guías.", 310633997, "com.whatsapp"],
        ["Google Translate", "Traduce del árabe y el francés, con cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    avisosLinks: [
      ["📰", "Noticias de hoy", "Cortes, marchas y clima en las noticias del día.", "https://news.google.com/search?q=Marrakech%20when%3A1d&hl=es-419&gl=AR&ceid=AR%3Aes-419"]
    ],
    hoyNota: "⭐ Destacados de la semana. Confirmá en la página de cada lugar antes de ir.",
    agendas: [
      ["🎭", "Turismo de Marruecos (web oficial)", "https://www.visitmorocco.com/es"]
    ],
    aerolineas: [
      ["Royal Air Maroc", "https://www.royalairmaroc.com/"],
      ["Ryanair", "https://www.ryanair.com/es/es/trip/manage"],
      ["Air Arabia", "https://www.airarabia.com/"],
      ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
      ["Air France", "https://wwws.airfrance.fr/check-in"],
      ["KLM", "https://www.klm.com/check-in"],
      ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
      ["Turkish Airlines", "https://www.turkishairlines.com/en-int/flights/manage-booking/"],
      ["Vueling", "https://www.vueling.com/"],
      ["easyJet", "https://www.easyjet.com/es/"]
    ],
    vueloAeropuertos: "Marrakech tiene un aeropuerto, Marrakech-Menara (RAK), a pocos kilómetros del centro. Desde Sudamérica suele haber escala en Madrid, Lisboa, París o Casablanca.",
    idioma: "ar",
    frases: [
      ["Salam aleikum", "Hola (la respuesta es \"Aleikum salam\")"],
      ["Shukran", "Gracias"],
      ["La, shukran", "No, gracias: sirve para los vendedores"],
      ["Bismillah", "Se dice antes de comer"],
      ["Bshhal?", "¿Cuánto cuesta?"],
      ["Ghali bzaf", "Es muy caro"],
      ["Yalla", "Vamos, dale"],
      ["Mashi mushkil", "No hay problema"],
      ["Hanut", "La tienda chica o kiosco de barrio"],
      ["Bonjour", "Hola en francés: se entiende en toda la ciudad"],
      ["¿La cuenta, por favor?", "Para pedir la cuenta; en francés \"l'addition, s'il vous plaît\""],
      ["Necesito un médico.", "En una urgencia"]
    ],
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu riad", "🚕 Cómo moverte en taxi, bus y a pie", "🕵️ Cómo evitar a los falsos guías",
      "☀️ Cómo llevar el calor", "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };
})();
