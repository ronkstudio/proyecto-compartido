/* Datos de la ciudad: Cusco (tarjeta #401).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-cusco.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.cusco = {
  id: "cusco",
  name: "Cusco",
  fullName: "Cusco",
  country: "Perú",
  tz: "America/Lima",
  currency: "PEN",
  tagline: "La capital inca, el Valle Sagrado y Machu Picchu",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#c0392b", desc: "Plazas, sitios incas, iglesias, museos y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🍲", color: "#d1552f", desc: "Cocina cusqueña, de autor, del mundo y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, pisco, música en vivo y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Caminatas, excursiones guiadas, trenes y talleres" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Valle Sagrado, Machu Picchu y montañas de colores" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, posadas y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, textiles, alpaca, bodegas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🥾", color: "#0b7285", desc: "Trekking, rafting, bici y fútbol en altura" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Danzas, cines, planetario, chicos y relax" }
  ],

  /* Los lugares están en data/cusco-lugares.js. */
  places: [],

  /* Barrios (Wikivoyage, leído el 11/12/2026). */
  barrios: [
    { name: "Plaza de Armas", vibe: "El corazón del Cusco", desc: "Catedral, portales, museos, restaurantes y casi todo a pie.", stay: "Muy céntrico y animado, también de noche." },
    { name: "San Blas", vibe: "Artesanos y bohemia", desc: "Calles empinadas de casas blancas, talleres, cafés y miradores.", stay: "Lindo para dormir, con muchas escaleras." },
    { name: "San Pedro y San Francisco", vibe: "Mercado y vida local", desc: "El gran mercado, el convento de San Francisco y calles comerciales.", stay: "Cerca del centro y más económico; andá con atención de noche." },
    { name: "San Cristóbal y Santa Ana", vibe: "Las alturas del centro", desc: "Barrios en la ladera, con vistas y muchos hostels.", stay: "Preparate para subir escaleras." },
    { name: "Avenida El Sol y Qoricancha", vibe: "Templo del sol y bancos", desc: "El Qoricancha, textiles, bancos y casas de cambio.", stay: "Práctico y bien conectado." },
    { name: "Wanchaq y La Cultura", vibe: "El Cusco de todos los días", desc: "Estadio, centros comerciales, supermercados y terminales.", stay: "Más tranquilo y económico, a un viaje corto del centro." },
    { name: "Sacsayhuamán y alrededores", vibe: "Ruinas sobre la ciudad", desc: "La fortaleza, Qenko, Tambomachay y el Cristo Blanco.", stay: "Es para visitar de día." },
    { name: "Pisac", vibe: "Mercado y andenes", desc: "Pueblo del Valle Sagrado con ruinas en la montaña.", stay: "Tranquilo y buena base para el valle." },
    { name: "Urubamba y Maras", vibe: "Valle, sal y campo", desc: "El centro del Valle Sagrado, las salineras, Moray y Chinchero.", stay: "Más bajo que Cusco, bueno para aclimatarse." },
    { name: "Ollantaytambo", vibe: "Pueblo inca vivo", desc: "Calles incas, la fortaleza y la estación de tren.", stay: "Ideal para tomar el tren temprano." },
    { name: "Machu Picchu Pueblo", vibe: "Al pie de la ciudadela", desc: "También llamado Aguas Calientes: tren, termas y buses a Machu Picchu.", stay: "Conviene una noche para subir temprano." },
    { name: "Fuera de Cusco", vibe: "Montañas y caminos", desc: "Montañas de colores, lagunas, ruinas del sur y los caminos incas.", stay: "Excursiones de un día o más." }
  ],

  itineraries: [
    { id: "1-dia", name: "Cusco en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Qoricancha y Santo Domingo" },
      { when: "Mediodía", ref: "Plaza de Armas del Cusco" },
      { when: "Tarde", ref: "Sacsayhuamán" },
      { when: "Atardecer", ref: "Cristo Blanco" },
      { when: "De noche", ref: "Calle Hatun Rumiyoc y la piedra de los doce ángulos" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Plaza de Armas del Cusco" },
      { when: "Día 1 · mediodía", ref: "Mercado de San Pedro" },
      { when: "Día 1 · tarde", ref: "Qoricancha y Santo Domingo" },
      { when: "Día 2 · mañana", ref: "Pueblo de Pisac" },
      { when: "Día 2 · tarde", ref: "Ruinas de Ollantaytambo" },
      { when: "Día 3 · mañana", ref: "Machu Picchu" },
      { when: "Día 3 · tarde", ref: "Machu Picchu Pueblo (Aguas Calientes)" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Qoricancha y Santo Domingo" },
      { when: "Mediodía", ref: "Puestos del mercado de San Pedro" },
      { when: "Tarde", ref: "Museo de Arte Precolombino" },
      { when: "Tarde", ref: "Catedral del Cusco" },
      { when: "De noche", ref: "Centro Qosqo de Arte Nativo" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Mirador de San Blas" },
      { when: "De noche", ref: "Pachapapa" },
      { when: "De noche", ref: "Limbus Restobar" },
      { when: "Trasnoche", ref: "Ukukus" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "ChocoMuseo" },
      { when: "Mediodía", ref: "Puestos del mercado de San Pedro" },
      { when: "Tarde", ref: "Café Ayllu" },
      { when: "De noche", ref: "Pachapapa" }
    ] },
    { id: "gratis", name: "Cusco gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Plaza de Armas del Cusco" },
      { when: "Mediodía", ref: "Mercado de San Pedro" },
      { when: "Tarde", ref: "Plaza de San Blas" },
      { when: "Atardecer", ref: "Cristo Blanco" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Awana Kancha" },
      { when: "Mediodía", ref: "ChocoMuseo" },
      { when: "Tarde", ref: "Planetario de Cusco" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Cusco (llegada, trenes, buses y taxis). Leído el 11/12/2026. Cusco no tiene metro. */
  subte: [
    { line: "Tren a Machu Picchu", color: "#2f9e44", route: "Desde Poroy, Ollantaytambo o Urubamba hasta Machu Picchu Pueblo", useful: "PeruRail e Inca Rail" }
  ],
  transport: [
    { icon: "🚶", title: "A pie: lo primero", items: [
      { t: "El centro se camina", d: "Entre la Plaza de Armas, San Blas y San Pedro se va a pie, con calma por la altura." },
      { t: "Escaleras", d: "Muchas calles son empinadas y de piedra: llevá calzado cómodo." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Acordá antes", d: "Los taxis no tienen reloj: preguntá el precio antes de subir." },
      { t: "De noche", d: "Pedí el taxi en tu alojamiento o en el local." }
    ] },
    { icon: "🚌", title: "Valle Sagrado", items: [
      { t: "Combis y autos compartidos", d: "Salen hacia Pisac, Urubamba, Ollantaytambo y Chinchero desde paraderos distintos según el destino." }
    ] },
    { icon: "🚆", title: "Tren a Machu Picchu", items: [
      { t: "Comprá con tiempo", d: "Los pasajes tienen horario y se agotan en temporada alta. Llevá el pasaporte." },
      { t: "Desde dónde sale", d: "Según la época y la empresa sale de Poroy, Ollantaytambo o Urubamba: miralo en tu pasaje." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Velasco Astete (CUZ)", d: "Está dentro de la ciudad, a un viaje corto del centro en taxi." }
    ] },
    { icon: "🚍", title: "Buses de larga distancia", items: [
      { t: "Terminal terrestre", d: "Salen a Lima, Puno, Arequipa y Bolivia. Mirá desde qué terminal sale tu empresa." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "105", t: "Policía" },
    { n: "106", t: "Ambulancia (SAMU)" },
    { n: "116", t: "Bomberos" },
    { n: "113", t: "Salud: orientación" }
  ],
  safety: [
    { icon: "⛰️", title: "La altura", tone: "warn", items: [
      "Cusco está a unos 3400 metros: el primer día descansá, comé liviano y tomá agua.",
      "Si tenés problemas del corazón o de los pulmones, consultá a un médico antes de viajar.",
      "Con dolor de cabeza fuerte, falta de aire o confusión, buscá atención médica."
    ] },
    { icon: "👜", title: "Robos al paso", tone: "warn", items: [
      "Cuidá la mochila y el celular en el mercado, las combis y las multitudes.",
      "De noche volvé en taxi si el camino es oscuro o con muchas escaleras."
    ] },
    { icon: "💱", title: "Cajeros y billetes", tone: "warn", items: [
      "Usá cajeros dentro de bancos y mirá que nadie te siga.",
      "Revisá los billetes: pueden circular falsos."
    ] },
    { icon: "✅", title: "Agencias y entradas", tone: "ok", items: [
      "Contratá excursiones en agencias establecidas y pedí por escrito qué incluye.",
      "Comprá las entradas de Machu Picchu en la web oficial o con tu agencia."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Perú", items: [
      { t: "Requisitos según tu pasaporte", d: "Revisá en la web oficial del consulado qué documento o visa necesitás antes de comprar pasajes." },
      { t: "Papel de ingreso", d: "Mirá cuántos días te dieron al entrar y guardá el comprobante si te lo entregan." }
    ] },
    { icon: "🎟️", title: "Entradas", items: [
      { t: "Boleto turístico", d: "Una sola entrada para varios sitios y museos del Cusco y del Valle Sagrado; hay completo y parcial." },
      { t: "Machu Picchu", d: "Tiene cupo por día y horario de ingreso: comprá con anticipación." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Sol peruano (PEN), con el símbolo S/." },
      { t: "Tarjeta y efectivo", d: "Se paga con tarjeta en locales grandes; en mercados, combis y bodegas conviene tener efectivo." },
      { t: "Propina", d: "No es obligatoria; en restaurantes y con los guías se suele dejar algo." }
    ] },
    { icon: "🌦️", title: "Clima", items: [
      { t: "Dos temporadas", d: "De mayo a octubre es seco, con días de sol y noches frías. De noviembre a abril llueve más." },
      { t: "Abrigo y sol", d: "Vestite en capas: el sol pega fuerte y a la sombra hace frío." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla castellano y también quechua." },
      { t: "Bodegas", d: "Las bodegas de barrio venden agua, pan y lo básico." }
    ] }
  ]
};
