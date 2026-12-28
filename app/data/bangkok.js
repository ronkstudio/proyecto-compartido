/* Datos de la ciudad: Bangkok (tarjeta #258).
   Tiene la estructura y toda la información de "Info". Los lugares están en data/bangkok-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (revisados el 1/12/2026; detalle en docs/fuentes-bangkok.md): tatnews.org de la Autoridad de Turismo
   de Tailandia (ingreso sin visa, policía turística), la embajada de Tailandia en Buenos Aires (tarjeta de llegada digital TDAC),
   la web del metro MRT, la prensa para el tren aéreo BTS y el Airport Rail Link, y OpenStreetMap (líneas y estaciones). Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.bangkok = {
  id: "bangkok",
  name: "Bangkok",
  fullName: "Bangkok",
  country: "Tailandia",
  tz: "Asia/Bangkok",
  currency: "THB",
  tagline: "Todo lo que necesitás para recorrer la ciudad",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🛕", color: "#b8322a", desc: "Templos, palacios, museos, parques y barrios" },
    { id: "comer", name: "Dónde comer", icon: "🍜", color: "#d1552f", desc: "Comida callejera, curry, mariscos y mercados" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Terrazas en las alturas, cócteles, jazz y mercados nocturnos" },
    { id: "tours", name: "Tours y experiencias", icon: "🛶", color: "#1f9d8a", desc: "Barcos por el río y los canales, bici y clases de cocina" },
    { id: "escapadas", name: "Excursiones", icon: "🏛️", color: "#3a9a3f", desc: "Ayutthaya, mercados flotantes y el río Kwai" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles sobre el río y lujo" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, shoppings, seda y diseño" },
    { id: "deporte", name: "Deportes", icon: "🥊", color: "#0b7285", desc: "Muay thai, parques para correr y bici" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Danza khon, cabaret, masajes y planes con chicos" }
  ],

  /* Los lugares están en data/bangkok-lugares.js. */
  places: [],

  barrios: [
    { name: "Rattanakosin", vibe: "La isla de los reyes", desc: "La ciudad vieja entre el río y los canales: el Gran Palacio, Wat Pho, el Museo Nacional, el mercado de flores y los muelles.", stay: "Lindo y con hoteles boutique sobre el río; de noche queda tranquilo." },
    { name: "Banglamphu y Khao San", vibe: "Mochileros y ciudad vieja", desc: "La calle Khao San y sus bares, Phra Athit junto al río, el Monte Dorado, el Monumento a la Democracia y casas de comida de toda la vida.", stay: "Barato y con mucha gente para salir; lejos del tren aéreo." },
    { name: "Chinatown y Talat Noi", vibe: "Neón, oro y comida en la vereda", desc: "La calle Yaowarat con sus puestos de noche, templos chinos, el callejón Sampeng, los cafés de Song Wat y los talleres de Talat Noi.", stay: "Lo más auténtico para comer; tiene metro." },
    { name: "Thonburi y la otra orilla", vibe: "Canales y templos", desc: "Wat Arun, los canales con casas sobre el agua, el barrio portugués de Kudi Chin y el shopping ICONSIAM.", stay: "Hoteles grandes sobre el río, con barcos al tren aéreo." },
    { name: "Dusit", vibe: "Palacios y avenidas", desc: "El barrio real, con el Templo de Mármol, el Salón del Trono y avenidas anchas con árboles.", stay: "Tranquilo y con pocos hoteles: mejor para visitar." },
    { name: "Siam", vibe: "Shoppings y estudiantes", desc: "Siam Paragon, MBK y Siam Square, el Centro de Arte, la casa de Jim Thompson y la universidad de Chulalongkorn.", stay: "El centro del tren aéreo: cómodo para moverse a todos lados." },
    { name: "Ratchaprasong", vibe: "Templos entre torres", desc: "El santuario de Erawan, CentralWorld, el mercado de Pratunam y la calle de las embajadas.", stay: "Céntrico, con hoteles de todas las categorías." },
    { name: "Silom y Sathorn", vibe: "Bancos de día, bares de noche", desc: "El parque Lumphini, el rascacielos Mahanakhon, los bares de Silom, Patpong y las terrazas en las alturas.", stay: "Céntrico y con tren aéreo y metro." },
    { name: "Bang Rak y el río", vibe: "La Bangkok colonial", desc: "Charoen Krung, la primera calle de la ciudad, con edificios viejos, galerías, el Mandarin Oriental y Asiatique.", stay: "Hoteles de lujo sobre el río y barcos a los templos." },
    { name: "Sukhumvit", vibe: "La ciudad moderna", desc: "La avenida larguísima del tren aéreo, con Terminal 21, EmQuartier, el parque Benjakitti, bares y restaurantes de todo el mundo.", stay: "Muchísimos hoteles y vida de noche; los templos quedan lejos." },
    { name: "Thong Lo y Ekkamai", vibe: "Lo de moda", desc: "Cafés de especialidad, restaurantes de autor, terrazas y boliches en las calles de Sukhumvit 55 y 63.", stay: "Más tranquilo y caro que el resto de Sukhumvit." },
    { name: "Chatuchak y Ari", vibe: "Mercados y cafés", desc: "El mercado de fin de semana, los parques del norte, el museo MOCA, el monumento de la Victoria, los cafés de Ari y, más al este, la zona de Ratchada con el Centro Cultural y la calle de boliches RCA.", stay: "Para visitar; está bien conectado con el tren aéreo y el metro." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/bangkok-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Bangkok en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Gran Palacio y Wat Phra Kaew", note: "Hombros y rodillas tapados." },
      { when: "Mañana", ref: "Wat Pho" },
      { when: "Mediodía", ref: "Err", note: "Para almorzar cerca de Wat Pho." },
      { when: "Tarde", ref: "Wat Arun", note: "Cruzá en el barquito." },
      { when: "Atardecer", ref: "Barco turístico del Chao Phraya" },
      { when: "De noche", ref: "Calle Yaowarat", note: "A cenar en los puestos de Chinatown." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Gran Palacio y Wat Phra Kaew" },
      { when: "Día 1 · mediodía", ref: "Wat Pho" },
      { when: "Día 1 · tarde", ref: "Museo Nacional de Bangkok" },
      { when: "Día 1 · atardecer", ref: "Monte Dorado" },
      { when: "Día 1 · noche", ref: "Calle Khao San" },
      { when: "Día 2 · mañana", ref: "Paseo por los canales de Thonburi" },
      { when: "Día 2 · mediodía", ref: "Wat Arun" },
      { when: "Día 2 · tarde", ref: "Casa de Jim Thompson" },
      { when: "Día 2 · noche", ref: "Sky Bar", note: "Al atardecer." },
      { when: "Día 3 · todo el día", ref: "Ayutthaya", note: "Salí temprano en tren o en van." },
      { when: "Día 3 · noche", ref: "Calle Yaowarat" }
    ] },
    { id: "chinatown", name: "Un día en Chinatown y el río", icon: "🏮", desc: "Templos chinos, callejones, cafés y comida en la vereda.", steps: [
      { when: "Mañana", ref: "Wat Traimit" },
      { when: "Mañana", ref: "Sampeng Lane" },
      { when: "Café", ref: "Calle Song Wat" },
      { when: "Mediodía", ref: "Talat Noi" },
      { when: "Tarde", ref: "Charoen Krung" },
      { when: "Atardecer", ref: "Wat Mangkon Kamalawat" },
      { when: "De noche", ref: "T&K Seafood" },
      { when: "Después", ref: "Tep Bar" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Nacional de Bangkok" },
      { when: "Mañana", ref: "Museum Siam" },
      { when: "Mediodía", ref: "Mercado de Sam Yan" },
      { when: "Tarde", ref: "Centro de Arte y Cultura de Bangkok" },
      { when: "Tarde", ref: "Siam Paragon" },
      { when: "De noche", ref: "Health Land Sathorn" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Talat Noi" },
      { when: "De noche", ref: "Jok Prince" },
      { when: "De noche", ref: "Sky Bar" },
      { when: "Trasnoche", ref: "Bamboo Bar" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mediodía", ref: "Krua Apsorn" },
      { when: "Tarde", ref: "Kor Panich" },
      { when: "De noche", ref: "Thipsamai" }
    ] },
    { id: "gratis", name: "Bangkok gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Wat Ratchanatdaram" },
      { when: "Mañana", ref: "Mercado de Flores Pak Khlong Talat" },
      { when: "Mediodía", ref: "Mercado de Amuletos" },
      { when: "Tarde", ref: "Centro de Arte y Cultura de Bangkok" },
      { when: "Atardecer", ref: "Parque Lumphini" },
      { when: "De noche", ref: "Calle Yaowarat" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museum Siam" },
      { when: "Mediodía", ref: "SEA LIFE Bangkok Ocean World" },
      { when: "Tarde", ref: "Granja de serpientes de la Cruz Roja" },
      { when: "Atardecer", ref: "Parque Lumphini", note: "Para ver los lagartos." },
      { when: "De noche", ref: "Asiatique", note: "La vuelta al mundo junto al río." }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Líneas de tren aéreo, metro y trenes urbanos, con sus colores y estaciones de OpenStreetMap (1/12/2026). */
  subte: [
    { line: "BTS Sukhumvit", color: "#77b82a", route: "Khu Khot – Kheha", useful: "Mo Chit (mercado de Chatuchak), Victory Monument, Siam, Chit Lom, Nana, Asok, Phrom Phong, Thong Lo y Ekkamai" },
    { line: "BTS Silom", color: "#00714a", route: "National Stadium – Bang Wa", useful: "National Stadium (Jim Thompson y MBK), Siam, Sala Daeng (Silom y Lumphini), Chong Nonsi y Saphan Taksin (muelle de los barcos)" },
    { line: "BTS Gold", color: "#c2a04a", route: "Krung Thon Buri – Khlong San", useful: "Charoen Nakhon, frente a ICONSIAM" },
    { line: "MRT Azul", color: "#1e4b9c", route: "Tha Phra – Lak Song", useful: "Wat Mangkon (Chinatown), Sanam Chai (Wat Pho y el Gran Palacio), Hua Lamphong, Sam Yan, Si Lom, Lumphini, Sukhumvit, Phra Ram 9 y Chatuchak Park" },
    { line: "MRT Púrpura", color: "#6b3a96", route: "Khlong Bang Phai – Tao Poon", useful: "El norte de la ciudad y Nonthaburi; combina con la azul en Tao Poon" },
    { line: "MRT Amarilla", color: "#e2b20b", route: "Lat Phrao – Samrong", useful: "El este de la ciudad, en monorriel; combina con la azul en Lat Phrao" },
    { line: "MRT Rosa", color: "#e4007c", route: "Nonthaburi Civic Center – Min Buri", useful: "El norte, en monorriel; combina con la Línea Roja Oscura en Lak Si y con la púrpura en Nonthaburi Civic Center" },
    { line: "Airport Rail Link", color: "#b6172f", route: "Suvarnabhumi – Phaya Thai", useful: "Del aeropuerto Suvarnabhumi a Makkasan (metro Phetchaburi), Ratchaprarop y Phaya Thai (tren aéreo)" },
    { line: "Línea Roja Oscura", color: "#c4161c", route: "Krung Thep Aphiwat – Rangsit", useful: "La gran estación Krung Thep Aphiwat y el aeropuerto de Don Mueang" },
    { line: "Línea Roja Clara", color: "#e5555a", route: "Krung Thep Aphiwat – Taling Chan", useful: "El oeste de la ciudad, desde la estación Krung Thep Aphiwat" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Metro MRT: con la tarjeta del banco", d: "En el metro MRT se pasa el molinete apoyando una tarjeta de crédito Visa, Mastercard o UnionPay sin contacto (las de débito, solo de algunos bancos tailandeses). Las viejas tarjetas del MRT dejaron de usarse en 2026." },
      { t: "Tren aéreo BTS: tarjeta Rabbit o boleto", d: "El BTS (Skytrain) todavía no acepta la tarjeta del banco en el molinete. Se paga con un boleto de un viaje, que se compra en las máquinas o en la ventanilla, o con la tarjeta recargable Rabbit." },
      { t: "Cada sistema por separado", d: "El BTS, el MRT y el Airport Rail Link son empresas distintas: al cambiar de uno a otro salís y volvés a pagar." },
      { t: "Efectivo", d: "Para el BTS, los barcos y muchos puestos de comida llevá billetes chicos y monedas." },
      { t: "Última revisión", d: "1 de diciembre de 2026, con la web oficial del metro MRT y las noticias sobre el tren aéreo BTS, que anunció el pago con tarjeta para 2027. Si algo no coincide, valen los carteles de las estaciones." }
    ] },
    { icon: "🚝", title: "Tren aéreo y metro", items: [
      { t: "La forma más rápida", d: "El tren aéreo BTS y el metro MRT esquivan el tránsito, que en Bangkok es lentísimo. Tienen carteles y anuncios en tailandés e inglés." },
      { t: "Horas pico", d: "A la mañana y a la salida del trabajo los trenes van llenos, sobre todo en Siam y Asok." },
      { t: "Último tren", d: "No andan toda la noche. Si volvés tarde, usá Grab, Bolt o un taxi con reloj." },
      { t: "Costumbres", d: "Dejá los asientos para monjes, personas mayores y embarazadas. No se come ni se toma en los trenes." }
    ] },
    { icon: "🛶", title: "Barcos por el río y los canales", items: [
      { t: "Barcos del Chao Phraya", d: "El río es una avenida: los barcos express paran en los muelles de los templos, del Gran Palacio, de Chinatown y de Saphan Taksin, donde combinás con el tren aéreo. La bandera indica el recorrido; el de bandera azul es el turístico." },
      { t: "Barquitos para cruzar", d: "Cruzan de una orilla a la otra, por ejemplo de Tha Tien a Wat Arun. Se paga una moneda al subir." },
      { t: "Canal Saen Saep", d: "Lanchas rápidas y muy baratas que van por un canal desde la zona del Monte Dorado hasta Pratunam y Sukhumvit." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Suvarnabhumi (BKK)", d: "El aeropuerto principal, al este. El tren Airport Rail Link sale del subsuelo y llega a Makkasan, donde combinás con el metro, y a Phaya Thai, donde combinás con el tren aéreo." },
      { t: "Don Mueang (DMK)", d: "El de las aerolíneas de bajo costo, al norte. La Línea Roja Oscura va desde el aeropuerto hasta la estación Krung Thep Aphiwat, donde combinás con el metro azul. También hay micros al centro." },
      { t: "Taxis", d: "Tomá taxi solo en la fila oficial de la planta baja de llegadas y pedí que pongan el reloj. Los peajes de la autopista los pagás vos." }
    ] },
    { icon: "🚕", title: "Taxis, tuk-tuks y apps", items: [
      { t: "Grab y Bolt", d: "Las apps para pedir autos, taxis y motos, en inglés y con tarjeta del exterior. Uber no funciona en Tailandia." },
      { t: "Taxis", d: "Son de colores y baratos. Pedí que pongan el reloj (\"meter, please\"); si no quieren, tomá otro. Mostrá el nombre en tailandés del lugar, que en esta guía está en la dirección de cada ficha." },
      { t: "Tuk-tuks", d: "Son divertidos para un viaje corto, pero no tienen reloj: acordá el precio antes. Si te ofrecen un paseo muy barato, es para llevarte a tiendas." },
      { t: "Mototaxis", d: "Los de chaleco naranja esperan en las esquinas y te llevan por calles chicas. Pedí casco." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Calor", d: "Caminar con calor y humedad cansa mucho: calculá menos de lo que harías en tu ciudad, tomá agua y buscá sombra." },
      { t: "Veredas", d: "Las veredas están llenas de puestos, escalones y pozos. Mirá dónde pisás." },
      { t: "Cruzar la calle", d: "El tránsito va por la izquierda: mirá primero a la derecha. Usá las pasarelas elevadas cuando haya." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "191", t: "Policía" },
    { n: "1155", t: "Policía turística, en inglés y otros idiomas" },
    { n: "1669", t: "Ambulancia y emergencias médicas" },
    { n: "199", t: "Bomberos" },
    { n: "1672", t: "Línea de la Autoridad de Turismo de Tailandia (no es para emergencias)" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad tranquila", tone: "ok", items: [
      "Bangkok es una ciudad segura para caminar, también de noche, y la gente es muy amable con los turistas.",
      "Igual, cuidá el celular y la billetera en los mercados, en el tren y en Khao San.",
      "La policía turística (1155) atiende en inglés y está en las zonas más visitadas."
    ] },
    { icon: "🎭", title: "Estafas para turistas", tone: "warn", items: [
      "La más famosa: alguien amable te dice que el Gran Palacio o un templo está cerrado hoy y te ofrece un tuk-tuk barato. Es mentira: el paseo termina en una joyería o una sastrería. Seguí de largo.",
      "Desconfiá de las ofertas de piedras preciosas \"para revender\": es una estafa conocida.",
      "En los taxis, pedí el reloj. En los tuk-tuks y lanchas, acordá el precio antes de subir.",
      "En Patpong y Nana, no entres a los shows que te ofrecen en la calle: la cuenta final puede ser enorme."
    ] },
    { icon: "🌡️", title: "Calor, lluvia y aire", tone: "warn", items: [
      "Hace calor todo el año: tomá mucha agua, usá protector y sombrero, y hacé las caminatas temprano o al atardecer.",
      "En la temporada de lluvias caen chaparrones fuertes y algunas calles se inundan un rato.",
      "Entre diciembre y marzo puede haber mucho humo y polvo fino: mirá el índice de calidad del aire y, si está alto, usá barbijo."
    ] },
    { icon: "📄", title: "Leyes y respeto", tone: "warn", items: [
      "Hablar mal de la familia real es delito en Tailandia: evitá comentarios y respetá sus imágenes.",
      "En los templos, hombros y rodillas tapados, sin zapatos dentro de los salones y sin señalar a los budas con los pies.",
      "Los cigarrillos electrónicos están prohibidos y se multan. Las drogas tienen penas muy duras.",
      "Llevá el pasaporte o una copia: a veces lo piden en los controles y en los boliches."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Tailandia", items: [
      { t: "Sin visa, por 30 días", d: "Desde el 15 de septiembre de 2026, los pasaportes de España, Italia, Estados Unidos y muchos otros países entran sin visa hasta 30 días, por turismo. Se puede pedir una prórroga en una oficina de inmigración." },
      { t: "Argentina, Brasil, Chile y Perú", d: "Tienen acuerdos con Tailandia que permiten estadías más largas sin visa. Confirmá los días con la embajada de Tailandia en tu país antes de viajar." },
      { t: "Otros países", d: "Colombia, México y Uruguay no figuran en la lista nueva de 30 días. Si tu país no está, consultá en la embajada de Tailandia si necesitás visa: se pide por internet en el sistema de visas electrónicas de Tailandia." },
      { t: "Tarjeta de llegada digital (TDAC)", d: "Hay que completarla gratis en la web oficial de inmigración en los tres días antes de llegar. Te mandan un código QR: guardalo en el celular. No pagues en webs que la cobran." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Baht tailandés (THB)." },
      { t: "Efectivo", d: "Los puestos de comida, los mercados, los tuk-tuks y los barcos cobran en efectivo: llevá billetes chicos." },
      { t: "Tarjetas", d: "Los shoppings, hoteles y restaurantes grandes aceptan tarjeta sin contacto." },
      { t: "Cajeros", d: "Los cajeros cobran un cargo fijo a las tarjetas del exterior: conviene sacar pocas veces y más plata cada vez. Hay casas de cambio en todos los centros comerciales." },
      { t: "Propina", d: "No es obligatoria. Se suele redondear o dejar unas monedas; en los masajes se deja algo al terapeuta." },
      { t: "Devolución de impuestos", d: "Si comprás en tiendas con el cartel «VAT Refund for Tourists», pedí el formulario con el pasaporte y presentalo en el aeropuerto antes de embarcar." }
    ] },
    { icon: "🙏", title: "Costumbres", items: [
      { t: "El saludo", d: "Se saluda con el wai: las palmas juntas a la altura del pecho y una pequeña inclinación. Con una sonrisa alcanza." },
      { t: "La cabeza y los pies", d: "No toques la cabeza de nadie, ni siquiera de los chicos. No señales con los pies ni los apoyes sobre una mesa." },
      { t: "Los monjes", d: "Las mujeres no pueden tocar a un monje ni darle algo en la mano. En el transporte se les deja el asiento." },
      { t: "El himno", d: "En los parques suena el himno a la mañana y al atardecer, y en los cines antes de la película: todos se paran y se quedan quietos." },
      { t: "Para probar", d: "Pad thai, som tum (ensalada de papaya), tom yum, curry verde, khao man gai, mango con arroz glutinoso y jugo de coco." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Estación fresca", d: "De noviembre a febrero es la mejor época: menos calor, menos lluvia y cielo despejado. También es cuando hay más turistas." },
      { t: "Estación caliente", d: "De marzo a mayo hace muchísimo calor. En abril es el Songkran, el año nuevo tailandés." },
      { t: "Lluvias", d: "De junio a octubre llueve casi todos los días, pero en chaparrones cortos. Hay menos gente y los hoteles son más baratos." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V. Los enchufes aceptan dos patas planas o redondas, y muchos también tres patas. Llevá un adaptador universal." },
      { t: "Agua", d: "El agua de la canilla no se toma: comprá agua embotellada. El hielo de los bares y restaurantes es de fábrica y en general es seguro." },
      { t: "Idioma", d: "Se habla tailandés. En los lugares turísticos se habla inglés básico. En cada ficha de esta guía está el nombre del lugar en tailandés, para mostrarlo." },
      { t: "Alcohol", d: "Hay horas del día en que las tiendas no pueden vender alcohol, y en algunos feriados budistas no se vende en todo el país." },
      { t: "7-Eleven", d: "Hay uno en cada esquina: agua, comida, chips de celular y cargas de la tarjeta Rabbit." }
    ] }
  ]
};
