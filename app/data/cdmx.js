/* Datos de la ciudad: Ciudad de México (tarjeta #284).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-cdmx.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.cdmx = {
  id: "cdmx",
  name: "Ciudad de México",
  fullName: "Ciudad de México",
  country: "México",
  tz: "America/Mexico_City",
  currency: "MXN",
  tagline: "Pirámides, murales, mercados y tacos a cualquier hora",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#c0392b", desc: "Centro histórico, museos, barrios y parques" },
    { id: "comer", name: "Dónde comer", icon: "🌮", color: "#d1552f", desc: "Tacos, cocina mexicana, mercados y cafés" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Cantinas, bares, mariachis y clubes" },
    { id: "tours", name: "Tours y experiencias", icon: "🚶", color: "#1f9d8a", desc: "Trajineras, miradores y recorridos" },
    { id: "escapadas", name: "Excursiones", icon: "⛰️", color: "#3a9a3f", desc: "Pirámides, pueblos y montañas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, artesanías, tienditas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, lucha libre, béisbol y carreras" },
    { id: "ocio", name: "Entretenimiento", icon: "🎢", color: "#e8590c", desc: "Museos para chicos, parques, cines y espectáculos" }
  ],

  /* Los lugares están en data/cdmx-lugares.js. */
  places: [],

  /* Barrios (Wikipedia: Centro histórico, Colonia Roma, Colonia Condesa, Polanco, Coyoacán, San Ángel, Colonia Juárez; leídos el 3/12/2026). */
  barrios: [
    { name: "Centro Histórico", vibe: "El corazón antiguo", desc: "El núcleo original de la ciudad, con el Zócalo, el Templo Mayor, palacios y museos.", stay: "Ideal para recorrer a pie; hay hostels y hoteles de todo tipo." },
    { name: "Reforma y Juárez", vibe: "Avenida, monumentos y noche", desc: "El Paseo de la Reforma, el Ángel de la Independencia y la colonia Juárez, con la Zona Rosa.", stay: "Muy bien conectado, con muchos hoteles." },
    { name: "Roma y Condesa", vibe: "Cafés, parques y buena comida", desc: "Colonias arboladas con muchos cafés, restaurantes, galerías y vida de noche.", stay: "Muy buscadas para caminar y salir a comer." },
    { name: "Polanco y Chapultepec", vibe: "Museos, bosque y lujo", desc: "El bosque de Chapultepec con sus museos, y Polanco, con restaurantes y tiendas de lujo.", stay: "Hoteles de precio alto." },
    { name: "Coyoacán y San Ángel", vibe: "Plazas, casas de colores y arte", desc: "Barrios tradicionales del sur, con el Museo Frida Kahlo y la Ciudad Universitaria cerca.", stay: "Más tranquilo, algo lejos del centro." },
    { name: "Fuera del centro", vibe: "Canales, santuarios y excursiones", desc: "Xochimilco, la Basílica de Guadalupe y las salidas en el día: Teotihuacán, Puebla o Tepoztlán.", stay: "Para visitar en el día." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/cdmx-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Ciudad de México en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Zócalo" },
      { when: "Mediodía", ref: "Templo Mayor" },
      { when: "Tarde", ref: "Palacio de Bellas Artes" },
      { when: "Atardecer", ref: "Torre Latinoamericana" },
      { when: "De noche", ref: "Plaza Garibaldi" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Zócalo" },
      { when: "Día 1 · mediodía", ref: "Templo Mayor" },
      { when: "Día 1 · tarde", ref: "Palacio de Bellas Artes" },
      { when: "Día 2 · mañana", ref: "Teotihuacán" },
      { when: "Día 2 · noche", ref: "Colonia Roma" },
      { when: "Día 3 · mañana", ref: "Museo Nacional de Antropología" },
      { when: "Día 3 · tarde", ref: "Castillo de Chapultepec" },
      { when: "Día 3 · noche", ref: "Plaza Garibaldi" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Nacional de Antropología" },
      { when: "Mediodía", ref: "Mercado de Medellín" },
      { when: "Tarde", ref: "Palacio de Bellas Artes" },
      { when: "Tarde", ref: "Antiguo Colegio de San Ildefonso" },
      { when: "De noche", ref: "Arena México" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Palacio de Bellas Artes" },
      { when: "De noche", ref: "Café de Tacuba" },
      { when: "De noche", ref: "Cantina La Ópera" },
      { when: "Trasnoche", ref: "Plaza Garibaldi" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Churrería El Moro" },
      { when: "Mediodía", ref: "Contramar" },
      { when: "Tarde", ref: "Mercado Roma" },
      { when: "De noche", ref: "Taqueria El Greco" }
    ] },
    { id: "gratis", name: "Ciudad de México gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Catedral Metropolitana" },
      { when: "Mediodía", ref: "Alameda Central" },
      { when: "Tarde", ref: "Museo Soumaya Plaza Carso" },
      { when: "De noche", ref: "La Condesa" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Zoológico de Chapultepec" },
      { when: "Mediodía", ref: "Bosque de Chapultepec" },
      { when: "Tarde", ref: "Papalote Museo del Niño" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikipedia: Metro de la Ciudad de México, Tarjeta de Movilidad Integrada, Metrobús, aeropuertos (leídos el 3/12/2026). Las estaciones salen de OpenStreetMap. */
  subte: [
    { line: "Línea 1", color: "#e8487c", route: "De poniente a oriente por el centro", useful: "Observatorio, Chapultepec, Pantitlán" },
    { line: "Línea 2", color: "#0060a8", route: "Del poniente al centro y al sur", useful: "Cuatro Caminos, Zócalo, Tasqueña" },
    { line: "Línea 3", color: "#9a9a24", route: "De norte a sur de la ciudad", useful: "Coyoacán, Viveros, Universidad" },
    { line: "Línea 7", color: "#e87818", route: "Por el poniente, de norte a sur", useful: "El Rosario, Auditorio, Barranca del Muerto" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Tarjeta de Movilidad Integrada", d: "Es una tarjeta recargable y sin contacto para el metro, el Metrobús, el Tren Ligero, el Cablebús y la Ecobici." },
      { t: "Dónde conseguirla", d: "Preguntá en las estaciones de metro o de Metrobús y cargala con efectivo." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "12 líneas", d: "Cada línea tiene su número o letra y su color. La red tiene 195 estaciones." },
      { t: "Hora pico", d: "Se llena mucho: llevá la mochila adelante y cuidá el celular." }
    ] },
    { icon: "🚌", title: "Metrobús", items: [
      { t: "Carril propio", d: "Es un sistema de autobuses rápidos con líneas numeradas y de colores. Mirá la dirección en el andén antes de subir." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Benito Juárez (MEX)", d: "El aeropuerto principal, dentro de la ciudad." },
      { t: "Felipe Ángeles (NLU)", d: "Queda lejos, al norte, en el Estado de México. Mirá bien de cuál sale tu vuelo." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Apps", d: "Se usan mucho las apps de viajes. Revisá la patente antes de subir." },
      { t: "Taxis de sitio", d: "Los taxis de base son los más seguros. Evitá tomar uno cualquiera en la calle de noche." }
    ] },
    { icon: "🚶", title: "A pie y en bici", items: [
      { t: "Altura", d: "La ciudad está a más de 2.000 metros: el primer día andá con calma." },
      { t: "Ecobici", d: "Es el sistema de bicicletas públicas; se puede usar con la tarjeta de movilidad según su plan." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* Wikivoyage: Mexico City. Número 911: Wikipedia en inglés (9-1-1). Leídos el 3/12/2026. */
  emergencies: [
    { n: "911", t: "Emergencias: policía, bomberos y ambulancia" },
    { n: "55 5286 7097", t: "Línea de asistencia al turista" },
    { n: "55 5658 1111", t: "Locatel: información y ayuda de la ciudad" },
    { n: "089", t: "Denuncia anónima (no es para urgencias)" }
  ],
  safety: [
    { icon: "🏧", title: "Dinero y cajeros", tone: "warn", items: [
      "Usá cajeros dentro de bancos o centros comerciales y tapá el teclado al marcar la clave.",
      "No pierdas de vista tu tarjeta cuando pagás."
    ] },
    { icon: "✅", title: "Una ciudad enorme", tone: "ok", items: [
      "Las zonas turísticas tienen mucho movimiento y buen transporte.",
      "Cuidá el celular y la billetera, sobre todo en el metro y en las multitudes."
    ] },
    { icon: "🚕", title: "Taxis", tone: "warn", items: [
      "Usá apps de viajes o taxis de sitio, sobre todo de noche y desde el aeropuerto.",
      "Si tu app ofrece un código de verificación para el conductor, activalo."
    ] },
    { icon: "🌋", title: "Sismos y lluvias", tone: "warn", items: [
      "Es zona sísmica: si suena la alerta, seguí las indicaciones y las rutas de salida.",
      "Las lluvias suelen ser fuertes en verano, muchas veces por la tarde."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a México", items: [
      { t: "Visa o permiso según tu pasaporte", d: "Algunos países entran sin visa, otros pueden usar una autorización electrónica y el resto necesita visa. Revisá tu caso en la web oficial antes de comprar pasajes." },
      { t: "Webs falsas", d: "Usá solo la web oficial del gobierno para trámites." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Peso mexicano (MXN), con el símbolo $." },
      { t: "Efectivo", d: "En puestos y mercados conviene tener billetes chicos; en muchos negocios se puede pagar con tarjeta." },
      { t: "Propina", d: "En restaurantes se acostumbra dejar propina: mirá si ya viene incluida en la cuenta." }
    ] },
    { icon: "🌮", title: "Comer como local", items: [
      { t: "Picante", d: "Preguntá si la salsa pica antes de ponerla." },
      { t: "Tienditas", d: "Las tiendas de abarrotes de barrio venden agua, botanas y lo básico." },
      { t: "Agua", d: "Tomá agua embotellada o filtrada." }
    ] },
    { icon: "☀️", title: "Clima y altura", items: [
      { t: "Todo el año templado", d: "Los días suelen ser suaves y las noches frescas: llevá una capa de abrigo." },
      { t: "Sol fuerte", d: "Por la altura, usá protector solar incluso con nubes." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Idioma", d: "Se habla castellano, con muchas palabras propias de México." },
      { t: "Baños", d: "En mercados y estaciones suele haber baños pagos: llevá monedas." }
    ] }
  ]
};
