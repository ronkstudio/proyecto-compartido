/* Datos de la ciudad: Dubái (tarjeta #278).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-dubai.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.dubai = {
  id: "dubai",
  name: "Dubái",
  fullName: "Dubái",
  country: "Emiratos Árabes Unidos",
  tz: "Asia/Dubai",
  currency: "AED",
  tagline: "Rascacielos, zocos y desierto: todo lo que necesitás para recorrerla",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏙️", color: "#b8862a", desc: "Rascacielos, barrios históricos, mezquitas y museos" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Shawarma, cocina árabe, cocinas del mundo y restaurantes con vista" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Terrazas, bares de hotel, música y paseos nocturnos" },
    { id: "tours", name: "Tours y experiencias", icon: "🛥️", color: "#1f9d8a", desc: "Abras por el Creek, desierto, cruceros y miradores" },
    { id: "escapadas", name: "Excursiones", icon: "🏜️", color: "#3a9a3f", desc: "Desierto, otros emiratos y salidas en el día" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y resorts" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Zocos, centros comerciales, bakalas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏄", color: "#0b7285", desc: "Playas, parques para correr, golf y deportes de agua" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Parques, acuarios, espectáculos y planes con chicos" }
  ],

  /* Los lugares están en data/dubai-lugares.js. */
  places: [],

  /* Barrios (Wikipedia: Dubai Marina, Deira, Bur Dubai, Downtown Dubai, Jumeirah, Palm Jumeirah; leídos el 2/12/2026). */
  barrios: [
    { name: "Bur Dubai y Al Fahidi", vibe: "El Dubái antiguo", desc: "Barrio histórico sobre el lado oeste del Creek, con el barrio de Al Fahidi, el museo, los zocos de telas y las estaciones de abras.", stay: "Barato para los precios de la ciudad y cómodo con el metro de la línea verde." },
    { name: "Deira", vibe: "Zocos y puerto", desc: "Del otro lado del Creek: el Zoco del Oro, el Zoco de las Especias, el mercado de pescado y los dhows (barcos de madera) en el muelle.", stay: "Muy movido y con muchos hoteles de precio medio." },
    { name: "Downtown Dubai", vibe: "Burj Khalifa y la fuente", desc: "El Burj Khalifa, el Dubai Mall y la Fuente de Dubái, todo en un mismo complejo.", stay: "Cómodo para ver lo moderno; los hoteles suelen ser caros." },
    { name: "Business Bay y el Canal", vibe: "Torres sobre el agua", desc: "Torres de oficinas y hoteles alrededor del canal que une Business Bay con el Golfo Pérsico, con paseos para caminar y andar en bici.", stay: "Buena ubicación entre Downtown y Jumeirah." },
    { name: "Jumeirah", vibe: "Playas y casas bajas", desc: "Franja costera de casas bajas y hoteles, con playas públicas, mezquitas y vistas al Burj Al Arab.", stay: "Más tranquilo; sin metro cerca, se mueve en taxi." },
    { name: "Dubai Marina y JBR", vibe: "Marina, playa y tranvía", desc: "Un canal artificial de unos 3 km con torres, restaurantes y paseo; la playa de Jumeirah Beach Residence queda al lado.", stay: "Para ir a la playa y salir; metro y tranvía a mano." },
    { name: "Palm Jumeirah", vibe: "La isla en forma de palmera", desc: "Archipiélago artificial sobre el Golfo Pérsico, con resorts, playas y un monorriel que sale desde la entrada.", stay: "Resorts de lujo; mejor como excursión de un día si el presupuesto es corto." },
    { name: "Fuera de Dubái", vibe: "Salidas en el día", desc: "Desierto y otros emiratos, a una o dos horas en auto desde la ciudad.", stay: "Para visitar en el día." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/dubai-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Dubái en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Barrio histórico de Al Fahidi" },
      { when: "Mañana", ref: "Paseo en abra por el Creek" },
      { when: "Mediodía", ref: "Zoco de las Especias" },
      { when: "Tarde", ref: "Zoco del Oro" },
      { when: "Atardecer", ref: "Burj Khalifa" },
      { when: "De noche", ref: "Fuente de Dubái" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Barrio histórico de Al Fahidi" },
      { when: "Día 1 · mediodía", ref: "Paseo en abra por el Creek" },
      { when: "Día 1 · tarde", ref: "Zoco del Oro" },
      { when: "Día 1 · tarde", ref: "Zoco de las Especias" },
      { when: "Día 2 · mañana", ref: "Mezquita de Jumeirah" },
      { when: "Día 2 · mediodía", ref: "Playa de Jumeirah" },
      { when: "Día 2 · atardecer", ref: "Burj Khalifa" },
      { when: "Día 2 · noche", ref: "Fuente de Dubái" },
      { when: "Día 3 · mañana", ref: "Palm Jumeirah" },
      { when: "Día 3 · tarde", ref: "Dubai Marina" },
      { when: "Día 3 · noche", ref: "Paseo de Dubai Marina" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo del Futuro" },
      { when: "Mediodía", ref: "Dubai Mall" },
      { when: "Tarde", ref: "Acuario de Dubái" },
      { when: "Tarde", ref: "Burj Khalifa" },
      { when: "De noche", ref: "Souk Al Bahar" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Burj Khalifa" },
      { when: "De noche", ref: "Abd El Wahab Restaurant" },
      { when: "De noche", ref: "Fuente de Dubái" },
      { when: "Trasnoche", ref: "Level 43 Sky Lounge Bar & Resto" }
    ] },
    { id: "gratis", name: "Dubái gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Barrio histórico de Al Fahidi" },
      { when: "Mediodía", ref: "Zoco de las Especias" },
      { when: "Tarde", ref: "Playa de Jumeirah" },
      { when: "De noche", ref: "Fuente de Dubái" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Acuario de Dubái" },
      { when: "Tarde", ref: "Playa de Jumeirah" },
      { when: "De noche", ref: "Fuente de Dubái" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikipedia: Dubai Metro, Dubai Tram, Nol Card (leídos el 2/12/2026). Las estaciones salen de OpenStreetMap. */
  subte: [
    { line: "Línea Roja", color: "#d6232a", route: "Jebel Ali – Expo 2020 / Rashidiya y Centrepoint, de punta a punta de la ciudad", useful: "Burj Khalifa/Dubai Mall, Mall of the Emirates, Dubai Marina, Aeropuerto Terminal 1" },
    { line: "Línea Verde", color: "#2e9f46", route: "Etisalat – Creek, por la zona vieja", useful: "Zoco del Oro, Zoco de las Especias, Museo de Dubái y el Creek" },
    { line: "Tranvía de Dubái", color: "#0b6fb8", route: "Dubai Marina – Palm Jumeirah (Al Sufouh Road)", useful: "Se conecta con la Línea Roja en las estaciones DMCC y Sobha Realty" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta Nol", d: "Es una tarjeta sin contacto para metro, tranvía, buses, buses acuáticos y también taxis. Se compra con un costo aparte y se recarga con crédito antes de viajar." },
      { t: "Apoyar al entrar y al salir", d: "En el metro y en los buses hay que apoyar la tarjeta al subir y también al bajar: si te olvidás de marcar la salida, te cobran el viaje más largo." },
      { t: "Dónde comprarla", d: "En estaciones de metro, terminales de buses y algunas máquinas de paradas. Se recarga online, en máquinas o en oficinas con tarjeta o efectivo." },
      { t: "Tarjeta roja y azul", d: "Hay tarjetas de varios tipos. El pase de un día de metro solo se carga en el boleto rojo; la tarjeta azul es personal y tiene descuentos para estudiantes y jubilados." },
      { t: "Celular", d: "También hay versiones virtuales de la tarjeta en algunos celulares. Antes de viajar, revisá en la web de la autoridad de transporte (RTA) cuál servirá en tu teléfono." }
    ] },
    { icon: "🚇", title: "Metro y tranvía", items: [
      { t: "Dos líneas", d: "La Línea Roja cruza toda la ciudad pasando por Dubai Marina, Mall of the Emirates, el Burj Khalifa y el aeropuerto. La Verde recorre la zona vieja: zocos, museo y Creek." },
      { t: "Sin conductor", d: "Los trenes son automáticos, con aire acondicionado y puertas en el andén. Hay vagones para mujeres y niños y un vagón Gold (primera clase)." },
      { t: "Tranvía", d: "Recorre Al Sufouh Road entre Dubai Marina y la entrada a la Palm Jumeirah; tiene clase Gold y Silver y un espacio para mujeres y niÃ±os. Se conecta con el metro en las estaciones DMCC y Sobha Realty." },
      { t: "Monorriel de la Palm", d: "Desde la entrada de la isla, en la estación Palm Gateway, sale un monorriel que recorre la Palm Jumeirah." },
      { t: "Más líneas en camino", d: "Hay líneas nuevas en construcción: por ahora funcionan solo la Roja y la Verde." }
    ] },
    { icon: "⛵", title: "Abras y buses acuáticos", items: [
      { t: "Cruzar el Creek", d: "Los abras son los botes de madera tradicionales que cruzan el Creek entre Bur Dubai y Deira. Es un paseo corto y muy barato; se paga con la tarjeta Nol o en efectivo, según el muelle." },
      { t: "Buses acuáticos", d: "La tarjeta Nol también sirve en los buses acuáticos de la autoridad de transporte." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Dubai International (DXB)", d: "Es el principal aeropuerto de la ciudad y uno de los más transitados del mundo por pasajeros internacionales. La Línea Roja del metro llega a las terminales 1 y 3." },
      { t: "Al Maktoum (DWC)", d: "Hay un segundo aeropuerto, Al Maktoum International, hacia el sur, con la Línea Roja en extensión. Revisá desde cuál sale tu vuelo y cómo llegar antes de salir." },
      { t: "Taxis", d: "Usá solo los taxis oficiales de la fila del aeropuerto o una app; no aceptes ofertas de choferes que te abordan en la sala." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Taxis oficiales", d: "Son de varios colores según la empresa y usan taxímetro. Aceptan efectivo, tarjeta y Nol. En horas pico o de noche cuesta conseguirlos." },
      { t: "Apps", d: "Funcionan aplicaciones de transporte: bajá una antes de viajar." },
      { t: "Distancias grandes", d: "La ciudad es muy extendida y hay autopistas anchas, así que a pie solo se camina dentro de cada zona; entre zonas conviene el metro o un taxi." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Calor", d: "Casi todo el año se camina afuera de noche o en invierno; en verano el calor y la humedad hacen difícil caminar al mediodía." },
      { t: "Aire acondicionado", d: "Los trenes y estaciones tienen aire acondicionado; en el verano, aprovechalos." },
      { t: "Cruzar la calle", d: "Cruzá solo por los cruces peatonales y pasarelas: las avenidas son anchas y muy rápidas." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "999", t: "Policía (emergencias)" },
    { n: "998", t: "Ambulancia" },
    { n: "997", t: "Bomberos (Defensa Civil)" },
    { n: "901", t: "Policía: consultas sin emergencia" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad muy turística", tone: "ok", items: [
      "Las zonas turísticas están cuidadas y con mucha presencia de seguridad.",
      "Igual, cuidá el celular y la billetera como en cualquier ciudad grande."
    ] },
    { icon: "📄", title: "Leyes y costumbres", tone: "warn", items: [
      "Los Emiratos son un país musulmán: vestite con respeto en lugares públicos y cubrite hombros y rodillas en mezquitas, zocos y centros comerciales.",
      "Pedí permiso antes de sacar fotos a las personas, sobre todo a mujeres.",
      "Mendigar es un delito en Dubái; no des plata a quienes piden en la calle y avisá a la policía si te acosan.",
      "Hay normas estrictas sobre alcohol, drogas y medicamentos: antes de viajar, mirá la web oficial del gobierno de Emiratos (u.ae) y la de tu embajada."
    ] },
    { icon: "🌡️", title: "Calor y clima", tone: "warn", items: [
      "El verano va de fines de abril a principios de octubre, con calor extremo y mucha humedad; julio y agosto son los más calurosos.",
      "Tomá agua seguido, usá protector solar y evitá caminar al mediodía en verano.",
      "El invierno es agradable, pero a veces llueve fuerte y se inunda: seguí las indicaciones de las autoridades."
    ] },
    { icon: "🧾", title: "Cuidado con estas cosas", tone: "warn", items: [
      "Reservá excursiones al desierto y paseos en barco con empresas conocidas o desde tu alojamiento, no con vendedores en la calle.",
      "Desconfiá de mensajes que se hacen pasar por la policía, un banco o una empresa de envíos y te piden datos o pagos.",
      "Tomá taxis oficiales o pedilos con una app."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Emiratos", items: [
      { t: "Visa según tu pasaporte", d: "Los ciudadanos de algunos países entran sin visa; el resto tiene que sacar una visa en línea por los servicios del gobierno o a través de la aerolínea. Revisá tu caso en la web oficial del gobierno (u.ae) antes de comprar pasajes." },
      { t: "Pasaporte con tiempo", d: "El pasaporte tiene que estar vigente al menos 6 meses." },
      { t: "Webs falsas", d: "Hay webs que cobran de más por trámites de visa: usá solo la web oficial del gobierno." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dírham de los Emiratos (AED)." },
      { t: "Tarjetas", d: "Se paga con tarjeta en casi todos lados; en zocos y puestos chicos conviene tener efectivo." },
      { t: "Cambio de dinero", d: "Cambiá en casas de cambio autorizadas o en cajeros de bancos; desconfiá de quienes te ofrecen cambiar en la calle." },
      { t: "Propina", d: "En restaurantes se suele dejar una propina; preguntá si la cuenta ya incluye el servicio." },
      { t: "Regatear", d: "En los zocos se regatea; en los comercios con precios fijos y los centros comerciales, no." }
    ] },
    { icon: "🕌", title: "Costumbres", items: [
      { t: "Vestimenta", d: "La ropa tradicional cubre gran parte del cuerpo por razones de clima y religión. Como visitante, evitá la ropa muy corta en espacios públicos." },
      { t: "Saludo", d: "El saludo más común es “As-salamu alaykum” (la paz sea contigo), y se responde “Wa alaykum as-salam”." },
      { t: "Ramadán", d: "Durante el Ramadán se come y se bebe con más discreción en la calle durante el día, y los horarios de muchos locales cambian. Revisá las fechas de cada año." },
      { t: "Bakala", d: "Los almacenes de barrio se llaman bakala: tienen agua, snacks, pan y de todo un poco." },
      { t: "Para probar", d: "Shawarma, cocina árabe, harees (un guiso de trigo y carne) y dátiles; también hay cocinas de todo el mundo." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Invierno", d: "De fines de octubre a mediados de abril el clima es agradable; es la mejor época para caminar." },
      { t: "Verano", d: "De fines de abril a principios de octubre hace mucho calor y humedad. Se aprovecha el aire acondicionado y la playa de noche." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idiomas", d: "El árabe es la lengua oficial, pero se habla mucho inglés en todos lados." },
      { t: "Agua", d: "Preguntá en tu hospedaje si el agua de la canilla se puede tomar; mucha gente toma agua embotellada." },
      { t: "Baños", d: "Hay baños públicos en centros comerciales, mezquitas y zonas turísticas." }
    ] }
  ]
};
