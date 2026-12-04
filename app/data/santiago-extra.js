/* Datos complementarios de Santiago de Chile (tarjeta #316): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.santiago = {
  tz: "America/Santiago",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "barrios-historicos", icon: "🏘️", name: "De barrio en barrio", desc: "3 barrios o calles", n: 3, sub: "Barrios y calles" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y ferias" },
    { id: "nieve", icon: "🏔️", name: "Rumbo a la cordillera", desc: "2 salidas de nieve", n: 2, sub: "Nieve" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇨🇱", name: "Santiaguino honorario", desc: "20 lugares visitados", n: 20 }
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
      "Declarar frutas, verduras y alimentos en la aduana",
      "Comprar y cargar la tarjeta bip!",
      "Guardar el comprobante de ingreso hasta salir del país"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "plaza-de-armas" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-nacional-de-bellas-artes" },
    { name: "Barrios para caminar", icon: "🏘️", filter: { cat: "ver", sub: "Barrios y calles" }, cover: "barrio-lastarria" },
    { name: "Viñas y vino", icon: "🍷", filter: { q: "vino" }, cover: "visita-a-vina-concha-y-toro" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "mercado-central" },
    { name: "Nieve y cordillera", icon: "🏔️", filter: { cat: "escapadas", sub: "Nieve" }, cover: "valle-nevado" },
    { name: "Santiago gratis", icon: "💸", filter: { prices: [0] }, cover: "cerro-santa-lucia" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "zoologico-nacional" },
    { name: "Excursiones de un día", icon: "⛰️", filter: { cat: "escapadas" }, cover: "valparaiso" }
  ],

  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Lastarria y Bellavista", barrios: ["Lastarria y Bellas Artes", "Bellavista y cerro San Cristóbal"] },
    { name: "Providencia", barrios: ["Providencia"] },
    { name: "Yungay y Brasil", barrios: ["Yungay y Brasil", "Estación Central y sur"] },
    { name: "Las Condes y Vitacura", barrios: ["Las Condes y Vitacura"] },
    { name: "Barrio Italia y Ñuñoa", barrios: ["Barrio Italia y Ñuñoa"] },
    { name: "Fuera de Santiago", barrios: ["Fuera de Santiago"] }
  ],
  zonasDosDias: [["Centro, Lastarria y Bellavista", [0, 1]], ["Providencia, Yungay y Las Condes", [2, 3, 4]]],
  zonaChicos: 1,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", once: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", futbol: "fútbol", nieve: "esquí", ski: "esquí",
    vino: "vino", vina: "vino", vinas: "vino", shopping: "compras", souvenirs: "recuerdos",
    mall: "centro comercial", malls: "centro comercial",
    kiosco: "almacén", almacen: "almacén", botilleria: "almacén", super: "supermercado", museo: "museo", museos: "museo"
  },

  /* Calendario: fechas en docs/fuentes-santiago.md. */
  events: [
    { m: [1], when: "Enero", icon: "🎭", name: "Santiago a Mil", desc: "Un gran festival de teatro y artes escénicas, con funciones en salas y en la calle." },
    { m: [2], when: "Febrero", icon: "🎤", name: "Festival de Viña del Mar", desc: "El festival de la canción más conocido de la región, en la vecina Viña del Mar." },
    { m: [3], when: "Marzo", icon: "🎸", name: "Lollapalooza Chile", desc: "Festival de música de varios días. Las entradas se compran con tiempo." },
    { m: [4], when: "Abril", icon: "🏃", name: "Maratón de Santiago", desc: "La carrera corta calles buena parte de la mañana." },
    { m: [3, 4], when: "El domingo siguiente a Pascua", icon: "🐎", name: "Fiesta de Cuasimodo", desc: "Procesiones a caballo en localidades del valle central." },
    { m: [6], when: "Fines de junio", icon: "🌅", name: "We Tripantu", desc: "El año nuevo mapuche, alrededor del solsticio de invierno." },
    { m: [9], when: "18 y 19 de septiembre", icon: "🇨🇱", name: "Fiestas Patrias", desc: "El Dieciocho: fondas, empanadas, asados y cueca. Muchos negocios cierran y los viajes se llenan." }
  ],

  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 131 pide una ambulancia y el 133 llama a Carabineros." },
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
    "Línea 1": [["Alcántara", -33.41543, -70.58999], ["Baquedano", -33.43741, -70.63405], ["Ecuador", -33.45591, -70.69974], ["El Golf", -33.41660, -70.59571], ["Escuela Militar", -33.41347, -70.58269], ["Estación Central", -33.45081, -70.67897], ["Hernando de Magallanes", -33.40792, -70.55584], ["La Moneda", -33.44486, -70.65488], ["Las Rejas", -33.45753, -70.70676], ["Los Dominicos", -33.40787, -70.54500], ["Los Héroes", -33.44632, -70.66102], ["Los Leones", -33.42203, -70.60857], ["Manquehue", -33.40930, -70.56927], ["Manuel Montt", -33.42854, -70.61965], ["Neptuno", -33.45158, -70.72266], ["Pajaritos", -33.45747, -70.71545], ["Pedro de Valdivia", -33.42547, -70.61381], ["República", -33.44769, -70.66714], ["Salvador", -33.43271, -70.62610], ["San Alberto Hurtado", -33.45419, -70.69228], ["San Pablo", -33.44519, -70.72311], ["Santa Lucía", -33.44245, -70.64475], ["Tobalaba", -33.41846, -70.60211], ["Universidad Católica", -33.43975, -70.63991], ["Universidad de Chile", -33.44385, -70.65067], ["Universidad de Santiago", -33.45284, -70.68656], ["Unión Latinoamericana", -33.44935, -70.67336]],
    "Línea 2": [["Cementerios", -33.41398, -70.64362], ["Cerro Blanco", -33.42275, -70.64508], ["Ciudad del Niño", -33.50954, -70.65667], ["Copa Lo Martínez", -33.57079, -70.67344], ["Departamental", -33.50244, -70.65465], ["Dorsal", -33.39696, -70.64276], ["Einstein", -33.40594, -70.64319], ["El Bosque", -33.54663, -70.66679], ["El Llano", -33.48259, -70.64940], ["El Parrón", -33.52643, -70.66143], ["Franklin", -33.47659, -70.64952], ["Hospital El Pino", -33.58288, -70.67684], ["La Cisterna", -33.53837, -70.66462], ["Lo Ovalle", -33.51728, -70.65885], ["Lo Vial", -33.49683, -70.65304], ["Los Héroes", -33.44608, -70.66048], ["Observatorio", -33.56027, -70.67054], ["Parque O'Higgins", -33.46166, -70.65682], ["Patronato", -33.42973, -70.64713], ["Puente Cal y Canto", -33.43279, -70.65300], ["Rondizzoni", -33.46966, -70.65640], ["San Miguel", -33.48872, -70.65109], ["Santa Ana", -33.43809, -70.65998], ["Toesca", -33.45346, -70.65846], ["Vespucio Norte", -33.38077, -70.64635], ["Zapadores", -33.39094, -70.64246]],
    "Línea 3": [["Cardenal Caro", -33.37326, -70.68635], ["Chile España", -33.45492, -70.59814], ["Conchalí", -33.39790, -70.66961], ["Fernando Castillo Velasco", -33.45212, -70.55811], ["Ferrocarril", -33.36548, -70.70553], ["Hospitales", -33.41768, -70.65648], ["Irarrázaval", -33.45500, -70.62806], ["Lo Cruzat", -33.36685, -70.71977], ["Los Libertadores", -33.36545, -70.69199], ["Matta", -33.45829, -70.64307], ["Monseñor Eyzaguirre", -33.45321, -70.61352], ["Parque Almagro", -33.45139, -70.65058], ["Plaza Chacabuco", -33.40678, -70.66099], ["Plaza Egaña", -33.45354, -70.57083], ["Plaza Quilicura", -33.36574, -70.72889], ["Plaza de Armas", -33.43745, -70.65269], ["Puente Cal y Canto", -33.43276, -70.65326], ["Universidad de Chile", -33.44412, -70.65175], ["Villa Frei", -33.45469, -70.58148], ["Vivaceta", -33.38539, -70.67965], ["Ñuñoa", -33.45414, -70.60524]],
    "Línea 5": [["Baquedano", -33.43756, -70.63328], ["Barrancas", -33.45298, -70.73902], ["Bellas Artes", -33.43665, -70.64413], ["Bellavista de La Florida", -33.51953, -70.60004], ["Blanqueado", -33.44135, -70.70665], ["Camino Agrícola", -33.49180, -70.61754], ["Carlos Valdovinos", -33.48641, -70.61920], ["Cumming", -33.43916, -70.66853], ["Del Sol", -33.49024, -70.75310], ["Gruta de Lourdes", -33.43803, -70.69102], ["Irarrázaval", -33.45302, -70.62885], ["Laguna Sur", -33.46216, -70.73789], ["Las Parcelas", -33.47528, -70.73997], ["Lo Prado", -33.44343, -70.71675], ["Mirador", -33.51332, -70.60592], ["Monte Tabor", -33.48229, -70.74542], ["Parque Bustamante", -33.44281, -70.63197], ["Pedrero", -33.50796, -70.61245], ["Plaza de Armas", -33.43728, -70.65029], ["Plaza de Maipú", -33.50994, -70.75729], ["Pudahuel", -33.44488, -70.74113], ["Quinta Normal", -33.44038, -70.68029], ["Rodrigo de Araya", -33.47783, -70.62228], ["San Joaquín", -33.49934, -70.61585], ["San Pablo", -33.44416, -70.72241], ["Santa Ana", -33.43824, -70.65964], ["Santa Isabel", -33.44712, -70.63044], ["Santiago Bueras", -33.49624, -70.75742], ["Vicente Valdés", -33.52641, -70.59682], ["Ñuble", -33.46755, -70.62472]],
    "Línea 6": [["Bío Bío", -33.47662, -70.64218], ["Cerrillos", -33.48345, -70.69556], ["Estadio Nacional", -33.46304, -70.60629], ["Franklin", -33.47668, -70.64945], ["Inés de Suárez", -33.43872, -70.60732], ["Lo Valledor", -33.47842, -70.68090], ["Los Leones", -33.42078, -70.60809], ["Presidente Pedro Aguirre Cerda", -33.47869, -70.66479], ["Ñuble", -33.46747, -70.62510], ["Ñuñoa", -33.45429, -70.60494]]
  }
};
