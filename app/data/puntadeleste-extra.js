/* Datos complementarios de Punta del Este (tarjeta #436): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario y fotos.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.puntadeleste = {
  tz: "America/Montevideo",
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "playas", icon: "🏖️", name: "Rey de la playa", desc: "3 playas o esculturas", n: 3, sub: "Playas y esculturas" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "mar", icon: "⛵", name: "Lobo de mar", desc: "2 paseos en barco", n: 2, sub: "Paseos en barco" },
    { id: "pescado", icon: "🐟", name: "Del mar a la mesa", desc: "2 restaurantes de pescados", n: 2, sub: "Pescados y cocina del mar" },
    { id: "barrios", icon: "🗺️", name: "Explorador de la costa", desc: "Lugares en 4 barrios distintos", n: 4, barrios: true },
    { id: "honorario", icon: "🇺🇾", name: "Veraneante honorario", desc: "20 lugares visitados", n: 20 }
  ],
  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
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
      "Pasaporte o documento vigente y una copia en el celular",
      "Revisar en la web oficial qué necesitás para entrar según tu pasaporte",
      "Seguro de viaje con cobertura médica",
      "Comprar una eSIM de viaje o activar el roaming",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Para la playa", items: [
      "Protector solar y gorra",
      "Una campera liviana para el viento de la tarde",
      "Reservar con anticipación si viajás en enero"
    ] }
  ],
  collections: [
    { name: "Clásicos de la costa", icon: "🏛️", filter: { q: "imperdible" }, cover: "la-mano" },
    { name: "Playas", icon: "🏖️", filter: { cat: "ver", sub: "Playas y esculturas" }, cover: "playa-mansa" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-ralli-punta-del-este" },
    { name: "Paseos en barco", icon: "⛵", filter: { cat: "tours", sub: "Paseos en barco" }, cover: "isla-gorriti" },
    { name: "Pescados y mariscos", icon: "🐟", filter: { cat: "comer", sub: "Pescados y cocina del mar" }, cover: "puerto-de-punta-del-este" },
    { name: "Punta del Este gratis", icon: "💸", filter: { prices: [0] }, cover: "playa-brava" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "playa-mansa" },
    { name: "Excursiones", icon: "🚌", filter: { cat: "escapadas" }, cover: "jose-ignacio" }
  ],
  zones: [
    { name: "Península", barrios: ["Península"] },
    { name: "Playa Mansa", barrios: ["Playa Mansa"] },
    { name: "Playa Brava", barrios: ["Playa Brava"] },
    { name: "La Barra y Manantiales", barrios: ["La Barra y Manantiales"] },
    { name: "José Ignacio y la costa", barrios: ["José Ignacio y la costa"] },
    { name: "Punta Ballena y Maldonado", barrios: ["Punta Ballena y Maldonado"] }
  ],
  zonasDosDias: [["Península y las dos playas", [0, 1, 2]], ["La costa de La Barra a José Ignacio", [3, 4, 5]]],
  zonaChicos: 1,
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", asado: "parrilla", carne: "parrilla",
    shopping: "compras", souvenirs: "recuerdos", mall: "centro comercial", malls: "centro comercial",
    kiosco: "almacén", autoservicio: "almacén", super: "supermercado", museo: "museo", museos: "museo",
    lobos: "lobos marinos", barco: "paseos en barco", mar: "playas"
  },
  /* Calendario: fechas en docs/fuentes-puntadeleste.md. */
  events: [
    { m: [12, 1], when: "Fines de diciembre y comienzos de enero", icon: "🎉", name: "Temporada más alta", desc: "Es el momento de más gente y de entradas más caras en los boliches, sobre todo los fines de semana. Después de mediados de enero bajan los precios." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [2, 3], when: "Febrero o marzo, según el año", icon: "🎭", name: "Carnaval", desc: "Son feriados en todo el país. Las fechas cambian cada año: confirmalas antes de viajar." },
    { m: [3, 4], when: "Marzo o abril, según el año", icon: "🕊️", name: "Semana de Turismo", desc: "La semana de Pascuas se llama así en Uruguay y es una semana de vacaciones: confirmá las fechas del año." },
    { m: [5], when: "1 de mayo", icon: "🛠️", name: "Día de los Trabajadores", desc: "Feriado nacional." },
    { m: [8], when: "25 de agosto", icon: "🇺🇾", name: "Declaratoria de la Independencia", desc: "Feriado nacional." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional, en plena temporada alta." }
  ],
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 911 atiende cualquier urgencia y el 105 es el servicio de ambulancia." },
      { t: "Medicamentos", d: "Antes de viajar con medicamentos, consultá la web oficial del gobierno y de tu embajada." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],
  /* Fotos: se cargan con meterfotos. */
  photos: {
    "plaza-san-fernando": "2/2d/Monumento_a_Artigas_II.JPG",
    "enjoy-punta-del-este-resort-casino": "9/98/Cassino_Conrad,_Punta_del_Este_-_Uruguai_-_panoramio.jpg",
    "isla-de-lobos": "8/8f/Isla_de_Lobos_aérea.jpg",
    "jose-ignacio": "f/fc/Faro_José_Ignacio.jpg",
    "la-barra": "!b/b7/Ла_Барра_(Уругвай).jpg",
    "puente-de-la-barra": "0/0f/Puente_Barra_Maldonado_(Punta_del_Este).jpg",
    "maldonado": "9/91/Maldonado_desde_la_Barra.jpg",
    "pan-de-azucar": "5/5a/Panazucar4.jpg",
    "hotel-enjoy-punta-del-este": "2/21/Casino_(141347675).jpeg",
    "apart-hotel-punta-del-este": "2/22/Apart_Hotel_Punta_del_Este_(1).jpg",
    "surf-en-playa-brava": "b/b8/PuntadelEste3.jpg",
    "manantiales": "b/b5/Manantiales_Uruguay.jpg",
    "punta-ballena": "d/de/Punta_Ballena_(172030317).jpeg",
    "laguna-garzon": "f/f9/Bridge_Laguna_Garzón¡.jpg",
    "puerto-punta-del-este": "2/2e/Porto_Punta_Del_Este_(8453935554).jpg",
    "mirador-punta-ballena": "e/e0/20003_Punta_Ballena,_Maldonado_Department,_Uruguay_-_panoramio.jpg",
    "la-mano": "9/96/La_mano_de_Punta_del_Este.JPG",
    "puerto-de-punta-del-este": "a/a9/DSC08463.JPG",
    "playa-brava": "b/b8/PuntadelEste3.jpg",
    "museo-del-mar": "3/35/Museo_del_Mar_-_Sala_principal.jpg",
    "museo-taller-de-casapueblo": "6/69/Casapueblo.JPG",
    "torre-del-vigia": "d/d5/Torre_del_Vigía_-_Maldonado.JPG",
    "cuartel-de-dragones": "c/ce/Cuartel_de_Dragones_-_Maldonado.JPG",
    "cachimba-del-rey": "2/28/Cachimba_del_rey_(Maldonado).JPG",
    "faro-de-punta-del-este": "b/b0/Punta_del_este6.jpg",
    "faro-de-jose-ignacio": "f/fc/Faro_José_Ignacio.jpg",
    "piriapolis": "d/d5/Piriápolisgeneral.jpg",
    "cine-cantegril": "f/f6/Cine_Cantegril_1.JPG",
    "estadio-domingo-burgeno-miguel": "2/2b/Estadio_Domingo_Burgueño_Miguel_en_enero_de_2017_-_01.jpg",
  },
  stations: {
    "Terminales": [["Aeropuerto Laguna del Sauce", -34.85474, -55.09267], ["Terminal de Punta del Este", -34.95606, -54.93887]]
  }
};
