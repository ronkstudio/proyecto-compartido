/* Datos de la ciudad: Shanghái (tarjeta #399).
   Tiene la estructura y toda la información de "Info". Los lugares están en data/shanghai-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (revisados el 11/12/2026; detalle en docs/fuentes-shanghai.md):
   Wikivoyage (aeropuertos, metro, taxis, estafas), aviso del Ministerio de Relaciones Exteriores de China y nia.gov.cn
   del 1/12/2026 (ingreso sin visa extendido hasta el 31/12/2028), nia.gov.cn (tránsito de 240 horas)
   y OpenStreetMap (líneas y estaciones del metro). Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.shanghai = {
  id: "shanghai",
  name: "Shanghái",
  fullName: "Shanghái",
  country: "China",
  tz: "Asia/Shanghai",
  currency: "CNY",
  tagline: "Todo lo que necesitás para recorrer la ciudad",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏙️", color: "#0f6e8c", desc: "El Bund, rascacielos, jardines, templos y museos" },
    { id: "comer", name: "Dónde comer", icon: "🥟", color: "#d1552f", desc: "Xiaolongbao, cocina de Shanghái y de toda China" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Terrazas con vista, cócteles, jazz y paseos iluminados" },
    { id: "tours", name: "Tours y experiencias", icon: "🧭", color: "#1f9d8a", desc: "Barcos, caminatas, Maglev y cocina china" },
    { id: "escapadas", name: "Excursiones", icon: "🛶", color: "#3a9a3f", desc: "Pueblos de agua, Suzhou y Hangzhou" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles con historia y de lujo" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Calle Nanjing, mercados, telas y arte" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, Fórmula 1 y parques para correr" },
    { id: "ocio", name: "Entretenimiento", icon: "🎪", color: "#e8590c", desc: "Acrobacia, teatros, acuario y Disney" }
  ],

  /* Los lugares están en data/shanghai-lugares.js. */
  places: [],

  barrios: [
    { name: "El Bund y Nanjing Road", vibe: "La postal de Shanghái", desc: "El paseo frente al río con sus edificios históricos, la calle Nanjing y los hoteles más famosos.", stay: "Lo más céntrico y lindo; caro y con mucha gente." },
    { name: "Plaza del Pueblo", vibe: "El centro de la ciudad", desc: "El Parque del Pueblo, el Museo de Shanghái, el Gran Teatro y el metro con más combinaciones.", stay: "Ideal para moverse en metro a todos lados." },
    { name: "Ciudad Vieja y Yuyuan", vibe: "El Shanghái antiguo", desc: "El jardín Yu, el templo del Dios de la Ciudad, el bazar y los muelles del río.", stay: "Para visitar; hay pocos hoteles y de noche se vacía." },
    { name: "Jing'an", vibe: "Templo y centros de lujo", desc: "El templo Jing'an, la calle Nanjing Oeste con sus shoppings y los museos de ciencias.", stay: "Cómodo, con restaurantes y buen metro." },
    { name: "Concesión Francesa", vibe: "Plátanos y casonas", desc: "Calles arboladas como Wukang, cafés, coctelerías y parques.", stay: "La zona más agradable para caminar y salir." },
    { name: "Xintiandi y Tianzifang", vibe: "Callejones restaurados", desc: "Casas shikumen convertidas en restaurantes, tiendas y talleres.", stay: "Lindo y bien conectado." },
    { name: "Xujiahui y West Bund", vibe: "Arte junto al río", desc: "La catedral, los museos de la costanera y el estadio.", stay: "Más tranquilo, con metro directo al centro." },
    { name: "Lujiazui", vibe: "Los rascacielos", desc: "La Torre de Shanghái, la Perla Oriental, el acuario y los centros comerciales.", stay: "Hoteles de lujo con vista; de noche hay menos vida." },
    { name: "Pudong y el este", vibe: "Parques y Disney", desc: "El Parque del Siglo, museos, el parque safari y Shanghai Disneyland.", stay: "Conviene si venís por Disney o por el aeropuerto." },
    { name: "Hongkou", vibe: "Historia y miradores", desc: "El museo de los refugiados judíos, el parque Lu Xun y las terrazas del Bund norte.", stay: "Menos turístico y con buenos precios." },
    { name: "Changning y Putuo", vibe: "El oeste", desc: "El templo del Buda de Jade, el distrito de arte M50 y el zoológico.", stay: "Cerca del aeropuerto y la estación de Hongqiao." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/shanghai-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Shanghái en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Jardín Yu (Yuyuan)", note: "Andá temprano." },
      { when: "Mediodía", ref: "Nanxiang Steamed Bun Restaurant" },
      { when: "Tarde", ref: "Calle Nanjing" },
      { when: "Atardecer", ref: "El Bund (Waitan)" },
      { when: "De noche", ref: "Crucero por el río Huangpu" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Jardín Yu (Yuyuan)" },
      { when: "Día 1 · tarde", ref: "El Bund (Waitan)" },
      { when: "Día 1 · noche", ref: "Calle Nanjing iluminada" },
      { when: "Día 2 · mañana", ref: "Torre de Shanghái" },
      { when: "Día 2 · tarde", ref: "Museo de Shanghái" },
      { when: "Día 2 · noche", ref: "Circo Mundo de Shanghái" },
      { when: "Día 3 · mañana", ref: "Calle Wukang" },
      { when: "Día 3 · tarde", ref: "Tianzifang" },
      { when: "Día 3 · noche", ref: "JZ Club" }
    ] },
    { id: "concesion", name: "Un día en la Concesión Francesa", icon: "🌳", desc: "Calles arboladas, historia, cafés y tragos, todo a pie.", steps: [
      { when: "Mañana", ref: "Parque Fuxing" },
      { when: "Mañana", ref: "Casa de Sun Yat-sen" },
      { when: "Café", ref: "Seesaw Coffee" },
      { when: "Mediodía", ref: "Di Shui Dong" },
      { when: "Tarde", ref: "Edificio Wukang", note: "La foto desde la esquina." },
      { when: "Atardecer", ref: "Xintiandi" },
      { when: "De noche", ref: "Speak Low" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo de Shanghái" },
      { when: "Mediodía", ref: "Nanxiang Steamed Bun Restaurant" },
      { when: "Tarde", ref: "Museo de Arte de China" },
      { when: "Tarde", ref: "Torre de Shanghái" },
      { when: "De noche", ref: "Show de acrobacia del Shanghai Centre" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Parque Fuxing" },
      { when: "De noche", ref: "Da Dong" },
      { when: "De noche", ref: "Speak Low" },
      { when: "Trasnoche", ref: "JZ Club" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Yang's Dumplings" },
      { when: "Mediodía", ref: "Nanxiang Steamed Bun Restaurant" },
      { when: "De noche", ref: "Lao Zheng Xing" }
    ] },
    { id: "gratis", name: "Shanghái gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Parque del Pueblo" },
      { when: "Mañana", ref: "Museo de Shanghái", note: "Con reserva y pasaporte." },
      { when: "Mediodía", ref: "Calle Nanjing" },
      { when: "Tarde", ref: "Distrito de arte M50" },
      { when: "Atardecer", ref: "Pasarela circular de Lujiazui" },
      { when: "De noche", ref: "Luces del Bund de noche" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo de Historia Natural de Shanghái" },
      { when: "Mediodía", ref: "Acuario Oceánico de Shanghái" },
      { when: "Tarde", ref: "Museo de Ciencia y Tecnología de Shanghái" },
      { when: "De noche", ref: "Circo Mundo de Shanghái", note: "Acrobacias." }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  /* Las líneas más útiles para turistas, con sus colores y estaciones de OpenStreetMap (11/12/2026). */
  subte: [
    { line: "Línea 1", color: "#E4002B", route: "Fujin Road – Xinzhuang", useful: "People's Square, Hengshan Road, Xujiahui y la estación de trenes de Shanghái" },
    { line: "Línea 2", color: "#97D700", route: "Aeropuerto de Pudong – Panxiang Road", useful: "Lujiazui, East Nanjing Road, People's Square, Jing'an Temple y los dos aeropuertos" },
    { line: "Línea 3", color: "#FFD100", route: "North Jiangyang Road – Shanghai South Railway Station", useful: "Hongkou Football Stadium y Zhongshan Park" },
    { line: "Línea 4", color: "#5F259F", route: "Circular", useful: "Rodea todo el centro: sirve para combinar sin pasar por People's Square" },
    { line: "Línea 6", color: "#D9017A", route: "Gangcheng Road – Oriental Sports Center", useful: "El este de Pudong" },
    { line: "Línea 7", color: "#FF6900", route: "Meilan Lake – Huamu Road", useful: "Jing'an Temple y Longyang Road (tren Maglev)" },
    { line: "Línea 8", color: "#009FDF", route: "Shiguang Road – Shendu Highway", useful: "People's Square, Laoximen y el estadio de Hongkou" },
    { line: "Línea 9", color: "#71C5E8", route: "Estación de Songjiang – Caolu", useful: "Xujiahui, Qibao y Sheshan" },
    { line: "Línea 10", color: "#C1A7E2", route: "Hongqiao – Jilong Road", useful: "Yuyuan Garden, East Nanjing Road, Xintiandi y los dos aeropuertos de Hongqiao" },
    { line: "Línea 11", color: "#76232F", route: "North Jiading – Disney Resort", useful: "Xujiahui, el West Bund y Shanghai Disneyland" },
    { line: "Línea 12", color: "#007B5F", route: "Qixin Road – Jinhai Road", useful: "West Nanjing Road, Concesión Francesa y Hongkou" },
    { line: "Línea 13", color: "#EF95CF", route: "Jinyun Road – Zhangjiang Road", useful: "Xintiandi y el Museo de Historia Natural" },
    { line: "Línea 14", color: "#827a04", route: "Fengbang – Guiqiao Road", useful: "Yuyuan Garden, Lujiazui y Jing'an Temple" }
  ],
  transport: [
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Alipay y WeChat", d: "Las dos apps de pago chinas aceptan tarjetas del exterior y sirven para casi todo: metro, taxis, comida y entradas. Instalalas y probalas antes de viajar." },
      { t: "Tarjeta de transporte", d: "La tarjeta de transporte de Shanghái se compra en las estaciones y sirve para metro, buses, ferries y taxis." },
      { t: "Boletos sueltos", d: "En las máquinas de las estaciones se compra un boleto de un viaje: elegís la estación de destino y pagás." },
      { t: "Controles", d: "En cada estación de metro pasás el bolso por un escáner, como en un aeropuerto. Tenelo en cuenta si vas apurado." },
      { t: "Última revisión", d: "11 de diciembre de 2026. Si algo no coincide, valen los carteles del metro." }
    ] },
    { icon: "🚇", title: "Metro de Shanghái", items: [
      { t: "Una red enorme", d: "Es una de las más grandes del mundo, con carteles y anuncios en chino e inglés. Cada línea tiene un número y un color." },
      { t: "Combinaciones largas", d: "En las estaciones grandes los pasillos entre líneas son largos: calculá tiempo extra." },
      { t: "Horas pico", d: "A la mañana temprano y a la salida del trabajo los trenes van llenísimos." },
      { t: "Último tren", d: "El metro no anda toda la noche. Si salís tarde, volvé en taxi o con DiDi." }
    ] },
    { icon: "🚄", title: "Trenes bala", items: [
      { t: "Estaciones", d: "Shanghai Hongqiao es la estación principal de alta velocidad: desde ahí salen trenes a Suzhou, Hangzhou y Pekín." },
      { t: "Pasajes", d: "Se compran con el pasaporte, en la web y la app oficial 12306 (en inglés) o en agencias como Trip.com. El día del viaje entrás pasando el pasaporte." },
      { t: "Llegá antes", d: "Las estaciones son enormes y hay control de seguridad y de pasaporte: llegá con tiempo." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Pudong (PVG)", d: "El principal para vuelos internacionales, al este. Está en la línea 2 del metro y tiene el tren Maglev hasta la estación Longyang Road." },
      { t: "Hongqiao (SHA)", d: "Más cerca del centro, sobre todo para vuelos dentro de China. Está en las líneas 2 y 10 del metro." },
      { t: "Entre aeropuertos", d: "La línea 2 del metro une los dos, pero el viaje es largo: calculá dos horas." },
      { t: "Taxis", d: "Tomá taxi solo en la fila oficial, nunca con alguien que te lo ofrece adentro del aeropuerto." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "DiDi", d: "La app para pedir autos y taxis, en inglés y con tarjeta del exterior. También se usa desde Alipay." },
      { t: "Taxis", d: "Funcionan con reloj. Casi ningún taxista habla inglés: mostrá el nombre en chino del lugar o la tarjeta del hotel." },
      { t: "Uber", d: "No funciona en China." }
    ] },
    { icon: "🚲", title: "A pie y en bici", items: [
      { t: "Caminar", d: "La Concesión Francesa y el Bund se disfrutan a pie. En el resto, las distancias son grandes." },
      { t: "Bicis compartidas", d: "Hay bicis de alquiler en cada esquina; se desbloquean escaneando el código con Alipay." },
      { t: "Cuidado", d: "Las motos eléctricas son silenciosas y circulan por las bicisendas y a veces por la vereda: mirá siempre antes de cruzar." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "110", t: "Policía" },
    { n: "120", t: "Ambulancia" },
    { n: "119", t: "Bomberos" },
    { n: "122", t: "Accidentes de tránsito" },
    { n: "12345", t: "Línea de ayuda de la ciudad de Shanghái (no es para emergencias)" }
  ],
  safety: [
    { icon: "✅", title: "Una ciudad muy segura", tone: "ok", items: [
      "Shanghái es muy segura para caminar, también de noche.",
      "Igual, cuidá el celular y la billetera en el metro, en la calle Nanjing y en los lugares con mucha gente.",
      "En los andenes, no corras para subir cuando las puertas se están cerrando."
    ] },
    { icon: "🍵", title: "Estafas para turistas", tone: "warn", items: [
      "La más común: jóvenes simpáticos que quieren practicar inglés y te invitan a una casa de té, una galería o un karaoke. Al final llega una cuenta enorme. Decí que no, con amabilidad.",
      "En los aeropuertos y estaciones, tomá taxi solo en la fila oficial o pedilo con DiDi.",
      "En los templos, si te ofrecen un incienso o un deseo, preguntá el precio antes.",
      "En los mercados el primer precio puede ser muchas veces el real: regateá o seguí de largo."
    ] },
    { icon: "😷", title: "Aire y clima", tone: "warn", items: [
      "Algunos días de invierno hay contaminación: mirá el índice de calidad del aire (AQI) en la app del clima.",
      "En verano hace mucho calor y humedad, y puede haber tifones: mirá el pronóstico.",
      "En verano hace mucho calor: tomá mucha agua."
    ] },
    { icon: "📄", title: "Documentos y ayuda", tone: "ok", items: [
      "Llevá el pasaporte siempre: lo piden en los museos, los trenes y los hoteles.",
      "Si te alojás en una casa particular y no en un hotel, tenés que registrarte en la comisaría del barrio dentro de las 24 horas de llegar. Los hoteles lo hacen por vos.",
      "Si te roban o perdés el pasaporte, hacé la denuncia en la policía y andá a tu consulado: en Info > Ayuda están en el mapa.",
      "Contratá un seguro de viaje: los hospitales con atención en inglés son caros."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "🛂", title: "Para entrar a China", items: [
      { t: "Sin visa, por ahora", d: "Los pasaportes de Argentina, Brasil, Chile, Perú, Uruguay, España, Italia, Francia y otros países pueden entrar sin visa hasta 30 días, por turismo. China extendió esta regla hasta el 31 de diciembre de 2028: si viajás después, fijate si la volvieron a extender." },
      { t: "Tránsito de 240 horas", d: "Si seguís viaje a un tercer país, muchas nacionalidades pueden quedarse hasta 10 días sin visa en Shanghái y las provincias vecinas. Se pide al llegar, con el pasaje de salida." },
      { t: "Otros países", d: "Si tu país no está en la lista, necesitás visa: consultá en la embajada o el consulado de China." },
      { t: "Antes de volar", d: "Completá la tarjeta de llegada por internet en la web oficial de inmigración de China: ahorra tiempo en el aeropuerto." }
    ] },
    { icon: "💴", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Yuan o renminbi (CNY). En la calle se le dice kuai." },
      { t: "Se paga con el celular", d: "En China casi todo se paga con Alipay o WeChat Pay. Las dos aceptan tarjetas del exterior: cargá la tarjeta en la app antes de viajar." },
      { t: "Efectivo", d: "Los comercios tienen que aceptar billetes, pero muchos no tienen cambio: llevá billetes chicos." },
      { t: "Cajeros", d: "Los cajeros de los bancos grandes, como Bank of China o ICBC, aceptan tarjetas del exterior." },
      { t: "Propina", d: "No se deja propina." }
    ] },
    { icon: "📵", title: "Internet y apps", items: [
      { t: "Lo que no anda", d: "Con internet chino no funcionan Google (Maps, Gmail, el traductor), WhatsApp, Instagram, Facebook ni YouTube." },
      { t: "Tu chip o una eSIM", d: "Con el roaming de tu país o una eSIM de viaje comprada afuera, en general siguen funcionando. Con un chip chino o el wifi del hotel, no." },
      { t: "Mapas", d: "Google Maps en China anda mal: el mapa de Apple funciona bien en el iPhone, y las apps chinas Amap y Baidu también." },
      { t: "Instalá antes", d: "Bajá Alipay, WeChat, DiDi y un traductor antes de viajar, mientras todo funciona." }
    ] },
    { icon: "🕘", title: "Horarios de Shanghái", items: [
      { t: "Reservas con pasaporte", d: "Muchos museos piden reservar antes, a tu nombre y con el número de pasaporte." },
      { t: "Lunes", d: "Muchos museos cierran los lunes." },
      { t: "Comidas", d: "Se almuerza y se cena temprano. Muchos restaurantes cierran la cocina antes de lo que esperás." },
      { t: "Feriados chinos", d: "En el Año Nuevo chino y en la primera semana de octubre viaja todo el país: todo se llena y las entradas se agotan." }
    ] },
    { icon: "🍂", title: "Clima y cuándo venir", items: [
      { t: "Otoño", d: "De octubre a noviembre es la mejor época: temperatura agradable y menos lluvia." },
      { t: "Primavera", d: "Marzo a mayo es lindo, con flores, aunque llueve seguido." },
      { t: "Verano", d: "Muy caluroso y húmedo, con lluvias fuertes y a veces tifones." },
      { t: "Invierno", d: "Frío y húmedo; se siente más de lo que marca el termómetro." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "220 V. Los enchufes de tres patas en V son parecidos a los de la Argentina, y muchos aceptan también dos patas planas o redondas." },
      { t: "Agua", d: "El agua de la canilla no se toma: comprá agua o hervila. Los hoteles tienen pava eléctrica." },
      { t: "Idioma", d: "Se habla chino mandarín y shanghainés, y poca gente habla inglés. Mostrá el nombre en chino del lugar." },
      { t: "Baños", d: "Hay baños públicos gratis en muchos lados. Llevá pañuelos de papel: muchos no tienen." }
    ] },
    { icon: "🙇", title: "Costumbres", items: [
      { t: "En la mesa", d: "Los platos se comparten en el centro. No claves los palitos parados en el arroz." },
      { t: "Té y agua caliente", d: "En los restaurantes te sirven té o agua caliente: es lo normal." },
      { t: "Filas y empujones", d: "En el metro y en los lugares con mucha gente se empuja un poco: no es mala educación." },
      { t: "Para probar", d: "Xiaolongbao, shengjianbao, cerdo estofado rojo, cangrejo de pelo en otoño, fideos con cebolla de verdeo y pasteles de arroz." }
    ] }
  ]
};
