/* Datos de la ciudad: Praga (tarjeta #312).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-praga.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.praga = {
  id: "praga",
  name: "Praga",
  fullName: "Praga",
  country: "República Checa",
  tz: "Europe/Prague",
  currency: "CZK",
  tagline: "El castillo, el Puente de Carlos, cien torres y cerveza checa",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏰", color: "#a83a2c", desc: "El castillo, puentes, iglesias, museos y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🥟", color: "#b5651d", desc: "Cocina checa, cafés históricos y dulces" },
    { id: "noche", name: "Noche", icon: "🍺", color: "#7b4fb0", desc: "Cervecerías, bares, jazz y boliches" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#1f8a7a", desc: "A pie, en barco, en tranvía y guiados" },
    { id: "escapadas", name: "Excursiones", icon: "🌲", color: "#3c8a3c", desc: "Castillos y pueblos de Bohemia" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#b8860b", desc: "Hostels y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#c2407a", desc: "Mercados, cristal, kioscos y supermercados" },
    { id: "deporte", name: "Deportes", icon: "🏒", color: "#0b7285", desc: "Estadios, piletas y aire libre" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#d9620c", desc: "Ópera, conciertos, marionetas y cines" }
  ],

  /* Los lugares están en data/praga-lugares.js. */
  places: [],

  barrios: [
    { name: "Staré Město y Josefov", vibe: "La Ciudad Vieja y el barrio judío", desc: "La plaza con el reloj astronómico, las sinagogas y las calles medievales.", stay: "Todo a pie; es la zona más turística." },
    { name: "Malá Strana", vibe: "Barroco al pie del castillo", desc: "Palacios, jardines, la isla de Kampa y el Puente de Carlos.", stay: "Muy lindo y tranquilo de noche; hay subidas." },
    { name: "Hradčany", vibe: "El barrio del castillo", desc: "El castillo, la catedral, el Loreto y el monasterio de Strahov.", stay: "Silencioso; queda más lejos de la noche." },
    { name: "Nové Město y Vyšehrad", vibe: "La Ciudad Nueva y la fortaleza del sur", desc: "La plaza Wenceslao, el Teatro Nacional, la Casa Danzante y Vyšehrad.", stay: "Céntrico y bien conectado." },
    { name: "Vinohrady", vibe: "Barrio elegante y de cafés", desc: "Casas señoriales, parques y mucha gastronomía.", stay: "Muy buena base, con metro y tranvía." },
    { name: "Žižkov", vibe: "Bares y torre con bebés", desc: "El barrio con más bares, la torre de televisión y la colina de Vítkov.", stay: "Más económico; puede haber ruido." },
    { name: "Karlín", vibe: "Barrio renovado junto al río", desc: "Fábricas recicladas, panaderías y restaurantes nuevos.", stay: "Moderno y cerca del centro." },
    { name: "Holešovice y Letná", vibe: "Arte, parques y mercados", desc: "Museos de arte, el parque Letná, Stromovka y la vieja tržnice.", stay: "Con onda local y buen tranvía." },
    { name: "Smíchov", vibe: "Barrio de compras y cerveza", desc: "La zona de Anděl, un gran shopping y la cervecería Staropramen.", stay: "Práctico y con metro." },
    { name: "Otros barrios", vibe: "Más lejos del centro", desc: "Troja con el zoológico, Divoká Šárka, estadios y piscinas.", stay: "Fijate que haya tranvía o metro cerca." },
    { name: "Fuera de Praga", vibe: "Excursiones por Bohemia", desc: "Kutná Hora, Karlštejn, Český Krumlov, Karlovy Vary y más.", stay: "Para ir en el día o quedarse una noche." }
  ],

  itineraries: [
    { id: "1-dia", name: "Praga en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Castillo de Praga" },
      { when: "Mediodía", ref: "Iglesia de San Nicolás de Malá Strana" },
      { when: "Tarde", ref: "Puente de Carlos" },
      { when: "Atardecer", ref: "Plaza de la Ciudad Vieja" },
      { when: "De noche", ref: "U Zlatého tygra" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Reloj Astronómico" },
      { when: "Día 1 · tarde", ref: "Cementerio Judío Viejo" },
      { when: "Día 1 · noche", ref: "AghaRTA Jazz Centrum" },
      { when: "Día 2 · mañana", ref: "Castillo de Praga" },
      { when: "Día 2 · tarde", ref: "Monasterio de Strahov" },
      { when: "Día 3 · mañana", ref: "Fortaleza de Vyšehrad" },
      { when: "Día 3 · tarde", ref: "Museo Nacional" },
      { when: "Día 3 · noche", ref: "U Fleků" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Nacional" },
      { when: "Mediodía", ref: "Café Louvre" },
      { when: "Tarde", ref: "Museo Mucha" },
      { when: "Tarde", ref: "Casa Municipal" },
      { when: "De noche", ref: "Ópera en el Teatro Nacional" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Puente de Carlos" },
      { when: "De noche", ref: "Lokál Dlouhá" },
      { when: "De noche", ref: "U Zlatého tygra" },
      { when: "Trasnoche", ref: "AghaRTA Jazz Centrum" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Café Slavia" },
      { when: "Mediodía", ref: "Lokál Dlouhá" },
      { when: "Tarde", ref: "Cukrárna Myšák" },
      { when: "De noche", ref: "La Degustation Bohême Bourgeoise" }
    ] },
    { id: "gratis", name: "Praga gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Puente de Carlos" },
      { when: "Mediodía", ref: "Jardín Wallenstein" },
      { when: "Tarde", ref: "Colina de Petřín" },
      { when: "Atardecer", ref: "Riegrovy sady" },
      { when: "De noche", ref: "Náplavka de noche" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Zoológico de Praga" },
      { when: "Tarde", ref: "Parque Stromovka" },
      { when: "De noche", ref: "Teatro de marionetas" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Prague, sección "Get around" (leído el 4/12/2026). */
  subte: [
    { line: "Línea A (verde)", color: "#00a562", route: "Del oeste, camino al aeropuerto, al este, por el centro", useful: "Nádraží Veleslavín, Malostranská, Staroměstská, Můstek" },
    { line: "Línea B (amarilla)", color: "#d8a400", route: "Del sudoeste al este, cruzando el centro", useful: "Anděl, Národní třída, Můstek, Florenc" },
    { line: "Línea C (roja)", color: "#e2231a", route: "De norte a sur, por las estaciones de tren y micros", useful: "Hlavní nádraží, Muzeum, Florenc, Vyšehrad" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Boletos por tiempo", d: "El boleto vale por un rato (30 o 90 minutos) o por 24 o 72 horas, y sirve para metro, tranvía y colectivo con combinaciones." },
      { t: "Dónde se compran", d: "En la app PID Lítačka, en máquinas de la calle y del metro, en kioscos, y con tarjeta sin contacto dentro de tranvías y colectivos." },
      { t: "Validar", d: "El boleto de papel se valida apenas subís o al entrar al metro. Hay inspectores de civil." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Tres líneas", d: "Rápido y frecuente. De madrugada se detiene y quedan los tranvías nocturnos." },
      { t: "Zona paga", d: "Pasando la línea y las validadoras amarillas hay que tener boleto, aunque no haya molinetes." }
    ] },
    { icon: "🚋", title: "Tranvías y colectivos", items: [
      { t: "La forma más linda", d: "El tranvía 22 sube al castillo y cruza los barrios históricos." },
      { t: "De noche", d: "Los números que empiezan con 9 son nocturnos." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Václav Havel (PRG)", d: "Se llega al centro con colectivo y metro, con un colectivo directo a la estación central o en taxi." }
    ] },
    { icon: "🚕", title: "Taxis", items: [
      { t: "Mejor con app", d: "Pedí por app o a una empresa conocida y evitá parar taxis en las zonas muy turísticas. Siempre pueden darte recibo." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Adoquines", d: "El centro se camina bien, pero con calzado cómodo." },
      { t: "Cruces", d: "Cruzá por la senda y con el hombrecito en verde: se puede multar." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* mvcr.cz (Ministerio del Interior checo), leído el 4/12/2026. */
  emergencies: [
    { n: "112", t: "Emergencias (número único europeo)" },
    { n: "158", t: "Policía" },
    { n: "155", t: "Ambulancia" },
    { n: "150", t: "Bomberos" },
    { n: "156", t: "Policía municipal" }
  ],
  safety: [
    { icon: "🎒", title: "Lo más común: carteristas", tone: "warn", items: [
      "Actúan en grupo en el Puente de Carlos, la plaza Wenceslao, la plaza de la Ciudad Vieja y los tranvías llenos.",
      "Llevá la mochila cerrada y adelante, y la billetera fuera del bolsillo de atrás."
    ] },
    { icon: "💱", title: "Cambio y cajeros", tone: "warn", items: [
      "Evitá las casas de cambio de las zonas muy turísticas y nunca cambies plata en la calle.",
      "Pedí cuánto vas a recibir antes de entregar el dinero.",
      "En los cajeros, rechazá la conversión que te ofrecen y pagá en coronas."
    ] },
    { icon: "🎭", title: "Estafas típicas", tone: "warn", items: [
      "Falsos inspectores del metro o del tranvía: pedí que muestren su identificación.",
      "Taxis que cobran de más entre la estación, el aeropuerto y la Ciudad Vieja.",
      "Locales nocturnos de la plaza Wenceslao que cobran consumos caros."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Es una ciudad bastante segura, también de noche, con atención normal.",
      "Llevá solo lo del día; el pasaporte, en el alojamiento.",
      "Si te roban, hacé la denuncia en la policía: la vas a necesitar para el seguro."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Corona checa (CZK). El euro no es la moneda del país." },
      { t: "Tarjetas", d: "Se aceptan casi en todos lados, también sin contacto. Algo de efectivo conviene." },
      { t: "Propina", d: "Se acostumbra dejar un poco si te atendieron bien; se suele decir el total al pagar." },
      { t: "Cajeros", d: "Usá los de bancos y evitá los cajeros sueltos de las zonas turísticas." }
    ] },
    { icon: "🍺", title: "Comer y tomar como en Praga", items: [
      { t: "Cerveza", d: "En muchas tabernas te traen la siguiente sola: poné el posavasos arriba del vaso para frenar." },
      { t: "Platos típicos", d: "Svíčková (carne con salsa y knedlíky), gulash y codillo." },
      { t: "Mesas compartidas", d: "En las tabernas es normal sentarse con desconocidos; preguntá si está libre." }
    ] },
    { icon: "⛪", title: "Entradas y horarios", items: [
      { t: "El castillo", d: "Hay control de seguridad en la entrada: no lleves objetos cortantes." },
      { t: "Barrio judío", d: "Los sitios suelen cerrar los sábados y en las fiestas judías." },
      { t: "Lunes", d: "Muchos museos suelen cerrar los lunes." }
    ] },
    { icon: "🌤️", title: "Clima y agua", items: [
      { t: "Verano", d: "Agradable a caluroso, con tormentas." },
      { t: "Invierno", d: "Frío, a veces con nieve y poca luz." },
      { t: "Agua", d: "El agua de la canilla es potable." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V, enchufes tipo E (dos patas redondas y un agujero)." },
      { t: "Se maneja por la derecha", d: "Como en la Argentina." },
      { t: "Idioma", d: "Checo. En las zonas turísticas muchos hablan inglés." }
    ] }
  ]
};
