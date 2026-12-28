/* Datos de la ciudad: Viena (tarjeta #314).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-viena.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.viena = {
  id: "viena",
  name: "Viena",
  fullName: "Viena",
  country: "Austria",
  tz: "Europe/Vienna",
  currency: "EUR",
  tagline: "Palacios, cafés, valses y tabernas de vino junto al Danubio",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🎻", color: "#a3182f", desc: "Palacios, iglesias, museos, parques y miradores" },
    { id: "comer", name: "Dónde comer", icon: "☕", color: "#8a4b2a", desc: "Schnitzel, cafés históricos y dulces" },
    { id: "noche", name: "Noche", icon: "🍷", color: "#7a2e6e", desc: "Tabernas de vino, bares, jazz y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🐎", color: "#2c7a6b", desc: "A pie, en barco, en tranvía y guiados" },
    { id: "escapadas", name: "Excursiones", icon: "🍇", color: "#4d7c2f", desc: "Abadías, la Wachau y ciudades cercanas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#8d6a1c", desc: "Hostels, pensiones y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#b03a63", desc: "Mercados, tiendas, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⛸️", color: "#1f6f8b", desc: "Piletas, estadios, patinaje y aire libre" },
    { id: "ocio", name: "Entretenimiento", icon: "🎼", color: "#c0521f", desc: "Ópera, conciertos, teatros, cines y Prater" }
  ],

  /* Los lugares están en data/viena-lugares.js. */
  places: [],

  barrios: [
    { name: "Innere Stadt", vibe: "El casco antiguo dentro del Ring", desc: "La catedral, el Hofburg, la Ópera y los cafés históricos.", stay: "Todo a pie; es la zona más cara." },
    { name: "Leopoldstadt y Prater", vibe: "Entre el canal y el parque", desc: "El Prater con su noria, el Karmelitermarkt y la costanera.", stay: "Bien conectado y con precios algo menores." },
    { name: "Landstraße y Belvedere", vibe: "Palacios y conciertos", desc: "El Belvedere, la casa Hundertwasser y el Stadtpark.", stay: "Tranquilo y cerca del centro." },
    { name: "Wieden y Margareten", vibe: "Cafés y barrio creativo", desc: "La Karlskirche, la Schleifmühlgasse y los beisl de barrio.", stay: "Buena base, con mucha vida local." },
    { name: "Mariahilf y Neubau", vibe: "Compras, museos y diseño", desc: "La Mariahilfer Straße, el Naschmarkt y el MuseumsQuartier.", stay: "Céntrico y animado." },
    { name: "Josefstadt y Alsergrund", vibe: "Universidad y teatros", desc: "Freud, la Votivkirche y los arcos del Gürtel.", stay: "Calmo y elegante." },
    { name: "Schönbrunn y Hietzing", vibe: "El palacio de verano", desc: "Schönbrunn, el zoológico y calles residenciales.", stay: "Verde y tranquilo, con metro al centro." },
    { name: "Döbling y colinas", vibe: "Viñedos y miradores", desc: "El Kahlenberg, Grinzing, Heiligenstadt y las tabernas de vino.", stay: "Lindo y sereno; queda más lejos." },
    { name: "Ottakring y el oeste", vibe: "Mercados y barrio joven", desc: "El Brunnenmarkt, el Yppenplatz y los bosques del oeste.", stay: "Más económico, con tranvías y metro." },
    { name: "Otros barrios", vibe: "Al otro lado del Danubio y el sur", desc: "La Donauinsel, la torre del Danubio, Favoriten y el Cementerio Central.", stay: "Fijate que haya metro cerca." },
    { name: "Fuera de Viena", vibe: "Excursiones por Austria y vecinos", desc: "La Wachau, Melk, Baden, Eisenstadt y Bratislava.", stay: "Para ir en el día o quedarse una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Viena en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Catedral de San Esteban" },
      { when: "Mediodía", ref: "Café Central" },
      { when: "Tarde", ref: "Apartamentos imperiales del Hofburg" },
      { when: "Atardecer", ref: "Noria gigante del Prater" },
      { when: "De noche", ref: "Ópera Estatal de Viena" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Catedral de San Esteban" },
      { when: "Día 1 · tarde", ref: "Museo de Historia del Arte" },
      { when: "Día 1 · noche", ref: "Loos American Bar" },
      { when: "Día 2 · mañana", ref: "Palacio de Schönbrunn" },
      { when: "Día 2 · tarde", ref: "Zoológico de Schönbrunn" },
      { when: "Día 3 · mañana", ref: "Belvedere Superior" },
      { when: "Día 3 · tarde", ref: "Naschmarkt" },
      { when: "Día 3 · noche", ref: "Mayer am Pfarrplatz" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo de Historia del Arte" },
      { when: "Mediodía", ref: "Café Central" },
      { when: "Tarde", ref: "Apartamentos imperiales del Hofburg" },
      { when: "Tarde", ref: "Albertina" },
      { when: "De noche", ref: "Ópera Estatal de Viena" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Catedral de San Esteban" },
      { when: "De noche", ref: "Figlmüller" },
      { when: "De noche", ref: "Loos American Bar" },
      { when: "Trasnoche", ref: "Porgy & Bess" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café Sacher Wien" },
      { when: "Mediodía", ref: "Figlmüller" },
      { when: "Tarde", ref: "Demel" },
      { when: "De noche", ref: "Plachutta Wollzeile" }
    ] },
    { id: "gratis", name: "Viena gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Casa Hundertwasser" },
      { when: "Mediodía", ref: "Stadtpark" },
      { when: "Tarde", ref: "Kahlenberg" },
      { when: "De noche", ref: "Donaukanal de noche" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Zoológico de Schönbrunn" },
      { when: "Tarde", ref: "Museo de Historia Natural" },
      { when: "De noche", ref: "Wurstelprater" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Vienna, sección "Get around" (leído el 4/12/2026). */
  subte: [
    { line: "Línea U1 (roja)", color: "#e2231a", route: "De norte a sur, por el centro", useful: "Praterstern, Schwedenplatz, Stephansplatz, Karlsplatz" },
    { line: "Línea U2 (violeta)", color: "#8a4fd1", route: "Del este al centro, junto al Ring", useful: "Messe-Prater, Schottentor, Rathaus, MuseumsQuartier" },
    { line: "Línea U3 (naranja)", color: "#e8730c", route: "De este a oeste, por el centro y la Mariahilfer Straße", useful: "Stephansplatz, Herrengasse, Neubaugasse, Westbahnhof" },
    { line: "Línea U4 (verde)", color: "#00963f", route: "De Hietzing y Schönbrunn al canal del Danubio", useful: "Schönbrunn, Karlsplatz, Schwedenplatz, Heiligenstadt" },
    { line: "Línea U6 (marrón)", color: "#8b5a2b", route: "De norte a sur, por el Gürtel", useful: "Westbahnhof, Josefstädter Straße, Spittelau" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Boletos y pases", d: "Sirven en metro, tranvías, colectivos y trenes dentro de la ciudad. Se compran en las máquinas, en las Trafik (tabaquerías) y en la app WienMobil." },
      { t: "Validar", d: "El boleto de papel sin fecha se valida antes de entrar al andén o al subir. Hay controles seguidos." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Cinco líneas", d: "Rápido y fácil: ninguna línea se ramifica, y el cartel muestra la estación terminal." },
      { t: "Noches", d: "Los fines de semana y vísperas de feriado el metro funciona toda la noche." }
    ] },
    { icon: "🚋", title: "Tranvías y colectivos", items: [
      { t: "Tranvías 1 y 2", d: "Dan la vuelta por la Ringstraße con boleto común." },
      { t: "Colectivos", d: "Las líneas terminan en una letra, como 3A, y llevan a estaciones de metro o tranvía." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Viena (VIE)", d: "Está en Schwechat. Se llega al centro con el tren City Airport Train (CAT), con trenes S-Bahn, con colectivos o en taxi." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Paradas y apps", d: "Se toman en las paradas, por teléfono o con una app." }
    ] },
    { icon: "🚲", title: "Bici y a pie", items: [
      { t: "Bicisendas", d: "No camines por la bicisenda y miralas antes de cruzar: las bicis van rápido." },
      { t: "Bici en el metro", d: "Se puede llevar fuera de las horas pico." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* 112, 122, 133, 141 y 144: oesterreich.gv.at, ver docs/fuentes-viena.md. */
  emergencies: [
    { n: "112", t: "Emergencias (número único europeo)" },
    { n: "133", t: "Policía" },
    { n: "144", t: "Ambulancia" },
    { n: "122", t: "Bomberos" },
    { n: "141", t: "Médico de guardia" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas", tone: "warn", items: [
      "Pasa sobre todo al subir al metro, en estaciones grandes y en zonas muy turísticas.",
      "Llevá la mochila adelante y no dejes el celular sobre la mesa."
    ] },
    { icon: "🎭", title: "Estafas típicas", tone: "warn", items: [
      "Falsos policías que piden ver tu pasaporte y tu billetera: no la entregues y proponé ir a la comisaría.",
      "La policía de verdad lleva la palabra Polizei y el escudo de Austria."
    ] },
    { icon: "🌙", title: "De noche", tone: "warn", items: [
      "Es una de las ciudades grandes más seguras; igual, estate atento en estaciones como Praterstern y en parques vacíos."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Llevá solo lo del día; el pasaporte, en el alojamiento.",
      "Si te roban, hacé la denuncia en la policía: la vas a necesitar para el seguro.",
      "Viajá con un seguro que cubra atención médica."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Euro (EUR)." },
      { t: "Efectivo", d: "Las tarjetas se aceptan en muchos lugares, pero algunos puestos y bares solo toman efectivo." },
      { t: "Propina", d: "Se suele redondear o dejar un poco más, y se avisa al pagar." },
      { t: "Cajeros", d: "Usá los de bancos. Si te ofrecen cobrarte en tu moneda, elegí pagar en euros." }
    ] },
    { icon: "☕", title: "Costumbres vienesas", items: [
      { t: "El café", d: "Podés quedarte horas con una sola consumición; el café suele llegar con un vaso de agua." },
      { t: "Heuriger", d: "Las tabernas de vino sirven el vino propio y comida fría de buffet." },
      { t: "Platos de la ciudad", d: "Wiener Schnitzel, tafelspitz, salchichas, torta Sacher y apfelstrudel." }
    ] },
    { icon: "🎼", title: "Entradas y reservas", items: [
      { t: "Ópera y conciertos", d: "Comprá en las webs oficiales; los vendedores disfrazados en la calle suelen ofrecer otros espectáculos." },
      { t: "Domingos", d: "Los negocios y supermercados suelen cerrar los domingos, salvo algunos en estaciones." }
    ] },
    { icon: "🌤️", title: "Clima y agua", items: [
      { t: "Verano", d: "Caluroso, con tormentas." },
      { t: "Invierno", d: "Frío, con viento y a veces nieve." },
      { t: "Agua", d: "El agua de la canilla es potable y muy buena." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V, enchufes tipo C y F." },
      { t: "Se maneja por la derecha", d: "Como en la Argentina." },
      { t: "Idioma", d: "Alemán. En las zonas turísticas muchos hablan inglés." }
    ] }
  ]
};
