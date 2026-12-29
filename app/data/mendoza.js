/* Datos de la ciudad: Mendoza (tarjeta #433).
   Tiene la estructura y la información de "Info". Los lugares están en data/mendoza-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-mendoza.md):
   Wikivoyage (Mendoza), OpenStreetMap, webs de los lugares (no todas consultadas) y del
   ente de turismo. Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.mendoza = {
  id: "mendoza",
  name: "Mendoza",
  fullName: "Ciudad de Mendoza",
  country: "Argentina",
  tz: "America/Argentina/Buenos_Aires",
  currency: "ARS",
  tagline: "Vino, plazas, álamos y la cordillera de los Andes",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#7b2d5e", desc: "Plazas, parques, museos y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Parrillas, cocina de autor y mesas entre viñedos" },
    { id: "noche", name: "Noche", icon: "🍷", color: "#8a4fd1", desc: "Vinotecas, bares y boliches" },
    { id: "tours", name: "Bodegas y tours", icon: "🍇", color: "#1f9d8a", desc: "Visitas a bodegas, degustaciones y circuitos guiados" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Valle de Uco, Uspallata, Potrerillos y la alta montaña" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles, hostels y posadas entre viñedos" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Vinos, aceite de oliva, artesanías, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🚵", color: "#0b7285", desc: "Rafting, trekking, bici entre bodegas y esquí" },
    { id: "ocio", name: "Entretenimiento", icon: "🎡", color: "#e8590c", desc: "Parques, teatros y planes con chicos" }
  ],

  /* Los lugares están en data/mendoza-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro", vibe: "Plazas y calles con acequias", desc: "La Plaza Independencia y las cuatro plazas que la rodean, la peatonal Sarmiento, el Mercado Central y la mayoría de los hoteles y restaurantes.", stay: "La zona más cómoda para moverse a pie y con más oferta de hoteles y hostels." },
    { name: "Parque San Martín y Arístides", vibe: "Parque, bares y cocina", desc: "El gran parque con su lago y el cerro de la Gloria, y la avenida Arístides Villanueva, la calle de bares y restaurantes de la ciudad.", stay: "Barrio tranquilo y arbolado, con buena vida de noche y a 20 o 30 minutos a pie del centro." },
    { name: "Maipú", vibe: "Bodegas con bicicleta", desc: "La zona de bodegas más cercana al centro, ideal para recorrer en bicicleta, con olivares, bodegas familiares y restaurantes entre viñedos.", stay: "Posadas y bodegas con hospedaje; sin auto conviene el tranvía y los tours." },
    { name: "Luján de Cuyo", vibe: "Malbec y viñedos", desc: "Cuna del Malbec argentino (con Godoy Cruz, el departamento vecino con bodegas históricas), con bodegas grandes y pequeñas al pie de la cordillera, y el pueblo de Chacras de Coria.", stay: "Hoteles de campo y lodges; hace falta auto, taxi o tour." },
    { name: "Valle de Uco", vibe: "Viñedos de altura", desc: "A cerca de una hora y media del centro, con bodegas de autor, restaurantes de campo y vistas a la cordillera.", stay: "Para una noche o más; es una excursión larga." },
    { name: "Cordillera", vibe: "Alta montaña", desc: "Potrerillos, Uspallata, el Puente del Inca y el Parque Provincial Aconcagua, por la ruta que lleva a Chile.", stay: "Excursiones de un día desde la ciudad." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/mendoza-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Mendoza en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Plaza Independencia", note: "El corazón de la ciudad, con la oficina de turismo al lado." },
      { when: "Mañana", ref: "Plaza España", note: "Famosa por sus azulejos." },
      { when: "Mañana", ref: "Museo del Área Fundacional", note: "La historia de la ciudad original." },
      { when: "Tarde", ref: "Parque General San Martín", note: "El gran parque de la ciudad." },
      { when: "Tarde", ref: "Cerro de la Gloria", note: "La mejor vista de la ciudad y la cordillera." },
      { when: "De noche", ref: "Antares", note: "Cerveza artesanal en la calle Arístides." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Plaza Independencia" },
      { when: "Día 1 · tarde", ref: "Parque General San Martín" },
      { when: "Día 1 · noche", ref: "Estancia La Florencia", note: "Una parrilla para la primera cena." },
      { when: "Día 2 · mañana", ref: "Bodegas López", note: "Una bodega clásica de Maipú." },
      { when: "Día 2 · tarde", ref: "Familia Di Tommaso" },
      { when: "Día 3 · mañana", ref: "Bodega Norton", note: "Bodega de Luján de Cuyo." },
      { when: "Día 3 · tarde", ref: "Catena Zapata" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo del Área Fundacional" },
      { when: "Mediodía", ref: "Mercado Central" },
      { when: "Tarde", ref: "Bodegas López" },
      { when: "De noche", ref: "Teatro Independencia" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Cerro de la Gloria" },
      { when: "De noche", ref: "Cordillera Parrilla" },
      { when: "De noche", ref: "Antares" },
      { when: "Trasnoche", ref: "Johnny B Good" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café Jack" },
      { when: "Mediodía", ref: "Francesco Barbera Ristorante" },
      { when: "Tarde", ref: "Soppelsa" },
      { when: "De noche", ref: "La Barca" }
    ] },
    { id: "gratis", name: "Mendoza gratis", icon: "💸", desc: "Paseos sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Plaza Independencia" },
      { when: "Mañana", ref: "Plaza España" },
      { when: "Mañana", ref: "Plaza Italia" },
      { when: "Tarde", ref: "Parque General San Martín" },
      { when: "Tarde", ref: "Cerro de la Gloria" }
    ] },
    { id: "chicos", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes cortos y techados.", steps: [
      { when: "Mañana", ref: "Museo del Área Fundacional" },
      { when: "Mañana", ref: "Museo de Ciencias Naturales y Antropológicas 'Juan Cornelio Moyano'" },
      { when: "Tarde", ref: "Acuario Municipal de Mendoza" },
      { when: "Tarde", ref: "La Calesita" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto y terminal", color: "#7b2d5e", route: "Aeropuerto, terminal de buses y Centro", useful: "Aeropuerto El Plumerillo, terminal de buses, Plaza Independencia" }
  ],
  transport: [
    /* Revisado el 23/12/2026 con Wikivoyage (Mendoza). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "El Plumerillo (MDZ)", d: "Es un aeropuerto chico, con vuelos a Buenos Aires y a Santiago de Chile." },
      { t: "Al Centro", d: "Hay remises y taxis con tarifa fija en el aeropuerto y colectivos urbanos, que tardan más. Para el colectivo hace falta la tarjeta de transporte, que no se vende en el aeropuerto." }
    ] },
    { icon: "🚋", title: "Transporte urbano", items: [
      { t: "Mendotran", d: "Es el sistema de colectivos de la ciudad. Se paga con una tarjeta recargable y no con efectivo." },
      { t: "Metrotranvía", d: "Un tranvía eléctrico une el centro con Maipú, hasta Gutiérrez. Usa la misma tarjeta que los colectivos." },
      { t: "Uber y taxis", d: "Mendoza es una de las pocas ciudades del país donde Uber funciona, y suele ser más cómodo que el taxi." },
      { t: "Bicicleta", d: "Hay ciclovías por toda la ciudad y un sistema de bicis públicas (biciTRAN). Muchos hostels ayudan a alquilar bicis." }
    ] },
    { icon: "🚍", title: "Buses de larga distancia", items: [
      { t: "Terminal", d: "La terminal está a unos 2 kilómetros al este del centro. De día se puede ir caminando, pero de noche conviene un taxi o remís." },
      { t: "Destinos", d: "Salen buses a Buenos Aires, Bariloche, Córdoba y otras ciudades, y a Santiago de Chile por un paso de montaña muy lindo." },
      { t: "Paso a Chile", d: "El paso de la cordillera se cierra por nieve en algunos días del invierno, y se vuelve a abrir en poco tiempo: mirá el estado antes de viajar." }
    ] },
    { icon: "🚗", title: "Auto y excursiones", items: [
      { t: "Alquiler", d: "Con auto se llega a las bodegas de Luján de Cuyo, al Valle de Uco y a la alta montaña a tu ritmo. Si vas a probar vinos, conviene que maneje otra persona." },
      { t: "Bodegas sin auto", d: "Para Maipú se alquila una bici o se toma el tranvía; para las otras zonas hay tours con traslado y remises." },
      { t: "Cuidado al caminar", d: "Las calles tienen acequias a los costados: miralas al bajar de un auto o caminar de noche." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Emergencias (policía, ambulancia, bomberos)" },
    { n: "107", t: "Emergencias médicas (ambulancia)" },
    { n: "100", t: "Bomberos" },
    { n: "101", t: "Policía" }
  ],
  safety: [
    { icon: "🎒", title: "Robos al paso", tone: "warn", items: [
      "Cerca de la terminal de buses y de las plazas hay arrebatos de celulares y mochilas. No dejes nada a la vista, ni en el auto.",
      "Si llegás en bus de noche o de madrugada, cuidá el equipaje: no lo apoyes en el piso sin mirarlo.",
      "Algunas personas fingen haber sido robadas para pedir plata para el pasaje. Desconfiá de pedidos así."
    ] },
    { icon: "🚦", title: "Calles y tránsito", tone: "warn", items: [
      "Los autos no siempre frenan en las esquinas ni respetan al peatón. Mirá a los dos lados antes de cruzar.",
      "Las acequias de los costados de la calle son profundas: caminá con cuidado de noche.",
      "De noche, evitá caminar solo por las zonas al este de la terminal y por barrios alejados del centro."
    ] },
    { icon: "☀️", title: "Calor, sol y altura", tone: "warn", items: [
      "El verano es muy caluroso y seco: tomá agua, usá protector y gorro, y evitá la siesta al sol.",
      "En la alta montaña la altura puede dar dolor de cabeza y cansancio: andá despacio y tomá agua.",
      "Con la degustación de vinos, el calor y el sol se sienten más: comé algo y tomá agua entre copas."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "El centro y las zonas turísticas son tranquilos de día y de noche con las precauciones comunes.",
      "Si vas a hacer actividades de montaña, contratá agencias habilitadas y consultá el estado del tiempo.",
      "Contratá un seguro de salud para viajeros, sobre todo para rafting, trekking o esquí."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso argentino (ARS). Los precios cambian muy seguido: mirá la cotización y los medios de pago del momento antes de viajar." },
      { t: "Tarjetas", d: "Se aceptan en la mayoría de los comercios. Llevá algo de efectivo para kioscos, ferias y lugares chicos." },
      { t: "Cajeros", d: "Hay cajeros en el centro; en las bodegas y en la montaña casi no hay, así que sacá efectivo antes de salir." },
      { t: "Propina", d: "En restaurantes se suele dejar alrededor de un diez por ciento si el servicio fue bueno." }
    ] },
    { icon: "🕘", title: "Horarios y siesta", items: [
      { t: "Siesta", d: "Muchos comercios cierran a mediodía y vuelven a abrir a la tarde. Los bancos suelen atender solo a la mañana." },
      { t: "Comidas", d: "Se cena muy tarde: las cocinas abren de noche y los restaurantes se llenan bien entrada la noche. Los fines de semana, más tarde todavía." },
      { t: "Bodegas", d: "Casi todas necesitan reserva para visitar y degustar: reservá con tiempo, sobre todo en vendimia." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "Calor fuerte y seco, de día y de noche. Es la temporada alta para el turismo, con la Fiesta de la Vendimia a fines del verano." },
      { t: "Otoño", d: "Es la época de la vendimia y de los viñedos en colores rojos y amarillos: una de las más lindas para venir." },
      { t: "Invierno", d: "Frío en la ciudad y nieve en la montaña: es la temporada de esquí. A veces sopla el viento Zonda, cálido y seco." },
      { t: "Primavera", d: "Los días son templados y hay menos gente en las bodegas." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V con enchufes de dos patas redondas o con tres patas en V; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "El agua de la canilla de la ciudad es potable." },
      { t: "Internet", d: "Hay wifi en hoteles y bares. Para tener datos en todos lados, lo más simple es un chip local o una eSIM." },
      { t: "Información turística", d: "Hay una oficina de turismo en el costado oeste de la Plaza Independencia, con mapas y folletos." },
      { t: "Altura", d: "La ciudad está a unos 750 metros de altura, pero en la alta montaña se llega a más de 3.000: tomalo con calma." }
    ] },
    { icon: "🍷", title: "Costumbres", items: [
      { t: "Vino", d: "Mendoza es la región más importante del vino argentino, famosa por el Malbec. Las bodegas ofrecen visitas y degustaciones; pedí recomendaciones en el hotel." },
      { t: "Para probar", d: "Asado y parrilla, empanadas, cordero, aceite de oliva y frutas secas de la zona." },
      { t: "Mate", d: "Es costumbre local y se comparte: si te ofrecen, se toma y se devuelve el mate al cebador." }
    ] }
  ]
};
