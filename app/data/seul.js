/* Datos de la ciudad: Seúl (tarjeta #282).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-seul.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.seul = {
  id: "seul",
  name: "Seúl",
  fullName: "Seúl",
  country: "Corea del Sur",
  tz: "Asia/Seoul",
  currency: "KRW",
  tagline: "Palacios, mercados, montañas y barrios que no duermen",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏯", color: "#c0392b", desc: "Palacios, templos, barrios tradicionales y museos" },
    { id: "comer", name: "Dónde comer", icon: "🍲", color: "#d1552f", desc: "Cocina coreana, parrillas, mercados y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, música y clubes" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Miradores, paseos y recorridos" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Fortalezas, montañas y salidas en el día" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, tiendas, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚾", color: "#0b7285", desc: "Estadios, parques y caminatas" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Parques de diversiones, acuarios, cines y espectáculos" }
  ],

  /* Los lugares están en data/seul-lugares.js. */
  places: [],

  /* Barrios (Wikipedia: Myeong-dong, Insa-dong, Hongdae area, Itaewon, Gangnam District; leídos el 3/12/2026). */
  barrios: [
    { name: "Myeongdong", vibe: "Compras y puestos de comida", desc: "Barrio del distrito Jung, una de las zonas principales de compras y turismo de la ciudad, con la catedral de Myeongdong.", stay: "Muy céntrico y con muchos hoteles; hay mucha gente." },
    { name: "Jongno e Insadong", vibe: "Palacios y casas tradicionales", desc: "El centro histórico: los palacios, el pueblo hanok de Bukchon y la calle Insadong, con galerías y casas de té.", stay: "Ideal para ver los palacios a pie; hay hostels y casas tradicionales." },
    { name: "Dongdaemun", vibe: "Moda, mercados y diseño", desc: "La zona de la puerta Heunginjimun y del Dongdaemun Design Plaza, con mercados y tiendas.", stay: "Bien conectado y con precios variados." },
    { name: "Hongdae", vibe: "Universitario y con música", desc: "Barrio cercano a la universidad Hongik, conocido por el arte urbano, la música independiente, las tiendas y los cafés.", stay: "Hostels y vida de noche; con tren directo desde el aeropuerto." },
    { name: "Itaewon y Yongsan", vibe: "Internacional y de noche", desc: "Itaewon es una zona comercial conocida por su vida nocturna y su población de muchos países; cerca están los grandes museos de Yongsan.", stay: "Movido de noche, con comida de todo el mundo." },
    { name: "Gangnam y Jamsil", vibe: "Moderno y de moda", desc: "Al sur del río Han: Gangnam, con tiendas de lujo y rascacielos, y Jamsil, con Lotte World.", stay: "Hoteles modernos, muchos de precio alto." },
    { name: "Fuera del centro", vibe: "Montañas, parques y excursiones", desc: "Otros distritos y las salidas en el día: Yeouido, Bukhansan, Suwon, Yongin o la zona desmilitarizada.", stay: "Para visitar en el día." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/seul-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Seúl en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Palacio Gyeongbokgung" },
      { when: "Mediodía", ref: "Pueblo hanok de Bukchon" },
      { when: "Tarde", ref: "Insadong" },
      { when: "Atardecer", ref: "Torre N de Seúl" },
      { when: "De noche", ref: "Myeongdong" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Palacio Gyeongbokgung" },
      { when: "Día 1 · mediodía", ref: "Pueblo hanok de Bukchon" },
      { when: "Día 1 · tarde", ref: "Insadong" },
      { when: "Día 1 · noche", ref: "Mercado Gwangjang" },
      { when: "Día 2 · mañana", ref: "Palacio Changdeokgung" },
      { when: "Día 2 · tarde", ref: "Dongdaemun Design Plaza" },
      { when: "Día 2 · noche", ref: "Torre N de Seúl" },
      { when: "Día 3 · mañana", ref: "Museo Nacional de Corea" },
      { when: "Día 3 · tarde", ref: "Templo Bongeunsa" },
      { when: "Día 3 · noche", ref: "Hongdae" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Nacional de Corea" },
      { when: "Mediodía", ref: "Puestos de comida del mercado Gwangjang" },
      { when: "Tarde", ref: "Museo de Historia de Seúl" },
      { when: "Tarde", ref: "Starfield COEX Mall" },
      { when: "De noche", ref: "Lotte World Mall" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Ikseon-dong" },
      { when: "De noche", ref: "Puestos de comida del mercado Gwangjang" },
      { when: "De noche", ref: "Cheonggyecheon de noche" },
      { when: "Trasnoche", ref: "Wooh Ahh Craft Beer Bar" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Terarosa" },
      { when: "Mediodía", ref: "Tosokchon Samgyetang" },
      { when: "Tarde", ref: "Puestos de comida del mercado Gwangjang" },
      { when: "De noche", ref: "Myeongdong Korean BBQ Mongvely" }
    ] },
    { id: "gratis", name: "Seúl gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Templo Jogyesa" },
      { when: "Mediodía", ref: "Insadong" },
      { when: "Tarde", ref: "Arroyo Cheonggyecheon" },
      { when: "De noche", ref: "Myeongdong" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Seoul Forest" },
      { when: "Tarde", ref: "Lotte World" },
      { when: "De noche", ref: "Acuario de COEX" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikipedia: Seoul Metropolitan Subway, Tmoney, Incheon International Airport (leídos el 3/12/2026). Las estaciones salen de OpenStreetMap. */
  subte: [
    { line: "Línea 1", color: "#0052a4", route: "Cruza el centro y sigue hacia Incheon y Suwon", useful: "City Hall, Jonggak, Dongdaemun, Seoul Station, Suwon" },
    { line: "Línea 2", color: "#00a84d", route: "Un anillo alrededor del centro y del sur del río", useful: "Hongik Univ. (Hongdae), Euljiro, Jamsil, Gangnam" },
    { line: "Línea 3", color: "#ef7c1c", route: "Del noroeste al sudeste", useful: "Gyeongbokgung, Anguk (Bukchon e Insadong), Sinsa" },
    { line: "Línea 4", color: "#00a5de", route: "Del noreste al sur", useful: "Myeongdong, Dongdaemun, Seoul Station, Ichon (Museo Nacional)" },
    { line: "Línea 6", color: "#cd7c2f", route: "Por el norte del río", useful: "Itaewon, World Cup Stadium" },
    { line: "AREX (tren del aeropuerto)", color: "#0090d2", route: "Aeropuerto de Incheon – Gimpo – Seoul Station", useful: "Hongik Univ. (Hongdae), Seoul Station" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta T-money", d: "Es una tarjeta recargable para pagar el metro, los colectivos y algunos taxis. También sirve en algunas tiendas de conveniencia." },
      { t: "Todo el país", d: "La T-money funciona en los colectivos públicos de todo el país y en las redes de metro de las grandes ciudades." },
      { t: "Dónde conseguirla", d: "Preguntá en el aeropuerto, en una estación o en una tienda de conveniencia; cargala con efectivo." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Red enorme", d: "El metro metropolitano combina muchas líneas y llega a toda la zona de Seúl, Incheon y alrededores." },
      { t: "Colores y números", d: "Cada línea tiene su color y su número; las estaciones tienen carteles con letras latinas además del coreano." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Muchas rutas", d: "Se pagan con T-money. Una app de mapas te dice qué número tomar." }
    ] },
    { icon: "✈️", title: "Aeropuerto de Incheon", items: [
      { t: "Incheon (ICN)", d: "Está a unos 48 km al oeste de Seúl. El tren del aeropuerto (AREX) sale de las dos terminales y va a Gimpo y a Seúl." },
      { t: "Gimpo (GMP)", d: "El otro aeropuerto, más cerca del centro; el AREX también para ahí." },
      { t: "Mirá tu terminal", d: "Incheon tiene dos terminales: confirmá de cuál sale tu vuelo." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Taxis", d: "Se toman en paradas, en la calle o con una app. Llevá la dirección escrita en coreano." },
      { t: "Apps", d: "En Corea se usan mucho las apps locales de mapas y de transporte: bajá una antes de viajar." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Cuestas", d: "Hay barrios empinados, como Bukchon o los alrededores de Namsan: llevá calzado cómodo." },
      { t: "Clima", d: "Los veranos son calurosos y húmedos y los inviernos, fríos: vestite según la estación." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* Wikipedia: Telephone numbers in South Korea (leído el 3/12/2026). */
  emergencies: [
    { n: "112", t: "Policía" },
    { n: "119", t: "Bomberos y ambulancia" },
    { n: "1330", t: "Línea de información turística" },
    { n: "1345", t: "Centro de inmigración: consultas de extranjeros" },
    { n: "02-120", t: "Línea de atención de la ciudad de Seúl" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad muy visitada", tone: "ok", items: [
      "Las zonas turísticas tienen mucha gente y buen transporte.",
      "Igual, cuidá el celular y la billetera como en cualquier ciudad grande."
    ] },
    { icon: "👥", title: "Multitudes", tone: "warn", items: [
      "En fiestas y fines de semana las calles de moda se llenan mucho: evitá los pasajes angostos repletos y seguí las indicaciones de la policía."
    ] },
    { icon: "🌧️", title: "Lluvia, calor y frío", tone: "warn", items: [
      "La mayor parte de la lluvia cae en verano, de junio a septiembre, con monzón y tifones.",
      "El verano es caluroso y húmedo y el invierno, frío y seco."
    ] },
    { icon: "🧾", title: "Cuidado con estas cosas", tone: "warn", items: [
      "Tomá taxis en las paradas oficiales o pedilos con una app: así ves el recorrido y el precio.",
      "Si alguien en la calle te invita a un bar o a un local, desconfiá: puede terminar en una cuenta muy cara.",
      "Para trámites de visa o de entrada, usá solo las webs oficiales del gobierno."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Corea del Sur", items: [
      { t: "Visa o permiso según tu pasaporte", d: "Algunos países entran sin visa y pueden necesitar una autorización electrónica (K-ETA) o completar una tarjeta de llegada digital. Revisá tu caso en la web oficial antes de comprar pasajes." },
      { t: "Webs falsas", d: "Usá solo la web oficial del gobierno para trámites." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Won surcoreano (KRW), con el símbolo ₩." },
      { t: "Tarjetas", d: "Se paga con tarjeta en casi todos lados; en mercados y puestos conviene tener efectivo." },
      { t: "Cambio de dinero", d: "Cambiá en bancos o casas de cambio autorizadas." }
    ] },
    { icon: "🍲", title: "Comer como local", items: [
      { t: "Para compartir", d: "Muchas comidas coreanas se piden para compartir, con varios platitos que acompañan." },
      { t: "Tiendas de conveniencia", d: "Se llaman pyeonuijeom (편의점) y están en casi todas las calles: tienen agua, comida lista y lo básico." }
    ] },
    { icon: "🍁", title: "Clima y cuándo venir", items: [
      { t: "Primavera y otoño", d: "Suelen ser las estaciones más agradables, con cielos claros y temperaturas suaves." },
      { t: "Verano e invierno", d: "El verano es caluroso y lluvioso; el invierno, muy frío." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla coreano; en las zonas turísticas hay carteles en inglés." },
      { t: "Información al turista", d: "El 1330 es la línea de información turística de la organización de turismo de Corea." },
      { t: "Baños", d: "Hay baños en estaciones, centros comerciales y cafés." }
    ] }
  ]
};
