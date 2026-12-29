/* Datos de la ciudad: Estambul (tarjeta #274).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas hasta ahora en docs/fuentes-estambul.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.estambul = {
  id: "estambul",
  name: "Estambul",
  fullName: "Estambul",
  country: "Turquía",
  tz: "Europe/Istanbul",
  currency: "TRY",
  tagline: "Todo lo que necesitás para recorrer la ciudad entre dos continentes",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🕌", color: "#b8322a", desc: "Mezquitas, palacios, cisternas, museos y barrios" },
    { id: "comer", name: "Dónde comer", icon: "🥙", color: "#d1552f", desc: "Kebabs, meze, desayunos turcos, pescado y dulces" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Terrazas, bares, música en vivo y vida nocturna" },
    { id: "tours", name: "Tours y experiencias", icon: "⛴️", color: "#1f9d8a", desc: "Paseos por el Bósforo, hammams y miradores" },
    { id: "escapadas", name: "Excursiones", icon: "🏝️", color: "#3a9a3f", desc: "Islas, bosques y pueblos para salir en el día" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y palacios" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Bazares, tiendas, bakkal y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Estadios, parques para correr y paseos en bici" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Espectáculos, parques y planes con chicos" }
  ],

  /* Los lugares están en data/estambul-lugares.js. */
  places: [],

  /* Barrios (los distritos más visitados de la guía de turismo de Estambul y Wikipedia, 2/12/2026). */
  barrios: [
    { name: "Sultanahmet", vibe: "El corazón histórico", desc: "Santa Sofía, la Mezquita Azul, el Palacio de Topkapı, la Cisterna Basílica y el Hipódromo, todo a pocos pasos.", stay: "Lo más cómodo para una primera visita; de noche queda tranquilo." },
    { name: "Eminönü y Fatih", vibe: "Bazares y mezquitas", desc: "El Gran Bazar, el Bazar de las Especias, la Mezquita de Süleymaniye y el puente de Gálata, con mucha vida local.", stay: "Muy movido de día y con buenos precios." },
    { name: "Beyoğlu y Taksim", vibe: "La Estambul moderna", desc: "La avenida İstiklal con su tranvía antiguo, la plaza Taksim, pasajes con bares y cafés, y el barrio de Cihangir.", stay: "Para salir de noche; hay hoteles de todos los precios." },
    { name: "Karaköy y Gálata", vibe: "Arte, cafés y vistas", desc: "La Torre de Gálata, galerías, cafeterías de especialidad y el puerto de Karaköy.", stay: "Barrio de moda, lleno de lugares para comer." },
    { name: "Beşiktaş y Ortaköy", vibe: "Palacios sobre el Bósforo", desc: "El Palacio de Dolmabahçe, el estadio, el mercado de Beşiktaş y la mezquita de Ortaköy bajo el puente.", stay: "Elegante y cerca del agua." },
    { name: "Kadıköy y Moda", vibe: "El lado asiático más vivo", desc: "El mercado de Kadıköy, calles con bares y librerías, y el paseo de Moda frente al mar.", stay: "Barato y muy local; se llega en ferry." },
    { name: "Üsküdar", vibe: "Mezquitas frente al mar", desc: "La Torre de la Doncella, las mezquitas del puerto y los cafés con vista a la ciudad antigua.", stay: "Tranquilo y tradicional." },
    { name: "Balat y Fener", vibe: "Casas de colores", desc: "Calles empinadas de casas pintadas, anticuarios, iglesias y cafés a orillas del Cuerno de Oro.", stay: "Pocos hoteles; mejor para pasear de día." },
    { name: "Bósforo y alrededores", vibe: "Pueblos sobre el agua", desc: "Los pueblos de la orilla del Bósforo, fortalezas y parques con vista al estrecho.", stay: "Para visitar en el día." },
    { name: "Islas de los Príncipes", vibe: "Sin autos, a una hora en barco", desc: "Büyükada y otras islas del mar de Mármara, con casas de madera y paseos en bici o coche de caballos.", stay: "Para visitar en el día." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/estambul-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Estambul en 1 día", icon: "⚡", desc: "Lo esencial del casco histórico si tenés una sola jornada.", steps: [
      { when: "Mañana", ref: "Santa Sofía" },
      { when: "Mañana", ref: "Mezquita Azul" },
      { when: "Mediodía", ref: "Cisterna Basílica" },
      { when: "Tarde", ref: "Gran Bazar" },
      { when: "Tarde", ref: "Bazar de las Especias" },
      { when: "Atardecer", ref: "Torre de Gálata" },
      { when: "De noche", ref: "Avenida İstiklal" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Santa Sofía" },
      { when: "Día 1 · mañana", ref: "Mezquita Azul" },
      { when: "Día 1 · mediodía", ref: "Cisterna Basílica" },
      { when: "Día 1 · tarde", ref: "Palacio de Topkapı" },
      { when: "Día 2 · mañana", ref: "Gran Bazar" },
      { when: "Día 2 · mediodía", ref: "Mezquita de Süleymaniye" },
      { when: "Día 2 · tarde", ref: "Bazar de las Especias" },
      { when: "Día 2 · atardecer", ref: "Paseo en barco por el Bósforo" },
      { when: "Día 3 · mañana", ref: "Palacio de Dolmabahçe" },
      { when: "Día 3 · mediodía", ref: "Ortaköy" },
      { when: "Día 3 · tarde", ref: "Torre de Gálata" },
      { when: "Día 3 · noche", ref: "Avenida İstiklal" }
    ] },
    { id: "asia", name: "Un día en el lado asiático", icon: "🌉", desc: "Cruzar en ferry y recorrer Kadıköy, Moda y Üsküdar.", steps: [
      { when: "Mañana", ref: "Ferry Eminönü – Kadıköy" },
      { when: "Mañana", ref: "Mercado de Kadıköy" },
      { when: "Mediodía", ref: "Çiya Sofrası" },
      { when: "Tarde", ref: "Parque de Moda" },
      { when: "Atardecer", ref: "Torre de la Doncella" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Cisterna Basílica" },
      { when: "Mañana", ref: "Santa Sofía" },
      { when: "Mediodía", ref: "Gran Bazar" },
      { when: "Tarde", ref: "Bazar de las Especias" },
      { when: "De noche", ref: "Centro Cultural Hodjapasha" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Torre de Gálata" },
      { when: "De noche", ref: "Neolokal" },
      { when: "De noche", ref: "Calle Jurnal (Asmalımescit)" },
      { when: "Trasnoche", ref: "Calle Nevizade" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Mandabatmaz" },
      { when: "Mediodía", ref: "Hacı Abdullah" },
      { when: "De noche", ref: "Neolokal" }
    ] },
    { id: "gratis", name: "Estambul gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Mezquita Azul" },
      { when: "Mediodía", ref: "Hipódromo de Constantinopla" },
      { when: "Tarde", ref: "Mezquita de Süleymaniye" },
      { when: "Tarde", ref: "Avenida İstiklal" },
      { when: "Atardecer", ref: "Puente de Gálata" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Parque Gülhane" },
      { when: "Mediodía", ref: "Cisterna Basílica" },
      { when: "Tarde", ref: "Paseo en barco por el Bósforo" },
      { when: "Tarde", ref: "Isla Büyükada" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Líneas de metro, tranvía y tren (Wikipedia: Istanbul Metro, Istanbul Tram, Marmaray; 2/12/2026). Las estaciones salen de OpenStreetMap. */
  subte: [
    { line: "M1A · M1B", color: "#e4003a", route: "Yenikapı – zona oeste de la ciudad (dos ramales)", useful: "Yenikapı (cambio con Marmaray y M2) y Aksaray" },
    { line: "M2", color: "#00a651", route: "Yenikapı – Haciosman, por Vezneciler, Şişhane, Taksim y Şişli", useful: "Vezneciler (Bazar y universidad), Şişhane (Gálata), Taksim y Osmanbey" },
    { line: "M3", color: "#00a1e4", route: "Kirazlı – Başakşehir y MetroKent", useful: "Zona oeste: casi no se usa para pasear" },
    { line: "M4", color: "#e91e8c", route: "Kadıköy – Sabiha Gökçen (lado asiático)", useful: "Kadıköy, Ayrılık Çeşmesi y el aeropuerto Sabiha Gökçen" },
    { line: "M5", color: "#7b3f9e", route: "Üsküdar – Samandıra (lado asiático)", useful: "Üsküdar, con ferry y Marmaray" },
    { line: "M7", color: "#f78fb3", route: "Mecidiyeköy – Mahmutbey", useful: "Zona norte, de uso local" },
    { line: "T1 (tranvía)", color: "#005da8", route: "Bağcılar – Kabataş, por Sultanahmet, Eminönü y Karaköy", useful: "Sultanahmet, Gülhane, Sirkeci, Eminönü, Karaköy y Kabataş: la línea más útil para el casco histórico" },
    { line: "Marmaray", color: "#2b6cb0", route: "Halkalı – Gebze, cruzando el Bósforo bajo el agua", useful: "Sirkeci, Üsküdar y Ayrılıkçeşmesi: une Europa y Asia en pocos minutos" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Istanbulkart", d: "Es una tarjeta sin contacto que sirve para buses, metro, tranvías, Marmaray y ferris de la ciudad. Se compra con un depósito que no se devuelve y se recarga como un monedero." },
      { t: "Una tarjeta para varios", d: "Una misma tarjeta sirve para varias personas que viajan juntas: pagá cada pasaje apoyándola una vez por persona en el lector." },
      { t: "Dónde comprarla", d: "En máquinas de las estaciones y en kioscos. Las máquinas aceptan efectivo y tarjeta; probá varias si una falla." },
      { t: "Cuánto cuesta", d: "Mirá los carteles de la estación o la app oficial: los valores cambian seguido por la inflación." }
    ] },
    { icon: "🚇", title: "Metro y tranvía", items: [
      { t: "Dos lados sin conexión directa", d: "Las líneas del lado europeo y las del asiático no se unen entre sí: se conectan con el Marmaray, que cruza el estrecho por un túnel." },
      { t: "Tranvía T1", d: "Es la línea más útil para visitar el casco histórico: Sultanahmet, Eminönü, Karaköy y Kabataş quedan sobre su recorrido." },
      { t: "Tünel y funiculares", d: "El Tünel, que sube de Karaköy a la zona de İstiklal, abrió en 1875 y es uno de los metros más antiguos del mundo. Hay también funiculares hacia Taksim." },
      { t: "Tranvía antiguo de İstiklal", d: "El tranvía rojo que recorre la avenida entre Taksim y el Tünel es un paseo en sí mismo." }
    ] },
    { icon: "⛴️", title: "Ferris", items: [
      { t: "El transporte más lindo", d: "Los ferris cruzan entre Europa y Asia (por ejemplo, Eminönü – Kadıköy) y pasan por el Bósforo. Se pagan con la misma tarjeta Istanbulkart." },
      { t: "Islas de los Príncipes", d: "Salen ferris desde Kabataş y otros puertos hacia las islas del mar de Mármara; el viaje lleva cerca de una hora." },
      { t: "Paseos largos", d: "El ferry público a lo largo del Bósforo es mucho más barato que los tours y muestra casi lo mismo. Revisá los recorridos en la web de Şehir Hatları." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Estambul (IST)", d: "Está en el lado europeo, en Arnavutköy, a unos 35 km de Atatürk. Es el más grande de Turquía y el centro de Turkish Airlines. Para llegar al centro, mirá los carteles del aeropuerto o la web oficial: hay buses, metro y taxis." },
      { t: "Sabiha Gökçen (SAW)", d: "Está en el lado asiático, a unos 32 km del centro. El metro M4 llega hasta el aeropuerto desde Kadıköy; también hay buses y taxis. Es la base de AJet y Pegasus." },
      { t: "Taxis", d: "Pedí siempre que usen el taxímetro, o usá una app. Evitá a quienes te ofrecen traslados en la sala de llegadas." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Taxis amarillos", d: "Se paran con la mano. Tienen que usar el taxímetro: si el conductor se niega, bajate." },
      { t: "Apps", d: "Funcionan aplicaciones de taxi: bajá una antes de viajar. Conviene tener el destino escrito en turco." },
      { t: "Dolmuş", d: "Son minibuses compartidos con rutas fijas. Más baratos, pero para usarlos hay que saber el recorrido." }
    ] },
    { icon: "🚶", title: "A pie", items: [
      { t: "Colinas y escaleras", d: "Estambul es muy empinada: las calles de Gálata, Balat y Fener suben y bajan todo el tiempo. Llevá calzado cómodo." },
      { t: "Distancias", d: "Sultanahmet, Eminönü y Gálata se recorren a pie en un día. Para cruzar el Cuerno de Oro, usá el puente de Gálata o el tranvía." },
      { t: "Cruzar la calle", d: "Respetá el semáforo: los autos y las motos no siempre frenan." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "112", t: "Número único de emergencias (policía, ambulancia, bomberos)" },
    { n: "155", t: "Policía: también te pasa al 112" },
    { n: "110", t: "Bomberos: también te pasa al 112" },
    { n: "157", t: "Línea de atención a extranjeros (YİMER)" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad turística muy visitada", tone: "ok", items: [
      "Las zonas turísticas suelen estar llenas de gente y con presencia de la policía turística.",
      "Igual, cuidá el celular y la billetera en los tranvías, los ferris y los bazares llenos de gente."
    ] },
    { icon: "🎭", title: "Estafas para turistas", tone: "warn", items: [
      "Alrededor de Sultanahmet y Eminönü hay quienes te abordan para llevarte a su tienda o restaurante; si no querés, seguí caminando.",
      "Si un taxi no usa el taxímetro o te lleva por otro camino, pedí que pare y bajate.",
      "En los bazares se regatea: no aceptes la primera oferta, y desconfiá de los precios que no están a la vista."
    ] },
    { icon: "🌡️", title: "Clima y terremotos", tone: "warn", items: [
      "En verano hace calor y mucha humedad: tomá agua y buscá sombra al mediodía.",
      "En invierno puede hacer frío y llover bastante: llevá abrigo e impermeable.",
      "Turquía es una zona sísmica: fijate en tu hospedaje por dónde salir, y seguí las indicaciones de las autoridades si pasa algo."
    ] },
    { icon: "📄", title: "Leyes y costumbres", tone: "warn", items: [
      "En las mezquitas hay que sacarse los zapatos y cubrirse los hombros y las rodillas; las mujeres llevan además un pañuelo en la cabeza. Se pueden pedir prestados en la entrada de algunas mezquitas.",
      "Llevá el pasaporte o una copia: lo piden en varios trámites.",
      "No se puede sacar de Turquía objetos antiguos sin permiso: comprá solo reproducciones con factura."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a Turquía", items: [
      { t: "Visa según tu pasaporte", d: "Los ciudadanos de algunos países pueden entrar hasta 90 días por cada 180 sin visa; otros necesitan una visa electrónica o una del consulado. Revisá tu caso en la web oficial del gobierno turco (evisa.gov.tr) antes de viajar." },
      { t: "Pasaporte con tiempo", d: "Turquía pide que el pasaporte tenga una validez de al menos 60 días más allá de la estadía máxima." },
      { t: "Webs falsas", d: "Hay muchas webs que cobran de más por la visa electrónica: usá solo la oficial, que termina en .gov.tr." }
    ] },
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Lira turca (TRY, símbolo ₺)." },
      { t: "Tarjetas", d: "Se paga con tarjeta en la mayoría de los comercios; en bazares y puestos chicos conviene tener efectivo." },
      { t: "Cambio de dinero", d: "Cambiá en oficinas oficiales o en cajeros de bancos. Desconfiá de los cambistas de la calle." },
      { t: "Propina", d: "En restaurantes se suele dejar una propina; en los taxis, redondear. Preguntá antes si la cuenta ya incluye el servicio." },
      { t: "Regatear", d: "En los bazares se regatea; en los comercios con precios fijos, no." }
    ] },
    { icon: "🕌", title: "Costumbres", items: [
      { t: "Mezquitas", d: "Son lugares de culto en uso: no se visitan en los momentos de oración. Sacate los zapatos, cubrite el cuerpo y hablá bajo." },
      { t: "Hospitalidad", d: "Es común que te ofrezcan té (çay) en las tiendas y en los hoteles: es un gesto amable, no una obligación de comprar." },
      { t: "Bakkal", d: "Los almacenes de barrio se llaman bakkal: tienen agua, snacks, pan y de todo un poco." },
      { t: "Para probar", d: "Desayuno turco, simit (rosca con sésamo), kebab, meze, pescado en un bote del puente de Gálata, baklava y té." }
    ] },
    { icon: "☀️", title: "Clima y cuándo venir", items: [
      { t: "Primavera y otoño", d: "Abril a junio y septiembre a noviembre es la mejor época: temperatura agradable y menos calor." },
      { t: "Verano", d: "Julio y agosto son calurosos y húmedos, con muchos turistas." },
      { t: "Invierno", d: "Frío y lluvia, pero con menos gente en los monumentos." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V. Enchufes de dos patas redondas, iguales a los de Europa." },
      { t: "Agua", d: "Preguntá en tu hospedaje si el agua de la canilla se puede tomar; mucha gente toma agua embotellada." },
      { t: "Idioma", d: "Se habla turco; en las zonas turísticas muchos entienden inglés." },
      { t: "Baños", d: "Hay baños públicos, a veces pagos, en los lugares turísticos, y en las mezquitas." }
    ] }
  ]
};
