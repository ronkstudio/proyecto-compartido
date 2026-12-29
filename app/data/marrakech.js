/* Datos de la ciudad: Marrakech (tarjeta #412).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-marrakech.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.marrakech = {
  id: "marrakech",
  name: "Marrakech",
  fullName: "Marrakech",
  country: "Marruecos",
  tz: "Africa/Casablanca",
  currency: "MAD",
  tagline: "Zocos, riads y palacios: todo lo que necesitás",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🕌", color: "#b4442a", desc: "Plazas, palacios, jardines, tumbas y museos" },
    { id: "comer", name: "Dónde comer", icon: "🍲", color: "#c2410c", desc: "Tajines, cuscús, puestos de la plaza y cafés" },
    { id: "noche", name: "Noche", icon: "🌙", color: "#7c3aa8", desc: "Terrazas, bares con música y tés al atardecer" },
    { id: "tours", name: "Tours y experiencias", icon: "🧭", color: "#0f7a6c", desc: "Caminatas, talleres de cocina, hammams y globos" },
    { id: "escapadas", name: "Excursiones", icon: "🏔️", color: "#2f7d32", desc: "Atlas, Essaouira, cascadas y el desierto" },
    { id: "dormir", name: "Alojamiento", icon: "🛏️", color: "#b03a6f", desc: "Riads, hoteles, hostels y resorts" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#c23b72", desc: "Zocos, alfombras, cuero, especias y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⛳", color: "#1a6fb0", desc: "Golf, globo, parapente, bici y estadio" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#a85a08", desc: "Espectáculos, spas, cines y parques" }
  ],

  /* Los lugares están en data/marrakech-lugares.js. */
  places: [],

  barrios: [
    { name: "Medina y Yamaa el Fna", vibe: "Zocos y plaza", desc: "La ciudad amurallada: la plaza, los zocos, las mezquitas y la mayoría de los riads.", stay: "Lo más típico; callejones angostos y a veces ruidoso." },
    { name: "Kasbah y Mellah", vibe: "Palacios y tumbas", desc: "El sur de la medina: tumbas saadíes, palacios, el barrio judío y el cementerio.", stay: "Más tranquilo, cerca de los palacios." },
    { name: "Guéliz", vibe: "Ciudad nueva", desc: "El barrio moderno de avenidas, cafés, tiendas, galerías y restaurantes.", stay: "Cómodo para taxis y salir de noche." },
    { name: "Hivernage", vibe: "Hoteles y noche", desc: "Hoteles grandes, jardines, restaurantes y boliches junto a la medina.", stay: "Cerca de todo, con más lujo." },
    { name: "Majorelle y Palmeraie", vibe: "Jardines y resorts", desc: "El jardín Majorelle al norte y el palmeral de resorts, golf y piscinas.", stay: "Para descansar lejos del ruido." },
    { name: "Menara y aeropuerto", vibe: "Jardines y entrada", desc: "El jardín de la Menara, la estación de tren y el aeropuerto.", stay: "Práctico si llegás o salís temprano." },
    { name: "Fuera de Marrakech", vibe: "Para ir de paseo", desc: "Valle del Ourika, Imlil, Essaouira, Ouarzazate, Ouzoud y el desierto de Agafay.", stay: "Para excursiones de un día o más." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/marrakech-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Marrakech en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Jardín Majorelle", note: "Temprano, antes de que se llene." },
      { when: "Mediodía", ref: "Café des Épices" },
      { when: "Tarde", ref: "Palacio de la Bahía" },
      { when: "Tarde", ref: "Zocos de la medina" },
      { when: "Atardecer", ref: "Mezquita Kutubía" },
      { when: "De noche", ref: "Plaza Yamaa el Fna" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Mezquita Kutubía" },
      { when: "Día 1 · mañana", ref: "Tumbas Saadíes" },
      { when: "Día 1 · tarde", ref: "Palacio de la Bahía" },
      { when: "Día 1 · tarde", ref: "Palacio El Badi" },
      { when: "Día 1 · noche", ref: "Plaza Yamaa el Fna" },
      { when: "Día 2 · mañana", ref: "Madraza Ben Youssef" },
      { when: "Día 2 · mañana", ref: "Zocos de la medina" },
      { when: "Día 2 · tarde", ref: "Jardín Majorelle" },
      { when: "Día 2 · tarde", ref: "Museo Yves Saint Laurent" },
      { when: "Día 3 · mañana", ref: "Valle del Ourika", note: "Excursión de día entero." },
      { when: "Día 3 · noche", ref: "Hammam Nilo" }
    ] },
    { id: "lluvia", name: "Día de lluvia o de mucho calor", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Yves Saint Laurent" },
      { when: "Mediodía", ref: "Café des Épices" },
      { when: "Tarde", ref: "Museo de Marrakech" },
      { when: "Tarde", ref: "Maison de la Photographie" },
      { when: "De noche", ref: "Hammam Nilo" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Plaza Yamaa el Fna" },
      { when: "De noche", ref: "Puestos de Yamaa el Fna" },
      { when: "De noche", ref: "Le Salama" },
      { when: "Trasnoche", ref: "Comptoir Darna" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café des Épices" },
      { when: "Mediodía", ref: "Nomad" },
      { when: "De noche", ref: "Puestos de Yamaa el Fna" }
    ] },
    { id: "gratis", name: "Marrakech gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Zocos de la medina" },
      { when: "Mañana", ref: "Mezquita Kutubía" },
      { when: "Tarde", ref: "Jardines de la Menara" },
      { when: "Atardecer", ref: "Plaza Yamaa el Fna" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Jardines de la Menara" },
      { when: "Mediodía", ref: "Plaza Yamaa el Fna" },
      { when: "Tarde", ref: "Palacio de la Bahía" },
      { when: "Tarde", ref: "Jardín Anima" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Marrakech no tiene metro: se listan las estaciones de tren y buses de larga distancia. */
  subte: [
    { line: "Trenes y buses de larga distancia", color: "#0b7285", route: "Estación de tren, terminal de buses, CTM y aeropuerto", useful: "Trenes a Casablanca y Rabat; buses a Essaouira y Agadir" }
  ],
  transport: [
    /* Revisado el 11/12/2026 con Wikivoyage. */
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Petit taxi", d: "Son los taxis chicos de la ciudad: llevan hasta tres pasajeros y tienen que usar taxímetro." },
      { t: "Grand taxi", d: "Son autos más grandes, sin taxímetro: el precio se acuerda antes de subir." },
      { t: "Cerca de la estación o la terminal", d: "Los que esperan en la puerta suelen pedir de más: caminá hasta la calle y parás uno ahí." },
      { t: "Apps", d: "Hay apps de autos para saber el precio antes de salir." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Colectivos urbanos", d: "Casi todos paran en la plaza Yamaa el Fna; el pasaje es muy barato y el chofer da vuelto." },
      { t: "Línea 19", d: "El expreso al aeropuerto, con pocas paradas y salidas cada media hora." },
      { t: "Bus turístico", d: "Un bus abierto con audioguía en varios idiomas, que sale de la plaza de Foucauld." }
    ] },
    { icon: "🐴", title: "Calesas", items: [
      { t: "Calesa", d: "Paseo en carruaje de caballos desde la plaza de Foucauld." },
      { t: "Antes de subir", d: "Acordá el precio y el tiempo del recorrido antes de salir." }
    ] },
    { icon: "🚆", title: "Tren y buses de larga distancia", items: [
      { t: "Estación de tren", d: "Marrakech es la última parada hacia el sur: de ahí salen trenes a Casablanca, Rabat, Tánger y Fez." },
      { t: "Estación de buses", d: "La terminal nueva reemplazó a la de Bab Doukkala; CTM y Alsa conectan con Essaouira, Agadir y Ouarzazate." },
      { t: "Comprar el pasaje", d: "Hacelo en la boletería, no con los que te lo ofrecen en la calle." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Marrakech-Menara (RAK)", d: "Está a pocos kilómetros del centro, con dos terminales en un mismo edificio." },
      { t: "Cómo ir", d: "El expreso 19 llega a la plaza; el taxi del aeropuerto sale más caro que uno parado en la calle." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "La medina", d: "Se recorre caminando: los callejones son angostos y no entran autos en muchos." },
      { t: "Motos y carros", d: "Prestá atención: pasan motos y carritos de mano por los pasajes." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "19", t: "Policía (en zonas urbanas)" },
    { n: "15", t: "Ambulancia y bomberos" },
    { n: "177", t: "Gendarmería (rutas de montaña y entre ciudades)" },
    { n: "112", t: "SOS desde el celular: te pasa con la policía" }
  ],
  safety: [
    { icon: "🕵️", title: "Falsos guías y \"está cerrado\"", tone: "warn", items: [
      "Si un desconocido te dice que una calle o un lugar está cerrado, casi siempre es para llevarte a un negocio: seguí caminando.",
      "Los guías oficiales no te abordan en la calle: pedilo en tu riad u hotel y pedí ver la credencial.",
      "Acordá el recorrido y si incluye paradas en tiendas antes de empezar."
    ] },
    { icon: "💬", title: "Regateo y vendedores", tone: "warn", items: [
      "En los zocos se regatea: arrancá bajo y no compres con apuro.",
      "Preguntá el precio antes de sacar fotos a los encantadores de serpientes o a los artistas de la plaza.",
      "En las curtiembres, la visita es gratis: no aceptes un \"tour gratis\" que termina pidiendo plata."
    ] },
    { icon: "📱", title: "Robos y cuidados", tone: "warn", items: [
      "Llevá lo del día, bien guardado y cruzado al cuerpo.",
      "De noche evitá los callejones oscuros y poco transitados.",
      "Si viajás sola o solo, no aceptes bebidas de desconocidos ni dejes el vaso sin mirar."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "La ciudad tiene policía turística en la medina y la plaza; la gran mayoría de las visitas transcurre sin problemas.",
      "Vestite con respeto: hombros y rodillas cubiertos ayuda mucho, sobre todo en la medina.",
      "Si te pasa algo, llamá al 19 y hacé la denuncia en la comisaría.",
      "Contratá un seguro de viaje."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Dírham marroquí (MAD). Es una moneda cerrada: conviene cambiar o sacar en cajeros y no llevar de más." },
      { t: "Efectivo", d: "En zocos, taxis y puestos se paga en efectivo: llevá billetes chicos." },
      { t: "Cajeros", d: "Usá cajeros de bancos, de día. Algunos solo andan en francés." },
      { t: "Propina", d: "Se deja algo en restaurantes, cafés y a los que te ayudan con las valijas." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano", d: "De junio a septiembre hace mucho calor: se recorre temprano y al atardecer." },
      { t: "Primavera y otoño", d: "Es la mejor época para caminar la medina." },
      { t: "Invierno", d: "De día es agradable pero de noche refresca; algunas casas no tienen calefacción." },
      { t: "Ramadán", d: "En esas semanas cambian los horarios y muchos locales abren tarde; de noche la ciudad se llena." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V. Enchufes europeos de dos patas redondas: si venís de la Argentina, llevá adaptador." },
      { t: "Agua", d: "Tomá agua envasada y revisá que el tapón esté sellado; pedí las bebidas sin hielo." },
      { t: "Internet", d: "Lo más simple es una eSIM o un chip local." },
      { t: "Salud", d: "Hay farmacias en todos los barrios. Urgencias: 15." }
    ] },
    { icon: "🍲", title: "Comer en Marrakech", items: [
      { t: "Para probar", d: "Tajín, cuscús (muchos lo hacen los viernes), pastela, harira, kefta y té con menta." },
      { t: "La plaza de noche", d: "Los puestos de Yamaa el Fna son parte del paseo: mirá dónde come la gente y pedí el precio antes." },
      { t: "Alcohol", d: "Es un país musulmán: el alcohol se vende en lugares habilitados, no en cualquier negocio." }
    ] },
    { icon: "🏪", title: "Compras de todos los días", items: [
      { t: "Hanut", d: "Así se llama la tienda chica o kiosco de barrio." },
      { t: "Supermercados", d: "Carrefour, Marjane, Acima y Label'Vie son cadenas comunes, sobre todo en Guéliz." }
    ] }
  ]
};
