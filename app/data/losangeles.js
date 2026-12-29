/* Datos de la ciudad: Los Ángeles (tarjeta #397).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-losangeles.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.losangeles = {
  id: "losangeles",
  name: "Los Ángeles",
  fullName: "Los Ángeles",
  country: "Estados Unidos",
  tz: "America/Los_Angeles",
  currency: "USD",
  tagline: "Todo lo que necesitás para recorrer la ciudad",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🎬", color: "#2b59c3", desc: "Cine, museos, playas y barrios" },
    { id: "comer", name: "Dónde comer", icon: "🌮", color: "#d1552f", desc: "Tacos, clásicos, cocinas del mundo y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Música en vivo, bares, terrazas y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#1f9d8a", desc: "Estudios, barcos y paseos a pie" },
    { id: "escapadas", name: "Excursiones", icon: "🌵", color: "#3a9a3f", desc: "Disneyland, el desierto, la costa y pueblos cercanos" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c2497a", desc: "Hostels, hoteles con historia y lujo" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Centros comerciales, mercados, tiendas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏀", color: "#0b7285", desc: "Estadios, deportes al aire libre y golf" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatros, cines, comedia y planes con chicos" }
  ],

  /* Los lugares están en data/losangeles-lugares.js. */
  places: [],

  barrios: [
    { name: "Hollywood", vibe: "Cine y estrellas", desc: "El Paseo de la Fama, los cines históricos, los teatros y las colinas con el cartel.", stay: "Cómodo en metro y cerca de lo más buscado." },
    { name: "Downtown", vibe: "Torres, museos y mercados", desc: "Walt Disney Concert Hall, los museos, Little Tokyo, Grand Central Market y Olvera Street.", stay: "Bien comunicado; de noche conviene moverse en app." },
    { name: "Santa Mónica", vibe: "Muelle y playa", desc: "El muelle, la playa ancha, la peatonal y los hoteles frente al mar.", stay: "La opción de playa más cómoda sin auto." },
    { name: "Venice y Marina del Rey", vibe: "Playa y arte", desc: "La rambla con artistas, los canales, Abbot Kinney y los paseos en barco de la marina.", stay: "Más descontracturado; cuidado de noche en la rambla." },
    { name: "Beverly Hills y West Hollywood", vibe: "Lujo y noche", desc: "Rodeo Drive, las mansiones y el Sunset Strip con sus clubes.", stay: "Céntrico para recorrer en auto; suele ser caro." },
    { name: "Griffith y Silver Lake", vibe: "Colinas y barrio", desc: "El observatorio, el parque Griffith, Los Feliz, Silver Lake y Echo Park.", stay: "Con aire de barrio; conviene auto o apps." },
    { name: "Mid-Wilshire y Koreatown", vibe: "Museos y comida", desc: "LACMA, el museo del cine, el Farmers Market, The Grove y la comida coreana.", stay: "En el medio de todo y más accesible." },
    { name: "Westside y Westwood", vibe: "Getty, UCLA y Culver City", desc: "El Getty, el campus de la universidad, los estudios de Culver City y los estadios de Inglewood.", stay: "Cerca del aeropuerto y las playas." },
    { name: "Burbank y el Valle", vibe: "Estudios de cine", desc: "Universal Studios, Warner Bros. y la peatonal de Burbank.", stay: "Práctico si vas a los estudios." },
    { name: "Pasadena", vibe: "Jardines y arte", desc: "El casco antiguo, el Huntington, el Norton Simon y el Rose Bowl.", stay: "Tranquilo y arbolado; el metro llega al centro." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/losangeles-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Los Ángeles en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Griffith Observatory" },
      { when: "Mediodía", ref: "Grand Central Market" },
      { when: "Tarde", ref: "Walt Disney Concert Hall" },
      { when: "Tarde", ref: "Paseo de la Fama" },
      { when: "Atardecer", ref: "Santa Monica Pier" },
      { when: "De noche", ref: "Perch" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Paseo de la Fama" },
      { when: "Día 1 · mediodía", ref: "Pink's Hot Dogs" },
      { when: "Día 1 · tarde", ref: "Griffith Observatory" },
      { when: "Día 1 · noche", ref: "Hollywood Bowl" },
      { when: "Día 2 · mañana", ref: "Getty Center" },
      { when: "Día 2 · mediodía", ref: "Bay Cities Italian Deli" },
      { when: "Día 2 · tarde", ref: "Santa Monica Pier" },
      { when: "Día 2 · atardecer", ref: "Venice Beach" },
      { when: "Día 3 · mañana", ref: "Universal Studios Hollywood" },
      { when: "Día 3 · noche", ref: "Musso & Frank Grill" }
    ] },
    { id: "cine", name: "Un día de cine", icon: "🎬", desc: "Estudios, estrellas y museo del cine.", steps: [
      { when: "Mañana", ref: "Warner Bros. Studio Tour", note: "Reservá antes el horario de entrada." },
      { when: "Mediodía", ref: "Bob's Big Boy" },
      { when: "Tarde", ref: "Academy Museum of Motion Pictures" },
      { when: "De noche", ref: "TCL Chinese Theatre" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Petersen Automotive Museum" },
      { when: "Mediodía", ref: "Grand Central Market" },
      { when: "Tarde", ref: "The Broad" },
      { when: "De noche", ref: "Walt Disney Concert Hall en concierto" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Griffith Observatory" },
      { when: "De noche", ref: "Musso & Frank Grill" },
      { when: "De noche", ref: "Frolic Room" },
      { when: "Trasnoche", ref: "Hollywood Palladium" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Grand Central Market" },
      { when: "Mediodía", ref: "Langer's Delicatessen" },
      { when: "Tarde", ref: "Original Farmers Market" },
      { when: "De noche", ref: "Musso & Frank Grill" }
    ] },
    { id: "gratis", name: "Los Ángeles gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Getty Center" },
      { when: "Mediodía", ref: "The Broad" },
      { when: "Tarde", ref: "Olvera Street" },
      { when: "Tarde", ref: "Canales de Venice" },
      { when: "Atardecer", ref: "Griffith Observatory" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "California Science Center" },
      { when: "Mediodía", ref: "Original Farmers Market" },
      { when: "Tarde", ref: "La Brea Tar Pits" },
      { when: "Atardecer", ref: "Santa Monica Pier Pacific Park" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Líneas del Metro; estaciones de OpenStreetMap. */
  subte: [
    { line: "A", color: "#0072bc", route: "Long Beach – Pomona", useful: "Long Beach, Watts Towers, el centro y Pasadena" },
    { line: "B", color: "#e3131b", route: "Union Station – North Hollywood", useful: "Pershing Square, Koreatown, Hollywood y Universal City" },
    { line: "C", color: "#58a738", route: "Norwalk – costa sur", useful: "Conexión hacia la zona del aeropuerto" },
    { line: "D", color: "#a05da5", route: "Union Station – Wilshire", useful: "El centro, Koreatown y el eje de Wilshire" },
    { line: "E", color: "#e0a100", route: "East Los Angeles – Santa Mónica", useful: "Little Tokyo, Exposition Park, Culver City y la playa de Santa Mónica" },
    { line: "K", color: "#e56db1", route: "Expo/Crenshaw – Redondo Beach", useful: "Inglewood y la zona del aeropuerto" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta TAP o contacto", d: "En el Metro se paga apoyando una tarjeta TAP, o una tarjeta o celular sin contacto, en los lectores de las estaciones y de los colectivos." },
      { t: "Tope diario", d: "Con la misma tarjeta hay un máximo por día y por semana: después de pagar unos viajes, los demás no se cobran." },
      { t: "Última revisión", d: "10 de diciembre de 2026, con la web oficial de Metro. Si algo no coincide, valen los carteles de las estaciones." }
    ] },
    { icon: "🚆", title: "Metro", items: [
      { t: "Metro Rail", d: "Subte y trenes livianos identificados con letras, que unen el centro con Hollywood, Santa Mónica, Pasadena y Long Beach." },
      { t: "Trenes a otras ciudades", d: "Desde Union Station salen Metrolink y Amtrak hacia Santa Barbara, Orange County y San Diego." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Hay muchas líneas", d: "Son de Metro y de otras empresas, y llegan donde el tren no. Mirá en la app cuánto falta." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Internacional (LAX)", d: "Hay un servicio gratis de colectivos entre las terminales y la estación LAX/Metro Transit Center, y los buses LAX FlyAway al centro y al valle." },
      { t: "Burbank, Long Beach y Ontario", d: "Hay otros aeropuertos más chicos: fijate cuál es el tuyo antes de reservar el traslado." },
      { t: "Taxis", d: "Tomá taxi solo en la fila oficial." }
    ] },
    { icon: "🚗", title: "Auto, taxis y apps", items: [
      { t: "El auto ayuda mucho", d: "La ciudad es enorme y el tránsito es pesado: calculá siempre tiempo de más y evitá las horas pico." },
      { t: "Uber y Lyft", d: "Funcionan en toda la zona." },
      { t: "Estacionamiento", d: "En el centro y en la playa es caro. Mirá los carteles de la calle antes de dejar el auto." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Policía, ambulancia y bomberos" },
    { n: "311", t: "Información de la ciudad (no es para emergencias)" },
    { n: "988", t: "Línea de ayuda en crisis de salud mental" },
    { n: "1-800-222-1222", t: "Centro de toxicología: intoxicaciones y envenenamientos" }
  ],
  safety: [
    { icon: "✅", title: "Cuidados de siempre", tone: "ok", items: [
      "En las zonas turísticas hay mucha gente: cuidá el celular y la billetera.",
      "Skid Row, al este del centro, es una zona para evitar.",
      "No dejes bolsos ni valijas a la vista dentro del auto.",
      "De noche, moveté en app o taxi si no conocés la zona."
    ] },
    { icon: "🌊", title: "Mar y sol", tone: "warn", items: [
      "El agua del mar es fría y puede haber corrientes: bañate donde haya guardavidas.",
      "El sol es muy fuerte: protector, gorra y agua."
    ] },
    { icon: "🔥", title: "Incendios y sismos", tone: "warn", items: [
      "En días de viento seco puede haber incendios en las colinas: seguí los avisos oficiales.",
      "Si hay un sismo, alejate de vidrios y objetos que puedan caer, y esperá a que pase."
    ] },
    { icon: "📄", title: "Leyes y estafas", tone: "warn", items: [
      "Para tomar alcohol hay que tener 21 años: en bares y boliches piden documento.",
      "Revisá si la propina ya está sumada en la cuenta antes de pagar.",
      "Llevá el pasaporte o una copia."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Estados Unidos", items: [
      { t: "Países del Programa de Exención de Visas", d: "España, Italia, Chile y otros países del programa entran sin visa hasta 90 días, por turismo, con una autorización ESTA que se pide por internet antes de viajar, en la web oficial del gobierno de Estados Unidos." },
      { t: "Visa de turista", d: "La mayoría de los países de Latinoamérica (entre ellos Argentina, Brasil, Colombia, México, Perú y Uruguay) necesita visa de turista, que se tramita con turno en la embajada o el consulado de Estados Unidos. Confirmá los requisitos en su web antes de viajar." },
      { t: "Webs falsas", d: "Hay muchas webs que cobran de más por el ESTA o por llenar el formulario de visa: usá solo las oficiales, que terminan en .gov." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dólar estadounidense (USD)." },
      { t: "Tarjetas", d: "Se paga con tarjeta casi en todos lados, también sin contacto." },
      { t: "Impuestos", d: "Los precios de las vidrieras y los menús no incluyen el impuesto: se suma al pagar." },
      { t: "Propina", d: "En restaurantes y bares se deja propina, y es parte del sueldo de quien te atiende. Revisá si ya está sumada en la cuenta." },
      { t: "Cargo diario del hotel", d: "Muchos hoteles suman un cargo por día aparte de la tarifa: preguntá antes de reservar." }
    ] },
    { icon: "🌴", title: "Costumbres", items: [
      { t: "Se habla castellano", d: "Mucha gente habla castellano además de inglés." },
      { t: "Distancias", d: "Las zonas turísticas quedan lejos entre sí: conviene armar cada día por zona." },
      { t: "El aire acondicionado", d: "En locales y transporte suele estar muy fuerte: llevá un abrigo liviano." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Todo el año", d: "El clima es suave y llueve poco. Las mañanas de principios de verano suelen ser nubladas en la costa." },
      { t: "Verano", d: "Es temporada alta: hace calor lejos del mar y los parques se llenan." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "120 V. Los enchufes son de dos patas planas (y a veces una redonda). Llevá un adaptador." },
      { t: "Agua", d: "El agua de la canilla se puede tomar." },
      { t: "Idioma", d: "Inglés, con mucho castellano." }
    ] }
  ]
};
