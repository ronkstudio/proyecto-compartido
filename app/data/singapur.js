/* Datos de la ciudad: Singapur (tarjeta #280).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-singapur.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.singapur = {
  id: "singapur",
  name: "Singapur",
  fullName: "Singapur",
  country: "Singapur",
  tz: "Asia/Singapore",
  currency: "SGD",
  tagline: "Jardines, hawker centres y barrios de todo el mundo en una isla chica",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🌆", color: "#c0392b", desc: "Jardines, templos, barrios históricos y museos" },
    { id: "comer", name: "Dónde comer", icon: "🍜", color: "#d1552f", desc: "Hawker centres, cocina china, malaya e india, y restaurantes" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, terrazas, música y paseos nocturnos" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#1f9d8a", desc: "Paseos en bote, cruceros, miradores y recorridos a pie" },
    { id: "escapadas", name: "Excursiones", icon: "🏝️", color: "#3a9a3f", desc: "Islas, reservas naturales y salidas en el día" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y resorts" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Centros comerciales, mercados, minimarkets y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🚴", color: "#0b7285", desc: "Parques para correr, playas, ciclovías y deportes de agua" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Parques, zoológicos, acuarios y planes con chicos" }
  ],

  /* Los lugares están en data/singapur-lugares.js. */
  places: [],

  /* Barrios (Wikipedia: Chinatown, Little India, Kampong Glam, Marina Bay, Orchard Road, Sentosa, Clarke Quay; leídos el 3/12/2026). */
  barrios: [
    { name: "Marina Bay", vibe: "El centro nuevo", desc: "Zona construida sobre tierra ganada al mar, con Gardens by the Bay, el hotel Marina Bay Sands y las torres financieras.", stay: "Cómodo para ver lo moderno; los hoteles suelen ser caros." },
    { name: "Chinatown", vibe: "Templos y calles de tiendas", desc: "Barrio histórico de calles con casas bajas, mercados tradicionales y templos como el Thian Hock Keng y el Sri Mariamman.", stay: "Buena ubicación y hoteles de precio medio, con mucha comida cerca." },
    { name: "Little India", vibe: "Mercados y templos hindúes", desc: "Barrio al este del río Singapur, conocido por sus mercados (como Tekka) y por fiestas como Deepavali y Thaipusam.", stay: "Hostels y hoteles baratos, con metro a mano." },
    { name: "Kampong Glam", vibe: "El barrio malayo-musulmán", desc: "El barrio malayo-musulmán de la ciudad, al norte de Little India, con la Mezquita del Sultán.", stay: "Barrio animado con hostels y cafés." },
    { name: "Clarke Quay y el río", vibe: "Muelles y bares sobre el agua", desc: "Muelles históricos sobre el río Singapur (Clarke Quay, Boat Quay), hoy con restaurantes y bares.", stay: "Movido de noche; hay hoteles de todos los precios cerca." },
    { name: "Orchard Road", vibe: "Shopping y centros comerciales", desc: "Avenida de unos 2,5 km con tiendas, centros comerciales, restaurantes y cafés; es muy popular de noche entre los jóvenes.", stay: "Hoteles de precio medio y alto, con metro en la misma avenida." },
    { name: "Sentosa", vibe: "La isla de los parques", desc: "Isla al sur de Singapur con una playa protegida de 2,5 km, Universal Studios, un teleférico, fuertes y hoteles.", stay: "Resorts; también se puede visitar en el día." },
    { name: "Fuera del centro", vibe: "Zoológico, aeropuerto y naturaleza", desc: "Lugares a unos 20 a 40 minutos del centro: el aeropuerto de Changi, el zoológico, reservas y otras islas.", stay: "Para visitar en el día." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/singapur-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Singapur en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Chinatown" },
      { when: "Mediodía", ref: "Maxwell Food Centre" },
      { when: "Tarde", ref: "Mezquita del Sultán" },
      { when: "Atardecer", ref: "Gardens by the Bay" },
      { when: "De noche", ref: "Marina Bay Sands" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Chinatown" },
      { when: "Día 1 · mediodía", ref: "Maxwell Food Centre" },
      { when: "Día 1 · tarde", ref: "Little India" },
      { when: "Día 1 · tarde", ref: "Mezquita del Sultán" },
      { when: "Día 2 · mañana", ref: "Jardín Botánico de Singapur" },
      { when: "Día 2 · tarde", ref: "Orchard Road" },
      { when: "Día 2 · noche", ref: "Gardens by the Bay" },
      { when: "Día 3 · mañana", ref: "Isla de Sentosa" },
      { when: "Día 3 · tarde", ref: "Merlion Park" },
      { when: "Día 3 · noche", ref: "Clarke Quay" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Nacional de Singapur" },
      { when: "Mediodía", ref: "Lau Pa Sat" },
      { when: "Tarde", ref: "Galería Nacional de Singapur" },
      { when: "Tarde", ref: "Museo ArtScience" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Merlion Park" },
      { when: "De noche", ref: "Lau Pa Sat" },
      { when: "De noche", ref: "Gardens by the Bay" },
      { when: "Trasnoche", ref: "CÉ LA VI" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Amoy Street Food Centre" },
      { when: "Mediodía", ref: "Maxwell Food Centre" },
      { when: "De noche", ref: "Lau Pa Sat" }
    ] },
    { id: "gratis", name: "Singapur gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Jardín Botánico de Singapur" },
      { when: "Mediodía", ref: "Chinatown" },
      { when: "Tarde", ref: "Merlion Park" },
      { when: "De noche", ref: "Marina Bay Sands" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Zoo de Singapur" },
      { when: "Tarde", ref: "Gardens by the Bay" },
      { when: "De noche", ref: "Isla de Sentosa" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikipedia: Mass Rapid Transit (Singapore), EZ-Link, Changi Airport (leídos el 3/12/2026). Las estaciones salen de OpenStreetMap. */
  subte: [
    { line: "Línea Norte–Sur", color: "#d42e12", route: "Marina South Pier – Jurong East – Woodlands", useful: "Marina Bay, Raffles Place, City Hall, Dhoby Ghaut, Orchard" },
    { line: "Línea Este–Oeste", color: "#009645", route: "Tuas Link – Pasir Ris, con ramal a Changi Airport", useful: "Bugis (Kampong Glam), Tanjong Pagar, Outram Park, Changi Airport" },
    { line: "Línea Noreste", color: "#9900aa", route: "HarbourFront – Punggol", useful: "Chinatown, Clarke Quay, Little India, Dhoby Ghaut, HarbourFront (hacia Sentosa)" },
    { line: "Línea Circular", color: "#fa9e0d", route: "Un anillo que conecta las demás líneas", useful: "Dhoby Ghaut, Esplanade, Bayfront (Marina Bay Sands), HarbourFront" },
    { line: "Línea Downtown", color: "#005ec4", route: "Bukit Panjang – Expo", useful: "Chinatown, Bugis, Bayfront, Little India, Botanic Gardens" },
    { line: "Línea Thomson–Costa Este", color: "#9d5b25", route: "Woodlands North – Bayshore", useful: "Orchard, Gardens by the Bay, Marina Bay, Botanic Gardens" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta de transporte", d: "El sistema funciona con tarjetas sin contacto para MRT (metro), LRT, buses y el tren de Sentosa. Las vende SimplyGo, una empresa de la autoridad de transporte (LTA)." },
      { t: "Tarjeta bancaria", d: "También se puede pagar con una tarjeta bancaria sin contacto en el sistema SimplyGo (Mastercard, Visa y Nets). Preguntá en tu banco si la tuya sirve y si cobra comisión en el exterior." },
      { t: "Apoyar al subir y al bajar", d: "En el metro y en los buses hay que apoyar la tarjeta al entrar y al salir, para que cobren el viaje real." },
      { t: "Pase turístico", d: "Existe un Singapore Tourist Pass con viajes ilimitados, lanzado en 2007; revisá en la web de la autoridad de transporte si sigue vigente y cuánto cuesta." }
    ] },
    { icon: "🚇", title: "Metro (MRT)", items: [
      { t: "Seis líneas", d: "La red tiene seis líneas y llega a casi toda la isla principal." },
      { t: "Trenes sin conductor", d: "Las líneas Noreste, Circular, Downtown y Thomson–Costa Este son automáticas. Las estaciones son frescas y están muy señalizadas." },
      { t: "Más líneas en camino", d: "Hay dos líneas y varias extensiones en construcción: revisá el mapa oficial de la LTA antes de viajar." }
    ] },
    { icon: "🚌", title: "Buses", items: [
      { t: "Muchas rutas", d: "Los buses los operan varias empresas y todos aceptan la misma tarjeta de transporte. Una app de mapas te dice qué número tomar." }
    ] },
    { icon: "✈️", title: "Aeropuerto de Changi", items: [
      { t: "Changi (SIN)", d: "El aeropuerto está a unos 24 km al este del centro y es de los más importantes de la región. La Línea Este–Oeste llega al aeropuerto con un ramal." },
      { t: "Taxis y apps", d: "Hay taxis en la parada oficial del aeropuerto y apps de transporte. Usá solo la fila oficial." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Taxis", d: "Usan taxímetro y se toman en paradas o con una app. De noche y con lluvia cuesta conseguirlos." },
      { t: "Apps", d: "Funcionan aplicaciones de transporte: bajá una antes de viajar." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Calor y lluvia", d: "La temperatura suele ir de 25 a 33 °C, con mucha humedad y lluvias frecuentes: llevá paraguas y tomá agua." },
      { t: "Pasajes cubiertos", d: "Muchos centros comerciales y estaciones se conectan por pasajes bajo techo: aprovechalos para escapar del sol y la lluvia." },
      { t: "Distancias", d: "La isla es chica pero no todo está cerca a pie; el metro conecta casi todo." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* Wikipedia: Telephone numbers in Singapore (leído el 3/12/2026). */
  emergencies: [
    { n: "999", t: "Policía" },
    { n: "995", t: "Bomberos y ambulancia de emergencia" },
    { n: "1777", t: "Ambulancia sin emergencia" },
    { n: "1800 255 0000", t: "Policía: línea para consultas y denuncias sin emergencia" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad muy turística", tone: "ok", items: [
      "Las zonas turísticas están cuidadas y con mucha gente a toda hora.",
      "Igual, cuidá el celular y la billetera como en cualquier ciudad grande."
    ] },
    { icon: "📄", title: "Leyes y costumbres", tone: "warn", items: [
      "Singapur tiene reglas estrictas sobre drogas, vapeadores, tirar basura y otras conductas: antes de viajar, mirá la web oficial del gobierno (ICA) y la de tu embajada.",
      "Si llevás medicamentos, revisá en la web oficial del gobierno si están permitidos."
    ] },
    { icon: "🌧️", title: "Calor y lluvia", tone: "warn", items: [
      "Hace calor y humedad todo el año, con lluvias fuertes sobre todo en la temporada de monzón del noreste (de mediados de noviembre a principios de marzo).",
      "Tomá agua seguido, usá protector solar y llevá paraguas."
    ] },
    { icon: "🧾", title: "Cuidado con estas cosas", tone: "warn", items: [
      "En algunas tiendas de electrónica para turistas hubo casos de precios inflados y presiones para comprar: compará antes y pedí siempre el ticket.",
      "Desconfiá de mensajes o llamadas que se hacen pasar por la policía o un banco y te piden datos o pagos.",
      "Pedí taxis en las paradas oficiales o con una app."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Singapur", items: [
      { t: "Visa según tu pasaporte", d: "La mayoría de los visitantes entra sin visa por 30 o 90 días según la nacionalidad; algunos países necesitan una e-Visa. Revisá tu caso en la web oficial de inmigración (ICA) antes de comprar pasajes." },
      { t: "Webs falsas", d: "Usá solo la web oficial del gobierno para trámites." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dólar de Singapur (SGD), a veces escrito S$ para no confundirlo con otros dólares." },
      { t: "Tarjetas", d: "Se paga con tarjeta en casi todos lados; en los hawker centres y puestos chicos conviene tener efectivo." },
      { t: "Cambio de dinero", d: "Cambiá en casas de cambio autorizadas o en cajeros de bancos." }
    ] },
    { icon: "🍜", title: "Comer como local", items: [
      { t: "Hawker centres", d: "Son complejos con muchos puestos que venden platos variados y baratos; hay mesas compartidas. Es la forma más económica de probar de todo." },
      { t: "Minimarkets", d: "Los almacenes de barrio se llaman provision shops o minimarts: tienen agua, snacks y de todo un poco." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Todo el año", d: "El clima es tropical, cálido y húmedo todo el año, sin estaciones marcadas." },
      { t: "Lluvias", d: "De mediados de noviembre a principios de marzo hay más lluvia (monzón del noreste); de junio a septiembre sopla el monzón del suroeste." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idiomas", d: "Se habla inglés en todos lados; también chino mandarín, malayo y tamil. Es común oír Singlish, el inglés informal de la calle." },
      { t: "Agua", d: "Preguntá en tu hospedaje si el agua de la canilla se puede tomar." },
      { t: "Baños", d: "Hay baños en centros comerciales, hawker centres y estaciones." }
    ] }
  ]
};
