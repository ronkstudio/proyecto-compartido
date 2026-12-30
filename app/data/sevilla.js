/* Datos de la ciudad: Sevilla (tarjeta #475).
   Tiene la estructura y la información de "Info". Los lugares están en data/sevilla-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-sevilla.md):
   Wikivoyage (Sevilla), OpenStreetMap, webs oficiales de cada lugar y del transporte.
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.sevilla = {
  id: "sevilla",
  name: "Sevilla",
  fullName: "Sevilla",
  country: "España",
  tz: "Europe/Madrid",
  currency: "EUR",
  tagline: "Flamenco, patios y tapas a orillas del Guadalquivir",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏰", color: "#c2410c", desc: "Catedral, Alcázar, Plaza de España y los barrios históricos" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Tapas, pescaíto frito, jamón y dulces de convento" },
    { id: "noche", name: "Noche", icon: "💃", color: "#8a4fd1", desc: "Tablaos de flamenco, bares de tapeo y terrazas" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Visitas guiadas, paseos por el río y experiencias" },
    { id: "escapadas", name: "Excursiones", icon: "🚆", color: "#3a9a3f", desc: "Córdoba, Cádiz, Jerez, Ronda, Carmona y Doñana" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles con patio, hostels y casas del casco antiguo" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Calle Sierpes, mercados, cerámica y abanicos" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, remo en el río, bici y parques" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatros, museos, toros y planes con chicos o con calor" }
  ],

  /* Los lugares están en data/sevilla-lugares.js. */
  places: [],

  barrios: [
    { name: "Santa Cruz y Catedral", vibe: "Callejones con azahar", desc: "El antiguo barrio judío, con callejas angostas, plazas con naranjos, la Catedral con la Giralda, el Real Alcázar y los Jardines de Murillo.", stay: "El más lindo para dormir y a pasos de todo; de noche hay ruido y mucha gente en las calles principales." },
    { name: "Centro y Arenal", vibe: "Compras, plazas y tapas", desc: "La zona de la calle Sierpes y la Plaza Nueva, el Ayuntamiento, la Plaza de Toros de la Maestranza, el Arenal y las Setas de la Encarnación.", stay: "Céntrico y práctico, con muchos bares y comercios; es una zona animada hasta tarde." },
    { name: "Alfalfa y Alameda", vibe: "Bares y alternativo", desc: "Plazas y callejones con bares de tapeo y terrazas, y la Alameda de Hércules, con teatros chicos, cafés y vida nocturna joven.", stay: "Económico y con mucho ambiente; conviene preguntar por el ruido de noche." },
    { name: "Triana", vibe: "Cuna del flamenco y la cerámica", desc: "El barrio de la otra orilla del río, famoso por su cerámica, sus corralas, el mercado, la calle Betis y los bares con vista a la ciudad.", stay: "Con carácter propio y precios algo más bajos; se llega caminando por el puente en pocos minutos." },
    { name: "Parque de María Luisa y El Prado", vibe: "Verde y señorial", desc: "La Plaza de España, el gran Parque de María Luisa, la Plaza de América con sus museos, la antigua Fábrica de Tabacos y la estación de autobuses de Prado.", stay: "Tranquilo y con hoteles de categoría; algo alejado de la zona de tapeo." },
    { name: "La Macarena", vibe: "Murallas y barrio de vecinos", desc: "Un barrio popular al norte del centro, con la muralla almohade, la Basílica de la Macarena, iglesias, mercados y bares de toda la vida.", stay: "Auténtico y barato; queda a unos veinte minutos a pie del casco antiguo." },
    { name: "Isla de la Cartuja", vibe: "La Expo del 92", desc: "Una isla entre brazos del río con el Monasterio de la Cartuja, el Pabellón de la Navegación, el Parque Científico y restos de la Expo 92.", stay: "Se ve en una visita; para dormir hay pocas opciones." },
    { name: "Nervión y Los Remedios", vibe: "Moderno y de feria", desc: "Nervión, con el estadio y centros comerciales, y Los Remedios, un barrio residencial junto al río donde se arma la Feria de Abril.", stay: "Zonas tranquilas y de compras; para el turismo hay que tomar bus, tranvía o taxi." },
    { name: "Alrededores y excursiones", vibe: "Fuera de la ciudad", desc: "Pueblos y ciudades cercanas para una escapada de un día: Itálica, Carmona, Córdoba, Cádiz, Jerez, Ronda y Doñana.", stay: "No es para dormir: se vuelve a Sevilla; conviene salir temprano." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/sevilla-lugares.js ("ref" = nombre exacto). Se completan al armar los lugares. */
  itineraries: [
    { id: "1-dia", name: "Sevilla en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Real Alcázar de Sevilla", note: "Entrá temprano y con entrada sacada de antes." },
      { when: "Mañana", ref: "Catedral de Sevilla y Giralda" },
      { when: "Mediodía", ref: "Barrio de Santa Cruz", note: "Callejones con naranjos para pasear sin apuro." },
      { when: "Mediodía", ref: "Bar Las Teresas", note: "Tapeo en el corazón del barrio." },
      { when: "Tarde", ref: "Plaza de España" },
      { when: "Atardecer", ref: "Torre del Oro" },
      { when: "De noche", ref: "Tablao Flamenco Pura Esencia", note: "Reservá con tiempo el espectáculo." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Palacios, Triana y flamenco, a buen ritmo.", steps: [
      { when: "Día 1 · mañana", ref: "Real Alcázar de Sevilla" },
      { when: "Día 1 · mediodía", ref: "Catedral de Sevilla y Giralda" },
      { when: "Día 1 · tarde", ref: "Casa de Pilatos" },
      { when: "Día 1 · noche", ref: "El Rinconcillo", note: "Uno de los bares de tapas más antiguos de la ciudad." },
      { when: "Día 2 · mañana", ref: "Parque de María Luisa" },
      { when: "Día 2 · mañana", ref: "Plaza de España" },
      { when: "Día 2 · tarde", ref: "Torre del Oro" },
      { when: "Día 2 · tarde", ref: "Puente de Triana" },
      { when: "Día 2 · noche", ref: "Tablao Flamenco Pura Esencia" },
      { when: "Día 3 · mañana", ref: "Mercado de Triana" },
      { when: "Día 3 · tarde", ref: "Setas de Sevilla", note: "La terraza ofrece una vista amplia del casco antiguo." },
      { when: "Día 3 · tarde", ref: "Alameda de Hércules" },
      { when: "Día 3 · noche", ref: "Bodeguita Romero" }
    ] },
    { id: "gratis", name: "Sevilla gratis", icon: "💸", desc: "Paseos, plazas y edificios sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Barrio de Santa Cruz" },
      { when: "Mañana", ref: "Jardines de Murillo" },
      { when: "Mediodía", ref: "Archivo General de Indias", note: "Mirá el edificio y la escalera principal." },
      { when: "Tarde", ref: "Plaza de España" },
      { when: "Tarde", ref: "Parque de María Luisa" },
      { when: "Atardecer", ref: "Puente de Triana" },
      { when: "Noche", ref: "Alameda de Hércules" }
    ] },
    { id: "chicos", name: "Con chicos o con calor", icon: "🧒", desc: "Planes con sombra, juegos y techo para las horas fuertes.", steps: [
      { when: "Mañana", ref: "Parque de María Luisa", note: "Tiene sombra y espacio para correr." },
      { when: "Mañana", ref: "Coche de caballos en el parque" },
      { when: "Mediodía", ref: "Casa de la Ciencia de Sevilla" },
      { when: "Tarde", ref: "Andalucía de los Niños" },
      { when: "Tarde", ref: "Isla Mágica" },
      { when: "Atardecer", ref: "Heladería La Fiorentina" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Línea 1 del metro", color: "#2e8b57", route: "Ciudad Expo, Prado de San Sebastián y Olivar de Quintos", useful: "Plaza de Cuba, Nervión, Prado de San Sebastián, San Bernardo y Puerta Jerez" },
    { line: "Metrocentro (tranvía)", color: "#d1552f", route: "Plaza Nueva, Catedral, Archivo de Indias y Prado de San Sebastián", useful: "San Francisco, Archivo de Indias, Puerta de Jerez y Prado de San Sebastián" }
  ],
  transport: [
    /* Revisado el 29/12/2026 con Wikivoyage (Sevilla). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Aeropuerto de Sevilla (SVQ)", d: "Tiene una sola terminal, a unos diez kilómetros al noreste del centro, por la autovía A-4. Hay vuelos desde buena parte de España y de Europa, y muchas conexiones vía Madrid." },
      { t: "Al centro en bus", d: "El bus del aeropuerto (línea EA) para en la estación de Santa Justa y llega al centro. Es la opción más simple; tiene tarifa propia, aun si lo usás dentro de la ciudad." },
      { t: "Taxi o aplicación", d: "Los taxis tienen tarifa regulada. También funcionan Cabify, Uber y Bolt, con zona de recogida en el estacionamiento." }
    ] },
    { icon: "🚆", title: "Trenes y buses de larga distancia", items: [
      { t: "AVE desde Madrid", d: "Hay trenes de alta velocidad casi cada hora desde la estación de Atocha de Madrid, en menos de tres horas. También hay trenes rápidos a Córdoba, Málaga y Cádiz." },
      { t: "Estación de Santa Justa", d: "Es la estación principal, moderna y a unos veinte minutos a pie del centro. Hay locales, consigna y oficina de turismo; desde ahí salen buses y Cercanías." },
      { t: "Estaciones de buses", d: "Los buses de larga distancia salen de la estación del Prado de San Sebastián y de la de Plaza de Armas. Se compran los pasajes en la web de cada empresa o en la estación." }
    ] },
    { icon: "🚌", title: "Buses, metro y tranvía", items: [
      { t: "Tussam (buses urbanos)", d: "Cubren casi toda la ciudad con buen servicio hasta la noche, y buses nocturnos con otros recorridos. Las líneas con C son circulares." },
      { t: "Metro", d: "Tiene una sola línea que no pasa por el casco antiguo: sirve poco para turismo, pero sí para ir a Nervión o a Plaza de Cuba." },
      { t: "Metrocentro", d: "Es un tranvía de unos dos kilómetros entre el Prado de San Sebastián y Plaza Nueva, por la Avenida de la Constitución. Por la zona se camina mejor." },
      { t: "Tarjeta de transporte", d: "Hay una tarjeta recargable que sirve para metro, tranvía, buses urbanos, buses de la región y Cercanías. Se compra en estancos y en máquinas." }
    ] },
    { icon: "🚲", title: "Bicicletas y monopatines", items: [
      { t: "Sevici", d: "Bicicletas públicas con estaciones por toda la ciudad. Se usa con la aplicación y un pase de un día o de una semana; los trayectos cortos no tienen costo extra." },
      { t: "Carriles bici", d: "Sevilla tiene muchos carriles bici, sobre todo a lo largo del río. Es una ciudad llana y se recorre muy bien en bicicleta." },
      { t: "Monopatines y alquiler", d: "Hay monopatines eléctricos por aplicación y negocios de alquiler de bicicletas con visitas guiadas." }
    ] },
    { icon: "🚕", title: "Taxis y aplicaciones", items: [
      { t: "Taxis", d: "Se toman en las paradas o con aplicación; las tarifas están reguladas. Si dudás del precio, pedí el taxi por la aplicación." },
      { t: "Aplicaciones", d: "Cabify, Uber, Bolt y FreeNow funcionan en la ciudad." },
      { t: "Coches de caballos", d: "Salen de la Catedral y del Parque de María Luisa. Acordá el precio y el recorrido antes de subir." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "112", t: "Emergencias (policía, ambulancia, bomberos)" },
    { n: "091", t: "Policía Nacional" },
    { n: "092", t: "Policía Local" },
    { n: "061", t: "Emergencias sanitarias (ambulancia)" }
  ],
  safety: [
    { icon: "🎒", title: "Robos al paso", tone: "warn", items: [
      "Sevilla es segura, pero en la Catedral, el Alcázar, la Plaza de España y los mercados hay carteristas: llevá el celular y la billetera en un bolsillo interior.",
      "No dejes la mochila colgada de la silla ni el celular sobre la mesa de una terraza.",
      "Guardá el pasaporte en el hotel y llevá una copia o una foto."
    ] },
    { icon: "🥵", title: "Calor del verano", tone: "warn", items: [
      "En verano hace mucho calor, con días de más de cuarenta grados: visitá lo que está al aire libre temprano o al atardecer.",
      "Tomá agua seguido, usá sombrero y protector, y descansá en un lugar con aire acondicionado en las horas centrales.",
      "Muchos patios, iglesias y museos tienen sombra o aire: son una buena pausa."
    ] },
    { icon: "🎭", title: "Falsas ofertas y ramitas", tone: "warn", items: [
      "Frente a la Catedral te pueden ofrecer una ramita de romero para leerte la suerte y después pedirte dinero: decí que no y seguí.",
      "Para las entradas, comprá en la web oficial de cada lugar y no a quien te aborda en la calle.",
      "Desconfiá de quien se ofrece a sacarte una foto o a ayudarte con el cajero."
    ] },
    { icon: "🍷", title: "Noche y tapas", tone: "ok", items: [
      "El tapeo suele ser tranquilo y familiar. En las calles muy concurridas de noche, cuidá tus cosas.",
      "Mirá la carta o pregunta cuánto sale antes de pedir pescado, mariscos o jamón, que suelen venderse por peso o por ración.",
      "Si volvés tarde, usá taxi o aplicación en lugar de caminar por calles vacías."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la mayoría de las visitas transcurre sin problemas.",
      "Contratá un seguro de salud para viajeros; la ciudadanía de la Unión Europea puede usar la tarjeta sanitaria europea.",
      "Reservá con tiempo la entrada al Alcázar y a la Catedral, sobre todo en Semana Santa y en la Feria de Abril."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Euro (EUR). Se paga con tarjeta casi en todos lados, incluso en el transporte; en barras de tapas o puestos chicos conviene tener algo de efectivo." },
      { t: "Cajeros y cambio", d: "Hay cajeros por todo el centro. Si te preguntan en euros o en tu moneda, elegí pagar en euros. Evitá cambiar dinero en la calle." },
      { t: "Propina", d: "No es obligatoria. En bares se suele dejar el vuelto chico y en restaurantes algo más si el servicio fue bueno." },
      { t: "IVA", d: "Los viajeros de fuera de la Unión Europea pueden pedir la devolución del IVA en compras grandes, con el formulario del comercio y el trámite en el aeropuerto." }
    ] },
    { icon: "🕘", title: "Horarios y comidas", items: [
      { t: "Almuerzo y cena", d: "Se come tarde: el almuerzo es al comienzo de la tarde y la cena después de las nueve. Muchos bares y restaurantes cierran entre almuerzo y cena." },
      { t: "Tapeo", d: "Se pide una tapa o media ración por vez y se va de bar en bar. Cada tapa es chica y se pide con una caña o una copa." },
      { t: "Siesta", d: "En verano muchos comercios cierran a la tarde y abren de nuevo cuando baja el calor. Los domingos casi todo está cerrado, salvo bares y turismo." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Primavera", d: "La mejor época: templada, con azahar en la calle, la Semana Santa y la Feria de Abril. También es la más cara y se llena; reservá con mucha anticipación." },
      { t: "Otoño", d: "Agradable y con menos gente, con temperaturas suaves y algo de lluvia." },
      { t: "Verano", d: "Extremadamente caluroso, con días largos. Se recorre temprano y al atardecer y se descansa en las horas del mediodía." },
      { t: "Invierno", d: "Fresco y a veces lluvioso, con pocas multitudes. Hay sol y se puede caminar sin problema." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V con enchufes de dos patas redondas; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "El agua de la canilla se puede tomar. En verano llevá siempre una botella." },
      { t: "Internet", d: "Hay wifi en hoteles, bares y la oficina de turismo. Con el chip de otra empresa de la Unión Europea se usa el roaming sin costo extra." },
      { t: "Información turística", d: "Hay oficinas de turismo en el centro, en la estación de Santa Justa y en el aeropuerto." },
      { t: "Entradas", d: "El Alcázar, la Catedral y otros monumentos cobran entrada y tienen cola: reservá en la web oficial y mirá los días de entrada gratuita." }
    ] },
    { icon: "🍷", title: "Costumbres", items: [
      { t: "Para probar", d: "Jamón ibérico, salmorejo, espinacas con garbanzos, pescaíto frito, carrillada, solomillo al whisky y tortillitas de camarones." },
      { t: "Dulces de convento", d: "Algunas órdenes de monjas venden dulces caseros en sus conventos; se compran en un torno o en la puerta." },
      { t: "Flamenco", d: "Se ve en tablaos y peñas. Se aplaude al final, sin interrumpir, y no se usa flash." },
      { t: "Patios", d: "Muchos patios con azulejos y macetas se visitan en primavera; pedí permiso antes de entrar o de sacar fotos." }
    ] }
  ]
};
