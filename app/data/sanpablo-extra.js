/* Datos complementarios de San Pablo (tarjeta #388): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.sanpablo = {
  tz: "America/Sao_Paulo",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏙️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos y centros culturales", n: 3, sub: "Museos y centros culturales" },
    { id: "parques", icon: "🌳", name: "Pulmón verde", desc: "2 parques o miradores", n: 2, sub: "Parques y miradores" },
    { id: "pizza", icon: "🍕", name: "Rey de la pizza", desc: "3 lugares de pizza o cocina italiana", n: 3, sub: "Pizza y cocina italiana" },
    { id: "japonesa", icon: "🍣", name: "Barrio japonés", desc: "2 lugares de cocina japonesa", n: 2, sub: "Cocina japonesa y oriental" },
    { id: "bares", icon: "🎶", name: "Noctámbulo", desc: "3 bares con música", n: 3, sub: "Bares y música en vivo" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🏙️", name: "Paulistano honorario", desc: "20 lugares visitados", n: 20 }
  ],

  quality: {
    3: [],
    1: []
  },
  awards: {
  },

  /* Dietas: sin datos con fuente todavía (no se cargan de memoria). */
  diet: {
  },
  dietFull: [],

  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe: en la ciudad suele ser de 127 V, revisá que tus cargadores acepten ese voltaje",
      "Llevar algo de efectivo en reales, para ferias y puestos",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o un chip local",
      "Llevar un abrigo liviano y un piloto: el tiempo cambia mucho en el día",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto de Guarulhos: bus, tren o auto con chofer",
      "Guardar los teléfonos de emergencia",
      "Cuidar el celular en la calle: mejor sacarlo adentro de un local"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏙️", filter: { q: "imperdible" }, cover: "avenida-paulista" },
    { name: "Museos y centros culturales", icon: "🖼️", filter: { cat: "ver", sub: "Museos y centros culturales" }, cover: "masp" },
    { name: "Pizza y cocina italiana", icon: "🍕", filter: { cat: "comer", sub: "Pizza y cocina italiana" } },
    { name: "Cocina japonesa y oriental", icon: "🍣", filter: { cat: "comer", sub: "Cocina japonesa y oriental" } },
    { name: "Bares y música en vivo", icon: "🎶", filter: { cat: "noche", sub: "Bares y música en vivo" } },
    { name: "San Pablo gratis", icon: "💸", filter: { prices: [0] }, cover: "avenida-paulista" },
    { name: "Excursiones de un día", icon: "🌿", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Avenida Paulista", barrios: ["Avenida Paulista"] },
    { name: "Centro histórico", barrios: ["Centro histórico"] },
    { name: "Liberdade y Bela Vista", barrios: ["Liberdade y Bela Vista"] },
    { name: "Ibirapuera y zona sur", barrios: ["Ibirapuera y zona sur"] },
    { name: "Vila Madalena y Pinheiros", barrios: ["Vila Madalena y Pinheiros"] },
    { name: "Ipiranga y este", barrios: ["Ipiranga y este"] }
  ],
  zonasDosDias: [["Paulista, Liberdade y Vila Madalena", [0, 2, 4]], ["Centro, Ibirapuera e Ipiranga", [1, 3, 5]]],
  zonaChicos: 3,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostales",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercados", padaria: "panaderías", mortadela: "mercadão", futbol: "estadios"
  },

  /* Calendario: fechas leídas en Wikivoyage (San Pablo y Campos do Jordão) el 8/12/2026 (docs/fuentes-sanpablo.md). */
  events: [
    { m: [2, 3], when: "Entre fines de febrero y marzo", icon: "🎭", name: "Carnaval", desc: "Feriado nacional: los desfiles de las escuelas de samba se hacen en el sambódromo." },
    { m: [4, 5], when: "Abril o mayo", icon: "🎶", name: "Virada Cultural", desc: "Una maratón cultural gratuita de 24 horas, sobre todo en el centro histórico." },
    { m: [5, 6], when: "Mayo o junio, en el feriado de Corpus Christi", icon: "🏳️‍🌈", name: "Parada del Orgullo", desc: "Una de las más grandes del mundo, sobre la Avenida Paulista." },
    { m: [7], when: "Julio", icon: "🎻", name: "Festival de invierno de Campos do Jordão", desc: "Un festival de música clásica en la sierra, a unas dos horas de la ciudad." },
    { m: [11], when: "Noviembre", icon: "🏎️", name: "Gran Premio de Brasil de Fórmula 1", desc: "Se corre en el autódromo de Interlagos, en la zona sur." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Entrada · Saída", d: "Entrada y salida." },
      { t: "Padaria", d: "Panadería donde también se desayuna y se almuerza." },
      { t: "Mercado · Supermercado", d: "Almacén grande y supermercado." },
      { t: "Farmácia", d: "Farmacia." },
      { t: "Banheiro", d: "Baño." },
      { t: "Conta", d: "La cuenta." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 192 (ambulancia)." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  photos: {
  },

  stations: {
  }
};
