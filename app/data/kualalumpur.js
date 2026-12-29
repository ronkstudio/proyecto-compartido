/* Datos de la ciudad: Kuala Lumpur (tarjeta #310).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-kualalumpur.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.kualalumpur = {
  id: "kualalumpur",
  name: "Kuala Lumpur",
  fullName: "Kuala Lumpur",
  country: "Malasia",
  tz: "Asia/Kuala_Lumpur",
  currency: "MYR",
  tagline: "Las Petronas, templos, comida en la calle y selva en pleno centro",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏙️", color: "#0b6e69", desc: "Torres, templos, mezquitas, museos y parques" },
    { id: "comer", name: "Dónde comer", icon: "🍜", color: "#c4532d", desc: "Puestos callejeros, kopitiam y cocina malaya, china e india" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#6b46c1", desc: "Bares en altura, boliches y mercados nocturnos" },
    { id: "tours", name: "Tours y experiencias", icon: "🚝", color: "#1f7a9c", desc: "Caminatas, trenes y talleres" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#2f8a43", desc: "Melaka, montañas, cascadas y costa" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#8d5a2b", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#c03d6c", desc: "Centros comerciales, mercados, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏸", color: "#2457a6", desc: "Parques, piletas, escalada y golf" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#b4361f", desc: "Parques de diversiones, shows, cine y spa" }
  ],

  /* Los lugares están en data/kualalumpur-lugares.js. */
  places: [],

  barrios: [
    { name: "Bukit Bintang", vibe: "Compras, comida y noche", desc: "Centros comerciales, la calle de comida Jalan Alor y los bares de Changkat.", stay: "Muy cómodo para salir a pie; hay ruido de noche." },
    { name: "KLCC y Ampang", vibe: "Las torres y el parque", desc: "Las Petronas, KLCC Park, KL Tower y las embajadas.", stay: "La zona más moderna y cara." },
    { name: "Chinatown y centro histórico", vibe: "La ciudad vieja", desc: "Petaling Street, templos, el mercado central y la plaza Merdeka.", stay: "Barato y con mucho movimiento." },
    { name: "Chow Kit y Kampung Baru", vibe: "Barrio malayo y mercados", desc: "El gran mercado fresco, casas de madera y comida popular.", stay: "Más local; mirá que haya tren cerca." },
    { name: "Jardines del Lago", vibe: "Verde y museos", desc: "Jardín botánico, parque de aves, mezquita nacional y museos.", stay: "Tranquilo, con pocos hoteles." },
    { name: "Brickfields y KL Sentral", vibe: "Little India y la estación", desc: "El barrio indio y la estación central, con el tren al aeropuerto.", stay: "Ideal si viajás en tren o llegás tarde." },
    { name: "Bangsar y Mid Valley", vibe: "Cafés y centros comerciales", desc: "Calles de cafés y restaurantes y dos grandes centros comerciales.", stay: "Ambiente de barrio, un poco lejos." },
    { name: "Otros barrios", vibe: "Más lejos del centro", desc: "Batu Caves, Bukit Jalil, Mont Kiara y Cheras.", stay: "Para ir en tren o en auto." },
    { name: "Fuera de Kuala Lumpur", vibe: "Excursiones", desc: "Putrajaya, Melaka, las montañas y la costa.", stay: "Para ir en el día o quedarse una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Kuala Lumpur en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Batu Caves" },
      { when: "Mediodía", ref: "Central Market" },
      { when: "Tarde", ref: "Dataran Merdeka" },
      { when: "Atardecer", ref: "Petronas Towers" },
      { when: "De noche", ref: "Jalan Alor" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Petronas Towers" },
      { when: "Día 1 · tarde", ref: "KLCC Park" },
      { when: "Día 1 · noche", ref: "Jalan Alor" },
      { when: "Día 2 · mañana", ref: "Batu Caves" },
      { when: "Día 2 · tarde", ref: "Petaling Street" },
      { when: "Día 3 · mañana", ref: "Islamic Arts Museum Malaysia" },
      { when: "Día 3 · tarde", ref: "Perdana Botanical Gardens" },
      { when: "Día 3 · noche", ref: "Changkat Bukit Bintang" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Islamic Arts Museum Malaysia" },
      { when: "Mediodía", ref: "Central Market Food Court" },
      { when: "Tarde", ref: "Kuala Lumpur City Gallery" },
      { when: "Tarde", ref: "Suria KLCC" },
      { when: "De noche", ref: "Aquaria KLCC" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Petronas Towers" },
      { when: "De noche", ref: "Jalan Alor" },
      { when: "De noche", ref: "Changkat Bukit Bintang" },
      { when: "Trasnoche", ref: "Vertigo Banyan Tree" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Yut Kee" },
      { when: "Mediodía", ref: "Nasi Lemak Tanglin" },
      { when: "De noche", ref: "Jalan Alor" }
    ] },
    { id: "gratis", name: "Kuala Lumpur gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Batu Caves" },
      { when: "Mediodía", ref: "Masjid Negara" },
      { when: "Tarde", ref: "Thean Hou Temple" },
      { when: "De noche", ref: "Symphony Lake Light and Water Show" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Kuala Lumpur Bird Park" },
      { when: "Tarde", ref: "Aquaria KLCC" },
      { when: "De noche", ref: "KLCC Park" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Kuala Lumpur, "Get around" (leído el 3/12/2026). */
  subte: [
    { line: "Línea Kelana Jaya (LRT)", color: "#c8175d", route: "De Gombak a Putra Heights, por el centro", useful: "KLCC, Pasar Seni, Masjid Jamek, KL Sentral" },
    { line: "Línea Ampang y Sri Petaling (LRT)", color: "#c4620e", route: "Del norte del centro hacia el sudeste y el sur", useful: "Masjid Jamek, Plaza Rakyat, Hang Tuah, Titiwangsa" },
    { line: "Línea Kajang (MRT)", color: "#047940", route: "Del noroeste al sudeste, pasando por Bukit Bintang", useful: "Muzium Negara, Pasar Seni, Bukit Bintang, Tun Razak Exchange" },
    { line: "Línea Putrajaya (MRT)", color: "#8a6d00", route: "Del noroeste a Putrajaya", useful: "Titiwangsa, Tun Razak Exchange" },
    { line: "Monorriel", color: "#4f7a28", route: "De KL Sentral a Titiwangsa por el Triángulo de Oro", useful: "Bukit Bintang, Bukit Nanas, Hang Tuah" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta Touch 'n Go", d: "Es la tarjeta recargable para todo el transporte. Se compra en boleterías, en algunas tiendas de conveniencia y en KL Sentral." },
      { t: "Tarjeta bancaria sin contacto", d: "Sirve en los trenes KTM y en el tren del aeropuerto, pero en el metro y el monorriel de Rapid KL conviene usar Touch 'n Go o la ficha." }
    ] },
    { icon: "🚇", title: "Metro y monorriel", items: [
      { t: "Trenes urbanos", d: "Evitan el tránsito pesado. Los carteles y anuncios están en malayo y en inglés." },
      { t: "Vagones para mujeres", d: "Algunas líneas tienen vagones solo para mujeres: los varones que se suben ahí pueden ser multados." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Go KL gratis", d: "Hay colectivos gratuitos que recorren el centro en circuitos." },
      { t: "Tránsito", d: "Las horas pico son muy lentas: para tramos cortos del centro, a veces conviene ir a pie." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "KLIA (KUL), terminales 1 y 2", d: "El aeropuerto internacional queda lejos del centro. El tren KLIA Ekspres llega a KL Sentral; también hay colectivos y autos por aplicación." },
      { t: "Subang (SZB)", d: "Más cerca de la ciudad, con pocos vuelos, sobre todo regionales." }
    ] },
    { icon: "🚕", title: "Taxis y autos por aplicación", items: [
      { t: "Grab", d: "Es la forma más usada: ves el precio antes de pedir." },
      { t: "Taxis de la calle", d: "Pedí que usen el taxímetro antes de subir." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Veredas y calor", d: "El centro viejo se recorre bien caminando, pero hace calor, llueve fuerte y algunas veredas se cortan." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* Teléfonos: civildefence.gov.my, rmp.gov.my y hkl.moh.gov.my (ver docs/fuentes-kualalumpur.md). */
  emergencies: [
    { n: "999", t: "Emergencias (policía, ambulancia y bomberos)" },
    { n: "03-2266 2222", t: "Policía de Malasia (central)" },
    { n: "03-2615 5555", t: "Hospital de Kuala Lumpur" },
    { n: "03-2687 1400", t: "Defensa Civil de Kuala Lumpur" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas y arrebatos", tone: "warn", items: [
      "Cuidado con los arrebatos desde motos: llevá la cartera del lado de la pared.",
      "Si tiran de tu bolso, soltalo: es peor que te arrastren."
    ] },
    { icon: "🎭", title: "Estafas típicas", tone: "warn", items: [
      "Desconocidos muy amables que te invitan a su casa a jugar a las cartas: así se pierde plata.",
      "Falsos policías de civil que piden ver tus documentos y la billetera: exigí ir a una comisaría.",
      "Taxistas que no quieren usar el taxímetro."
    ] },
    { icon: "🌙", title: "De noche y con lluvia", tone: "warn", items: [
      "Evitá callejones y estacionamientos oscuros y vacíos.",
      "Con las lluvias fuertes las veredas se vuelven muy resbaladizas."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Llevá el pasaporte o una copia: la policía puede pedirlo.",
      "En templos y mezquitas, cubrí hombros y piernas y sacate el calzado cuando lo pidan.",
      "Viajá con un seguro que cubra atención médica."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Ringgit malasio (MYR), que se escribe RM." },
      { t: "Tarjetas", d: "Se aceptan en hoteles y centros comerciales. En puestos callejeros hace falta efectivo." },
      { t: "Propina", d: "No es costumbre. En algunos restaurantes ya suman un cargo por servicio." },
      { t: "Cajeros", d: "Usá los de bancos. Si te ofrecen cobrarte en tu moneda, elegí pagar en ringgit." }
    ] },
    { icon: "🍜", title: "Comer como local", items: [
      { t: "Kopitiam y mamak", d: "El kopitiam es el café tradicional; el mamak, el local popular de comida india musulmana." },
      { t: "Platos para probar", d: "Nasi lemak, roti canai, satay, Hokkien mee y té tarik." },
      { t: "La mano derecha", d: "Si comés con la mano o pasás algo, usá la derecha." }
    ] },
    { icon: "🕌", title: "Costumbres", items: [
      { t: "Ropa", d: "En mezquitas y templos, hombros y piernas cubiertos. En las mezquitas suelen prestar ropa." },
      { t: "Zapatos", d: "Se sacan al entrar a casas, templos y mezquitas." },
      { t: "Viernes", d: "El rezo del viernes al mediodía puede cerrar mezquitas a las visitas." }
    ] },
    { icon: "🌦️", title: "Clima y agua", items: [
      { t: "Todo el año", d: "Calor y humedad, con lluvias fuertes, sobre todo a la tarde. Llevá paraguas." },
      { t: "Agua", d: "Mejor tomar agua embotellada o filtrada." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "240 V, enchufes de tres patas rectangulares, como en el Reino Unido." },
      { t: "Se maneja por la izquierda", d: "Mirá bien para los dos lados antes de cruzar." },
      { t: "Idioma", d: "El idioma oficial es el malayo. El inglés se entiende mucho." }
    ] }
  ]
};
