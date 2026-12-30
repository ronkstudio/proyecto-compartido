/* Datos de la ciudad: Nápoles (tarjeta #480).
   Tiene la estructura y la información de "Info". Los lugares están en data/napoles-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-napoles.md):
   Wikivoyage (Nápoles), OpenStreetMap, webs oficiales de cada lugar y del transporte.
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.napoles = {
  id: "napoles",
  name: "Nápoles",
  fullName: "Nápoles",
  country: "Italia",
  tz: "Europe/Rome",
  currency: "EUR",
  tagline: "Pizza, callejones y el Vesubio sobre la bahía",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#c2410c", desc: "Centro histórico, castillos, palacios y la bahía" },
    { id: "comer", name: "Dónde comer", icon: "🍕", color: "#d1552f", desc: "Pizza napolitana, fritos, pescado y pastelería" },
    { id: "noche", name: "Noche", icon: "🍷", color: "#8a4fd1", desc: "Bares, vinotecas y música en el centro y en Chiaia" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Subsuelo, Pompeya, el Vesubio y paseos en barco" },
    { id: "escapadas", name: "Excursiones", icon: "⛴️", color: "#3a9a3f", desc: "Pompeya, Herculano, Capri, Ischia y la costa amalfitana" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles frente a la bahía, hostels y casas del centro" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Mercados, belenes de San Gregorio Armeno y moda" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, paseos junto al mar, playas y senderos" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatros, museos, acuario y planes con chicos" }
  ],

  /* Los lugares están en data/napoles-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro Histórico", vibe: "Callejones, iglesias y pizza", desc: "El corazón antiguo, Patrimonio de la Humanidad, con la Spaccanapoli, Via dei Tribunali, la Catedral, las capillas, los belenes de San Gregorio Armeno y las pizzerías clásicas.", stay: "Muy auténtico y a pasos de todo; es ruidoso y las calles son angostas y confusas de noche." },
    { name: "Plaza Municipio y Puerto", vibe: "Castillos y salida a las islas", desc: "El Castel Nuovo, el Palacio Real, la Galería Umberto I, el teatro San Carlos, la plaza del Plebiscito y el muelle desde donde salen los barcos a las islas.", stay: "Céntrico y cómodo para llegar en barco o en metro; hay hoteles de categoría y mucho movimiento de día." },
    { name: "Quartieri Spagnoli y Toledo", vibe: "Vida de barrio y vía comercial", desc: "La calle Toledo, con comercios y estaciones de metro con arte, y los Barrios Españoles, un laberinto de callecitas con altares, murales y ropa colgada.", stay: "Económico y vivo; de día es interesante, pero de noche conviene no meterse por callejones desiertos." },
    { name: "Lungomare y Santa Lucia", vibe: "Bahía y Castel dell'Ovo", desc: "El paseo frente al mar con el Castel dell'Ovo, el borgo de los Marinari, restaurantes de pescado, hoteles con vista al Vesubio y la Villa Comunale.", stay: "La zona más lindo para quedarse con vista a la bahía; es más cara, pero tranquila y segura." },
    { name: "Chiaia", vibe: "Elegante y de compras", desc: "Un barrio de calles comerciales, plazas con cafés, vida nocturna joven, la Villa Comunale y el acuario más antiguo de Europa.", stay: "Cómodo, con buenos bares y restaurantes; los precios son algo más altos que en el centro." },
    { name: "Vomero", vibe: "Mirador y vida residencial", desc: "El barrio de la colina, con la Cartuja de San Martín, el Castel Sant'Elmo, la Villa Floridiana y las mejores vistas de la bahía y el Vesubio.", stay: "Tranquilo y seguro, con funiculares al centro; queda más lejos de la zona de pizzerías." },
    { name: "Mergellina y Posillipo", vibe: "Puerto turístico y costa", desc: "La zona de Mergellina, con su puerto de pescadores y de hidroalas, el Parque Virgiliano, la tumba de Virgilio, villas y playitas en la costa de Posillipo.", stay: "Residencial y con buena vista; sirve para quedarse si preferís la calma y el mar." },
    { name: "Capodimonte y Sanità", vibe: "Arte y barrio popular", desc: "El Museo Arqueológico, el palacio y el bosque de Capodimonte, las catacumbas de San Gaudencio y San Genaro y el barrio de la Sanità, con la casa de Totò.", stay: "Para visitar de día; la Sanità es popular y de noche no es la zona más tranquila." },
    { name: "Alrededores y excursiones", vibe: "Fuera de la ciudad", desc: "Destinos cercanos para una excursión de un día: Pompeya, Herculano, el Vesubio, Capri, Ischia, Procida, la costa amalfitana, Caserta y los Campos Flégreos.", stay: "No es para dormir (salvo una noche en las islas); se vuelve a Nápoles en tren o en barco." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/napoles-lugares.js ("ref" = nombre exacto). Se completan al armar los lugares. */
  itineraries: [
    { id: "1-dia", name: "Nápoles en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Capilla Sansevero", note: "Sacá la entrada antes: el cupo es limitado." },
      { when: "Mañana", ref: "Spaccanapoli", note: "Recorrela a pie, entre iglesias y talleres." },
      { when: "Mediodía", ref: "L'Antica Pizzeria da Michele", note: "Pizza clásica, margarita o marinara." },
      { when: "Tarde", ref: "Plaza del Plebiscito" },
      { when: "Tarde", ref: "Gran Caffè Gambrinus", note: "Un café en la barra, como los napolitanos." },
      { when: "Atardecer", ref: "Castel dell'Ovo", note: "La vista al Vesubio es de las mejores de la ciudad." },
      { when: "De noche", ref: "Lungomare Caracciolo", note: "Un paseo tranquilo frente al mar." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Centro histórico, Pompeya y la bahía, a buen ritmo.", steps: [
      { when: "Día 1 · mañana", ref: "Catedral de Nápoles (Duomo)" },
      { when: "Día 1 · mañana", ref: "Capilla Sansevero" },
      { when: "Día 1 · mediodía", ref: "Gino Sorbillo" },
      { when: "Día 1 · tarde", ref: "Basílica de Santa Chiara y claustro" },
      { when: "Día 1 · tarde", ref: "Napoli Sotterranea" },
      { when: "Día 2 · mañana", ref: "Pompeya (excavaciones)", note: "Salí temprano en Circumvesuviana y llevá agua." },
      { when: "Día 2 · tarde", ref: "Herculano (excavaciones)" },
      { when: "Día 2 · noche", ref: "Pizzería Starita" },
      { when: "Día 3 · mañana", ref: "Palacio Real de Nápoles" },
      { when: "Día 3 · mañana", ref: "Castel Nuovo (Maschio Angioino)" },
      { when: "Día 3 · tarde", ref: "Certosa y Museo de San Martino", note: "La vista de la bahía desde la terraza es la gran recompensa." },
      { when: "Día 3 · atardecer", ref: "Borgo Marinari" }
    ] },
    { id: "gratis", name: "Nápoles gratis", icon: "💸", desc: "Paseos, plazas y edificios sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Spaccanapoli" },
      { when: "Mañana", ref: "Gesù Nuovo" },
      { when: "Mediodía", ref: "Mercado de la Pignasecca" },
      { when: "Tarde", ref: "Galleria Umberto I" },
      { when: "Tarde", ref: "Plaza del Plebiscito" },
      { when: "Atardecer", ref: "Castel dell'Ovo" },
      { when: "Noche", ref: "Lungomare Caracciolo" }
    ] },
    { id: "chicos", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes bajo techo o con juegos para las horas difíciles.", steps: [
      { when: "Mañana", ref: "Museo Arqueológico Nacional (MANN)", note: "Mosaicos y estatuas de Pompeya, ideal para días de lluvia." },
      { when: "Mediodía", ref: "Il Cuoppo", note: "Fritos en cono de papel para comer caminando." },
      { when: "Tarde", ref: "Acuario Anton Dohrn" },
      { when: "Tarde", ref: "Villa Floridiana (parque)" },
      { when: "Tarde", ref: "Funicular Central", note: "Subir al Vomero en funicular les encanta a los chicos." },
      { when: "Atardecer", ref: "Il Gelato Mennella" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Línea 1 del metro", color: "#e87722", route: "Piscinola, Vomero, Museo, Toledo, Municipio y Garibaldi", useful: "Garibaldi, Università, Municipio, Toledo, Museo y Vanvitelli" },
    { line: "Línea 2 (tren urbano)", color: "#0072bc", route: "Pozzuoli, Campi Flegrei, Montesanto, Garibaldi y Gianturco", useful: "Mergellina, Cavour, Garibaldi y Campi Flegrei" },
    { line: "Línea 6 del metro", color: "#00a5a8", route: "Mostra y Municipio, por Mergellina", useful: "Mergellina, Chiaia, Arco Mirelli y Municipio" }
  ],
  transport: [
    /* Revisado el 30/12/2026 con Wikivoyage (Nápoles). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Aeropuerto de Nápoles (NAP)", d: "También se llama Capodichino y queda a pocos kilómetros al norte del centro. Tiene vuelos desde buena parte de Europa y conexiones con otras ciudades de Italia." },
      { t: "Alibus", d: "El bus del aeropuerto tiene dos paradas: la estación Centrale y la plaza Municipio, junto al puerto. Se compra el pasaje a bordo y es la opción más simple." },
      { t: "Taxi", d: "Hay tarifas fijas para varios destinos que tienen que estar a la vista dentro del auto. Usá solo taxis habilitados, con la tarifa a la vista, y evitá a quien te aborde en la terminal." }
    ] },
    { icon: "🚆", title: "Trenes y buses de larga distancia", items: [
      { t: "Napoli Centrale", d: "Es la estación principal, en la plaza Garibaldi, con trenes de alta velocidad a Roma, Florencia, Milán y el sur. Dejá unos minutos de sobra para encontrar tu andén." },
      { t: "Roma", d: "El tren rápido tarda poco más de una hora; hay también trenes regionales, más lentos y más baratos." },
      { t: "Buses", d: "La terminal de buses queda al sur de la estación y reúne a muchas empresas, nacionales e internacionales." },
      { t: "Barcos", d: "Los cruceros y los ferris a Cerdeña, Sicilia y otros puertos llegan a la Stazione Marittima, cerca de la plaza Municipio." }
    ] },
    { icon: "🚇", title: "Metro, funiculares y tranvía", items: [
      { t: "Metro", d: "Hay tres líneas. La 1 une el centro con el Vomero y es la más útil; la 2 es un tren urbano que cruza la ciudad; la 6 es un metro liviano hasta Mergellina." },
      { t: "Funiculares", d: "Cuatro funiculares suben a la colina del Vomero y a Posillipo. Son rápidos y una buena forma de llegar a las vistas." },
      { t: "Buses y tranvías", d: "Los buses urbanos suelen ir llenos y con tráfico: usalos para las noches y los fines de semana. Hay dos líneas de tranvía, una de ellas junto a la costa." },
      { t: "Boletos", d: "Hay un boleto integrado que sirve para todos los medios dentro de la ciudad. Se compra en tabaquerías, quioscos, estaciones y en una app; no se vende a bordo y hay controles con multa." },
      { t: "Pago con tarjeta", d: "En el metro y en algunos trenes se puede pagar con tarjeta sin contacto. Hay que apoyarla también al salir." }
    ] },
    { icon: "⛴️", title: "Trenes locales y barcos", items: [
      { t: "Circumvesuviana", d: "Es el tren local que sale cerca de la estación Centrale y va a Herculano, Pompeya y Sorrento. Suele ir lleno y con carteristas: cuidá tus cosas." },
      { t: "Cumana y Circumflegrea", d: "Salen de Montesanto y recorren los Campos Flégreos y la costa de Pozzuoli." },
      { t: "Barcos e hidroalas", d: "Para Capri, Ischia, Procida y la costa amalfitana salen del Molo Beverello, de Mergellina y de Pozzuoli. Conviene comprar el pasaje en la boletería oficial o en la web de cada empresa." }
    ] },
    { icon: "🚕", title: "Taxis y a pie", items: [
      { t: "A pie", d: "El centro se recorre caminando, pero las calles son de adoquines y están muy transitadas." },
      { t: "Taxis", d: "Pedí siempre que usen el taxímetro o acordá una tarifa fija antes de salir. Si te cobran distinto de lo que dice la lista del auto, pedí que lo muestren." },
      { t: "Scooters y bicicleta", d: "Se alquilan, pero el tránsito es intenso y las calles son difíciles: solo para quien tenga experiencia." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "112", t: "Emergencias (policía, ambulancia, bomberos)" },
    { n: "113", t: "Policía de Estado" },
    { n: "118", t: "Ambulancia" },
    { n: "115", t: "Bomberos" }
  ],
  safety: [
    { icon: "🎒", title: "Robos al paso", tone: "warn", items: [
      "Nápoles es parecida a otras grandes ciudades europeas, pero los carteristas actúan en la estación Centrale, en la Circumvesuviana y en los lugares muy concurridos.",
      "Llevá la cartera cruzada sobre el pecho, no la dejes colgada del hombro y evitá relojes caros o joyas llamativas.",
      "Tené cuidado con los motociclistas que pasan cerca del cordón: no uses el celular a la vista junto a la calle."
    ] },
    { icon: "🌃", title: "Zonas para la noche", tone: "warn", items: [
      "Los Barrios Españoles y la Sanità son interesantes de día, pero de noche conviene evitar los callejones solos.",
      "La plaza Garibaldi, frente a la estación, no es un buen lugar para quedarse más de lo necesario, sobre todo de noche.",
      "El Lungomare, Mergellina y Chiaia suelen estar llenos de gente hasta tarde y son más tranquilos."
    ] },
    { icon: "🚕", title: "Taxis y estafas", tone: "warn", items: [
      "Subí solo a taxis habilitados (blancos, con escudo de la ciudad y número en la puerta) y pedí el taxímetro o la tarifa fija antes de salir.",
      "Si alguien te ofrece regalos o fotos de la ciudad para después pedirte dinero, decí que no y seguí.",
      "Desconfiá de quien te ofrece comprar entradas en la calle: comprá en la web oficial de cada lugar."
    ] },
    { icon: "🚦", title: "Tránsito", tone: "warn", items: [
      "El tránsito es intenso y los motociclistas no siempre respetan los semáforos: cruzá con decisión y mirá varias veces.",
      "Se maneja por la derecha: al cruzar mirá primero a la izquierda.",
      "Si alquilás un auto, ojo con las zonas de tránsito limitado y los estacionamientos: es mejor no usar auto en el centro."
    ] },
    { icon: "⚽", title: "Fútbol y buenas prácticas", tone: "ok", items: [
      "El fútbol se vive con pasión: no uses camisetas de otros clubes de Italia en las calles y en los días de partido.",
      "Contratá un seguro de salud para viajeros; la ciudadanía de la Unión Europea puede usar la tarjeta sanitaria europea.",
      "Con estas precauciones, la mayoría de las visitas transcurre sin problemas."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Euro (EUR). Se paga con tarjeta casi en todos lados; para cafés, puestos y mercados conviene tener algo de efectivo." },
      { t: "Cajeros y cambio", d: "Hay cajeros por todo el centro. Si te preguntan en euros o en tu moneda, elegí pagar en euros. Evitá cambiar dinero en la calle." },
      { t: "Propina", d: "No es obligatoria. En muchos lugares ya se cobra el pan y el servicio (coperto); si el servicio fue bueno, se suele redondear." },
      { t: "IVA", d: "Los viajeros de fuera de la Unión Europea pueden pedir la devolución del IVA en compras grandes, con el formulario del comercio y el trámite en el aeropuerto." }
    ] },
    { icon: "🕘", title: "Horarios y comidas", items: [
      { t: "Almuerzo y cena", d: "El almuerzo es temprano por la tarde y la cena se sirve después de las ocho. Muchas pizzerías abren de noche y tienen cola en los lugares famosos." },
      { t: "Café", d: "El café se toma de pie, en la barra, y es corto y fuerte. Sentarse en una mesa suele costar más." },
      { t: "Cierres", d: "Muchos locales cierran los lunes o en agosto por vacaciones. Los domingos algunos comercios cierran y las iglesias tienen misas." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Primavera", d: "Es una de las mejores épocas: templada, con días largos y menos calor que en verano. Es temporada alta para visitar las islas." },
      { t: "Verano", d: "Muy caluroso y soleado, con mucha gente en las islas y en la costa. Conviene recorrer temprano y descansar a mediodía." },
      { t: "Otoño", d: "Templado y con más lluvias; hay menos turistas y se come muy bien." },
      { t: "Invierno", d: "Corto y suave, con algo de lluvia. Es buena época para museos, pizzas y excursiones tranquilas." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V con enchufes de dos o tres patas redondas finas; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "El agua de la canilla se puede tomar. Hay fuentes en varias plazas." },
      { t: "Internet", d: "Hay wifi en hoteles, bares y la oficina de turismo. Con el chip de otra empresa de la Unión Europea se usa el roaming sin costo extra." },
      { t: "Información turística", d: "Hay puntos de información en el centro histórico, cerca del Museo Arqueológico, y en la estación y el aeropuerto." },
      { t: "Entradas", d: "Algunos museos y sitios cobran entrada y tienen cola: sacala en la web oficial. Hay una tarjeta turística regional que incluye museos y transporte." }
    ] },
    { icon: "🍕", title: "Costumbres", items: [
      { t: "Para probar", d: "Pizza napolitana, pizza frita, sfogliatella, babà, mozzarella de búfala, espaguetis con almejas y el café con crema." },
      { t: "Pizza", d: "La pizza se come en el momento, con cuchillo y tenedor o doblada en cuatro. Las pizzerías clásicas son sencillas y rápidas." },
      { t: "Iglesias", d: "Para entrar hay que ir con hombros y rodillas cubiertos. Muchas cobran entrada o cierran un rato al mediodía." },
      { t: "Superstición", d: "En Nápoles se cree mucho en los amuletos: el cuerno rojo es muy popular como recuerdo." }
    ] }
  ]
};
