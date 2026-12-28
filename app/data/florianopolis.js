/* Datos de la ciudad: Florianópolis (tarjeta #415).
   Tiene la estructura y la información de "Info". Los lugares están en data/florianopolis-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (revisados el 22/12/2026; detalle en docs/fuentes-florianopolis.md):
   Wikivoyage (Florianópolis y pueblos cercanos), guiafloripa.com.br (transporte del aeropuerto),
   Diário do Transporte y NSC Total (pago en los colectivos, 2025-2026), OpenStreetMap.
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.florianopolis = {
  id: "florianopolis",
  name: "Florianópolis",
  fullName: "Florianópolis",
  country: "Brasil",
  tz: "America/Sao_Paulo",
  currency: "BRL",
  tagline: "Todo lo que necesitás para recorrer la isla",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏖️", color: "#2f7fd1", desc: "Playas, dunas, lagunas, miradores y pueblos de pescadores" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Mariscos, ostras, pescado y cocina brasileña" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Bares de playa, boliches y música en vivo" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "Paseos en barco, surf, buceo y aventura" },
    { id: "escapadas", name: "Excursiones", icon: "🚌", color: "#3a9a3f", desc: "Fuertes, playas del continente y ciudades cercanas" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, pousadas, hoteles y resorts" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Mercado público, shoppings y encaje de la isla" },
    { id: "deporte", name: "Deportes", icon: "🏄", color: "#0b7285", desc: "Surf, senderos, kitesurf y parapente" },
    { id: "ocio", name: "Entretenimiento", icon: "🎡", color: "#e8590c", desc: "Parques, beach clubs y planes con chicos" }
  ],

  /* Los lugares están en data/florianopolis-lugares.js. */
  places: [],

  barrios: [
    { name: "Centro", vibe: "La ciudad histórica", desc: "La Praça XV con su higuera centenaria, la Catedral, el Mercado Público, el Palacio Cruz e Sousa y la Ponte Hercílio Luz.", stay: "Práctico para el transporte y los museos, pero sin playa y poco movimiento de noche." },
    { name: "Lagoa y Este", vibe: "Laguna, dunas y surf", desc: "La Lagoa da Conceição con sus bares, las playas Mole, Joaquina y Barra da Lagoa, y las dunas para hacer sandboard.", stay: "La base preferida de los jóvenes y los surfistas: vida de noche y playas cerca." },
    { name: "Sur", vibe: "Pueblos de pescadores y naturaleza", desc: "Campeche con su isla, Ribeirão da Ilha, la Lagoa do Peri, Armação y los senderos hacia Naufragados.", stay: "Tranquilo y más rústico; conviene tener auto o app para moverse." },
    { name: "Norte", vibe: "Playas calmas y vida de verano", desc: "Canasvieiras, Jurerê, Ingleses, Santinho y Praia Brava: aguas más tranquilas y mucha oferta de hoteles y resorts.", stay: "Ideal para familias y para el verano; muy lleno entre diciembre y febrero." },
    { name: "Fuera de Florianópolis", vibe: "Excursiones al continente", desc: "Garopaba, Bombinhas, Balneário Camboriú y Blumenau, para una escapada de un día o más.", stay: "Son otras ciudades: ver Excursiones." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/florianopolis-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Floripa en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Ponte Hercílio Luz", note: "El puente colgante, postal de la ciudad." },
      { when: "Mañana", ref: "Mercado Público de Florianópolis", note: "Mariscos y cachaça en el mercado histórico." },
      { when: "Tarde", ref: "Praia da Joaquina", note: "Playa de surfistas con dunas al lado." },
      { when: "Tarde", ref: "Dunas da Joaquina", note: "Sandboard en las dunas." },
      { when: "Atardecer", ref: "Lagoa da Conceição", note: "Un trago frente a la laguna." }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Ponte Hercílio Luz" },
      { when: "Día 1 · mediodía", ref: "Mercado Público de Florianópolis" },
      { when: "Día 1 · tarde", ref: "Santo Antônio de Lisboa", note: "Pueblo azoriano, ideal para ver el atardecer y comer ostras." },
      { when: "Día 2 · mañana", ref: "Praia Mole" },
      { when: "Día 2 · tarde", ref: "Dunas da Joaquina" },
      { when: "Día 2 · noche", ref: "Lagoa da Conceição" },
      { when: "Día 3 · mañana", ref: "Praia do Campeche" },
      { when: "Día 3 · tarde", ref: "Ribeirão da Ilha", note: "Ostras frescas en el pueblo de pescadores." }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Mirante da Lagoa da Conceição" },
      { when: "De noche", ref: "Barracuda Restaurante" },
      { when: "De noche", ref: "Avenida das Rendeiras" },
      { when: "Trasnoche", ref: "Santa Club Lagoa" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Chez Cris Café e Bistrô" },
      { when: "Mediodía", ref: "Box 32" },
      { when: "De noche", ref: "Ostradamus" }
    ] },
    { id: "gratis", name: "Floripa gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Praça XV de Novembro y Velha Figueira" },
      { when: "Mañana", ref: "Catedral Metropolitana de Florianópolis" },
      { when: "Mediodía", ref: "Mercado Público de Florianópolis" },
      { when: "Tarde", ref: "Mirante da Lagoa da Conceição" },
      { when: "Atardecer", ref: "Praia da Joaquina" }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Projeto Tamar Florianópolis" },
      { when: "Mediodía", ref: "Praia de Canasvieiras" },
      { when: "Tarde", ref: "Água Show Park" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Palacio Cruz e Sousa (Museu Histórico de Santa Catarina)" },
      { when: "Mañana", ref: "Casa da Alfândega" },
      { when: "Mediodía", ref: "Mercado Público de Florianópolis" },
      { when: "Tarde", ref: "Museu Victor Meirelles" },
      { when: "De noche", ref: "Cine en Villa Romana Shopping" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Terminales", color: "#2f7fd1", route: "Terminal de micros de larga distancia y aeropuerto", useful: "Terminal Rita Maria, Aeropuerto Hercílio Luz" }
  ],
  transport: [
    /* Revisado el 22/12/2026 con Diário do Transporte, NSC Total y guiafloripa.com.br. */
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Sin efectivo en el colectivo", d: "Desde enero de 2026 los colectivos municipales ya no aceptan dinero a bordo: se paga con tarjeta de transporte, con Pix o con la app. El efectivo sirve solo para cargar la tarjeta en las boleterías de las terminales." },
      { t: "Pix en el molinete", d: "Si no tenés tarjeta, en muchos colectivos se paga con un código QR de Pix en el lector. Ese pasaje suelto no incluye la integración entre líneas." },
      { t: "Integración", d: "La tarjeta de transporte permite combinar varias líneas en un lapso corto sin pagar de nuevo; el pasaje suelto, no." },
      { t: "Apps", d: "Las apps Floripa no Ponto y Cittamobi muestran dónde está el colectivo y sirven para recargar la tarjeta." },
      { t: "Última revisión", d: "22 de diciembre de 2026. Los precios y reglas cambian: si algo no coincide, valen los carteles de la terminal." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Cómo funcionan", d: "Salen de la terminal del Centro (TICEN) y de otras terminales hacia las playas y los barrios. Se pagan al subir." },
      { t: "Verano", d: "De diciembre a febrero van llenos y las playas más lejanas tienen pocos horarios: planificá la vuelta." },
      { t: "Mapas", d: "Google Maps y Moovit muestran las líneas; en la app de la ciudad ves el colectivo en tiempo real." }
    ] },
    { icon: "✈️", title: "Aeropuerto", items: [
      { t: "Hercílio Luz (FLN)", d: "El aeropuerto está en el sur de la isla, a unos 12 km del Centro." },
      { t: "En colectivo", d: "Las líneas 183 y 186 llegan al TICEN; los colectivos no entran a la terminal del aeropuerto, hay que caminar hasta la parada. La 186 no circula los domingos." },
      { t: "App o taxi", d: "Uber, 99 o un taxi de la fila oficial: más rápido y más caro que el colectivo. Uber no ofrece tarifa fija desde el aeropuerto." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Apps", d: "Uber y 99 funcionan en toda la isla y muestran el precio antes de pedir." },
      { t: "De noche", d: "Para volver de las playas o de la Lagoa de madrugada, lo normal es pedir un auto por app." },
      { t: "Consejo", d: "Fijate que la patente y el conductor coincidan antes de subir." }
    ] },
    { icon: "🚗", title: "Auto y moto", items: [
      { t: "Alquiler de auto", d: "Muchos visitantes alquilan auto para recorrer las playas del sur y del este, que tienen pocos colectivos." },
      { t: "Tránsito", d: "Hay pocos puentes y accesos entre el continente y la isla: en verano se forman filas largas, sobre todo a la vuelta." },
      { t: "Estacionamiento", d: "En las playas muy concurridas el lugar se llena temprano en enero." }
    ] },
    { icon: "🚲", title: "A pie y en bici", items: [
      { t: "Centro", d: "El Centro histórico se recorre a pie." },
      { t: "Bicisendas", d: "Hay ciclovías en la Beira-Mar y alrededor de la Lagoa da Conceição." },
      { t: "Ojo con las distancias", d: "La isla es larga: entre el Centro y las playas del norte o del sur hay más de una hora." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "190", t: "Policía Militar (emergencias)" },
    { n: "192", t: "Ambulancia (SAMU)" },
    { n: "193", t: "Bomberos y rescate en el mar" },
    { n: "197", t: "Policía Civil (denuncias)" },
    { n: "180", t: "Violencia contra la mujer" }
  ],
  safety: [
    { icon: "📱", title: "Lo más común: robos al paso", tone: "warn", items: [
      "El problema más frecuente es el robo de celulares y objetos en las playas y en los autos estacionados.",
      "En la playa llevá solo lo justo y no dejes mochilas ni celulares sin vigilar mientras te bañás.",
      "No dejes nada a la vista dentro del auto."
    ] },
    { icon: "🗺️", title: "Zonas para ir con atención", tone: "warn", items: [
      "El Centro de noche y los domingos, cuando queda vacío.",
      "Los senderos poco transitados, mejor con guía y en grupo.",
      "Las calles oscuras alrededor de las playas después de la fiesta: volvé en auto o app."
    ] },
    { icon: "🌊", title: "En el mar", tone: "warn", items: [
      "Hay corrientes fuertes en varias playas: metete donde haya guardavidas y respetá las banderas.",
      "El sol es muy fuerte: protector solar, sombrero y mucha agua.",
      "Las playas de surf (Joaquina, Mole, Moçambique) tienen olas grandes: para nadar, elegí las del norte o las calmas."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la gran mayoría de las visitas transcurre sin problemas.",
      "Si te roban, hacé la denuncia en la comisaría o en línea con la Policía Civil de Santa Catarina.",
      "Si te roban el pasaporte, después de la denuncia andá a tu consulado: en Info > Ayuda están en el mapa.",
      "Contratá un seguro de viaje."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💵", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Real (BRL)." },
      { t: "Tarjetas y Pix", d: "Se paga con tarjeta casi en todos lados, también sin contacto. Los brasileños usan mucho Pix; algunos lugares chicos solo aceptan Pix o efectivo." },
      { t: "Cajeros", d: "Usá los cajeros dentro de bancos o shoppings, de día. Si el cajero te ofrece cobrarte en tu moneda, elegí reales." },
      { t: "Propina", d: "En restaurantes se suma un 10 % de servicio a la cuenta: es opcional, pero se paga casi siempre." }
    ] },
    { icon: "🕘", title: "Horarios de la isla", items: [
      { t: "Comidas", d: "Se almuerza al mediodía y se cena a la noche. Muchos restaurantes de playa cierran temprano fuera de temporada." },
      { t: "Temporada", d: "De diciembre a febrero todo está abierto y lleno; en invierno muchos locales de playa abren menos días." },
      { t: "Comercios", d: "Las tiendas de calle abren en horario comercial; los shoppings, todos los días hasta la noche." }
    ] },
    { icon: "🌤️", title: "Clima y cuándo venir", items: [
      { t: "Verano (dic–mar)", d: "Calor y playas llenas, precios altos y mucha gente, sobre todo en fin de año y Carnaval." },
      { t: "Otoño (abr–jun)", d: "Muy buena época: menos gente, buen clima y mar para el surf." },
      { t: "Invierno (jul–sep)", d: "Fresco y con lluvias, pero tranquilo; temporada de ballenas francas en el sur." },
      { t: "Primavera (oct–nov)", d: "El calor vuelve y la isla se prepara para el verano." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "127 V o 220 V según la zona. Enchufes tipo N de tres patas redondas: llevá adaptador." },
      { t: "Agua", d: "Mejor comprar agua mineral." },
      { t: "Internet", d: "Para tener datos, lo más simple es una eSIM o un chip local." },
      { t: "Idioma", d: "Se habla portugués. Con castellano lento te entienden bastante; abajo tenés las palabras más útiles." },
      { t: "Salud", d: "Las farmacias abren hasta tarde. Urgencias: 192." }
    ] },
    { icon: "🦪", title: "Costumbres", items: [
      { t: "Saludo", d: "Entre conocidos, uno o dos besos. Los manezinhos (así se llama a los isleños) son cálidos e informales." },
      { t: "En la playa", d: "Se alquilan sillas y sombrillas, y pasan vendedores con de todo." },
      { t: "Para probar", d: "Ostras de Ribeirão da Ilha y Santo Antônio de Lisboa, camarones, pirão de peixe, tainha, pão de queijo y caipirinha." }
    ] }
  ]
};
