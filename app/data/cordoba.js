/* Datos de la ciudad: Córdoba, Argentina (tarjeta #492).
   Tiene la estructura y la información de "Info". Los lugares están en data/cordoba-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-cordoba.md):
   Wikivoyage (Córdoba, Argentina), OpenStreetMap, webs oficiales de cada lugar y del ente de turismo.
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.cordoba = {
  id: "cordoba",
  name: "Córdoba",
  fullName: "Córdoba, la Docta",
  country: "Argentina",
  tz: "America/Argentina/Cordoba",
  currency: "ARS",
  tagline: "La Docta: manzana jesuítica, vida estudiantil y puerta de las sierras",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "⛪", color: "#a8552f", desc: "Manzana Jesuítica, iglesias coloniales, plazas y parques" },
    { id: "comer", name: "Dónde comer", icon: "🥪", color: "#d1552f", desc: "Lomitos, milanesas, parrillas, cafés y heladerías" },
    { id: "noche", name: "Noche", icon: "🍻", color: "#8a4fd1", desc: "Bares de Güemes y Nueva Córdoba, cervecerías y boliches" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Agencias de viajes y alquiler de autos para recorrer las sierras" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Estancias jesuíticas, Alta Gracia, Capilla del Monte y las sierras" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles, hostels y aparts en el centro y en Nueva Córdoba" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Mercados, ferias, shoppings, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🚲", color: "#0b7285", desc: "Bicis públicas, estadios y canchas" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Museos, teatros, cines y planes bajo techo" }
  ],

  /* Los lugares están en data/cordoba-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro y Manzana Jesuítica", vibe: "Historia y peatonales", desc: "El casco histórico alrededor de la Plaza San Martín: la Catedral, el Cabildo, la Manzana Jesuítica, las iglesias coloniales y las calles peatonales con comercios.", stay: "La zona más cómoda para visitar a pie; de noche el microcentro queda más tranquilo y conviene moverse en remís." },
    { name: "Nueva Córdoba y Parque Sarmiento", vibe: "Estudiantes y parques", desc: "El barrio universitario al sur del centro, con casas neocoloniales, bares, cafés, edificios modernos, el Parque Sarmiento y el Paseo del Buen Pastor.", stay: "Animada y con mucha oferta de comida y hospedaje; es la zona más viva de noche." },
    { name: "Güemes y Paseo de las Artes", vibe: "Arte y bares", desc: "El barrio antiguo al sudoeste del centro, con casas bajas protegidas, talleres, galerías, bares y la feria de artesanías de los fines de semana.", stay: "Bohemia y con onda; hay pocos hoteles y más bares, así que es mejor para salir que para dormir." },
    { name: "Alberdi y General Paz", vibe: "Barrios tradicionales", desc: "Barrios residenciales a un lado y otro del centro, con clínicas, mercados de barrio, el Parque Las Heras y la vida cotidiana de la ciudad.", stay: "Más económicos y tranquilos; se llega al centro en pocos minutos en colectivo." },
    { name: "Cerro de las Rosas y Chateau", vibe: "Zona residencial y arte", desc: "El noroeste de la ciudad, con avenidas arboladas, bares, el Centro de Arte Contemporáneo del Chateau Carreras y el estadio Kempes.", stay: "Residencial y más cara; sirve si venís en auto o por un partido o un espectáculo." },
    { name: "Sierras del norte", vibe: "Sierras y museos", desc: "Pueblos de las Sierras Chicas y del norte, como Cosquín, La Falda y Capilla del Monte, con cerros, diques y museos curiosos.", stay: "Son excursiones de un día o de varios; ver Excursiones." },
    { name: "Alta Gracia y Calamuchita", vibe: "Estancias y valles", desc: "Hacia el sur de la ciudad, la Estancia Jesuítica de Alta Gracia, la casa de la infancia del Che Guevara y los valles de Calamuchita con el cerro Champaquí.", stay: "Se visitan en el día o se duerme en el pueblo; ver Excursiones." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/cordoba-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Córdoba en 1 día", icon: "⚡", desc: "Lo esencial del casco histórico y un poco de Nueva Córdoba.", steps: [
      { when: "Mañana", ref: "Manzana Jesuítica", note: "Patrimonio de la Humanidad: iglesia, colegio y universidad jesuíticos." },
      { when: "Mañana", ref: "Catedral de Córdoba" },
      { when: "Mediodía", ref: "Lomo Club", note: "Un lomito, el sándwich típico de la ciudad." },
      { when: "Tarde", ref: "Cabildo de Córdoba" },
      { when: "Tarde", ref: "Paseo del Buen Pastor" },
      { when: "Atardecer", ref: "Parque Sarmiento" },
      { when: "De noche", ref: "Rooftop Güemes" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Ciudad colonial, museos y barrios, y una excursión a Alta Gracia.", steps: [
      { when: "Día 1 · mañana", ref: "Manzana Jesuítica" },
      { when: "Día 1 · tarde", ref: "Museo Histórico Provincial Marqués de Sobremonte" },
      { when: "Día 1 · noche", ref: "Heisenberg Bar & Lab" },
      { when: "Día 2 · mañana", ref: "Estancia Jesuítica de Alta Gracia", note: "Se llega en micro desde la terminal; consultá la salida." },
      { when: "Día 2 · tarde", ref: "Casa del Che Guevara en Alta Gracia" },
      { when: "Día 3 · mañana", ref: "Museo Superior de Bellas Artes Evita (Palacio Ferreyra)" },
      { when: "Día 3 · tarde", ref: "Feria de Güemes", note: "Funciona los fines de semana." },
      { when: "Día 3 · noche", ref: "Paseo de las Artes" }
    ] },
    { id: "gratis", name: "Córdoba gratis", icon: "💸", desc: "Plazas, parques y paseos por la ciudad sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Plaza San Martín" },
      { when: "Mañana", ref: "Monumento a San Martín" },
      { when: "Mediodía", ref: "Paseo Sobremonte" },
      { when: "Tarde", ref: "Plaza España" },
      { when: "Tarde", ref: "Parque Sarmiento" },
      { when: "Atardecer", ref: "Faro del Bicentenario" }
    ] },
    { id: "chicos", name: "Con chicos o con lluvia", icon: "🧒", desc: "Museos y planes con techo para los días de calor fuerte o tormenta.", steps: [
      { when: "Mañana", ref: "Museo Provincial de Ciencias Naturales" },
      { when: "Mediodía", ref: "Museo Paleontológico UNC" },
      { when: "Tarde", ref: "Parque de las Naciones" },
      { when: "Tarde", ref: "Dinosaurio Mall" },
      { when: "Noche", ref: "Complejo Cinerama" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto, centro y terminal", color: "#a8552f", route: "Aeropuerto Taravella, centro, terminal de ómnibus y estación Mitre", useful: "Aeropuerto Taravella, Plaza San Martín, terminal de ómnibus, estación Mitre" }
  ],
  transport: [
    /* Revisado el 30/12/2026 con Wikivoyage (Córdoba, Argentina). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Ingeniero Aeronáutico Ambrosio Taravella (COR)", d: "Es el aeropuerto internacional de la ciudad, a unos diez kilómetros al norte del centro. Tiene vuelos desde muchas ciudades argentinas y de Sudamérica." },
      { t: "Al centro", d: "Hay un colectivo urbano y un servicio especial que une el aeropuerto con puntos clave de la ciudad, además de taxis y remises. Con mucho equipaje, algunos choferes no te dejan subir al colectivo." },
      { t: "Autos", d: "Las principales agencias de alquiler tienen oficina en el aeropuerto." }
    ] },
    { icon: "🚌", title: "Terminal de ómnibus", items: [
      { t: "Terminal principal", d: "Está al este del centro, a unas pocas cuadras caminando de la zona céntrica. Tiene dos edificios unidos por un túnel: el viejo recibe la mayoría de los micros de larga distancia." },
      { t: "Larga distancia", d: "Hay micros directos a Buenos Aires, Salta, Rosario, Mendoza y casi todas las capitales del país." },
      { t: "Mercado Sur", d: "Hay otra terminal más chica al sur de la Plaza San Martín: de ahí salen micros locales y regionales, por ejemplo a Villa Carlos Paz." }
    ] },
    { icon: "🚆", title: "Tren", items: [
      { t: "Estación Mitre", d: "Está cerca de la terminal de ómnibus. El tren a Buenos Aires es más barato que el micro, pero tarda bastante más y en temporada alta hay que reservar con anticipación." },
      { t: "Tren de las Sierras", d: "Sale de la estación Alta Córdoba y va hacia Capilla del Monte por el valle de Punilla: un viaje lindo pero lento. Consultá el servicio actual antes de ir." }
    ] },
    { icon: "🚍", title: "Colectivos y orientación", items: [
      { t: "Colectivos urbanos", d: "Se paga con una tarjeta recargable que se compra en kioscos adheridos, sobre todo en las terminales. No se paga con efectivo a bordo." },
      { t: "Punto cero", d: "En la esquina de la Plaza San Martín empieza la numeración y las calles cambian de nombre; sirve para orientarse." },
      { t: "Taxis y remises", d: "Se piden por teléfono o por aplicación; preguntá el precio aproximado antes de subir." }
    ] },
    { icon: "🚲", title: "Bicis y caminatas", items: [
      { t: "BiciCBA", d: "Es el sistema de bicis públicas de la ciudad, con estaciones en plazas y parques. Se usa con la aplicación." },
      { t: "A pie", d: "El casco histórico y Nueva Córdoba se recorren caminando; en verano evitá las horas de más calor." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Emergencias (policía, ambulancia, bomberos)" },
    { n: "107", t: "Emergencias médicas (ambulancia)" },
    { n: "100", t: "Bomberos" },
    { n: "101", t: "Policía" }
  ],
  safety: [
    { icon: "🎒", title: "Robos al paso", tone: "warn", items: [
      "En el centro, en las peatonales y en el transporte hay robos de oportunidad y arrebatos: llevá el celular y la mochila bien cerca.",
      "No uses el celular en la vereda cerca del cordón y no lo dejes sobre la mesa de una vereda.",
      "No dejes cosas a la vista dentro del auto."
    ] },
    { icon: "🌙", title: "De noche", tone: "warn", items: [
      "Para volver de noche, pedí un remís o un auto por aplicación en lugar de caminar solo por calles vacías.",
      "En Güemes y Nueva Córdoba hay mucha gente de noche; igual cuidá tus cosas.",
      "Cuidá tu bebida en los boliches y no aceptes tragos de desconocidos."
    ] },
    { icon: "☀️", title: "Calor y tormentas", tone: "warn", items: [
      "El verano es muy caluroso y húmedo: tomá agua, usá protector solar y descansá en las horas de más sol.",
      "En verano son frecuentes las tormentas fuertes con granizo y calles anegadas: si avisan, esperá bajo techo.",
      "En las sierras no te metas en los arroyos si llovió en las alturas: crecen de golpe."
    ] },
    { icon: "⛰️", title: "En las sierras", tone: "warn", items: [
      "Para subir a un cerro llevá agua, abrigo y avisá a alguien; el tiempo cambia rápido.",
      "Los cerros más altos conviene subirlos con guía.",
      "En las rutas de montaña manejá con cuidado y no de noche."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la mayoría de las visitas transcurre sin problemas.",
      "Contratá un seguro de salud para viajeros.",
      "Guardá una copia de tu documento y de tu pasaje."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso argentino (ARS). Los precios cambian muy seguido: mirá la cotización y los medios de pago del momento antes de viajar." },
      { t: "Tarjetas", d: "Se aceptan en hoteles, restaurantes y comercios. En ferias y kioscos chicos llevá efectivo." },
      { t: "Cajeros", d: "Hay cajeros en el centro y en Nueva Córdoba, pero no todos andan ni tienen billetes: probá en más de uno." },
      { t: "Propina", d: "En restaurantes se suele dejar alrededor de un diez por ciento si el servicio fue bueno." }
    ] },
    { icon: "🕘", title: "Horarios y siesta", items: [
      { t: "Comercios", d: "Muchos comercios del centro cierran a la siesta y vuelven a abrir a la tarde; los shoppings y los supermercados suelen abrir de corrido." },
      { t: "Comidas", d: "La cena empieza tarde y los bares y boliches se llenan pasada la medianoche." },
      { t: "Domingos", d: "Muchos museos y comercios cierran los lunes o los domingos: conviene confirmar antes de ir." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "Muy caluroso y húmedo, con tormentas fuertes por la tarde." },
      { t: "Otoño y primavera", d: "Es la mejor época: días templados, aunque con cambios bruscos de temperatura." },
      { t: "Invierno", d: "Seco y soleado de día, con noches frías y heladas leves." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V con enchufes de dos patas redondas o con tres patas en V; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "Preguntá en tu alojamiento si el agua de la canilla se puede tomar. En las excursiones llevá botella." },
      { t: "Internet", d: "Hay wifi en hoteles, bares y cafés. Para tener datos en todos lados, lo más simple es un chip local o una eSIM." },
      { t: "Información turística", d: "Hay oficinas de información turística en el centro y en la terminal de ómnibus." }
    ] },
    { icon: "🧉", title: "Costumbres", items: [
      { t: "Mate", d: "Es costumbre argentina y se comparte: si te ofrecen, se toma y se devuelve al cebador." },
      { t: "Para probar", d: "Lomito, milanesa, asado, alfajores cordobeses, fernet con cola y cuarteto, la música popular de la ciudad." },
      { t: "La Docta", d: "A Córdoba la llaman así por sus universidades: hay muchísimos estudiantes y vida cultural todo el año." }
    ] }
  ]
};
