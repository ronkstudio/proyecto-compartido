/* Datos de la ciudad: Puerto Iguazú (tarjeta #440).
   Tiene la estructura y la información de "Info". Los lugares están en data/iguazu-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-iguazu.md):
   Wikivoyage (Puerto Iguazú, Iguaçu Falls), OpenStreetMap, webs oficiales de cada lugar y del
   Parque Nacional. Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.iguazu = {
  id: "iguazu",
  name: "Puerto Iguazú",
  fullName: "Puerto Iguazú y las Cataratas",
  country: "Argentina",
  tz: "America/Argentina/Buenos_Aires",
  currency: "ARS",
  tagline: "Las Cataratas, la selva y la Triple Frontera",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🌊", color: "#2b7bb9", desc: "Cataratas, miradores, la Triple Frontera y reservas" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Pescado de río, parrilla, mandioca y cocina misionera" },
    { id: "noche", name: "Noche", icon: "🍺", color: "#8a4fd1", desc: "Bares, cervecerías y música en vivo" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Cataratas con guía, lancha, selva y cruces de frontera" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Lado brasileño, Paraguay y las ruinas jesuíticas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles en la selva, cabañas, hostels y camping" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Artesanías, yerba, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🚣", color: "#0b7285", desc: "Kayak, senderos, bici y aventura en la selva" },
    { id: "ocio", name: "Entretenimiento", icon: "🦜", color: "#e8590c", desc: "Aves, mariposas, museos y planes con chicos" }
  ],

  /* Los lugares están en data/iguazu-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro", vibe: "Vida a pie y terminal", desc: "La avenida Victoria Aguirre y la avenida Córdoba, con la terminal de buses, restaurantes, hostels, kioscos, cambios y agencias de excursiones.", stay: "La zona más cómoda para moverse a pie y para tomar los buses a las Cataratas y a la frontera." },
    { name: "Tres Fronteras y puerto", vibe: "Ríos y atardeceres", desc: "La costa donde se juntan los ríos Iguazú y Paraná, con el Hito de las Tres Fronteras, la feria de la avenida Brasil, el puerto y los bares con vista a Brasil y Paraguay.", stay: "Tranquila y con vista al río; se llega a pie desde el Centro." },
    { name: "Ruta 12 y la selva", vibe: "Hoteles entre árboles", desc: "La ruta que va de la ciudad al Parque Nacional, con hoteles y cabañas en la selva, reservas de animales, un jardín de picaflores y comunidades guaraníes.", stay: "Para dormir entre la selva y cerca de las Cataratas; conviene tener auto o usar el bus que va al Parque." },
    { name: "Parque Nacional Iguazú", vibe: "Cataratas argentinas", desc: "El lado argentino de las Cataratas: pasarelas sobre el río, la Garganta del Diablo, el Circuito Superior y el Inferior, y el trencito de la selva.", stay: "No se duerme en el parque: se llega en el bus que sale del Centro." },
    { name: "Foz do Iguaçu (Brasil)", vibe: "El otro lado", desc: "La ciudad brasileña de la frontera y el lado brasileño de las Cataratas, con vistas panorámicas, el Parque das Aves y la represa de Itaipú.", stay: "Son otro país: llevá documento y mirá las reglas de entrada. Ver Excursiones." },
    { name: "Paraguay y misiones", vibe: "Cruces y ruinas", desc: "Ciudad del Este, del lado paraguayo, y más lejos las ruinas jesuíticas de San Ignacio Miní, en la ruta hacia Posadas.", stay: "Son excursiones de un día: ver Excursiones." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/iguazu-lugares.js ("ref" = nombre exacto). Se completan al armar los lugares. */
  itineraries: [
    { id: "1-dia", name: "Iguazú en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Cataratas del Iguazú", note: "Entrá temprano, antes del calor y de las filas." },
      { when: "Mañana", ref: "Garganta del Diablo", note: "El salto más grande, al final de la pasarela." },
      { when: "Tarde", ref: "Circuito Inferior", note: "Los saltos vistos desde abajo." },
      { when: "Atardecer", ref: "Hito Tres Fronteras", note: "Tres países a la vista, con el río de fondo." },
      { when: "De noche", ref: "Aqva", note: "Pescado de río o carne para cerrar el día." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "Los dos lados de las Cataratas y la selva, a buen ritmo.", steps: [
      { when: "Día 1 · mañana", ref: "Cataratas del Iguazú" },
      { when: "Día 1 · tarde", ref: "Circuito Superior" },
      { when: "Día 1 · tarde", ref: "Iguazú Jungle Explorer", note: "Lancha hasta los saltos, con ropa que se moje." },
      { when: "Día 2 · mañana", ref: "Cataratas do Iguaçu (lado brasileño)", note: "La vista panorámica desde Brasil." },
      { when: "Día 2 · tarde", ref: "Parque das Aves" },
      { when: "Día 3 · mañana", ref: "Jardín de los Picaflores" },
      { when: "Día 3 · tarde", ref: "Hito Tres Fronteras" },
      { when: "Día 3 · noche", ref: "Feirinha Puerto Iguazú", note: "Mesas, cerveza y picadas en la feria de la avenida Brasil." }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Imágenes de la selva" },
      { when: "Mediodía", ref: "Feria Franca" },
      { when: "Tarde", ref: "Casa Museo El Ángel de la Selva" },
      { when: "De noche", ref: "Casino Iguazú" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Hito Tres Fronteras" },
      { when: "De noche", ref: "La Rueda" },
      { when: "De noche", ref: "Feirinha Puerto Iguazú" },
      { when: "Trasnoche", ref: "Lecker Bar" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Lo de Ceci" },
      { when: "Mediodía", ref: "La Rueda" },
      { when: "Tarde", ref: "Cremolatti" },
      { when: "De noche", ref: "Aqva" }
    ] },
    { id: "gratis", name: "Iguazú gratis", icon: "💸", desc: "Paseos de la ciudad sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Plaza San Martín" },
      { when: "Mañana", ref: "Paseo de la Identidad" },
      { when: "Tarde", ref: "Señora del Iguazú" },
      { when: "Tarde", ref: "Anfiteatro Ramón Ayala" },
      { when: "Atardecer", ref: "Hito Tres Fronteras" }
    ] },
    { id: "chicos", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes cortos con animales, plantas y techo.", steps: [
      { when: "Mañana", ref: "BIOcentro" },
      { when: "Mañana", ref: "Jardín de los Picaflores" },
      { when: "Tarde", ref: "La Aripuca" },
      { when: "Tarde", ref: "Culturas Park", note: "El espectáculo de luz y sonido es de noche." }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto, terminal y Parque", color: "#2b7bb9", route: "Aeropuerto, terminal de buses, Centro y Parque Nacional", useful: "Aeropuerto Cataratas del Iguazú, terminal de buses, Centro, entrada del Parque Nacional" }
  ],
  transport: [
    /* Revisado el 23/12/2026 con Wikivoyage (Puerto Iguazú). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Cataratas del Iguazú (IGR)", d: "Recibe vuelos desde Buenos Aires de varias aerolíneas, entre ellas Aerolíneas Argentinas, Flybondi y JetSMART. Queda cerca del Parque Nacional y de la ciudad." },
      { t: "Al Centro", d: "Hay un bus público (se paga en efectivo), minibuses que te dejan en el hotel y un mostrador de remises en la sala de llegadas." },
      { t: "Aeropuerto de Foz do Iguaçu (IGU)", d: "Del lado brasileño. Mucha gente llega por ahí y cruza en taxi: hay que pasar por migraciones en el puente y guardar los papeles que dan en el aeropuerto." }
    ] },
    { icon: "🚌", title: "Buses locales y a las Cataratas", items: [
      { t: "Al Parque Nacional", d: "Los buses salen seguido de la terminal hacia la entrada argentina de las Cataratas. Avisale al conductor si querés bajar antes, por ejemplo en un hotel o una reserva de la ruta." },
      { t: "A Foz do Iguaçu", d: "Hay buses frecuentes a la frontera y a la terminal de Foz; ahí se cambia a otro bus hacia el lado brasileño de las Cataratas. También hay un servicio directo desde la terminal de Puerto Iguazú." },
      { t: "A Ciudad del Este", d: "Algunos buses cruzan a Paraguay sin pasar por Brasil. También hay una balsa que cruza a Presidente Franco, cerca de Ciudad del Este, con salidas durante el día." }
    ] },
    { icon: "🚍", title: "Buses de larga distancia", items: [
      { t: "Terminal", d: "Queda sobre la avenida Córdoba. Hay buses a Buenos Aires, Posadas, Córdoba, Salta, Mendoza y también a ciudades de Brasil." },
      { t: "A Buenos Aires", d: "El viaje es de unas 18 horas, con varias empresas y distintos niveles de comodidad." }
    ] },
    { icon: "🚗", title: "Auto y taxis", items: [
      { t: "Taxis", d: "Funcionan con tarifas fijas por viaje, así que la distancia no cambia el precio: preguntá antes de subir. Muchos choferes esperan con el equipaje mientras visitás un lugar." },
      { t: "Alquiler", d: "Hay agencias en el aeropuerto y en el Centro. Para cruzar a Brasil con un auto alquilado, preguntá antes si la agencia lo permite y qué papeles pide." },
      { t: "Aplicaciones", d: "Hay apps de viajes, pero con pocos choferes: no cuentes con ellas." }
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
      "Es una ciudad turística y tranquila, pero hay robos menores en la terminal, en la feria y en las colas: cuidá la mochila y el celular.",
      "No dejes cosas a la vista en el auto ni en la lancha mientras hacés un paseo.",
      "Guardá el pasaporte en el hotel y llevá una copia, salvo que cruces la frontera."
    ] },
    { icon: "🦟", title: "Mosquitos, calor y sol", tone: "warn", items: [
      "Hay muchos mosquitos, sobre todo en la selva y en el verano: llevá repelente y ropa clara que cubra.",
      "El calor y la humedad son fuertes: tomá agua seguido, usá protector y gorra.",
      "Antes de viajar, consultá en tu país si recomiendan alguna vacuna para la zona."
    ] },
    { icon: "🐒", title: "Animales de la selva", tone: "warn", items: [
      "En el Parque Nacional hay coatíes, monos y yacarés: no los alimentes ni te acerques, aunque parezcan mansos.",
      "Los coatíes abren mochilas buscando comida: no las dejes abiertas ni con comida a la vista.",
      "Seguí los senderos marcados y las indicaciones de los guardaparques."
    ] },
    { icon: "🛂", title: "Fronteras", tone: "warn", items: [
      "Para cruzar a Brasil o a Paraguay hay que llevar el documento que pide cada país: consultá antes los requisitos de tu nacionalidad.",
      "En los pasos hay filas largas, sobre todo en horas pico: sumá tiempo si tenés un vuelo o un bus.",
      "Cambiá dinero solo en casas de cambio o bancos, y controlá cada billete."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la mayoría de las visitas transcurre sin problemas.",
      "Contratá un seguro de salud para viajeros.",
      "Reservá las excursiones en agencias conocidas y mirá qué incluyen."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso argentino (ARS). Del lado brasileño se usa el real y en Paraguay el guaraní. Los precios cambian muy seguido: mirá la cotización y los medios de pago del momento antes de viajar." },
      { t: "Tarjetas", d: "Se aceptan en la mayoría de los hoteles, restaurantes y excursiones. Llevá efectivo para kioscos, buses y la feria." },
      { t: "Cajeros y cambio", d: "Hay cajeros en el Centro. Las casas de cambio están sobre la avenida Victoria Aguirre; evitá cambiar en la calle." },
      { t: "Propina", d: "En restaurantes se suele dejar alrededor de un diez por ciento si el servicio fue bueno." }
    ] },
    { icon: "🕘", title: "Horarios y temporadas", items: [
      { t: "Comidas", d: "La cena es tarde, desde el anochecer, y el almuerzo se extiende hasta media tarde." },
      { t: "Temporada alta", d: "Los precios más altos y las reservas llenas son en vacaciones de invierno (julio), en Semana Santa y en verano, de diciembre a febrero." },
      { t: "Parque Nacional", d: "Abre de día y la boletería cierra antes del atardecer. Llegá temprano para evitar el calor y las filas." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "Calor fuerte y húmedo, con tormentas. Las Cataratas tienen mucha agua, y el paseo es más caluroso." },
      { t: "Otoño y primavera", d: "Clima templado y más cómodo para caminar los senderos." },
      { t: "Invierno", d: "Días agradables y noches frescas, con menos calor. Es temporada de vacaciones de invierno en varios países." },
      { t: "Lluvia", d: "Puede llover todo el año. Llevá un piloto liviano: después de una lluvia fuerte el río puede subir y cambiar el color del agua." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V con enchufes de dos patas redondas o con tres patas en V; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "Conviene tomar agua embotellada o de un filtro que te confirmen en el hotel; en el Parque llevá una botella." },
      { t: "Internet", d: "Hay wifi en hoteles y restaurantes. Para tener datos en todos lados, lo más simple es un chip local o una eSIM." },
      { t: "Información turística", d: "El ente de turismo de la ciudad tiene oficinas en el Centro y en la terminal." },
      { t: "Entradas", d: "El Parque Nacional cobra entrada y a veces tiene tarifas distintas para residentes, del Mercosur y de otros países: miralo en la web oficial antes de ir." }
    ] },
    { icon: "🧉", title: "Costumbres", items: [
      { t: "Mate y tereré", d: "Es costumbre local y se comparte: si te ofrecen, se toma y se devuelve al cebador. En Misiones el tereré, con agua fría, es muy común." },
      { t: "Para probar", d: "Surubí y dorado del río, chipá, sopa paraguaya, mandioca y la parrilla." },
      { t: "Pueblos originarios", d: "Cerca de la ciudad viven comunidades guaraníes con visitas guiadas: respetá las reglas de cada comunidad y pedí permiso antes de sacar fotos." }
    ] }
  ]
};
