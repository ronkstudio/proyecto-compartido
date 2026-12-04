/* Datos complementarios de Montevideo (tarjeta #324): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y fotos.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.montevideo = {
  tz: "America/Montevideo",
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "parques", icon: "🌳", name: "Al aire libre", desc: "3 parques o playas", n: 3, sub: "Parques y playas" },
    { id: "mercados", icon: "🧺", name: "De feria en feria", desc: "2 ferias o mercados", n: 2, sub: "Mercados y ferias" },
    { id: "parrilla", icon: "🥩", name: "Asador de corazón", desc: "2 parrillas", n: 2, sub: "Parrillas" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇺🇾", name: "Montevideano honorario", desc: "20 lugares visitados", n: 20 }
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
    { title: "Al llegar", items: [
      "Conseguir la tarjeta STM para el ómnibus",
      "Tomar el taxi o traslado en un mostrador dentro del aeropuerto",
      "Tener algunos billetes chicos"
    ] }
  ],
  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "plaza-independencia" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-torres-garcia" },
    { name: "Parques y playas", icon: "🌳", filter: { cat: "ver", sub: "Parques y playas" }, cover: "parque-rodo" },
    { name: "Parrillas", icon: "🥩", filter: { cat: "comer", sub: "Parrillas" }, cover: "mercado-del-puerto" },
    { name: "Ferias y mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "feria-de-tristan-narvaja" },
    { name: "Montevideo gratis", icon: "💸", filter: { prices: [0] }, cover: "rambla-de-montevideo" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "parque-rodo" },
    { name: "Excursiones", icon: "⛵", filter: { cat: "escapadas" }, cover: "colonia-del-sacramento" }
  ],
  zones: [
    { name: "Ciudad Vieja", barrios: ["Ciudad Vieja"] },
    { name: "Centro y Cordón", barrios: ["Centro y Cordón"] },
    { name: "Parque Rodó y Punta Carretas", barrios: ["Parque Rodó y Punta Carretas"] },
    { name: "Pocitos y Buceo", barrios: ["Pocitos y Buceo"] },
    { name: "Prado y norte", barrios: ["Prado y norte"] },
    { name: "Carrasco y Malvín", barrios: ["Carrasco y Malvín"] },
    { name: "Fuera de Montevideo", barrios: ["Fuera de Montevideo"] }
  ],
  zonasDosDias: [["Ciudad Vieja, Centro y Prado", [0, 1, 4]], ["Rambla, Pocitos y Carrasco", [2, 3, 5]]],
  zonaChicos: 2,
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", futbol: "fútbol", asado: "parrilla", carne: "parrilla",
    shopping: "compras", souvenirs: "recuerdos", mall: "centro comercial", malls: "centro comercial",
    kiosco: "almacén", autoservicio: "almacén", super: "supermercado", museo: "museo", museos: "museo"
  },
  /* Calendario: fechas en docs/fuentes-montevideo.md. */
  events: [
    { m: [1, 2, 3], when: "Fines de enero a comienzos de marzo", icon: "🎭", name: "Carnaval", desc: "Uno de los carnavales más largos del mundo, con murgas y tablados en los barrios." },
    { m: [2], when: "Febrero", icon: "🥁", name: "Desfile de Llamadas", desc: "Las comparsas de candombe recorren las calles con sus tambores." },
    { m: [3, 4], when: "Semana de Turismo (Semana Santa)", icon: "🐎", name: "Semana Criolla del Prado", desc: "Jineteadas, música y comida de campo en la Rural del Prado." },
    { m: [8], when: "Noche del 24 de agosto", icon: "🪩", name: "Noche de la Nostalgia", desc: "Fiestas con música de otras épocas en toda la ciudad. Reservá con tiempo." },
    { m: [9], when: "Septiembre", icon: "🐄", name: "Expo Prado", desc: "La gran exposición rural y comercial en el Prado." },
    { m: [10], when: "Octubre", icon: "🏛️", name: "Día del Patrimonio", desc: "Edificios, museos y casas históricas abren sus puertas gratis." },
    { m: [12], when: "Diciembre", icon: "🌙", name: "Museos en la Noche", desc: "Los museos abren de noche, con actividades especiales." }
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
  },
  stations: {
  }
};
