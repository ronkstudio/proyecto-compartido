/* Datos de la ciudad: Santiago de Chile (tarjeta #316).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-santiago.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.santiago = {
  id: "santiago",
  name: "Santiago de Chile",
  fullName: "Santiago de Chile",
  country: "Chile",
  tz: "America/Santiago",
  currency: "CLP",
  tagline: "Cerros en la ciudad, cordillera nevada y mar a un paso",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#c0392b", desc: "Centro histórico, museos, barrios y cerros" },
    { id: "comer", name: "Dónde comer", icon: "🥟", color: "#d1552f", desc: "Empanadas, mariscos, cocina chilena y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, terrazas y clubes" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Funicular, teleférico, viñas y recorridos" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Valparaíso, viñas, cordillera y nieve" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, artesanías, almacenes y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, hípica, senderos y nieve" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Parques, museos para chicos, cines y espectáculos" }
  ],

  /* Los lugares están en data/santiago-lugares.js. */
  places: [],

  /* Barrios (Wikipedia y Wikivoyage, leídos el 4/12/2026). */
  barrios: [
    { name: "Centro Histórico", vibe: "Plaza de Armas y gobierno", desc: "El núcleo de la ciudad: la catedral, La Moneda, museos y calles peatonales.", stay: "Muy bien conectado; mucho movimiento de día y más vacío de noche." },
    { name: "Lastarria y Bellas Artes", vibe: "Cafés, cultura y paseo", desc: "Calles angostas junto al Parque Forestal y el cerro Santa Lucía, con cafés, cines y museos.", stay: "Muy buscado para recorrer a pie." },
    { name: "Bellavista y cerro San Cristóbal", vibe: "Bohemia y miradores", desc: "El barrio de bares y murales al pie del cerro, con La Chascona y el funicular.", stay: "Mucha vida de noche: puede haber ruido." },
    { name: "Providencia", vibe: "Comercios y buena comida", desc: "Comuna ordenada y arbolada, con restaurantes, bares y el Costanera Center.", stay: "Cómoda y entre las más seguras." },
    { name: "Las Condes y Vitacura", vibe: "Lo moderno y lo caro", desc: "Torres, hoteles grandes, parques y restaurantes de nivel alto.", stay: "Hoteles de precio alto." },
    { name: "Barrio Italia y Ñuñoa", vibe: "Diseño y barrio", desc: "Casonas con tiendas y cafés en Barrio Italia, y la vida de barrio de Ñuñoa.", stay: "Tranquilo y con buena comida." },
    { name: "Yungay y Brasil", vibe: "Patrimonio y museos", desc: "Barrios antiguos con casonas, el Museo de la Memoria y el Parque Quinta Normal.", stay: "Opciones económicas; de noche, con atención." },
    { name: "Estación Central y sur", vibe: "Terminales y grandes parques", desc: "La estación, las terminales de buses y el Parque O'Higgins.", stay: "Práctico para salir temprano en bus." },
    { name: "Fuera de Santiago", vibe: "Mar, viñas y cordillera", desc: "Valparaíso, Viña del Mar, las viñas, el Cajón del Maipo y los centros de nieve.", stay: "Para visitar en el día o pasar una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Santiago en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Plaza de Armas" },
      { when: "Mediodía", ref: "Mercado Central" },
      { when: "Tarde", ref: "Cerro Santa Lucía" },
      { when: "Atardecer", ref: "Funicular de Santiago" },
      { when: "De noche", ref: "Barrio Bellavista" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Palacio de La Moneda" },
      { when: "Día 1 · mediodía", ref: "Plaza de Armas" },
      { when: "Día 1 · tarde", ref: "Barrio Lastarria" },
      { when: "Día 2 · mañana", ref: "La Chascona" },
      { when: "Día 2 · tarde", ref: "Parque Metropolitano de Santiago" },
      { when: "Día 2 · atardecer", ref: "Gran Torre Santiago" },
      { when: "Día 3 · mañana", ref: "Valparaíso" },
      { when: "Día 3 · tarde", ref: "Viña del Mar" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Chileno de Arte Precolombino" },
      { when: "Mediodía", ref: "Mercado Central" },
      { when: "Tarde", ref: "Museo de la Memoria y los Derechos Humanos" },
      { when: "Tarde", ref: "Costanera Center" },
      { when: "De noche", ref: "Teatro Municipal de Santiago" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Cerro Santa Lucía" },
      { when: "De noche", ref: "Galindo" },
      { when: "De noche", ref: "Azotea Matilde" },
      { when: "Trasnoche", ref: "Maestra Vida" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café Colonia" },
      { when: "Mediodía", ref: "Mercado Central" },
      { when: "Tarde", ref: "Emporio La Rosa" },
      { when: "De noche", ref: "Galindo" }
    ] },
    { id: "gratis", name: "Santiago gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Museo de la Memoria y los Derechos Humanos" },
      { when: "Mediodía", ref: "Museo Nacional de Bellas Artes" },
      { when: "Tarde", ref: "Parque Forestal" },
      { when: "Atardecer", ref: "Cerro Santa Lucía" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo Interactivo Mirador" },
      { when: "Tarde", ref: "Zoológico Nacional" },
      { when: "Atardecer", ref: "Funicular de Santiago" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikipedia: Metro de Santiago, Tarjeta bip!, Red Metropolitana de Movilidad, aeropuerto; Wikivoyage: Santiago. Leídos el 4/12/2026. */
  subte: [
    { line: "Línea 1", color: "#e2231a", route: "De poniente a oriente por la Alameda y Providencia", useful: "Estación Central, La Moneda, Baquedano, Tobalaba" },
    { line: "Línea 2", color: "#f5a800", route: "De norte a sur", useful: "Cementerios, Puente Cal y Canto, Franklin" },
    { line: "Línea 3", color: "#8b5a2b", route: "Del norte a La Reina pasando por el centro", useful: "Plaza de Armas, Ñuñoa" },
    { line: "Línea 5", color: "#00a550", route: "Del poniente al sur por el centro", useful: "Quinta Normal, Plaza de Armas, Bellas Artes" },
    { line: "Línea 6", color: "#8e44ad", route: "Cruza el sur y llega a Providencia", useful: "Franklin, Ñuñoa, Los Leones" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta bip!", d: "Es la tarjeta sin contacto del transporte público: se carga antes de viajar y sirve en el metro y en los buses." },
      { t: "Dónde conseguirla", d: "En las estaciones de metro se compra y se carga." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Siete líneas", d: "Cada línea tiene su número y su color. Es la red más extensa de Sudamérica." },
      { t: "Hora pico", d: "Se llena mucho y en verano hace calor: llevá la mochila adelante." }
    ] },
    { icon: "🚌", title: "Buses Red", items: [
      { t: "Se paga con bip!", d: "En el bus no se vende la tarjeta: comprala y cargala antes." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Arturo Merino Benítez (SCL)", d: "Está en Pudahuel, al noroeste. Hay buses al centro, traslados y taxis oficiales." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Apps", d: "Se usan las apps de viajes. Revisá la patente antes de subir." },
      { t: "En el aeropuerto", d: "Tomá el traslado en los mostradores oficiales." }
    ] },
    { icon: "🛣️", title: "Autopistas", items: [
      { t: "Peaje electrónico", d: "Las autopistas urbanas cobran con un aparato en el auto o con un pase. Preguntá en la agencia antes de salir." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "133", t: "Carabineros: policía" },
    { n: "131", t: "Ambulancia (SAMU)" },
    { n: "132", t: "Bomberos" },
    { n: "130", t: "CONAF: incendios forestales" }
  ],
  safety: [
    { icon: "👜", title: "Carteristas", tone: "warn", items: [
      "Cuidá el celular y la billetera en el centro, el metro y las multitudes.",
      "Evitá mostrar joyas o relojes caros en la calle."
    ] },
    { icon: "✅", title: "Una ciudad bastante segura", tone: "ok", items: [
      "Para la región es una ciudad segura; Providencia y Vitacura están entre las zonas más tranquilas.",
      "De noche evitá los parques y las calles vacías."
    ] },
    { icon: "💱", title: "Cambio de plata", tone: "warn", items: [
      "Cambiá solo en casas de cambio o bancos, nunca con quien te lo ofrece en la calle."
    ] },
    { icon: "🌎", title: "Sismos y aire", tone: "warn", items: [
      "Chile es zona sísmica: ante un temblor fuerte mantené la calma y seguí las indicaciones del lugar.",
      "En invierno puede haber mucha contaminación del aire."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Chile", items: [
      { t: "Requisitos según tu pasaporte", d: "Revisá en la web oficial del consulado qué documento o visa necesitás antes de comprar pasajes." },
      { t: "Control de alimentos", d: "No se pueden ingresar frutas, verduras ni productos de origen animal sin declararlos." },
      { t: "Papel de ingreso", d: "Guardá el comprobante que te dan al entrar: te lo pueden pedir al salir." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso chileno (CLP), con el símbolo $." },
      { t: "Tarjeta y efectivo", d: "Se paga con tarjeta en muchos lugares; en ferias y puestos conviene tener efectivo." },
      { t: "Propina", d: "En restaurantes se acostumbra dejar propina; suelen preguntar si querés incluirla." }
    ] },
    { icon: "🥟", title: "Comer como local", items: [
      { t: "Empanadas", d: "La de pino lleva carne y cebolla, y se come mucho en las fiestas de septiembre." },
      { t: "Almacenes", d: "Los almacenes de barrio venden pan, bebidas y lo básico." },
      { t: "Mariscos", d: "El Mercado Central es el clásico para probar pescados y mariscos." }
    ] },
    { icon: "☀️", title: "Clima", items: [
      { t: "Estaciones al revés del norte", d: "Verano de diciembre a marzo, seco y caluroso; invierno de junio a septiembre, fresco y con lluvias." },
      { t: "Sol fuerte", d: "Usá protector solar, sobre todo en la montaña." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla castellano, rápido y con muchas palabras propias de Chile." },
      { t: "Verano en el metro", d: "Llevá agua cuando hace calor." }
    ] }
  ]
};
