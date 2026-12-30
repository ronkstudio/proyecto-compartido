/* Lo propio de Sevilla que la guía usa en Recién llegado, Tu vuelo, Práctica, Hoy y la bienvenida (tarjeta #475).
   Detalle en docs/fuentes-sevilla.md. Los textos van en castellano: los traduce i18n/traductor.js (lista i18n/fuentes/sevilla.txt). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.sevilla;
  if (!X) return;
  X.local = {
    mapa: "Sevilla",                             // se agrega a las búsquedas de Google Maps
    coordCentro: [37.3862, -5.9926],             // Catedral y Giralda
    limitesMapa: [[37.34, -6.04], [37.43, -5.93]],  // lo que se ve en el mapa al abrirlo
    zonasBase: [37, -6],                         // grados enteros para data/sevilla-zones.js
    regionales: ["Alrededores y excursiones"],   // barrios lejos del centro (para zz-revisar)
    fuera: "Fuera de Sevilla",
    pasaporte: "Pasaporte sevillano",
    pasaporteSub: "Marcá los lugares que conocés y ganá sellos: Alcázar, Giralda, tapas, flamenco, Triana…",
    trasnoche: "Trasnoche en Sevilla",
    interesNoche: "💃 Flamenco y bares",
    metro: "Buses, metro y tranvía",              // igual al título del bloque de transporte
    sinEstacion: "Sin parada cerca: mejor a pie o en bici",
    buscarEj: "¿Qué buscás? Tapas, flamenco, Alcázar, Triana…",
    rutaEj: "Ej.: Alcázar, Plaza de España, Triana…",
    rutaEj2: "Ej.: Catedral, Santa Justa, Triana…",
    aerolineasEj: "Ej.: Iberia, Vueling, Ryanair…",
    atajos: [["Tapas", { q: "tapas" }], ["Flamenco", { q: "flamenco" }]],
    moneda: { codigo: "EUR", nombre: "Euro", plural: "euros", aria: "Monto en euros", formato: "es-ES" },
    centro: { q: "Catedral de Sevilla", label: "Hasta el centro (Catedral)" },
    /* Recién llegado */
    aeropuertos: [
      { label: "Desde el aeropuerto de Sevilla (SVQ)", q: "Aeropuerto de Sevilla San Pablo" },
      { label: "Desde la estación de Santa Justa", q: "Estación de Santa Justa, Sevilla" }
    ],
    uber: true,
    traslados: [   // [ícono, nombre, web, aclaración]
      ["✈️", "Aeropuerto de Sevilla", "https://www.aena.es/es/sevilla.html", "Sitio oficial de Aena"],
      ["🚌", "Tussam: buses urbanos", "https://www.tussam.es/", "Sitio oficial de la empresa de buses de la ciudad"],
      ["🚆", "Renfe: trenes", "https://www.renfe.com/", "Sitio oficial de Renfe"]
    ],
    aeropuertoTips: ["El bus del aeropuerto (línea EA) te lleva al centro y pasa por la estación de Santa Justa: es lo más simple.",
      "Los taxis tienen tarifa regulada; también funcionan aplicaciones como Cabify, Uber y Bolt.",
      "Si llegás en tren de alta velocidad, bajás en Santa Justa: de ahí al centro hay buses o unos veinte minutos a pie.",
      "El casco antiguo tiene calles angostas: para el último tramo conviene ir a pie con la valija o pedir que te dejen en la plaza más cercana."],
    chips: [
      ["📱", "Movistar", "https://www.movistar.es/", "Chip prepago"],
      ["📱", "Vodafone", "https://www.vodafone.es/", "Chip prepago"],
      ["📱", "Orange", "https://www.orange.es/", "Chip prepago"],
      ["📱", "Digi", "https://www.digimobil.es/", "Chip prepago barato, se compra en locutorios y kioscos"]
    ],
    chipsBuscar: "tienda Movistar Vodafone Orange Digi",
    internetTips: ["En España, para activar un chip te piden el pasaporte.",
      "Si tu celular acepta eSIM, podés activarla antes de viajar.",
      "Muchos bares y museos tienen Wi-Fi gratis."],
    plataTips: ["Con tarjeta podés pagar casi todo, también sin contacto.",
      "Muchos cajeros cobran una comisión a las tarjetas del exterior: la pantalla te la avisa antes. Probá en otro banco si es alta.",
      "Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí pagar en euros.",
      "Algunos bares chicos prefieren efectivo para cuentas bajas: llevá algo de cambio."],
    transporte: {
      t: "Prepará el transporte", s: "Buses, metro, tranvía y bicis",
      acts: [
        ["🚌", "Tussam", "https://www.tussam.es/", "Sitio oficial de los buses urbanos"],
        ["🚲", "Sevici", "https://www.sevici.es/", "Sitio oficial de las bicicletas públicas"],
        ["🚇", "Cómo moverte", "#/info/moverse", "Buses, metro, tranvía, taxis y bicis"]
      ],
      tips: ["El centro histórico se recorre muy bien a pie y en bici: muchas calles son angostas o peatonales.",
        "El metro tiene una sola línea y no pasa por el casco antiguo: sirve para ir a Nervión o a Plaza de Cuba.",
        "En verano hace mucho calor al mediodía: dejá los paseos largos para la mañana temprano o el atardecer."]
    },
    moverseSub: "Buses, metro, tranvía, taxis y bicis",
    autos: {
      intro: "Para moverte por Sevilla no hace falta: el casco antiguo es angosto y casi no se estaciona. Sirve para salir de la ciudad, por ejemplo a Córdoba, a Ronda, a Doñana o a los pueblos blancos.",
      acts: [
        ["🚗", "Europcar", "https://www.europcar.es/es-es", "Web oficial para alquilar"],
        ["🚗", "Hertz", "https://www.hertz.es/", "Web oficial para alquilar"],
        ["🚗", "Avis", "https://www.avis.es/", "Web oficial para alquilar"],
        ["🚗", "Sixt", "https://www.sixt.es/", "Web oficial para alquilar"]
      ],
      tips: ["Para alquilar te piden licencia de conducir vigente, pasaporte y una tarjeta de crédito a nombre de quien maneja, para la garantía.",
        "Si tu licencia no es de la Unión Europea, llevá también el Permiso Internacional de Conducir: algunas agencias y la policía lo piden.",
        "Retirá el auto en el aeropuerto o en la estación de Santa Justa, fuera del casco antiguo, y dejalo en un estacionamiento cubierto.",
        "Antes de salir, revisá el auto y sacale fotos: si tiene algún golpe, que quede anotado en el contrato."]
    },
    /* Apps útiles: número del App Store y nombre en Google Play, los mismos que usan las otras ciudades. */
    apps: [
      ["🚇", "Para moverse", [
        ["Google Maps", "Mapas y recorridos en transporte y a pie.", 585027354, "com.google.android.apps.maps"],
        ["Moovit", "Recorridos en bus, metro y tren, con horarios en vivo.", 498477945, "com.tranzmate"],
        ["Cabify", "Autos con chofer y taxis, con el precio cerrado antes de pedir.", 476087442, "com.cabify.rider"],
        ["Uber", "Taxis y autos con chofer. Ves el precio antes de pedir.", 368677368, "com.ubercab"],
        ["Bolt", "Autos con chofer, con precio estimado.", 675033630, "ee.mtakso.client"],
        ["FREENOW", "Taxis y autos con chofer, con precio estimado.", 357852748, "taxi.android.client"]
      ]],
      ["🚆", "Para viajar fuera de Sevilla", [
        ["Renfe", "Trenes rápidos y regionales a toda España: horarios, boletos y demoras.", 1544224672, "com.renfeviajeros.ticket"],
        ["Iryo", "Trenes rápidos a Madrid, Córdoba, Málaga y otras ciudades.", 6444018990, "eu.iryo.app.b2c"],
        ["OUIGO España", "Trenes rápidos y baratos a las grandes ciudades de España.", 1540252023, "com.sncf.ouigo.espana"]
      ]],
      ["🍔", "Para comer", [
        ["TheFork", "Reservas en restaurantes, a veces con descuento.", 424850908, "com.lafourchette.lafourchette"],
        ["Glovo", "Comida y compras a domicilio.", 951812684, "com.glovo"],
        ["Just Eat", "Comida a domicilio.", 566347057, "com.justeat.app.es"],
        ["Uber Eats", "Comida a domicilio.", 1058959277, "com.ubercab.eats"]
      ]],
      ["💬", "Para comunicarte", [
        ["WhatsApp", "La más usada para escribir y llamar.", 310633997, "com.whatsapp"]
      ]],
      ["🗣️", "Para traducir", [
        ["Google Traductor", "Para hablar con quien no habla tu idioma: traduce lo que decís, textos y carteles con la cámara.", 414706506, "com.google.android.apps.translate"]
      ]]
    ],
    /* Paros y cortes: dónde fijarse antes de salir. */
    avisosLinks: [
      ["🚌", "Tussam: buses urbanos", "Desvíos de líneas por obras, procesiones y eventos.", "https://www.tussam.es/"],
      ["📰", "Noticias de hoy", "Paros (huelga) y cortes de calles en las noticias del día.", "https://news.google.com/search?q=Sevilla%20huelga%20OR%20manifestaci%C3%B3n%20when%3A1d&hl=es&gl=ES&ceid=ES%3Aes"]
    ],
    /* Hoy: no hay una agenda oficial abierta que se pueda leer de forma automática. */
    hoyNota: "⭐ Destacados de la semana. Para más planes, preguntá en la oficina de turismo: confirmá antes de ir.",
    agendas: [
      ["📰", "Turismo de Sevilla: agenda de la ciudad", "https://www.visitasevilla.es/"]
    ],
    /* Tu vuelo: pantallas de check-in (las mismas que se revisaron para las otras ciudades de España). */
    aerolineas: [
      ["Iberia", "https://www.iberia.com/es/autocheckin-online/"],
      ["Air Europa", "https://www.aireuropa.com/es/es/mytrips/checkin"],
      ["Vueling", "https://tickets.vueling.com/manage?event=checkin&culture=en-GB"],
      ["Ryanair", "https://www.ryanair.com/gb/en/lp/check-in"],
      ["Wizz Air", "https://www.wizzair.com/en-gb/help-centre/check-in-and-boarding"],
      ["Air France", "https://wwws.airfrance.fr/check-in"],
      ["Lufthansa", "https://www.lufthansa.com/de/en/online-check-in"],
      ["KLM", "https://www.klm.com/check-in"],
      ["British Airways", "https://www.britishairways.com/travel/olcilandingpageauthreq/public/en_gb"],
      ["TAP Air Portugal", "https://www.flytap.com/en-us/check-in-information"],
      ["Aerolíneas Argentinas", "https://www.aerolineas.com.ar/?activeTab=checkIn"],
      ["LATAM", "https://www.latamairlines.com/es/es/check-in"]
    ],
    vueloAeropuertos: "Sevilla tiene un solo aeropuerto (SVQ), a unos diez kilómetros del centro. Desde Argentina casi siempre se llega con escala en Madrid o en otra ciudad europea.",
    /* Frases: se habla castellano, con acento y palabras andaluzas. */
    idioma: "es",
    frases: [
      ["¡Hola, buenas!", "Saludo para entrar a cualquier bar o negocio"],
      ["¿Me cobras, por favor?", "Para pedir la cuenta en un bar o restaurante"],
      ["¿Puedo pagar con tarjeta?", "Antes de pedir, por si solo aceptan efectivo"],
      ["¿Cuánto cuesta?", "Para preguntar el precio"],
      ["Una caña, por favor.", "Para pedir una cerveza tirada chica"],
      ["Una tapa de jamón.", "Para pedir un plato chico para picar"],
      ["Una ración para compartir.", "Para pedir una porción más grande"],
      ["Pescaíto frito", "Pescado y mariscos fritos, típico de Andalucía"],
      ["Tinto de verano", "Vino tinto con gaseosa y hielo, muy común en verano"],
      ["¿Dónde están los servicios?", "Para encontrar el baño"],
      ["¿Por dónde se va a…?", "Para pedir indicaciones en la calle"],
      ["Necesito un médico.", "En una urgencia"]
    ],
    /* Aviso de bienvenida: qué hay en Info */
    aviso: ["🛬 Cómo salir del aeropuerto y llegar a tu alojamiento", "💳 Cómo pagar en euros",
      "☀️ El calor del verano y cómo organizar el día", "🚲 Moverte a pie, en bici y en bus",
      "🆘 Teléfonos de emergencia, para tocar y llamar"]
  };

})();
