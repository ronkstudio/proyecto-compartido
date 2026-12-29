/* Datos de la ciudad: Nueva York (tarjeta #272).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas hasta ahora en docs/fuentes-nuevayork.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.nuevayork = {
  id: "nuevayork",
  name: "Nueva York",
  fullName: "Nueva York",
  country: "Estados Unidos",
  tz: "America/New_York",
  currency: "USD",
  tagline: "Todo lo que necesitás para recorrer la ciudad",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🗽", color: "#b8322a", desc: "Monumentos, museos, parques y barrios" },
    { id: "comer", name: "Dónde comer", icon: "🥯", color: "#d1552f", desc: "Pizza, delis, comida callejera y restaurantes" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, jazz, terrazas y música en vivo" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#1f9d8a", desc: "Barcos, paseos a pie y miradores" },
    { id: "escapadas", name: "Excursiones", icon: "🌲", color: "#3a9a3f", desc: "Para salir de la ciudad en el día" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y lujo" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, librerías, tiendas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚾", color: "#0b7285", desc: "Estadios, parques para correr y bici" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatro de Broadway, shows y planes con chicos" }
  ],

  /* Los lugares están en data/nuevayork-lugares.js. */
  places: [],

  /* Manhattan, dividido en zonas con los barrios de OpenStreetMap (2/12/2026), y los otros cuatro distritos (boroughs), de nyctourism.com. */
  barrios: [
    { name: "Bajo Manhattan", vibe: "Donde empezó la ciudad", desc: "Wall Street, el Memorial del 11 de septiembre, el One World Trade Center, el puerto de South Street y los ferries a la Estatua de la Libertad.", stay: "Hoteles modernos y tranquilos de noche; buen subte a todos lados." },
    { name: "SoHo y Chinatown", vibe: "Tiendas, adoquines y dim sum", desc: "Los edificios de hierro de SoHo, Little Italy, las calles llenas de Chinatown y Canal Street.", stay: "Céntrico y con mucha vida; algunos hoteles de diseño." },
    { name: "East Village y Lower East Side", vibe: "El barrio de los inmigrantes y del punk", desc: "Delis históricos, bares chicos, música en vivo, St. Marks Place y el Tenement Museum.", stay: "Para salir de noche; puede ser ruidoso." },
    { name: "Greenwich Village y Chelsea", vibe: "Bohemia, jazz y el High Line", desc: "Washington Square, los clubes de jazz, el West Village, el Meatpacking, el High Line y Chelsea Market.", stay: "Lindo para caminar y con mucha oferta para comer." },
    { name: "Midtown", vibe: "Rascacielos y Broadway", desc: "Times Square, los teatros de Broadway, el Empire State, el Rockefeller Center, Grand Central, la Quinta Avenida y el MoMA.", stay: "Lo más práctico para una primera visita, aunque lleno de gente." },
    { name: "Central Park", vibe: "El pulmón de Manhattan", desc: "Lagos, puentes, praderas, el zoológico, el carrusel y la terraza de Bethesda.", stay: "Los hoteles de alrededor tienen las mejores vistas." },
    { name: "Upper West Side", vibe: "Residencial y con museos", desc: "El Museo de Historia Natural, el Lincoln Center, delis clásicos y el río Hudson.", stay: "Tranquilo, familiar y cerca de Central Park." },
    { name: "Upper East Side", vibe: "La Milla de los Museos", desc: "El Met, el Guggenheim, la Frick, Madison Avenue y edificios elegantes.", stay: "Elegante y tranquilo; pocos hoteles baratos." },
    { name: "Harlem y el norte", vibe: "Gospel, soul food y jazz", desc: "El Apollo Theater, restaurantes de comida afroamericana, la Milla de los Museos en El Barrio y The Cloisters.", stay: "Más barato, con buen subte al centro." },
    { name: "Brooklyn", vibe: "Barrios con personalidad", desc: "El distrito de los puentes, los parques y los barrios con mucha vida.", stay: "Más tranquilo y barato que Manhattan, con buen subte." },
    { name: "Brooklyn", vibe: "Barrios con personalidad", desc: "El distrito de los puentes, los parques y los barrios con mucha vida.", stay: "Más tranquilo y barato que Manhattan, con buen subte." },
    { name: "Queens", vibe: "Mil países en un distrito", desc: "El distrito más diverso, con comida de todo el mundo.", stay: "Barato y cerca de los aeropuertos." },
    { name: "El Bronx", vibe: "Béisbol y jardines", desc: "El distrito del estadio de los Yankees, el Jardín Botánico y el zoológico.", stay: "Para visitar de día." },
    { name: "Staten Island", vibe: "Al otro lado de la bahía", desc: "Se llega en el ferry gratuito, con vistas a la Estatua de la Libertad.", stay: "Para visitar de día." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/nuevayork-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Nueva York en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Central Park", note: "Entrá por el sur y caminá hasta Bethesda Terrace." },
      { when: "Mañana", ref: "Museo Metropolitano de Arte (The Met)" },
      { when: "Mediodía", ref: "Rockefeller Center" },
      { when: "Tarde", ref: "Grand Central Terminal" },
      { when: "Atardecer", ref: "Top of the Rock", note: "Reservá el horario del atardecer." },
      { when: "De noche", ref: "Times Square" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Estatua de la Libertad", note: "Salí temprano: el ferry pasa también por Ellis Island." },
      { when: "Día 1 · mediodía", ref: "Toro de Wall Street y Wall Street" },
      { when: "Día 1 · tarde", ref: "Memorial del 11 de septiembre" },
      { when: "Día 1 · atardecer", ref: "Puente de Brooklyn", note: "Cruzalo caminando hacia Brooklyn." },
      { when: "Día 1 · noche", ref: "DUMBO" },
      { when: "Día 2 · mañana", ref: "Central Park" },
      { when: "Día 2 · mediodía", ref: "Museo Americano de Historia Natural" },
      { when: "Día 2 · tarde", ref: "Quinta Avenida" },
      { when: "Día 2 · atardecer", ref: "Empire State Building" },
      { when: "Día 2 · noche", ref: "TKTS (entradas con descuento)", note: "Para una obra de Broadway esa misma noche." },
      { when: "Día 3 · mañana", ref: "The High Line" },
      { when: "Día 3 · mediodía", ref: "Chelsea Market" },
      { when: "Día 3 · tarde", ref: "Greenwich Village" },
      { when: "Día 3 · noche", ref: "Village Vanguard" }
    ] },
    { id: "brooklyn", name: "Un día en Brooklyn", icon: "🌉", desc: "Puentes, parques, pizza y barrios con vida.", steps: [
      { when: "Mañana", ref: "Puente de Brooklyn" },
      { when: "Mañana", ref: "Brooklyn Bridge Park" },
      { when: "Mediodía", ref: "Juliana's Pizza" },
      { when: "Tarde", ref: "Prospect Park" },
      { when: "Tarde", ref: "Museo de Brooklyn" },
      { when: "De noche", ref: "Williamsburg" },
      { when: "Después", ref: "Brooklyn Bowl" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Americano de Historia Natural" },
      { when: "Mediodía", ref: "Levain Bakery" },
      { when: "Tarde", ref: "Museo Metropolitano de Arte (The Met)" },
      { when: "Tarde", ref: "Museo Guggenheim" },
      { when: "De noche", ref: "Gershwin Theatre (Broadway)" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Washington Square Park" },
      { when: "De noche", ref: "Via Carota" },
      { when: "De noche", ref: "Employees Only" },
      { when: "Trasnoche", ref: "Village Vanguard" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Russ & Daughters" },
      { when: "Mediodía", ref: "Katz's Delicatessen" },
      { when: "Tarde", ref: "Veniero's Pasticceria" },
      { when: "De noche", ref: "Lombardi's" }
    ] },
    { id: "gratis", name: "Nueva York gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Ferry a Staten Island", note: "Pasa frente a la Estatua de la Libertad." },
      { when: "Mediodía", ref: "Memorial del 11 de septiembre" },
      { when: "Tarde", ref: "The High Line" },
      { when: "Tarde", ref: "Biblioteca Pública de Nueva York" },
      { when: "Atardecer", ref: "Brooklyn Heights Promenade" },
      { when: "De noche", ref: "Times Square" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo Americano de Historia Natural", note: "Los dinosaurios y la ballena azul." },
      { when: "Mediodía", ref: "Zoo de Central Park" },
      { when: "Tarde", ref: "Carrusel de Central Park" },
      { when: "Tarde", ref: "Museo Intrepid" },
      { when: "De noche", ref: "Little Island" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Líneas del subte (colores oficiales de la MTA) y estaciones de OpenStreetMap (2/12/2026). */
  subte: [
    { line: "1 2 3", color: "#ee352e", route: "Bronx – Bajo Manhattan y Brooklyn (por la Séptima Avenida y Broadway)", useful: "Times Square, Penn Station, Christopher St (Village), South Ferry (ferry a Staten Island) y el Upper West Side" },
    { line: "4 5 6", color: "#00933c", route: "Bronx – Bajo Manhattan y Brooklyn (por Lexington Avenue)", useful: "Grand Central, Union Square, Brooklyn Bridge, Wall Street, el Met y el Upper East Side, Yankee Stadium (4)" },
    { line: "7", color: "#b933ad", route: "Hudson Yards – Flushing", useful: "Hudson Yards, Times Square, Grand Central y Queens (Citi Field, Flushing)" },
    { line: "A C E", color: "#0039a6", route: "Inwood y Queens – Brooklyn (por la Octava Avenida)", useful: "Columbus Circle, Penn Station, el World Trade Center, el aeropuerto JFK (A + AirTrain, E + AirTrain)" },
    { line: "B D F M", color: "#ff6319", route: "Bronx y Queens – Brooklyn (por la Sexta Avenida)", useful: "Rockefeller Center, Bryant Park, Herald Square, West 4th St (Village) y Coney Island (D y F)" },
    { line: "N Q R W", color: "#fccc0a", route: "Queens – Brooklyn (por Broadway)", useful: "Times Square, Union Square, Canal Street, Coney Island (N y Q) y Astoria" },
    { line: "J Z", color: "#996633", route: "Queens – Bajo Manhattan", useful: "Lower East Side, Chinatown y Wall Street" },
    { line: "L", color: "#a7a9ac", route: "Chelsea – Brooklyn (Canarsie)", useful: "Chelsea, Union Square, East Village y Williamsburg (Bedford Av)" },
    { line: "G", color: "#6cbe45", route: "Queens – Brooklyn", useful: "Une Queens con Williamsburg y el centro de Brooklyn sin pasar por Manhattan" },
    { line: "S", color: "#808183", route: "Lanzaderas", useful: "Times Square – Grand Central, la más usada" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "OMNY: apoyá la tarjeta o el celular", d: "En el subte y los colectivos se paga apoyando en el lector una tarjeta de crédito o débito sin contacto, o el celular con la billetera digital. No hace falta comprar nada antes." },
      { t: "Tope semanal", d: "Si usás siempre la misma tarjeta o el mismo celular, después de una cantidad de viajes en la semana el resto es gratis. Por eso conviene no cambiar de tarjeta." },
      { t: "Sin tarjeta del banco", d: "En las máquinas de las estaciones y en muchos kioscos se vende la tarjeta OMNY, que se recarga en efectivo." },
      { t: "MetroCard", d: "La vieja tarjeta amarilla ya no se vende desde 2026." },
      { t: "Última revisión", d: "2 de diciembre de 2026, con la web oficial de la MTA y las noticias sobre el fin de la MetroCard. Si algo no coincide, valen los carteles de las estaciones." }
    ] },
    { icon: "🚇", title: "Subte", items: [
      { t: "Anda toda la noche", d: "El subte de Nueva York funciona las 24 horas, aunque de noche pasa con menos frecuencia y algunas líneas cambian el recorrido." },
      { t: "Local y expreso", d: "Muchas líneas tienen trenes locales, que paran en todas las estaciones, y expresos, que saltean. Fijate el cartel del tren y el mapa antes de subir." },
      { t: "Uptown y downtown", d: "En Manhattan los andenes dicen Uptown (hacia el norte) o Downtown (hacia el sur), y a veces cada sentido tiene una entrada distinta en la calle." },
      { t: "Cambios de último momento", d: "Los fines de semana hay muchas obras que cambian los recorridos: mirá los carteles en la estación o la app oficial." }
    ] },
    { icon: "⛴️", title: "Ferries", items: [
      { t: "Ferry a Staten Island", d: "Gratis, cruza la bahía y pasa frente a la Estatua de la Libertad. Sale de Whitehall, en la punta de Manhattan." },
      { t: "NYC Ferry", d: "Barcos que unen Manhattan con Brooklyn, Queens y el Bronx por el agua, con el mismo precio que el subte. Lindo para ver la ciudad." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "JFK", d: "El AirTrain une las terminales con el subte (líneas A y E) y con el tren LIRR en Jamaica. El AirTrain se paga aparte al salir." },
      { t: "LaGuardia (LGA)", d: "No tiene tren: el colectivo Q70 LaGuardia Link es gratis y te lleva hasta el subte en Jackson Heights." },
      { t: "Newark (EWR)", d: "Está en Nueva Jersey. El AirTrain te lleva a la estación de trenes del aeropuerto, y de ahí NJ Transit o Amtrak llegan a Penn Station." },
      { t: "Taxis", d: "Tomá taxi solo en la fila oficial de cada terminal. Desde JFK hasta Manhattan hay tarifa fija; desde los otros aeropuertos va con reloj." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Taxis amarillos", d: "Se paran con la mano. La luz del techo prendida quiere decir que está libre. Van con reloj y aceptan tarjeta." },
      { t: "Uber y Lyft", d: "Funcionan en toda la ciudad. En los aeropuertos tienen su propio punto de encuentro." },
      { t: "Citi Bike", d: "Bicis públicas en Manhattan, Brooklyn y Queens. Se pagan con la app, por viaje o por día." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "La cuadrícula", d: "Arriba de la calle 14, en Manhattan, las avenidas van de norte a sur y las calles de este a oeste, numeradas. Es facilísimo orientarse." },
      { t: "Distancias", d: "Veinte calles son más o menos un kilómetro y medio; entre avenidas la distancia es mucho mayor." },
      { t: "Cruzar la calle", d: "Respetá el semáforo de peatones: los autos doblan aunque vos tengas el paso." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "911", t: "Policía, ambulancia y bomberos" },
    { n: "311", t: "Información y reclamos de la ciudad (no es para emergencias)" },
    { n: "988", t: "Línea de ayuda en crisis de salud mental" },
    { n: "1-800-222-1222", t: "Centro de toxicología: intoxicaciones y envenenamientos" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad segura para recorrer", tone: "ok", items: [
      "Las zonas turísticas de Nueva York son seguras de día y de noche, y siempre hay mucha gente en la calle.",
      "Igual, cuidá el celular y la billetera en el subte, en Times Square y en los lugares llenos de gente.",
      "De noche, en el subte, subí al vagón donde va el conductor o donde haya más gente."
    ] },
    { icon: "🎭", title: "Estafas para turistas", tone: "warn", items: [
      "En Times Square, los personajes disfrazados y los que regalan discos después te piden plata por la foto o el disco.",
      "Comprá los pasajes a la Estatua de la Libertad solo en la web oficial del ferry: en Battery Park hay vendedores que ofrecen paseos que no bajan en la isla.",
      "Las entradas de Broadway compralas en la boletería del teatro, en su web oficial o en el TKTS, no a revendedores en la calle."
    ] },
    { icon: "🌡️", title: "Clima", tone: "warn", items: [
      "En invierno hace mucho frío y puede nevar: llevá abrigo, gorro y guantes.",
      "En verano hay días de mucho calor y humedad: tomá agua y aprovechá los museos con aire acondicionado.",
      "En verano y otoño puede haber tormentas fuertes: mirá el pronóstico."
    ] },
    { icon: "📄", title: "Leyes y costumbres", tone: "warn", items: [
      "Para tomar alcohol hay que tener 21 años: en los bares piden documento.",
      "No se puede tomar alcohol en la calle ni en los parques.",
      "Llevá el pasaporte o una copia: lo piden en bares y boliches."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Estados Unidos", items: [
      { t: "Países del Programa de Exención de Visas", d: "España, Italia, Chile y otros países del programa entran sin visa hasta 90 días, por turismo, con una autorización ESTA que se pide por internet antes de viajar, en la web oficial del gobierno de Estados Unidos." },
      { t: "Visa de turista", d: "La mayoría de los países de Latinoamérica (entre ellos Argentina, Brasil, Colombia, México, Perú y Uruguay) necesita visa de turista, que se tramita con turno en la embajada o el consulado de Estados Unidos. Confirmá los requisitos en su web antes de viajar." },
      { t: "Webs falsas", d: "Hay muchas webs que cobran de más por el ESTA o por llenar el formulario de visa: usá solo las oficiales, que terminan en .gov." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dólar estadounidense (USD)." },
      { t: "Tarjetas", d: "Se paga con tarjeta casi en todos lados, también sin contacto. Algunos lugares chicos aceptan solo efectivo." },
      { t: "Impuestos", d: "Los precios de las vidrieras y los menús no incluyen el impuesto: se suma al pagar." },
      { t: "Propina", d: "En restaurantes y bares se deja propina, y es parte del sueldo de quien te atiende: lo común es entre el 18 y el 20 % de la cuenta. También en taxis y en la peluquería." },
      { t: "Cajeros", d: "Los cajeros cobran un cargo a las tarjetas del exterior; preferí los de los bancos." }
    ] },
    { icon: "🗽", title: "Costumbres", items: [
      { t: "El ritmo", d: "En la vereda se camina rápido y por la derecha. Si querés parar a mirar el mapa o sacar una foto, correte a un costado." },
      { t: "Reservas", d: "Los restaurantes conocidos se reservan con anticipación por sus apps o webs." },
      { t: "Bodegas", d: "Los almacenes de la esquina, abiertos hasta tarde, se llaman bodegas o delis: tienen café, sándwiches y de todo un poco." },
      { t: "Para probar", d: "Pizza al corte, bagel con queso crema, pastrami, cheesecake, hot dog de carrito y comida de todo el mundo en Queens." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Primavera y otoño", d: "De abril a junio y de septiembre a noviembre es la mejor época: temperatura agradable y parques lindos." },
      { t: "Verano", d: "Julio y agosto son calurosos y húmedos, con muchos planes gratis al aire libre." },
      { t: "Invierno", d: "Hace mucho frío, pero diciembre tiene las luces, las vidrieras y las pistas de patinaje." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "120 V. Los enchufes son de dos patas planas (y a veces una redonda). Llevá un adaptador." },
      { t: "Agua", d: "El agua de la canilla de Nueva York es buena y se puede tomar." },
      { t: "Idioma", d: "Se habla inglés, y en muchos barrios también castellano." },
      { t: "Baños", d: "Hay pocos baños públicos: usá los de los parques grandes, las bibliotecas, los museos y las tiendas grandes." }
    ] }
  ]
};
