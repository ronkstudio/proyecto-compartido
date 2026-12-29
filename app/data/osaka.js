/* Datos de la ciudad: Osaka (tarjeta #381).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas en docs/fuentes-osaka.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.osaka = {
  id: "osaka",
  name: "Osaka",
  fullName: "Osaka",
  country: "Japón",
  tz: "Asia/Tokyo",
  currency: "JPY",
  tagline: "La cocina de Japón, un castillo y neones sobre el canal",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏯", color: "#c0392b", desc: "Castillo, barrios, museos, miradores y parques temáticos" },
    { id: "comer", name: "Dónde comer", icon: "🍜", color: "#d1552f", desc: "Takoyaki, okonomiyaki, ramen, sushi e izakayas" },
    { id: "noche", name: "Noche", icon: "🏮", color: "#8a4fd1", desc: "Izakayas, calles con neones, música y teatros" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#1f9d8a", desc: "Paseos en barco por los canales y la bahía y visitas a fábricas" },
    { id: "escapadas", name: "Excursiones", icon: "⛩️", color: "#3a9a3f", desc: "Nara, Kioto, Kobe y Himeji, todas a una hora o menos" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostales y hoteles" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Galerías, mercados, anime, konbini y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Piscinas, gimnasios, tenis y parques para correr" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Spas, cines, jardines y museos para ir con chicos" }
  ],

  /* Los lugares están en data/osaka-lugares.js. */
  places: [],

  barrios: [
    { name: "Umeda (Kita)", vibe: "El centro de negocios y tiendas", desc: "La estación de Osaka-Umeda, grandes tiendas, bares y el edificio Umeda Sky.", stay: "Muy bien conectado: trenes a Kioto, Kobe y el aeropuerto." },
    { name: "Namba y Dotonbori", vibe: "Neones, comida y gente", desc: "El canal de Dotonbori, calles de comida al paso y mucho movimiento hasta tarde.", stay: "Lo más animado: es ideal para comer, pero puede haber ruido." },
    { name: "Shinsaibashi y Horie", vibe: "Compras y moda", desc: "La galería cubierta de Shinsaibashi-suji, Amerikamura y las calles de Horie.", stay: "Cómodo, con tiendas y metro a mano." },
    { name: "Nakanoshima y Nishi", vibe: "Isla de museos y río", desc: "Una isla en el río con parques, museos y la zona de Kitahama.", stay: "Más tranquilo, con paseos junto al agua." },
    { name: "Castillo de Osaka", vibe: "Historia y parque", desc: "El castillo, su parque y varios museos alrededor.", stay: "Para visitar de día; de noche hay poco movimiento." },
    { name: "Tennoji y Shinsekai", vibe: "Barrio popular y mirador", desc: "Abeno Harukas, el zoológico, el parque de Tennoji y Shinsekai con su torre.", stay: "Más económico. De noche, cuidado en algunas calles cerca de Shinsekai." },
    { name: "Bahía de Osaka", vibe: "Parques temáticos y puerto", desc: "El acuario Kaiyukan, la noria de Tempozan y Universal Studios Japan.", stay: "Se viene en el día; hay pocos hoteles." },
    { name: "Otros barrios", vibe: "El resto de la ciudad", desc: "Zonas de Shin-Osaka, Tsuruhashi, Sumiyoshi y más.", stay: "Fijate que haya una estación de metro cerca." },
    { name: "Fuera de Osaka", vibe: "Para ir en el día", desc: "Nara, Kioto, Kobe, Himeji y otros lugares cercanos.", stay: "Se llega en tren y se vuelve a dormir a Osaka." }
  ],

  itineraries: [
    { id: "1-dia", name: "Osaka en 1 día", icon: "⚡", desc: "Lo esencial si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Castillo de Osaka" },
      { when: "Mediodía", ref: "Mercado Kuromon" },
      { when: "Tarde", ref: "Calle Shinsaibashi-suji" },
      { when: "Atardecer", ref: "Edificio Umeda Sky" },
      { when: "De noche", ref: "Dotonbori" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Castillo de Osaka" },
      { when: "Día 1 · tarde", ref: "Museo de Historia de Osaka" },
      { when: "Día 1 · noche", ref: "Dotonbori" },
      { when: "Día 2 · mañana", ref: "Kaiyukan, el acuario de Osaka" },
      { when: "Día 2 · tarde", ref: "Noria de Tempozan" },
      { when: "Día 2 · atardecer", ref: "Abeno Harukas 300" },
      { when: "Día 3 · mañana", ref: "Parque de Nara" },
      { when: "Día 3 · tarde", ref: "Templo Todai-ji" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Kaiyukan, el acuario de Osaka" },
      { when: "Mediodía", ref: "Mercado Kuromon" },
      { when: "Tarde", ref: "Museo de Historia de Osaka" },
      { when: "Tarde", ref: "Edificio Umeda Sky" },
      { when: "De noche", ref: "Teatro Dotonbori Zaza" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Dotonbori" },
      { when: "De noche", ref: "Okonomiyaki Ajinoya" },
      { when: "De noche", ref: "Hozenji Yokocho" },
      { when: "Trasnoche", ref: "Uranamba Torame Yokocho" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Mercado Kuromon" },
      { when: "Mediodía", ref: "Kushikatsu Kushiyoshi" },
      { when: "Tarde", ref: "Takoyaki Wanaka Namba" },
      { when: "De noche", ref: "Kani Doraku" }
    ] },
    { id: "gratis", name: "Osaka gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Mercado Kuromon" },
      { when: "Mediodía", ref: "Calle Shinsaibashi-suji" },
      { when: "Tarde", ref: "Hozenji Yokocho" },
      { when: "Atardecer", ref: "Dotonbori" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Kaiyukan, el acuario de Osaka" },
      { when: "Tarde", ref: "Noria de Tempozan" },
      { when: "De noche", ref: "Dotonbori" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Wikivoyage: Osaka, sección "Get around" (leído el 8/12/2026); nombres y colores de líneas: Wikipedia, Osaka Metro (leído el 8/12/2026). */
  subte: [
    { line: "Midosuji", color: "#d7282f", route: "Norte a sur: Shin-Osaka, Umeda, Shinsaibashi, Namba y Tennoji", useful: "La línea principal: une las grandes estaciones y las zonas de compras" },
    { line: "Tanimachi", color: "#6a3d98", route: "De norte a sur por el este del centro", useful: "Tennoji y el área del castillo" },
    { line: "Yotsubashi", color: "#1f6fb5", route: "De norte a sur por el oeste del centro", useful: "Nishi-Umeda, Yotsubashi y Namba" },
    { line: "Chuo", color: "#0f8a5f", route: "Este a oeste, hasta la bahía", useful: "Castillo de Osaka (Morinomiya), Hommachi y la bahía de Osaka" },
    { line: "Sennichimae", color: "#e0529c", route: "Este a oeste por Namba", useful: "Namba y Nipponbashi" },
    { line: "Sakaisuji", color: "#8a5a3a", route: "Norte a sur por el este", useful: "Nipponbashi y Ebisucho; sus trenes siguen por vías de la empresa Hankyu" },
    { line: "Nagahori Tsurumi-ryokuchi", color: "#8bc34a", route: "De Kyobashi a Tsurumi-ryokuchi y Shinsaibashi", useful: "Kyobashi, Shinsaibashi y Nagahoribashi" },
    { line: "Imazatosuji", color: "#f28a1e", route: "Del noreste al sur del centro", useful: "Conexiones con trenes Keihan y JR" },
    { line: "Nankō Port Town", color: "#2aa7df", route: "Hacia la bahía, hasta Cosmosquare y el puerto", useful: "Tren sin conductor hacia la bahía" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar", items: [
      { t: "Tarjeta ICOCA", d: "Es una tarjeta recargable que sirve en casi todos los trenes, el metro y los buses del área de Kansai. Si ya tenés una Suica o Pasmo de Tokio, también funciona." },
      { t: "Sin contacto", d: "En el metro de Osaka podés pagar con tarjeta sin contacto o con el celular, si la tarjeta lo permite." },
      { t: "Pase diario", d: "Hay pases de un día para metro y bus, con descuentos en algunos lugares turísticos. Comparalos con lo que vas a usar." }
    ] },
    { icon: "🚇", title: "Metro", items: [
      { t: "Línea Midosuji", d: "Es la línea principal y une Shin-Osaka, Umeda, Shinsaibashi, Namba y Tennoji." },
      { t: "Boleto", d: "Guardá el boleto de papel al entrar: lo necesitás para salir." },
      { t: "Escaleras mecánicas", d: "Se circula parado a la derecha y se deja libre la izquierda para quien camina." }
    ] },
    { icon: "🚆", title: "Trenes", items: [
      { t: "Línea Circular de JR", d: "Da la vuelta al centro y para en Umeda, Tennoji y cerca del castillo." },
      { t: "Hacia otras ciudades", d: "Kioto, Nara, Kobe y Himeji tienen trenes directos desde Osaka." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Aeropuerto de Kansai (KIX)", d: "Es el aeropuerto internacional. Hay trenes directos a la ciudad." },
      { t: "Aeropuerto de Itami (ITM)", d: "Es el otro aeropuerto de la ciudad, con vuelos dentro de Japón." }
    ] },
    { icon: "🚲", title: "Bici y a pie", items: [
      { t: "Bicicleta", d: "La ciudad es bastante plana y muchos la recorren en bici. Fijate dónde se puede dejar: no se permite estacionar en cualquier parte." },
      { t: "Auto", d: "No conviene: muchas calles tienen solo carteles en japonés y estacionar es caro. Se pide licencia internacional." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  /* Teléfonos: igual que en Tokio (docs/fuentes-tokio.md): 110 y 119 son nacionales; Japan Visitor Hotline. */
  emergencies: [
    { n: "110", t: "Policía" },
    { n: "119", t: "Ambulancia y bomberos" },
    { n: "118", t: "Guardia costera: emergencias en el mar y en la bahía" },
    { n: "050-3816-2787", t: "Japan Visitor Hotline: ayuda para turistas en inglés, chino y coreano, todo el día" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad segura", tone: "ok", items: [
      "Osaka es una ciudad segura para caminar, también de noche. Igual, cuidá tus cosas donde hay mucha gente, como en Dotonbori.",
      "Si perdés algo, muchas veces aparece: preguntá en la estación o en el koban, el puestito de policía de cada barrio."
    ] },
    { icon: "🍸", title: "Bares y promotores", tone: "warn", items: [
      "En las calles de bares de Namba y Umeda hay promotores que te invitan a entrar. No los sigas: puede haber cuentas enormes.",
      "Mirá los precios antes de pedir. Muchos bares chicos cobran una tapita obligatoria (\"otoshi\"): es normal, no es estafa."
    ] },
    { icon: "🌏", title: "Terremotos y tifones", tone: "warn", items: [
      "En Japón hay temblores seguido. Si tiembla, alejate de vidrios, protegé la cabeza y seguí las indicaciones del personal.",
      "Bajá la app Safety tips de la agencia de turismo de Japón: avisa de terremotos y alertas en varios idiomas.",
      "De agosto a octubre puede haber tifones: si anuncian uno, se pueden suspender trenes y vuelos."
    ] },
    { icon: "📄", title: "Documentos y ayuda", tone: "ok", items: [
      "Llevá el pasaporte encima: la policía lo puede pedir y también muchos hoteles.",
      "Si te roban o perdés el pasaporte, hacé la denuncia en un koban y después andá a tu consulado.",
      "Contratá un seguro de viaje: la atención médica sin seguro es cara."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💴", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Yen (JPY). No tiene centavos." },
      { t: "Tarjetas y efectivo", d: "Las tarjetas se aceptan cada vez más, pero muchos puestos de comida, templos y locales chicos solo aceptan efectivo: llevá siempre algo." },
      { t: "Cajeros", d: "Los cajeros de los kioscos 7-Eleven y del correo (Japan Post) aceptan tarjetas extranjeras. Muchos de bancos japoneses, no." },
      { t: "Propina", d: "En Japón no se deja propina: puede incomodar." }
    ] },
    { icon: "🍢", title: "Comer como en Osaka", items: [
      { t: "La cocina de Osaka", d: "Es famosa por el takoyaki (bolitas de pulpo), el okonomiyaki (panqueque salado) y el kushikatsu (brochetas fritas)." },
      { t: "Konbini", d: "Los kioscos abiertos todo el día venden comida lista y café." }
    ] },
    { icon: "🌸", title: "Clima y cuándo venir", items: [
      { t: "Primavera", d: "Fines de marzo y principios de abril es la época de los cerezos: la más linda y la más llena." },
      { t: "Verano", d: "Muy caluroso y húmedo. En junio y julio está la temporada de lluvias, y de agosto a octubre puede haber tifones." },
      { t: "Otoño", d: "Noviembre es ideal: templado, seco y con los árboles rojos y amarillos." },
      { t: "Invierno", d: "Frío pero seco y con sol." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "100 V. Enchufes tipo A, de dos patas planas: si venís de la Argentina, llevá adaptador. Fijate que tus cargadores acepten 100 V." },
      { t: "Agua", d: "El agua de la canilla es potable." },
      { t: "Idioma", d: "Se habla japonés, con un dialecto propio en Osaka. En los lugares turísticos hay carteles en inglés, pero fuera de ahí mucha gente no lo habla: el traductor del celular ayuda mucho." },
      { t: "Basura", d: "Casi no hay tachos en la calle: llevá una bolsita y tirá la basura en el hotel o en los tachos de los konbini." }
    ] },
    { icon: "🙇", title: "Costumbres", items: [
      { t: "Zapatos", d: "En casas, ryokan, algunos restaurantes y templos te sacás los zapatos. Llevá medias sin agujeros." },
      { t: "En el tren", d: "No se habla por teléfono y se habla bajito. Tampoco se come en los trenes comunes." },
      { t: "Onsen", d: "En los baños termales se entra desnudo, después de ducharse. Muchos no dejan entrar con tatuajes: preguntá antes." },
      { t: "Saludo", d: "Una pequeña reverencia y un \"arigato\" (gracias) se agradecen mucho." }
    ] }
  ]
};
