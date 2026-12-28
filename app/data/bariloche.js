/* Datos de la ciudad: Bariloche (tarjeta #428).
   Tiene la estructura y la información de "Info". Los lugares están en data/bariloche-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (detalle y fechas en docs/fuentes-bariloche.md):
   Wikivoyage (San Carlos de Bariloche), OpenStreetMap, webs oficiales de cada lugar y del
   ente de turismo municipal. Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.bariloche = {
  id: "bariloche",
  name: "Bariloche",
  fullName: "San Carlos de Bariloche",
  country: "Argentina",
  tz: "America/Argentina/Buenos_Aires",
  currency: "ARS",
  tagline: "Lagos, montañas, chocolate y nieve en la Patagonia",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏔️", color: "#2b7bb9", desc: "Miradores, lagos, cerros y lugares para conocer" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Cordero, trucha, fondue, chocolate y cerveza" },
    { id: "noche", name: "Noche", icon: "🍺", color: "#8a4fd1", desc: "Cervecerías, bares y boliches" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Navegaciones, circuitos y excursiones guiadas" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "El Bolsón, Villa la Angostura y los Siete Lagos" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hoteles, cabañas, hostels y refugios" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Chocolates, artesanías, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⛷️", color: "#0b7285", desc: "Esquí, trekking, bici y deportes de agua" },
    { id: "ocio", name: "Entretenimiento", icon: "🎡", color: "#e8590c", desc: "Museos, parques y planes con chicos" }
  ],

  /* Los lugares están en data/bariloche-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro", vibe: "Chocolaterías y vida a pie", desc: "El Centro Cívico, la costanera del lago, la calle Mitre con sus chocolaterías, restaurantes y cervecerías, y la terminal de buses.", stay: "La zona más cómoda para moverse a pie y la que más oferta de hostels, hoteles y restaurantes tiene." },
    { name: "Avenida Bustillo y Circuito Chico", vibe: "Costa del lago y miradores", desc: "La ruta que bordea el lago Nahuel Huapi hacia Llao Llao, con playas, cervecerías, cabañas, el Cerro Campanario y el Circuito Chico.", stay: "Más tranquila y con vistas al lago: conviene tener auto o usar el colectivo que sale del Centro." },
    { name: "Cerros Catedral y Otto", vibe: "Esquí y montaña", desc: "La base del centro de esquí más grande de Sudamérica, con hoteles, alquiler de equipos y refugios de montaña, y el Cerro Otto, con su teleférica y caminos de trekking sobre la ciudad.", stay: "Ideal en invierno para esquiar; en verano se usa para trekking y bici de montaña." },
    { name: "Fuera de Bariloche", vibe: "Excursiones de un día", desc: "El Bolsón, Villa la Angostura, el Parque Nacional Los Arrayanes y el Camino de los Siete Lagos hacia San Martín de los Andes.", stay: "Son otros lugares: ver Excursiones." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/bariloche-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Bariloche en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Centro Cívico", note: "El corazón de la ciudad, con la costanera del lago a un paso." },
      { when: "Mañana", ref: "Museo de la Patagonia", note: "Historia y fauna de la región." },
      { when: "Tarde", ref: "Circuito Chico", note: "La ruta que bordea el lago hacia Llao Llao." },
      { when: "Tarde", ref: "Cerro Campanario", note: "Vistas de los lagos desde arriba." },
      { when: "Atardecer", ref: "Península de Llao Llao", note: "Postal de lagos y montañas." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Centro Cívico" },
      { when: "Día 1 · tarde", ref: "Museo del Chocolate", note: "Para conocer el chocolate de la ciudad." },
      { when: "Día 2 · mañana", ref: "Cerro Campanario" },
      { when: "Día 2 · tarde", ref: "Península de Llao Llao" },
      { when: "Día 2 · noche", ref: "Antares", note: "Cerveza artesanal para cerrar el día." },
      { when: "Día 3 · mañana", ref: "Cerro Catedral" },
      { when: "Día 3 · tarde", ref: "Cerro Otto" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo de la Patagonia" },
      { when: "Mañana", ref: "Museo del Chocolate" },
      { when: "Mediodía", ref: "Cervecería Bachmann" },
      { when: "Tarde", ref: "Rapa Nui" },
      { when: "De noche", ref: "Trésor Casino" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Lago Nahuel Huapi y costanera" },
      { when: "De noche", ref: "El Boliche de Alberto" },
      { when: "De noche", ref: "Antares" },
      { when: "Trasnoche", ref: "Grisu" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Rapa Nui" },
      { when: "Mediodía", ref: "El Bodegón" },
      { when: "Tarde", ref: "Mamuschka" },
      { when: "De noche", ref: "El Boliche de Alberto" }
    ] },
    { id: "gratis", name: "Bariloche gratis", icon: "💸", desc: "Paseos sin pagar entrada.", steps: [
      { when: "Mañana", ref: "Centro Cívico" },
      { when: "Mañana", ref: "Lago Nahuel Huapi y costanera" },
      { when: "Tarde", ref: "Mirador Cerro Viejo" },
      { when: "Tarde", ref: "Playa Bonita" },
      { when: "Atardecer", ref: "Capilla San Eduardo" }
    ] },
    { id: "chicos", name: "Con chicos o con lluvia", icon: "🧒", desc: "Planes cortos y techados, con algo dulce.", steps: [
      { when: "Mañana", ref: "Museo del Chocolate" },
      { when: "Mañana", ref: "Museo de la Patagonia" },
      { when: "Tarde", ref: "Trencito del Centro" },
      { when: "Tarde", ref: "Avión Mirage" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Aeropuerto y terminal", color: "#2b7bb9", route: "Aeropuerto, terminal de buses y Centro", useful: "Aeropuerto Internacional de Bariloche, terminal de buses, Centro Cívico" }
  ],
  transport: [
    /* Revisado el 22/12/2026 con Wikivoyage (San Carlos de Bariloche). */
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Bariloche (BRC)", d: "Recibe vuelos directos desde Buenos Aires, incluso de aerolíneas de bajo costo como Flybondi y JetSmart." },
      { t: "Al Centro", d: "La línea 72 del colectivo une el aeropuerto con la terminal de buses y el Centro. También hay minibuses que te dejan en el hotel." }
    ] },
    { icon: "🚌", title: "Colectivos urbanos", items: [
      { t: "Cómo se paga", d: "El servicio urbano lo hace una sola empresa (My Bus) y se paga con la tarjeta SUBE o con una tarjeta de débito o crédito sin contacto." },
      { t: "Líneas útiles", d: "La 20 y la 21 salen del Centro por la avenida Bustillo hacia el Cerro Campanario y Llao Llao, y la 10 hace el Circuito Chico en verano." },
      { t: "Hacia Dina Huapi", d: "Es otra empresa, que usa otra tarjeta (Solución): conviene preguntar en la parada." }
    ] },
    { icon: "🚍", title: "Buses de larga distancia", items: [
      { t: "Terminal", d: "Desde la terminal hay buses a Buenos Aires, a El Bolsón, a Villa la Angostura y a San Martín de los Andes." },
      { t: "Compañías", d: "Las que más conectan con Buenos Aires son Vía Bariloche, El Crucero del Norte y Andesmar, con distintos niveles de comodidad. El viaje es de más de un día." }
    ] },
    { icon: "🚗", title: "Auto y taxis", items: [
      { t: "Alquiler", d: "Hay agencias en el aeropuerto y en el Centro. Con auto se recorre el Circuito Chico, la ruta de los Siete Lagos y el Cerro Catedral a tu ritmo." },
      { t: "Invierno", d: "Con nieve y hielo, algunos caminos piden cadenas: preguntá en el alquiler y mirá el estado de las rutas antes de salir." },
      { t: "Taxis y remises", d: "Salen de paradas en el Centro y se piden por teléfono. Preguntá la tarifa antes de subir." }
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
      "Por la cantidad de turistas hay robos menores. Hay mucha policía en la ciudad, pero conviene cuidar las cosas.",
      "No dejes la mochila ni el celular a la vista en el auto, en los miradores ni en los estacionamientos de los cerros.",
      "Guardá el pasaporte en el hotel y llevá una copia."
    ] },
    { icon: "🥾", title: "Caminatas y montaña", tone: "warn", items: [
      "No hagas los senderos que salen de la ciudad solo; en especial hacia Piedras Blancas se reportaron robos a turistas.",
      "El clima de montaña cambia rápido: llevá abrigo, impermeable y agua aunque salga lindo.",
      "En excursiones largas, avisá adónde vas y volvé antes de que oscurezca; en refugios y senderos largos consultá en la oficina del parque nacional."
    ] },
    { icon: "❄️", title: "Frío, sol y lagos", tone: "warn", items: [
      "El sol y el viento fuerte engañan: usá protector y gorro incluso en un día fresco.",
      "Los lagos son muy fríos todo el año: un baño en el agua es corto.",
      "En invierno, con nieve y hielo, caminá despacio por las veredas y llevá calzado con agarre."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la mayoría de las visitas transcurre sin problemas.",
      "Si cambiás plata en la calle, controlá cada billete: se vieron billetes falsos.",
      "Contratá un seguro de salud para viajeros, sobre todo si vas a esquiar o hacer trekking."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso argentino (ARS). Los precios cambian muy seguido: mirá la cotización y los medios de pago del momento antes de viajar." },
      { t: "Tarjetas", d: "Se aceptan en la mayoría de los comercios, y en los colectivos con tarjeta sin contacto. Llevá algo de efectivo para kioscos y lugares chicos." },
      { t: "Cajeros", d: "Hay cajeros en el Centro; en los cerros y en las rutas casi no hay, así que sacá efectivo antes de subir." },
      { t: "Propina", d: "En restaurantes se suele dejar alrededor de un diez por ciento si el servicio fue bueno." }
    ] },
    { icon: "🕘", title: "Horarios y temporadas", items: [
      { t: "Comidas", d: "La cena es tarde, desde el anochecer, y el almuerzo se extiende hasta media tarde." },
      { t: "Temporada alta", d: "Los precios más altos y las reservas llenas son en invierno (julio y agosto) y en verano (diciembre a febrero)." },
      { t: "Temporada baja", d: "En otoño y primavera hay menos gente y precios más bajos, pero algunos cerros y excursiones tienen menos servicio." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "Largas horas de sol, tardes agradables, noches frías y viento fuerte. Ideal para trekking y navegar por los lagos." },
      { t: "Otoño y primavera", d: "El clima es cambiante: hay días lindos y días fríos con nevadas. Los bosques se ponen rojos en otoño." },
      { t: "Invierno", d: "Hace frío y nieva seguido: es la temporada del esquí, con el Cerro Catedral como centro principal." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V con enchufes de dos patas redondas o con tres patas en V; llevá un adaptador si venís de otro país." },
      { t: "Agua", d: "El agua de la canilla de la ciudad es potable, pero en los cerros y refugios conviene llevar agua." },
      { t: "Internet", d: "Hay wifi en hoteles y bares. Para tener datos en todos lados, lo más simple es un chip local o una eSIM." },
      { t: "Información turística", d: "El ente de turismo de la ciudad tiene su sitio oficial y oficinas en el Centro Cívico y en la terminal." },
      { t: "Parque Nacional", d: "Gran parte de los paseos está dentro del Parque Nacional Nahuel Huapi: para algunos sectores se paga entrada, que se consulta en el lugar." }
    ] },
    { icon: "🍫", title: "Costumbres", items: [
      { t: "Chocolate", d: "Es lo que más se compra de recuerdo: en la calle Mitre hay muchas chocolaterías y se puede probar antes de comprar." },
      { t: "Para probar", d: "Cordero patagónico, trucha, ciervo, fondue, cerveza artesanal y chocolate caliente." },
      { t: "Mate", d: "Es costumbre local y se comparte: si te ofrecen, se toma y se devuelve el mate al cebador." }
    ] }
  ]
};
