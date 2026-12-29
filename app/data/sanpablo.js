/* Datos de la ciudad: San Pablo (tarjeta #388).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-sanpablo.md. Sin precios exactos ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.sanpablo = {
  id: "sanpablo",
  name: "San Pablo",
  fullName: "San Pablo",
  country: "Brasil",
  tz: "America/Sao_Paulo",
  currency: "BRL",
  tagline: "Una metrópolis de museos, comida del mundo y avenidas que no duermen",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏙️", color: "#2f6f4e", desc: "Avenida Paulista, museos, parques, miradores y barrios con historia" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Pizza, sándwich de mortadela, cocina japonesa, árabe y brasileña" },
    { id: "noche", name: "Noche", icon: "🎶", color: "#8a4fd1", desc: "Bares, música en vivo y calles con vida hasta tarde" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Caminatas por el centro, arte callejero y paseos guiados" },
    { id: "escapadas", name: "Excursiones", icon: "🌿", color: "#3a9a3f", desc: "Parques y pueblos cerca de la ciudad, para ir en el día" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostales y hoteles, con la Avenida Paulista como base" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Galerías, ferias, shoppings, almacenes y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, parques para correr y bicisendas" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatros, cines, salas de concierto y planes con chicos" }
  ],

  /* Los lugares están en data/sanpablo-lugares.js. */
  places: [],

  barrios: [
    { name: "Avenida Paulista", vibe: "El corazón cultural y financiero", desc: "La avenida de los museos, los centros culturales, los cines y las galerías, con la Rua Augusta y la Consolação a pocas cuadras.", stay: "La base más cómoda: metro en la avenida y todo a pie. Es más cara." },
    { name: "Centro histórico", vibe: "Historia, teatros y mucho movimiento", desc: "Sé, República, Luz y el Valle de Anhangabaú: catedral, teatro municipal, pinacoteca y el mercadón.", stay: "Muy bien conectado, pero de noche conviene moverse en taxi o app." },
    { name: "Liberdade y Bela Vista", vibe: "Japón, Italia y calles de comida", desc: "El barrio japonés con su feria de los sábados y el Bixiga, de tradición italiana, con cantinas y teatros.", stay: "Hay hostales y hoteles baratos cerca del metro Liberdade." },
    { name: "Ibirapuera y zona sur", vibe: "Parques y museos", desc: "El parque Ibirapuera, con museos y pabellones, y los barrios de Moema, Vila Mariana y Paraíso.", stay: "Zona tranquila y verde, cerca de Congonhas." },
    { name: "Vila Madalena y Pinheiros", vibe: "Arte callejero, bares y música", desc: "Callejones con murales, galerías y bares para salir de noche, sobre el río Pinheiros.", stay: "La zona más animada de noche; ideal si querés salir caminando." },
    { name: "Ipiranga y este", vibe: "Independencia, zoológico y barrios populares", desc: "El Museo del Ipiranga y el Parque de la Independencia, el zoológico y el Brás, famoso por sus ferias de ropa.", stay: "Se visita en el día; se duerme mejor en el centro o en la Paulista." },
    { name: "Fuera de San Pablo", vibe: "Para ir en el día", desc: "Excursiones a parques y ciudades cercanas.", stay: "Se vuelve a dormir en la ciudad." }
  ],

  itineraries: [
    { id: "1-dia", name: "San Pablo en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "MASP" },
      { when: "Mediodía", ref: "Mercado Municipal (Mercadão)" },
      { when: "Tarde", ref: "Parque Ibirapuera" },
      { when: "De noche", ref: "Beco do Batman" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "MASP" },
      { when: "Día 1 · tarde", ref: "Casa das Rosas" },
      { when: "Día 2 · mañana", ref: "Pinacoteca do Estado" },
      { when: "Día 2 · mediodía", ref: "Mercado Municipal (Mercadão)" },
      { when: "Día 2 · tarde", ref: "Theatro Municipal" },
      { when: "Día 3 · mañana", ref: "Parque Ibirapuera" },
      { when: "Día 3 · tarde", ref: "Beco do Batman" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "MASP" },
      { when: "Mañana", ref: "Museu do Futebol (Pacaembu)" },
      { when: "Mediodía", ref: "Mercado Municipal (Mercadão)" },
      { when: "Tarde", ref: "Pinacoteca do Estado" },
      { when: "De noche", ref: "Sala São Paulo" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Beco do Batman" },
      { when: "De noche", ref: "Tan Tan" },
      { when: "De noche", ref: "Guilhotina Bar" },
      { when: "Trasnoche", ref: "Vila Madalena de noche" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Padaria Bella Paulista" },
      { when: "Mediodía", ref: "Mercado Municipal (Mercadão)" },
      { when: "De noche", ref: "Famiglia Mancini" }
    ] },
    { id: "gratis", name: "San Pablo gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Parque Ibirapuera" },
      { when: "Mediodía", ref: "Avenida Paulista" },
      { when: "Tarde", ref: "Beco do Batman" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Parque Ibirapuera" },
      { when: "Tarde", ref: "Catavento Cultural" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: São Paulo, sección "Get around" (leído el 8/12/2026). Colores: los de cada línea. */
  subte: [
    { line: "Línea 1 Azul", color: "#0455a1", route: "De norte a sur por el centro", useful: "Terminal Tietê, Luz, Sé, Liberdade, Paraíso y terminal Jabaquara" },
    { line: "Línea 2 Verde", color: "#007e5e", route: "Por toda la Avenida Paulista", useful: "Consolação, Trianon-MASP, Brigadeiro y Paraíso" },
    { line: "Línea 3 Roja", color: "#ee372f", route: "De este a oeste por el centro", useful: "Brás, Sé, República y terminal Barra Funda" },
    { line: "Línea 4 Amarilla", color: "#ffd100", route: "Del centro al oeste", useful: "República, Paulista, Faria Lima y Butantã" },
    { line: "Línea 5 Lila", color: "#9b3894", route: "Por la zona sur", useful: "Santo Amaro, Eucaliptos (cerca de Ibirapuera) y Chácara Klabin" },
    { line: "Línea 6 Naranja", color: "#f47b20", route: "Del oeste al noroeste", useful: "Línea con horario reducido: confirmá antes de usarla" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar", items: [
      { t: "Bilhete Único", d: "Es la tarjeta de transporte de la ciudad, con descuento al combinar colectivo y tren. Los turistas solo la consiguen en una tienda de SPTrans con el pasaporte, así que para pocos días suele no valer la pena." },
      { t: "Boleto común", d: "El metro y los trenes tienen una tarifa única para todo el sistema, y los colectivos también. Podés cambiar de línea sin pagar de nuevo mientras no salgas de la estación." },
      { t: "Sin contacto", d: "Algunas estaciones y colectivos aceptan tarjeta sin contacto: buscá el cartel o el molinete con el símbolo." }
    ] },
    { icon: "🚇", title: "Metro y trenes", items: [
      { t: "Cuatro líneas útiles", d: "La Azul (1), la Verde (2, por la Avenida Paulista), la Roja (3) y la Amarilla (4) cubren casi todo lo turístico." },
      { t: "Trenes", d: "Las líneas 7 a 13 son trenes de cercanías: son confiables, pero de noche las que van a la periferia pueden ser peligrosas." },
      { t: "Horario", d: "Funcionan desde la madrugada hasta cerca de la medianoche. Después, taxi o app." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Cómo se usan", d: "El cartel de adelante dice el destino final y los de los costados las avenidas principales. Los colectivos paran de circular de madrugada, salvo el servicio nocturno." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Guarulhos (GRU)", d: "Es el internacional, a unos 40 km del centro. Hay buses que llegan al metro y la línea 13 de tren llega a Brás, Luz y Barra Funda." },
      { t: "Congonhas (CGH)", d: "Recibe vuelos dentro de Brasil y queda mucho más cerca del centro. Se llega en colectivo por la Avenida Paulista o por el monorriel de la línea 17." }
    ] },
    { icon: "🚲", title: "Bici y a pie", items: [
      { t: "Bicicleta", d: "Hay una red de bicisendas, sobre todo en el centro y a lo largo del río Pinheiros. En el metro se permite llevar bici en ciertos horarios." },
      { t: "A pie", d: "La Avenida Paulista es plana y se camina muy bien. Cuidá los cruces: muchos autos no frenan en las cebras sin semáforo." },
      { t: "Auto", d: "No conviene alquilar: el tránsito es pesado y estacionar es caro. Taxi o app son más cómodos." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* Teléfonos: 190, 192, 193 y 180 (números nacionales, igual que en Río: docs/fuentes-rio.md). DEATUR: Wikivoyage São Paulo (leído el 8/12/2026). */
  emergencies: [
    { n: "190", t: "Policía Militar (emergencias)" },
    { n: "192", t: "Ambulancia (SAMU)" },
    { n: "193", t: "Bomberos" },
    { n: "+55 11 3120-4417", t: "DEATUR: comisaría especializada en atención al turista, en la calle Cantareira" },
    { n: "180", t: "Violencia contra la mujer" }
  ],
  safety: [
    { icon: "✅", title: "Zonas más seguras", tone: "ok", items: [
      "La Avenida Paulista y sus calles cercanas tienen mucha gente y mucho control policial, y suelen ser más seguras que el resto de la ciudad.",
      "El metro es seguro. Los trenes que van a barrios alejados pueden ser peligrosos de noche."
    ] },
    { icon: "📱", title: "Celular y cosas de valor", tone: "warn", items: [
      "Hay robos de celulares en la calle, a veces de chicos en bicicleta. Si necesitás mirarlo, entrá a un local o a un shopping.",
      "No saques mucha plata ni uses joyas o ropa llamativa.",
      "Usá cajeros dentro de shoppings o en lugares con gente, sobre todo de noche."
    ] },
    { icon: "🌙", title: "Centro y de noche", tone: "warn", items: [
      "El centro histórico es muy lindo de día, pero de noche y en calles vacías conviene evitarlo o ir en taxi o app.",
      "Evitá caminar solo en zonas desiertas, y no te quedes esperando solo en una parada de colectivo de noche."
    ] },
    { icon: "⚠️", title: "Estafas comunes en la Paulista", tone: "warn", items: [
      "Alguien que pide plata para chicos o para el estudio de una hija, o que ofrece medirte la presión: decí “no, gracias” y seguí.",
      "No aceptes ayuda de desconocidos demasiado amables; preferí siempre a un empleado identificado."
    ] },
    { icon: "⚽", title: "Fútbol y tormentas", tone: "warn", items: [
      "No uses la camiseta de un equipo en un día de partido cerca de hinchas rivales.",
      "De diciembre a marzo hay tormentas fuertes e inundaciones: la Defensa Civil manda alertas al celular."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Real brasileño (BRL), con centavos." },
      { t: "Tarjetas", d: "Se aceptan casi en todos lados. Llevá algo de efectivo para ferias y puestos chicos." },
      { t: "Propina", d: "En muchos restaurantes ya viene sumado un porcentaje por el servicio en la cuenta: fijate antes de dejar más." }
    ] },
    { icon: "🍕", title: "Comer en San Pablo", items: [
      { t: "Comida del mundo", d: "Hay más descendientes de italianos que en cualquier ciudad de Italia, la mayor comunidad japonesa fuera de Japón y fuerte presencia árabe: se come muy bien de todo." },
      { t: "Padarias", d: "Las panaderías son lugares para desayunar, almorzar y tomar algo; muchas abren hasta muy tarde." }
    ] },
    { icon: "⛅", title: "Clima y cuándo venir", items: [
      { t: "Mejor época", d: "De mayo a agosto: días secos y frescos." },
      { t: "Verano", d: "De noviembre a febrero hace calor y hay tormentas fuertes, con lluvia casi todos los días." },
      { t: "Garúa", d: "La ciudad tiene fama de garúa y el tiempo cambia mucho en el día: llevá un abrigo liviano." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "En la ciudad suele ser de 127 V; casi todos los aparatos nuevos aceptan los dos voltajes. Enchufes de tres patas redondas: llevá adaptador." },
      { t: "Agua", d: "El agua de la canilla es potable en la red, pero muchos prefieren tomar agua mineral o filtrada." },
      { t: "Idioma", d: "Se habla portugués. En hoteles, hostales y lugares turísticos suelen hablar algo de inglés, y con el español se hace uno entender." },
      { t: "Domingos", d: "La Avenida Paulista se cierra a los autos los domingos y se llena de gente, música y feriantes." }
    ] },
    { icon: "🙋", title: "Costumbres", items: [
      { t: "Saludo", d: "Se saluda con un beso en la mejilla derecha. Entre hombres, un apretón de manos." },
      { t: "Puntualidad", d: "Se valora, aunque por el tránsito se tolera algo de demora." }
    ] }
  ]
};
