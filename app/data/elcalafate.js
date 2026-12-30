/* Datos de la ciudad: El Calafate (tarjeta #490).
   Tiene la estructura y la información de "Info". Los lugares están en data/elcalafate-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-elcalafate.md):
   Wikivoyage (El Calafate), OpenStreetMap, webs oficiales de cada lugar y del ente de turismo.
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.elcalafate = {
  id: "elcalafate",
  name: "El Calafate",
  fullName: "El Calafate y el Glaciar Perito Moreno",
  country: "Argentina",
  tz: "America/Argentina/Rio_Gallegos",
  currency: "ARS",
  tagline: "Puerta de los glaciares: Perito Moreno, Lago Argentino y la Patagonia austral",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🧊", color: "#2f7fa8", desc: "Perito Moreno, Laguna Nimez, el centro y los museos del pueblo" },
    { id: "comer", name: "Dónde comer", icon: "🍖", color: "#d1552f", desc: "Cordero patagónico, parrillas, cervecerías y chocolate" },
    { id: "noche", name: "Noche", icon: "🍺", color: "#8a4fd1", desc: "Cervecerías, bares de la avenida y el bar de hielo" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Agencias para el glaciar, las navegaciones y las excursiones largas" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Perito Moreno, Upsala y Spegazzini, El Chaltén y Torres del Paine" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles, hosterías, hostels, cabañas y camping" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Artesanías, chocolates, alfajores y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🥾", color: "#0b7285", desc: "Minitrekking, kayak, bici, cabalgatas y senderos" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Museos, cine, teatro y planes con chicos o con viento" }
  ],

  /* Los lugares están en data/elcalafate-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro y Avenida del Libertador", vibe: "Tiendas y restaurantes", desc: "La avenida principal y las calles de alrededor concentran las agencias de excursiones, los restaurantes, las tiendas de artesanías y los supermercados.", stay: "La zona más cómoda: todo se hace a pie y salen las excursiones, pero la avenida es ruidosa de noche." },
    { name: "Costanera y Laguna Nimez", vibe: "Lago y aves", desc: "La costa del Lago Argentino con su paseo, la Reserva Laguna Nimez y los restaurantes con vista al agua, a pocas cuadras del centro.", stay: "Más tranquila que el centro y con vistas; hay hoteles y cabañas cerca de la costa." },
    { name: "Alto Calafate y cerros", vibe: "Residencial con vistas", desc: "Las lomas del lado sur del pueblo, con hoteles, aparts y barrios residenciales sobre el cerro.", stay: "Buenas vistas y más calma; se llega al centro en unos minutos de remís o con una caminata larga." },
    { name: "Ruta al glaciar y estancias", vibe: "Camino y paisaje", desc: "La ruta que va al Parque Nacional Los Glaciares y las estancias y hoteles de campo a lo largo del Lago Argentino.", stay: "Hay lodges y estancias para estadías largas; sin auto dependés de las excursiones." },
    { name: "Parque Nacional Los Glaciares", vibe: "Hielo y pasarelas", desc: "El glaciar Perito Moreno con sus pasarelas, el puerto Bajo de las Sombras y los embarcaderos de las navegaciones.", stay: "No se duerme dentro del sector del glaciar: se va y se vuelve en el día desde El Calafate." },
    { name: "Excursiones lejanas", vibe: "Ruta 40 y fronteras", desc: "Destinos a más de una hora: El Chaltén y el Fitz Roy, el glaciar Upsala y el parque Torres del Paine, en Chile.", stay: "Son excursiones de un día largo o con noche afuera: ver Excursiones y Tours." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/elcalafate-lugares.js ("ref" = nombre exacto). Se completan al armar los lugares. */
  itineraries: [
    { id: "1-dia", name: "El Calafate en 1 día", icon: "⚡", desc: "Lo esencial con una sola jornada: el glaciar de mañana y el pueblo a la tarde.", steps: [
      { when: "Mañana", ref: "Glaciar Perito Moreno", note: "Salí temprano y llevá abrigo, agua y comida." },
      { when: "Mañana", ref: "Pasarelas del Perito Moreno" },
      { when: "Mediodía", ref: "Don Pinchón", note: "Cordero patagónico o parrilla para almorzar." },
      { when: "Tarde", ref: "Reserva Ecológica Municipal Laguna Nimez" },
      { when: "Atardecer", ref: "Plaza Lago Argentino" },
      { when: "De noche", ref: "Yeti Ice Bar", note: "Un trago en vaso de hielo, con abrigo prestado." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Glaciar con pasarelas, navegación o caminata sobre el hielo, y el pueblo con sus museos.", steps: [
      { when: "Día 1 · mañana", ref: "Glaciar Perito Moreno" },
      { when: "Día 1 · mañana", ref: "Pasarelas del Perito Moreno" },
      { when: "Día 1 · noche", ref: "Mako Fuegos y Vinos", note: "Reservá con anticipación." },
      { when: "Día 2 · mañana", ref: "Navegación Safari Azul", note: "Se reserva en agencias o en el puerto; depende del viento." },
      { when: "Día 2 · tarde", ref: "Glaciarium" },
      { when: "Día 2 · noche", ref: "Yeti Ice Bar" },
      { when: "Día 3 · mañana", ref: "Centro de Interpretación Histórica Calafate" },
      { when: "Día 3 · tarde", ref: "Reserva Ecológica Municipal Laguna Nimez" },
      { when: "Día 3 · noche", ref: "Los Baguales" }
    ] },
    { id: "gratis", name: "El Calafate gratis", icon: "💸", desc: "Paseos del pueblo y la costa sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Cartel de El Calafate" },
      { when: "Mañana", ref: "Paseo del Bosque" },
      { when: "Mediodía", ref: "Plaza de los Pioneros" },
      { when: "Tarde", ref: "Humedal Calafateño" },
      { when: "Tarde", ref: "Plaza Lago Argentino" },
      { when: "Atardecer", ref: "Mirador Balcón del Lago", note: "Con mucho viento, llevá cortaviento." }
    ] },
    { id: "chicos", name: "Con chicos o con viento", icon: "🧒", desc: "Planes con techo y juegos para los días de viento fuerte o lluvia.", steps: [
      { when: "Mañana", ref: "Centro de Interpretación Histórica Calafate", note: "Dinosaurios y megafauna." },
      { when: "Mediodía", ref: "Museo Argentino del Juguete" },
      { when: "Tarde", ref: "Glaciarium", note: "Hay traslado gratuito desde la Secretaría de Turismo." },
      { when: "Tarde", ref: "Plaza de los Niños Ausentes" },
      { when: "Noche", ref: "Sala de Cine Municipal" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto, centro y glaciar", color: "#2f7fa8", route: "Aeropuerto, centro, terminal de ómnibus y ruta al glaciar", useful: "Aeropuerto Comandante Armando Tola, Avenida del Libertador, terminal de ómnibus, Perito Moreno" }
  ],
  transport: [
    /* Revisado el 30/12/2026 con Wikivoyage (El Calafate). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Comandante Armando Tola (FTE)", d: "Es el aeropuerto internacional del pueblo. Tiene vuelos directos desde Buenos Aires y otros más de temporada desde ciudades del país." },
      { t: "Al pueblo", d: "Al salir hay servicios de remís y de traslado a los hoteles. Si viajan tres personas o más, el taxi puede salir más barato que el traslado compartido." },
      { t: "Control de equipaje", d: "Revisan el equipaje al llegar para evitar el ingreso de frutas y verduras frescas." }
    ] },
    { icon: "🚌", title: "Micros y terminal", items: [
      { t: "Terminal de ómnibus", d: "Está a pocas cuadras de la avenida principal. Salen micros a El Chaltén, a Puerto Natales (Chile) y a otras ciudades de la Patagonia." },
      { t: "Ruta 40 y Bariloche", d: "Hay un recorrido largo por la Ruta 40 hacia Bariloche, pensado sobre todo para turistas y de varios días." },
      { t: "Reservá la salida", d: "En temporada alta conviene comprar el pasaje de salida apenas llegás, para no quedarte esperando." }
    ] },
    { icon: "🚗", title: "Auto, taxis y remises", items: [
      { t: "Alquiler", d: "Hay agencias de autos en la avenida principal. Para el glaciar y los alrededores es cómodo, pero el viento y los caminos de ripio piden manejar con cuidado." },
      { t: "Taxi al glaciar", d: "Si son tres o cuatro, un viaje de ida y vuelta en remís al Perito Moreno puede ser una buena alternativa al micro." },
      { t: "Cruce a Chile", d: "Con auto alquilado hay que pasar migraciones y aduana de ida y vuelta, y la agencia necesita saberlo para darte los papeles y el seguro." }
    ] },
    { icon: "⛴️", title: "Navegaciones", items: [
      { t: "Lago Argentino", d: "Salen barcos desde el puerto hacia los glaciares Perito Moreno, Upsala y Spegazzini. Se reservan por agencia o en el puerto." },
      { t: "Clima", d: "Si hay mucho viento, las navegaciones pueden cambiar de recorrido o suspenderse." }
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
    { icon: "🎒", title: "Robos al paso", tone: "ok", items: [
      "El Calafate es un pueblo tranquilo, pero hay robos de oportunidad en la avenida y en la terminal. Cuidá la mochila y el celular.",
      "No dejes cosas a la vista dentro del auto.",
      "Reservá las excursiones en agencias conocidas y revisá qué incluyen."
    ] },
    { icon: "🌬️", title: "Viento y frío", tone: "warn", items: [
      "El viento es fuerte todo el año y puede bajar mucho la sensación térmica: llevá una campera cortaviento y gorro.",
      "Puede helar incluso en pleno verano. Vestite en capas.",
      "Con viento fuerte, los barcos y los caminos de ripio pueden cambiar o cerrarse."
    ] },
    { icon: "🧊", title: "En el glaciar", tone: "warn", items: [
      "En las pasarelas, quedate detrás de las barandas y no te acerques a la costa: cuando se desprende hielo, se genera una ola.",
      "En el minitrekking vas con guía y crampones; seguí sus indicaciones.",
      "Llevá agua y algo de comida: en el parque casi no hay donde comprar."
    ] },
    { icon: "🚗", title: "En ruta", tone: "warn", items: [
      "Las distancias son largas y hay pocas estaciones de servicio: cargá combustible antes de salir.",
      "Cuidá los animales sueltos y no manejes de noche si no conocés el camino.",
      "Si cruzás a Chile, llevá la documentación completa."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la mayoría de las visitas transcurre sin problemas.",
      "Contratá un seguro de salud para viajeros.",
      "Reservá con anticipación en temporada alta."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso argentino (ARS). Los precios cambian muy seguido: mirá la cotización y los medios de pago del momento antes de viajar." },
      { t: "Tarjetas", d: "Se aceptan en hoteles, restaurantes y agencias. En ferias y lugares chicos llevá efectivo." },
      { t: "Cajeros", d: "Hay muchos cajeros sobre la avenida principal, pero no todos andan ni tienen billetes: probá en más de uno. El del aeropuerto suele no funcionar." },
      { t: "Propina", d: "En restaurantes se suele dejar alrededor de un diez por ciento si el servicio fue bueno." }
    ] },
    { icon: "🕘", title: "Horarios y temporadas", items: [
      { t: "Comidas", d: "La cena empieza tarde. Muchos locales cierran a la siesta y algunos abren solo en temporada." },
      { t: "Temporada alta", d: "De diciembre a marzo hay más turistas y mejor clima para el glaciar: reservá hospedaje y excursiones con anticipación." },
      { t: "Temporada baja", d: "En invierno cierran muchos restaurantes, hoteles y excursiones, y algunas ofertas funcionan menos días." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "Fresco y ventoso, con días largos; es la mejor época para los senderos y las navegaciones." },
      { t: "Otoño y primavera", d: "Más frío y con menos gente; los colores del otoño son lindos y los precios suelen bajar." },
      { t: "Invierno", d: "Frío y con nieve de mayo a septiembre; muchos servicios reducen su oferta." },
      { t: "Todo el año", d: "El clima es seco y ventoso, y hay que vestirse en capas." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V con enchufes de dos patas redondas o con tres patas en V; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "Preguntá en tu alojamiento si el agua de la canilla se puede tomar. En las excursiones llevá botella." },
      { t: "Internet", d: "Hay wifi en hoteles, restaurantes y la oficina de turismo. Para tener datos en todos lados, lo más simple es un chip local o una eSIM." },
      { t: "Información turística", d: "Hay oficinas de turismo en la avenida principal y en la entrada del pueblo." }
    ] },
    { icon: "🧉", title: "Costumbres", items: [
      { t: "Mate", d: "Es costumbre argentina y se comparte: si te ofrecen, se toma y se devuelve al cebador." },
      { t: "Para probar", d: "Cordero patagónico, asado, chocolates, alfajores y cerveza artesanal." },
      { t: "Comprá antes de salir", d: "En la Ruta 40 y en el parque nacional casi no hay dónde comprar comida: llevá la de tus excursiones." }
    ] }
  ]
};
