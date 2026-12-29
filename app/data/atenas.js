/* Datos de la ciudad: Atenas (tarjeta #374).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-atenas.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.atenas = {
  id: "atenas",
  name: "Atenas",
  fullName: "Atenas",
  country: "Grecia",
  tz: "Europe/Athens",
  currency: "EUR",
  tagline: "La Acrópolis, barrios con tabernas y el mar a un paso",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#1d5fa8", desc: "Sitios antiguos, museos, plazas y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🥙", color: "#d1552f", desc: "Tabernas, souvlaki, dulces y cafés" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Kafeneia, terrazas, tragos y música" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Caminatas, bici, bus turístico y vuelos" },
    { id: "escapadas", name: "Excursiones", icon: "⛴️", color: "#3a9a3f", desc: "Islas, sitios antiguos y playas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, productos griegos, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Playas, piletas, escalada, buceo y estadios" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Cine al aire libre, teatro, parques y relax" }
  ],

  /* Los lugares están en data/atenas-lugares.js. */
  places: [],

  barrios: [
    { name: "Plaka", vibe: "El casco antiguo", desc: "Calles angostas al pie de la Acrópolis, con tabernas y Anafiotika.", stay: "Todo cerca y con mucho turismo." },
    { name: "Monastiraki y Psiri", vibe: "Mercadillo y noche", desc: "El mercadillo, las ruinas romanas y los bares de Psiri.", stay: "Animado; puede haber ruido de noche." },
    { name: "Syntagma y centro", vibe: "La plaza principal", desc: "El Parlamento, Ermou y el Jardín Nacional.", stay: "Muy bien conectado con el metro." },
    { name: "Kolonaki", vibe: "Elegante y de museos", desc: "Museos, negocios y la subida al Licabeto.", stay: "Tranquilo y más caro." },
    { name: "Exarchia y Omonia", vibe: "Alternativo y popular", desc: "Librerías, locales de música y el Museo Arqueológico.", stay: "Es más barato; de noche, atención alrededor de Omonia." },
    { name: "Koukaki y Makrigianni", vibe: "Al pie del sur de la Acrópolis", desc: "El Museo de la Acrópolis y calles de barrio con cafés.", stay: "Muy buena base: tranquilo y cerca de todo." },
    { name: "Gazi, Kerameikos y Thiseio", vibe: "La vieja fábrica de gas", desc: "Technopolis, el Cerámico y paseos con vista a la Acrópolis.", stay: "Bueno para salir de noche." },
    { name: "Pireo y la costa", vibe: "Puerto y mar", desc: "El puerto, las playas urbanas y la costa hasta Vouliagmeni.", stay: "Práctico para tomar barcos a las islas." },
    { name: "Otros barrios", vibe: "El resto de la ciudad", desc: "Marousi, Haidari, Kallithea y otras zonas.", stay: "Fijate que haya metro cerca." },
    { name: "Fuera de Atenas", vibe: "Para ir en el día", desc: "Cabo Sunión, Delfos, Micenas, las islas del golfo y más.", stay: "Para ir en el día." }
  ],

  itineraries: [
    { id: "1-dia", name: "Atenas en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Acrópolis de Atenas" },
      { when: "Mediodía", ref: "Museo de la Acrópolis" },
      { when: "Tarde", ref: "Barrio de Plaka" },
      { when: "Atardecer", ref: "Areópago" },
      { when: "De noche", ref: "Calles de Psiri" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Acrópolis de Atenas" },
      { when: "Día 1 · tarde", ref: "Museo de la Acrópolis" },
      { when: "Día 1 · noche", ref: "Plaza Monastiraki" },
      { when: "Día 2 · mañana", ref: "Ágora Antigua" },
      { when: "Día 2 · tarde", ref: "Museo Arqueológico Nacional" },
      { when: "Día 2 · atardecer", ref: "Monte Licabeto" },
      { when: "Día 3 · mañana", ref: "Parlamento y cambio de guardia" },
      { when: "Día 3 · tarde", ref: "Cabo Sunión y templo de Poseidón" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo de la Acrópolis" },
      { when: "Mediodía", ref: "Mercado Central Varvakios" },
      { when: "Tarde", ref: "Museo Arqueológico Nacional" },
      { when: "Tarde", ref: "Museo Benaki de Cultura Griega" },
      { when: "De noche", ref: "Megaron, sala de conciertos" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Areópago" },
      { when: "De noche", ref: "Karamanlidika" },
      { when: "De noche", ref: "Attic Urban Rooftop" },
      { when: "Trasnoche", ref: "Calles de Psiri" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Yiasemi" },
      { when: "Mediodía", ref: "Diporto" },
      { when: "Tarde", ref: "Kokkion" },
      { when: "De noche", ref: "Platanos" }
    ] },
    { id: "gratis", name: "Atenas gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Parlamento y cambio de guardia" },
      { when: "Mediodía", ref: "Jardín Nacional" },
      { when: "Tarde", ref: "Anafiotika" },
      { when: "Atardecer", ref: "Pnyx" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Jardín Nacional" },
      { when: "Tarde", ref: "Parque de Flisvos" },
      { when: "De noche", ref: "Planetario Eugenides" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Athens, sección "Get around" (leído el 6/12/2026). */
  subte: [
    { line: "M1", color: "#2f7d4f", route: "Del puerto del Pireo a Kifisia, pasando por el centro", useful: "Pireo, Monastiraki, Omonia" },
    { line: "M2", color: "#c0392b", route: "De Anthoupoli a Elliniko, por el centro", useful: "Larissa, Syntagma, Acrópolis" },
    { line: "M3", color: "#1d5fa8", route: "Del Pireo a Doukissis Plakentias y el aeropuerto", useful: "Monastiraki, Syntagma, aeropuerto" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar", items: [
      { t: "Boleto único", d: "Un mismo boleto sirve para metro, tranvía y bus, con combinaciones durante un rato; hay pases por días. El aeropuerto se paga aparte." },
      { t: "Sin contacto", d: "Podés apoyar la tarjeta o el celular en el lector." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Tres líneas", d: "M1, M2 y M3. Las combinaciones principales son Syntagma, Monastiraki y Omonia." },
      { t: "Carteristas", d: "Cuidado en los vagones llenos, sobre todo en la línea del aeropuerto." }
    ] },
    { icon: "🚋", title: "Tranvía y buses", items: [
      { t: "Tranvía a la costa", d: "Une el centro con Faliro y las playas del sur." },
      { t: "Buses", d: "Hay buses y trolebuses por toda la ciudad; muchas paradas muestran cuánto falta." }
    ] },
    { icon: "✈️", title: "Aeropuerto Eleftherios Venizelos (ATH)", items: [
      { t: "Metro y tren", d: "La M3 y el tren suburbano llegan al aeropuerto. No todos los metros siguen hasta ahí: mirá el cartel." },
      { t: "Bus exprés", d: "Funciona a toda hora y tarda según el tránsito." },
      { t: "Taxi", d: "Al centro hay tarifa fija, distinta de día y de noche. Confirmala antes de subir." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Amarillos", d: "Pedí que usen el reloj. Si te cobran de más, pedí recibo y anotá la patente." },
      { t: "Aplicaciones", d: "Funcionan Uber y Bolt." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Paseo arqueológico", d: "Hay un recorrido peatonal alrededor de la Acrópolis, de Dionysiou Areopagitou a Thiseio." },
      { t: "Calzado", d: "El mármol antiguo resbala: usá zapatos con buena suela." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* Teléfonos: gov.gr y Wikivoyage; policía turística: 1571 (docs/fuentes-atenas.md). */
  emergencies: [
    { n: "112", t: "Emergencias (número único europeo)" },
    { n: "100", t: "Policía" },
    { n: "166", t: "Ambulancia" },
    { n: "199", t: "Bomberos" },
    { n: "1571", t: "Policía turística" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas", tone: "warn", items: [
      "Actúan en el metro, en los buses y en zonas llenas como Plaka.",
      "Llevá la mochila adelante y no dejes nada en los bolsillos de atrás."
    ] },
    { icon: "🍾", title: "La estafa del bar", tone: "warn", items: [
      "Desconfiá si un desconocido muy amable te invita a un bar: la cuenta puede ser enorme.",
      "Si alguien dice ser policía y pide tu billetera, no se la des y llamá al 1571."
    ] },
    { icon: "✊", title: "Marchas y zonas", tone: "warn", items: [
      "Las marchas son frecuentes, sobre todo cerca de Syntagma. Evitalas.",
      "De noche, atención alrededor de Omonia y evitá la colina de Filopapo."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Llevá solo lo del día y el documento bien guardado.",
      "En verano tomá mucha agua y usá protector solar.",
      "Viajá con un seguro que cubra atención médica."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Euro (EUR)." },
      { t: "Propina", d: "No es obligatoria. En las zonas turísticas se suele dejar algo si te atendieron bien." },
      { t: "Agua embotellada", d: "Si te traen una botella que no pediste, podés devolverla cerrada." }
    ] },
    { icon: "🥙", title: "Comer como ateniense", items: [
      { t: "Souvlaki y gyros", d: "La comida al paso de todos los días." },
      { t: "Mezze", d: "Platitos para compartir en las tabernas." },
      { t: "Períptero", d: "El kiosco de vereda: bebidas, diarios, golosinas y más." }
    ] },
    { icon: "🎫", title: "Entradas", items: [
      { t: "Acrópolis", d: "Conviene sacar la entrada con turno antes de ir." },
      { t: "Días gratis", d: "Hay fechas con entrada libre a los sitios arqueológicos. Consultá antes." }
    ] },
    { icon: "🌤️", title: "Clima y agua", items: [
      { t: "Verano", d: "Muy caluroso; evitá el sol del mediodía en las ruinas." },
      { t: "Mejor época", d: "La primavera y el final del otoño." },
      { t: "Agua", d: "El agua de la canilla es potable en la ciudad." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V, enchufes tipo C y F." },
      { t: "Papel higiénico", d: "En muchos lugares se tira al tacho y no al inodoro." },
      { t: "Idioma", d: "Griego. En la zona turística muchos hablan inglés." }
    ] }
  ]
};
