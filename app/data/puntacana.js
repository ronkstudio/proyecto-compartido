/* Datos de la ciudad: Punta Cana (tarjeta #426).
   Tiene la estructura y la información de "Info". Los lugares están en data/puntacana-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-puntacana.md):
   Wikivoyage (Punta Cana, Bávaro y República Dominicana), OpenStreetMap, webs oficiales de cada lugar,
   y páginas consulares sobre los teléfonos de emergencia. Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.puntacana = {
  id: "puntacana",
  name: "Punta Cana",
  fullName: "Punta Cana",
  country: "República Dominicana",
  tz: "America/Santo_Domingo",
  currency: "DOP",
  tagline: "Playas del Caribe, resorts y excursiones",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏝️", color: "#1f8fd1", desc: "Playas, cenotes, miradores y lugares para conocer" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Pescado, langosta, cocina dominicana y del mundo" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Bares de playa, discotecas y música en vivo" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Catamaranes, snorkel, buggies y aventura" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Isla Saona, Altos de Chavón y Santo Domingo" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Resorts todo incluido, hoteles y hostels" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Plazas comerciales, súper y artesanías" },
    { id: "deporte", name: "Deportes", icon: "🏌️", color: "#0b7285", desc: "Golf, buceo, kitesurf y deportes de agua" },
    { id: "ocio", name: "Entretenimiento", icon: "🎡", color: "#e8590c", desc: "Parques, casinos y planes con chicos" }
  ],

  /* Los lugares están en data/puntacana-lugares.js. */
  places: [],

  barrios: [
    { name: "Bávaro", vibe: "La playa más larga y la movida", desc: "La franja de resorts de Bávaro, Cortecito y Arena Gorda, con la calle de bares y tiendas, las plazas comerciales y los clubes de playa.", stay: "La zona con más oferta de hoteles, restaurantes y vida de noche; los resorts están a lo largo de la playa." },
    { name: "Punta Cana y Cap Cana", vibe: "Aeropuerto, golf y marina", desc: "La punta este de la isla: el aeropuerto, Cabeza de Toro, las canchas de golf, la marina de Cap Cana y las playas más tranquilas.", stay: "Más tranquila y exclusiva, con hoteles grandes y campos de golf; conviene tener auto o traslado." },
    { name: "Uvero Alto y Macao", vibe: "Playas abiertas y menos gente", desc: "La costa norte de Bávaro, con playas amplias, resorts alejados y la playa de Macao, donde también van los dominicanos.", stay: "Para desconectar: hoteles grandes y aislados, lejos de los bares y las tiendas." },
    { name: "Fuera de Punta Cana", vibe: "Excursiones de un día", desc: "Isla Saona, Altos de Chavón, La Romana, Higüey y Santo Domingo, para un día completo o más.", stay: "Son otros lugares: ver Excursiones." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/puntacana-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Punta Cana en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Reserva Ecológica Ojos Indígenas" },
      { when: "Mediodía", ref: "Playa Blanca (Punta Cana)" },
      { when: "Tarde", ref: "Playa El Cortecito" },
      { when: "De noche", ref: "Coco Bongo Punta Cana" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Tres días de playa, isla y pueblos de la costa.", steps: [
      { when: "Día 1 · mañana", ref: "Reserva Ecológica Ojos Indígenas" },
      { when: "Día 1 · tarde", ref: "Playa Cabeza de Toro" },
      { when: "Día 1 · noche", ref: "Coco Bongo Punta Cana" },
      { when: "Día 2", ref: "Isla Saona" },
      { when: "Día 3 · mañana", ref: "Altos de Chavón" },
      { when: "Día 3 · tarde", ref: "Playa Macao" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Playa El Cortecito" },
      { when: "De noche", ref: "Jellyfish Restaurant" },
      { when: "De noche", ref: "Soles Beach Club" },
      { when: "Trasnoche", ref: "Coco Bongo Punta Cana" }
    ] },
    { id: "gratis", name: "Punta Cana gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Playa Macao" },
      { when: "Mediodía", ref: "Playa El Cortecito" },
      { when: "Tarde", ref: "Marina Cap Cana" },
      { when: "Atardecer", ref: "Playa Blanca (Punta Cana)" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Scape Park" },
      { when: "Mediodía", ref: "Playa Cabeza de Toro" },
      { when: "Tarde", ref: "Dolphin Island Park Bávaro" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Planes bajo techo.", steps: [
      { when: "Mañana", ref: "Cueva de las Maravillas" },
      { when: "Tarde", ref: "Caribbean Cinemas Bávaro" },
      { when: "De noche", ref: "Casino Bávaro" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto y terminales", color: "#1f8fd1", route: "Aeropuerto de Punta Cana y paradas de guagua en Bávaro", useful: "Aeropuerto Internacional de Punta Cana, Friusa" }
  ],
  transport: [
    /* Revisado el 22/12/2026 con Wikivoyage (Punta Cana y República Dominicana). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Punta Cana (PUJ)", d: "Es uno de los aeropuertos más movidos del Caribe, con techo de palma y diseño abierto. Está a pocos kilómetros de los resorts." },
      { t: "Con paquete", d: "Si viajás con un paquete, el traslado al hotel suele estar incluido: al salir de la aduana, el mostrador de tu agencia queda hacia la derecha." },
      { t: "Taxis", d: "Hay taxis en la puerta con tarifas fijas; conocen los resorts grandes, pero no siempre los hospedajes chicos. Acordá el destino y el precio antes de subir." },
      { t: "Tarjeta de turista", d: "El eTicket de ingreso es obligatorio para todos y se completa por internet antes de viajar; la tasa de turista suele venir incluida en el pasaje." }
    ] },
    { icon: "🚕", title: "Taxis, apps y motoconchos", items: [
      { t: "Taxi", d: "Tienen tarifas estándar y se paga al llegar. Aceptan dólares, pesos y euros. Los hoteles piden uno por vos." },
      { t: "Motoconcho", d: "Los taxis en moto son lo más barato y rápido para trayectos cortos, por ejemplo en Friusa. No dan casco: no los uses si tomaste alcohol." },
      { t: "Apps", d: "Pedir un auto por app desde un resort puede traer problemas con los taxistas de la puerta: usá un punto de encuentro algo alejado o pedí el traslado al hotel." }
    ] },
    { icon: "🚌", title: "Guaguas y buses", items: [
      { t: "Guagua", d: "Son los minibuses locales: baratos, llenos y con horarios irregulares. Dejan de circular al anochecer." },
      { t: "Hacia Santo Domingo", d: "La empresa Expreso Bávaro conecta Santo Domingo con Punta Cana en buses modernos, con baño y aire." }
    ] },
    { icon: "🚗", title: "Auto", items: [
      { t: "Alquiler", d: "Hay agencias grandes (Europcar, Budget, Avis) en la zona y muchos hoteles tienen mostrador propio. Tomá el seguro más completo." },
      { t: "Cuidado de noche", d: "Muchos autos y motos circulan sin luces y la gente cruza por calles oscuras: manejá despacio al anochecer." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Emergencias (policía, ambulancia, bomberos)" },
    { n: "809-222-2026", t: "Politur, la policía turística" },
    { n: "809-200-3500", t: "Politur, línea alternativa" },
    { n: "809-222-2123", t: "Politur, zonas sin cobertura del 911" }
  ],
  safety: [
    { icon: "📱", title: "Lo más común: robos al paso", tone: "warn", items: [
      "El problema más frecuente es el robo de celulares, cámaras y bolsos en la playa, en motos y en lugares concurridos.",
      "No muestres joyas, gadgets caros ni mucho dinero.",
      "Si te asaltan, no te resistas y después avisá a la policía turística (Politur)."
    ] },
    { icon: "🗺️", title: "Zonas y momentos para ir con atención", tone: "warn", items: [
      "De noche, las calles oscuras y sin veredas: volvé en taxi y no en moto.",
      "Los taxis que no son de tu hotel: acordá el precio antes de subir.",
      "Los resorts a veces asustan a los huéspedes para que no salgan: la zona turística es amable, pero con precaución."
    ] },
    { icon: "🌊", title: "En el mar y el sol", tone: "warn", items: [
      "El sol es muy fuerte: protector, sombrero y mucha agua; con el alcohol, la deshidratación es un riesgo real.",
      "No tomes agua de la canilla; en restaurantes y hoteles el hielo suele ser de agua purificada.",
      "En las playas abiertas del Atlántico hay corrientes: mirá las banderas y los carteles de cada resort.",
      "Usá repelente: hay dengue y chikungunya, que transmiten mosquitos de día."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la gran mayoría de las visitas transcurre sin problemas.",
      "Si te roban el pasaporte, hacé la denuncia y después andá a tu consulado, que está en Santo Domingo (en Info > Ayuda están en el mapa).",
      "No compres objetos hechos con caparazones, corales o animales secos: están prohibidos y te los quitan en la aduana.",
      "Contratá un seguro de viaje."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso dominicano (DOP). En la zona turística aceptan dólares y euros, pero conviene pagar en pesos." },
      { t: "Gastá los pesos", d: "Antes de irte gastá los pesos que te queden: afuera del país es casi imposible volver a cambiarlos." },
      { t: "Tarjetas", d: "Visa y Mastercard se aceptan en la mayoría de los comercios. Los cajeros de bancos grandes dan efectivo con tarjetas internacionales." },
      { t: "Impuestos y propina", d: "En los restaurantes se suma el impuesto y un 10 % de servicio a la cuenta; para buen servicio, se deja algo más. También se da propina en el resort." }
    ] },
    { icon: "🕘", title: "Horarios", items: [
      { t: "Comidas", d: "Los resorts tienen buffet y restaurantes a la carta con reserva. Afuera, la gente cena temprano en los restaurantes de playa." },
      { t: "Temporada", d: "La temporada alta va de diciembre a abril: todo está lleno y más caro. En verano y otoño hay precios más bajos." },
      { t: "Comercios", d: "Las plazas comerciales abren todos los días; los kioscos y súper chicos, hasta la noche." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Todo el año", d: "Es tropical, con unos 26 °C de promedio y llueve poco por el terreno plano." },
      { t: "Diciembre a marzo", d: "Las noches son más frescas, pero es la temporada alta: precios más altos y muchísima gente." },
      { t: "Abril a noviembre", d: "Más calor y humedad, con precios más bajos." },
      { t: "Huracanes", d: "La temporada de huracanes del Atlántico va de junio a noviembre: mirá los pronósticos y contratá un seguro." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "Antes de viajar revisá el tipo de enchufe y el voltaje de tu hotel: llevá un adaptador por las dudas." },
      { t: "Agua", d: "No tomes agua de la canilla: comprá agua mineral o usá la que da el hotel." },
      { t: "Internet", d: "Los hoteles tienen wifi en el lobby. Para tener datos, lo más simple es una eSIM o un chip local." },
      { t: "Idioma", d: "Se habla castellano, y en los resorts también inglés. El castellano dominicano es rápido y cantado." },
      { t: "Salud", d: "Hay clínicas con atención las 24 horas para urgencias; con seguro de viaje te cubren la atención privada." }
    ] },
    { icon: "🍹", title: "Costumbres", items: [
      { t: "Saludo", d: "Los dominicanos son cálidos y charlatanes: un saludo cordial abre cualquier puerta." },
      { t: "En la playa", d: "Los vendedores ambulantes insisten. Un 'no, gracias' firme y seguir caminando suele alcanzar." },
      { t: "Para probar", d: "Pescado y langosta a la parrilla, la bandera dominicana (arroz, habichuelas y carne), la cerveza Presidente, el ron y la mamajuana." }
    ] }
  ]
};
