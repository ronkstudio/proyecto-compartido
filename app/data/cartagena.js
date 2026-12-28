/* Datos de la ciudad: Cartagena de Indias (tarjeta #409).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-cartagena.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.cartagena = {
  id: "cartagena",
  name: "Cartagena",
  fullName: "Cartagena de Indias",
  country: "Colombia",
  tz: "America/Bogota",
  currency: "COP",
  tagline: "Murallas, mar y calor: todo lo que necesitás",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏰", color: "#a23b2a", desc: "Murallas, fuertes, plazas, museos y playas" },
    { id: "comer", name: "Dónde comer", icon: "🦐", color: "#c2410c", desc: "Mariscos, cocina cartagenera, cafés y helados" },
    { id: "noche", name: "Noche", icon: "💃", color: "#7c3aa8", desc: "Salsa, champeta, coctelerías y terrazas" },
    { id: "tours", name: "Tours y experiencias", icon: "⛵", color: "#0f7a6c", desc: "Caminatas, lanchas, atardeceres y talleres" },
    { id: "escapadas", name: "Excursiones", icon: "🏝️", color: "#2f7d32", desc: "Islas, Barú, volcán de lodo y pueblos" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#b03a6f", desc: "Hostels, casas coloniales y hoteles de playa" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#c23b72", desc: "Artesanías, esmeraldas, tiendas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🤿", color: "#1a6fb0", desc: "Buceo, kitesurf, golf y estadios" },
    { id: "ocio", name: "Entretenimiento", icon: "🏖️", color: "#a85a08", desc: "Teatros, cines, parques y clubes de playa" }
  ],

  /* Los lugares están en data/bogota-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro amurallado", vibe: "El casco colonial", desc: "Calles de balcones con flores, plazas, iglesias, museos y las murallas.", stay: "Muy lindo y céntrico; suele ser caro y ruidoso de noche." },
    { name: "San Diego", vibe: "Tranquilo y elegante", desc: "La parte norte de la ciudad amurallada, con casonas, plazas y buenos restaurantes.", stay: "Para caminar a todo y dormir mejor." },
    { name: "Getsemaní", vibe: "Barrio y calle", desc: "Murales, calles con sombrillas, la plaza de la Trinidad, salsa y hostels.", stay: "El de más opciones económicas." },
    { name: "Bocagrande y Castillogrande", vibe: "Torres y playa", desc: "La zona moderna, con hoteles altos, la avenida San Martín y playas urbanas.", stay: "Para quien quiere playa a pie." },
    { name: "Manga y Pie de la Popa", vibe: "Casonas y fortalezas", desc: "El castillo de San Felipe, el cerro de la Popa, el puerto de veleros y casas antiguas.", stay: "Residencial y más tranquilo." },
    { name: "Zona norte y La Boquilla", vibe: "Playas largas", desc: "El Cabrero, Marbella, Crespo, La Boquilla y los resorts de la vía al mar.", stay: "Cerca del aeropuerto y lejos del ruido." },
    { name: "Islas y Barú", vibe: "Agua turquesa", desc: "Tierra Bomba, Barú, las islas del Rosario y de San Bernardo.", stay: "Para dormir frente al mar, sin ciudad." },
    { name: "Fuera de Cartagena", vibe: "Para ir de paseo", desc: "El volcán del Totumo, Palenque, Mompox, Santa Marta y Barranquilla.", stay: "Para excursiones." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/bogota-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Cartagena en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Castillo de San Felipe de Barajas", note: "Temprano, antes del calor fuerte." },
      { when: "Mediodía", ref: "La Cevichería" },
      { when: "Tarde", ref: "Santuario de San Pedro Claver" },
      { when: "Tarde", ref: "Plaza de Bolívar" },
      { when: "Atardecer", ref: "Café del Mar", note: "El sol cae sobre el mar." },
      { when: "De noche", ref: "Plaza de la Trinidad" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Torre del Reloj" },
      { when: "Día 1 · mañana", ref: "Palacio de la Inquisición" },
      { when: "Día 1 · tarde", ref: "Santuario de San Pedro Claver" },
      { when: "Día 1 · tarde", ref: "Las Bóvedas" },
      { when: "Día 1 · noche", ref: "Alquímico" },
      { when: "Día 2 · mañana", ref: "Islas del Rosario", note: "Día entero de lancha." },
      { when: "Día 2 · noche", ref: "Café Havana" },
      { when: "Día 3 · mañana", ref: "Castillo de San Felipe de Barajas" },
      { when: "Día 3 · tarde", ref: "Convento de la Popa" },
      { when: "Día 3 · noche", ref: "Free tour por Getsemaní" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo del Oro Zenú" },
      { when: "Mediodía", ref: "La Mulata" },
      { when: "Tarde", ref: "Museo Naval del Caribe" },
      { when: "Tarde", ref: "La Serrezuela" },
      { when: "De noche", ref: "Teatro Adolfo Mejía" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Café del Mar" },
      { when: "De noche", ref: "Donde Olano" },
      { when: "De noche", ref: "Plaza de la Trinidad" },
      { when: "Trasnoche", ref: "Café Havana" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Época" },
      { when: "Mediodía", ref: "La Cevichería" },
      { when: "Tarde", ref: "Gelateria Paradiso" },
      { when: "De noche", ref: "Celele" }
    ] },
    { id: "gratis", name: "Cartagena gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Parque del Centenario" },
      { when: "Mañana", ref: "Murales de Getsemaní por tu cuenta" },
      { when: "Tarde", ref: "Museo del Oro Zenú" },
      { when: "Atardecer", ref: "Murallas de Cartagena" },
      { when: "De noche", ref: "Plaza de la Trinidad de noche" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Aviario Nacional de Colombia" },
      { when: "Mediodía", ref: "Playa Blanca de Barú" },
      { when: "Tarde", ref: "Museo Naval del Caribe" },
      { when: "Tarde", ref: "Parque del Centenario" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Bogotá no tiene metro todavía (la línea 1 está en construcción). Acá van las troncales de TransMilenio más útiles. */
  subte: [
    { line: "T", color: "#c2410c", route: "Troncal Pedro de Heredia", useful: "Del centro hacia Bazurto y los barrios del este, con carril propio" }
  ],
  transport: [
    /* Revisado el 11/12/2026 con Wikivoyage y Wikipedia. */
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Sin taxímetro", d: "En Cartagena los taxis no usan taxímetro: acordá el valor antes de subir." },
      { t: "Dónde tomarlos", d: "En la ciudad amurallada conviene caminar unas cuadras hacia la avenida de afuera." },
      { t: "Recargos", d: "Puede haber recargo de noche y en temporada alta." },
      { t: "Apps", d: "Muchos viajeros piden autos por app para saber el precio antes de salir." }
    ] },
    { icon: "🚌", title: "Transcaribe", items: [
      { t: "Transcaribe", d: "El sistema de colectivos con carril propio por la avenida Pedro de Heredia, con estaciones cerradas." },
      { t: "Tarjeta", d: "Se paga con una tarjeta que se compra y se carga en las estaciones." },
      { t: "Colectivos de barrio", d: "Son baratos pero lentos: paran en cada esquina." }
    ] },
    { icon: "⛵", title: "Lanchas", items: [
      { t: "Muelle de la Bodeguita", d: "De ahí salen las lanchas a las islas del Rosario y a Tierra Bomba." },
      { t: "Antes de subir", d: "Preguntá qué incluye el precio, la hora de vuelta y si hay que pagar aparte el muelle o el parque." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Rafael Núñez (CTG)", d: "El aeropuerto está pegado a la ciudad, a pocos minutos del centro." },
      { t: "Taxi oficial", d: "En la parada de taxis te dan un papel con el valor del viaje según el destino." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Ciudad vieja", d: "El centro, San Diego y Getsemaní se recorren mejor caminando." },
      { t: "El calor", d: "Caminá temprano o al atardecer, con agua y gorra." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "123", t: "Línea única de emergencias: policía, ambulancia y bomberos" },
    { n: "155", t: "Violencia contra la mujer" },
    { n: "144", t: "Defensa civil" },
    { n: "+57 601 3814000", t: "Cancillería de Colombia (Ministerio de Relaciones Exteriores)" }
  ],
  safety: [
    { icon: "📱", title: "Lo más común: robo de celulares", tone: "warn", items: [
      "No camines con el celular en la mano, y no lo dejes sobre la mesa.",
      "En la playa no dejes tus cosas solas.",
      "En los mercados y el Transcaribe, la mochila adelante."
    ] },
    { icon: "🏖️", title: "Playa y vendedores", tone: "warn", items: [
      "Preguntá el precio antes de aceptar un masaje, una comida o una sombrilla.",
      "Si no querés algo, decí \"no, gracias\" y seguí caminando.",
      "No compres esmeraldas en la calle: andá a joyerías con certificado."
    ] },
    { icon: "🎭", title: "Estafas y riesgos típicos", tone: "warn", items: [
      "Escopolamina (burundanga): una droga que te ponen en la bebida o te soplan. No aceptes tragos de desconocidos y no dejes el vaso sin mirar.",
      "Taxis: acordá el precio antes de subir.",
      "Falsos policías que piden ver tu plata: la policía de verdad no hace eso."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la gran mayoría de las visitas transcurre sin problemas.",
      "Llevá solo lo del día: una tarjeta, algo de efectivo y una copia del pasaporte.",
      "Si te roban, llamá al 123 y hacé la denuncia en línea en la web de la Policía Nacional o en una estación de policía.",
      "Contratá un seguro de viaje."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso colombiano (COP). Los precios tienen muchos ceros: fijate bien antes de pagar." },
      { t: "Tarjetas", d: "Se aceptan en restaurantes, hoteles y comercios; en mercados, taxis y tiendas chicas, mejor efectivo." },
      { t: "Cajeros", d: "Usá cajeros dentro de bancos o centros comerciales, de día. Si te ofrecen cobrarte en tu moneda, elegí pesos." },
      { t: "Propina", d: "En restaurantes se sugiere un 10 % de servicio en la cuenta: te preguntan si lo querés incluir. Es voluntario." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Todo el año", d: "Calor y humedad todo el año: es el Caribe." },
      { t: "Temporada seca", d: "De diciembre a abril suele llover menos; es también la época de más gente." },
      { t: "Qué llevar", d: "Ropa liviana, sombrero, protector solar y algo para la lluvia." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "110 V. Enchufes tipo A y B (patas planas): si venís de la Argentina, llevá adaptador." },
      { t: "Agua", d: "Preferí agua envasada o filtrada." },
      { t: "Internet", d: "Para tener datos, lo más simple es una eSIM o un chip local." },
      { t: "Salud", d: "Hay droguerías en todas las zonas turísticas. Urgencias: 123." }
    ] },
    { icon: "🥥", title: "Comer en Cartagena", items: [
      { t: "Para probar", d: "Arepa de huevo, carimañola, cóctel de camarones, posta cartagenera, arroz con coco, patacones y cocadas." },
      { t: "Jugos", d: "Las frutas caribeñas en jugo son una delicia: lulo, maracuyá, corozo." },
      { t: "Domingos", d: "Muchos restaurantes cierran: fijate antes de ir." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Tienda", d: "Así se llama el kiosco o almacén de barrio." },
      { t: "Ara, D1, Olímpica y Carulla", d: "Las cadenas de supermercados más comunes." }
    ] }
  ]
};
