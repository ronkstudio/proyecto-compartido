/* Datos de la ciudad: Nueva York (tarjeta #272). EN ARMADO: falta Info, planes, transporte y lugares (ver la nota "Avance" de la tarjeta).
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Fuentes leídas hasta ahora en docs/fuentes-nuevayork.md. Sin precios ni horarios exactos. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.nuevayork = {
  id: "nuevayork",
  name: "Nueva York",
  fullName: "Nueva York",
  country: "Estados Unidos",
  tz: "America/New_York",
  currency: "USD",
  tagline: "Todo lo que necesitás para recorrer la ciudad",
  updated: "Diciembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🗽", color: "#b8322a", desc: "Monumentos, museos, parques y barrios" },
    { id: "comer", name: "Dónde comer", icon: "🥯", color: "#d1552f", desc: "Pizza, delis, comida callejera y restaurantes" },
    { id: "noche", name: "Noche", icon: "🌃", color: "#8a4fd1", desc: "Bares, jazz, terrazas y música en vivo" },
    { id: "tours", name: "Tours y experiencias", icon: "🚤", color: "#1f9d8a", desc: "Barcos, paseos a pie y miradores" },
    { id: "escapadas", name: "Excursiones", icon: "🌲", color: "#3a9a3f", desc: "Para salir de la ciudad en el día" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y lujo" },
    { id: "compras", name: "Compras", icon: "🛍️", color: "#d13f7a", desc: "Mercados, librerías, tiendas y supermercados" },
    { id: "deporte", name: "Deportes", icon: "⚾", color: "#0b7285", desc: "Estadios, parques para correr y bici" },
    { id: "ocio", name: "Entretenimiento", icon: "🎭", color: "#e8590c", desc: "Teatro de Broadway, shows y planes con chicos" }
  ],

  /* Los lugares están en data/nuevayork-lugares.js. */
  places: [],

  /* Los cinco distritos (boroughs), de nyctourism.com (leído el 2/12/2026). Los barrios se completan con fuente en la próxima corrida. */
  barrios: [
    { name: "Manhattan", vibe: "El centro de todo", desc: "El distrito más visitado: museos, parques, teatros y rascacielos.", stay: "Lo más cómodo para moverse; también lo más caro." },
    { name: "Brooklyn", vibe: "Barrios con personalidad", desc: "El distrito de los puentes, los parques y los barrios con mucha vida.", stay: "Más tranquilo y barato que Manhattan, con buen subte." },
    { name: "Queens", vibe: "Mil países en un distrito", desc: "El distrito más diverso, con comida de todo el mundo.", stay: "Barato y cerca de los aeropuertos." },
    { name: "El Bronx", vibe: "Béisbol y jardines", desc: "El distrito del estadio de los Yankees, el Jardín Botánico y el zoológico.", stay: "Para visitar de día." },
    { name: "Staten Island", vibe: "Al otro lado de la bahía", desc: "Se llega en el ferry gratuito, con vistas a la Estatua de la Libertad.", stay: "Para visitar de día." }
  ],

  itineraries: [],
  subte: [],
  transport: [],
  emergencies: [],
  safety: [],
  practical: []
};
