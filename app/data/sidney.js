/* Datos de la ciudad: Sídney (tarjeta #407).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-sidney.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.sidney = {
  id: "sidney",
  name: "Sídney",
  fullName: "Sídney",
  country: "Australia",
  tz: "Australia/Sydney",
  currency: "AUD",
  tagline: "Puerto, playas y barrios: todo lo que necesitás",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "⛵", color: "#0b6e99", desc: "El puerto, museos, jardines, playas y barrios" },
    { id: "comer", name: "Dónde comer", icon: "🦪", color: "#c2410c", desc: "Mariscos, cocinas del mundo, cafés y restaurantes" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#7c3aa8", desc: "Pubs, cócteles, música en vivo y azoteas" },
    { id: "tours", name: "Tours y experiencias", icon: "⛴️", color: "#0f7a6c", desc: "Caminatas, ferries, cruceros y el puente" },
    { id: "escapadas", name: "Excursiones", icon: "🐨", color: "#2f7d32", desc: "Montañas, playas, viñedos y parques nacionales" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#b03a6f", desc: "Hostels, hoteles y departamentos" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#c23b72", desc: "Ferias, galerías, librerías y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏄", color: "#1a6fb0", desc: "Estadios, piletas de mar, surf y aire libre" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#a85a08", desc: "Teatros, cines, animales y planes con chicos" }
  ],

  /* Los lugares están en data/sidney-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro y Circular Quay", vibe: "El corazón de la ciudad", desc: "La Ópera, los jardines, museos, tiendas y los ferries.", stay: "Cómodo para moverse a todos lados." },
    { name: "The Rocks y Barangaroo", vibe: "Lo más antiguo", desc: "Calles empedradas, pubs viejos, el puente y una costanera nueva.", stay: "Lindo y con vistas, suele ser caro." },
    { name: "Darling Harbour y Pyrmont", vibe: "Para pasear junto al agua", desc: "Acuario, zoológico, museo del mar, teatros y el mercado de pescado.", stay: "Práctico con chicos." },
    { name: "Surry Hills y Darlinghurst", vibe: "Cafés y restaurantes", desc: "Barrios de casas bajas, muy buenos para comer y salir.", stay: "Cerca del centro y con ambiente." },
    { name: "Potts Point y Woolloomooloo", vibe: "Muelle y casas antiguas", desc: "Un muelle con restaurantes, hostels y calles arboladas junto a Kings Cross.", stay: "Hay de todo precio." },
    { name: "Newtown y Glebe", vibe: "Alternativo", desc: "Murales, librerías, comida de todos lados y música en vivo.", stay: "Para quien busca barrio de verdad." },
    { name: "Paddington y Moore Park", vibe: "Elegante y verde", desc: "Casas con balcones de hierro, mercado de diseño, estadios y un gran parque.", stay: "Tranquilo y residencial." },
    { name: "Bondi y playas del este", vibe: "Playa y surf", desc: "Bondi, Bronte, Coogee y la caminata por los acantilados.", stay: "Para despertarse cerca del mar; queda a un viaje del centro." },
    { name: "Manly", vibe: "Pueblo de playa", desc: "Playa con pinos, calas tranquilas y senderos, a un ferry del centro.", stay: "Relajado, con ambiente de vacaciones." },
    { name: "North Sydney y Mosman", vibe: "La otra orilla", desc: "El zoológico, el parque de diversiones y las mejores vistas del puente.", stay: "Más tranquilo y bien conectado." },
    { name: "Fuera del centro", vibe: "Para un día entero", desc: "Las montañas azules, parques nacionales, viñedos y la costa.", stay: "Se hacen en el día o con una noche." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/sidney-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Sídney en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Sydney Opera House" },
      { when: "Mañana", ref: "Royal Botanic Garden Sydney" },
      { when: "Mediodía", ref: "The Rocks" },
      { when: "Tarde", ref: "Sydney Harbour Bridge" },
      { when: "Atardecer", ref: "Opera Bar" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Sydney Opera House" },
      { when: "Día 1 · tarde", ref: "The Rocks" },
      { when: "Día 1 · noche", ref: "The Lord Nelson Brewery Hotel" },
      { when: "Día 2 · mañana", ref: "Bondi Beach" },
      { when: "Día 2 · tarde", ref: "Bondi to Coogee Coastal Walk" },
      { when: "Día 3 · mañana", ref: "Manly Ferry" },
      { when: "Día 3 · mediodía", ref: "Manly Beach" },
      { when: "Día 3 · tarde", ref: "Shelly Beach" }
    ] },
    { id: "montanas", name: "Un día en las montañas", icon: "⛰️", desc: "La salida clásica a las Blue Mountains.", steps: [
      { when: "Mañana", ref: "Echo Point y las Tres Hermanas" },
      { when: "Mediodía", ref: "Scenic World" },
      { when: "Tarde", ref: "Leura" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Mrs Macquarie's Chair" },
      { when: "De noche", ref: "Opera Bar" },
      { when: "De noche", ref: "Cafe Sydney" },
      { when: "Trasnoche", ref: "The Baxter Inn" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Reuben Hills" },
      { when: "Mediodía", ref: "Sydney Fish Market" },
      { when: "De noche", ref: "Mr. Wong" }
    ] },
    { id: "gratis", name: "Sídney gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Art Gallery of New South Wales" },
      { when: "Mediodía", ref: "Mrs Macquarie's Chair" },
      { when: "Tarde", ref: "Barangaroo Reserve" },
      { when: "Atardecer", ref: "Observatory Hill" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Planes bajo techo.", steps: [
      { when: "Mañana", ref: "Australian Museum" },
      { when: "Mediodía", ref: "Queen Victoria Building" },
      { when: "Tarde", ref: "SEA LIFE Sydney Aquarium" },
      { when: "De noche", ref: "State Theatre" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Taronga Zoo Sydney" },
      { when: "Tarde", ref: "Luna Park Sydney" },
      { when: "Tarde", ref: "Darling Quarter Playground" },
      { when: "De noche", ref: "Pancakes on the Rocks" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Trenes; estaciones de OpenStreetMap. */
  subte: [
    { line: "Trenes", color: "#e07a1f", route: "Central – Circular Quay – Bondi Junction – North Sydney", useful: "El centro, Kings Cross, Bondi Junction, Newtown y el cruce del puente" }
  ],
  transport: [
    { icon: "🗺️", title: "Lo primero", items: [
      { t: "Se paga igual en todo", d: "Apoyá una tarjeta bancaria sin contacto, el celular o la tarjeta Opal al subir y al bajar de trenes, metro, tranvía, colectivos y ferries." },
      { t: "Usá siempre la misma", d: "Para que sumen los topes de gasto, entrá y salí con la misma tarjeta o el mismo celular." },
      { t: "Última revisión", d: "11 de diciembre de 2026. Si algo no coincide, valen los carteles y las webs oficiales." }
    ] },
    { icon: "⛴️", title: "Ferries", items: [
      { t: "Desde Circular Quay", d: "Salen a Manly, Taronga, Watsons Bay y Parramatta. Son transporte público y también un paseo." }
    ] },
    { icon: "🚇", title: "Trenes, metro y tranvía", items: [
      { t: "Trenes", d: "La red más grande: sirve para el aeropuerto, los barrios y las montañas." },
      { t: "Tranvía", d: "Recorre el centro y llega a Darling Harbour, Surry Hills y el sudeste." },
      { t: "A Bondi", d: "No llega el tren: se va hasta Bondi Junction y de ahí en colectivo." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Kingsford Smith (SYD)", d: "Está cerca del centro. Hay tren, taxis, autos por app y traslados." },
      { t: "Cargo del tren", d: "Las estaciones del aeropuerto cobran un cargo aparte además del viaje." }
    ] },
    { icon: "🚗", title: "Auto, taxis y apps", items: [
      { t: "En la ciudad no hace falta", d: "El estacionamiento es caro y hay peajes. El auto sirve para las excursiones." },
      { t: "Se maneja por la izquierda", d: "Miren primero a la derecha al cruzar la calle." },
      { t: "Uber y DiDi", d: "Funcionan en toda la ciudad." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "000", t: "Policía, ambulancia y bomberos" },
    { n: "131 444", t: "Policía, para lo que no es urgente" },
    { n: "13 11 14", t: "Lifeline: apoyo en crisis de salud mental" },
    { n: "13 11 26", t: "Centro de toxicología: intoxicaciones y envenenamientos" }
  ],
  safety: [
    { icon: "✅", title: "Cuidados de siempre", tone: "ok", items: [
      "Es una ciudad tranquila, pero cuidá el celular y la mochila en las zonas llenas de gente.",
      "En la playa no dejes cosas de valor solas.",
      "De noche, en Kings Cross y alrededor de los boliches, andá en grupo."
    ] },
    { icon: "🌊", title: "El mar", tone: "warn", items: [
      "Bañate siempre entre las banderas roja y amarilla: marcan dónde cuidan los salvavidas.",
      "Hay corrientes que arrastran mar adentro: si te agarra una, no nades en contra y pedí ayuda levantando el brazo.",
      "Hacé caso a los carteles y las sirenas de tiburones."
    ] },
    { icon: "☀️", title: "Sol y naturaleza", tone: "warn", items: [
      "El sol es muy fuerte, incluso con nubes: protector, gorra y lentes.",
      "En verano puede haber incendios y mucho calor: revisá los avisos antes de ir a las montañas.",
      "No toques arañas, serpientes ni animales del mar."
    ] },
    { icon: "📄", title: "Leyes y aduana", tone: "warn", items: [
      "La aduana es muy estricta con comida, plantas y productos de origen animal: declaralos siempre.",
      "Para tomar alcohol hay que tener 18 años y pueden pedir documento.",
      "Fumar y tomar alcohol está prohibido en muchas playas y espacios públicos: mirá los carteles."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Australia", items: [
      { t: "Casi todos necesitan permiso", d: "Hace falta una visa o una autorización electrónica pedida antes de viajar. Cuál te toca depende de tu pasaporte." },
      { t: "Dónde mirar", d: "En la web oficial del Departamento del Interior de Australia, que termina en .gov.au. Muchos pasaportes latinoamericanos, como el argentino, tramitan la visa de visitante por internet." },
      { t: "Webs falsas", d: "Hay páginas que cobran de más por llenar el formulario: usá solo la oficial." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dólar australiano (AUD)." },
      { t: "Tarjetas", d: "Se paga con tarjeta casi en todos lados, también sin contacto. Muchos locales ya no usan efectivo." },
      { t: "Propina", d: "No es obligatoria. Se deja si el servicio fue muy bueno." },
      { t: "Recargos", d: "Puede haber un recargo por pagar con tarjeta, y otro los domingos y feriados." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Las estaciones van al revés del norte", d: "El verano es de diciembre a febrero y el invierno de junio a agosto." },
      { t: "Primavera y otoño", d: "Suelen ser lo más cómodo para caminar. En invierno se pueden ver ballenas." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V. El enchufe es australiano, de patas planas inclinadas. Llevá un adaptador." },
      { t: "Agua", d: "El agua de la canilla se puede tomar." },
      { t: "Idioma", d: "Inglés, con mucho modismo local." }
    ] }
  ]
};
