/* Viajes de varias ciudades (tarjeta #458): recorridos armados que combinan ciudades de la guía.

   Cada ruta: id, ícono, región (para agruparlas), nombre, descripción, paradas y tramos.
   - paradas: [id de la ciudad (el de data/ciudades.js), días sugeridos].
   - tramos: uno entre cada par de paradas: [cómo se va, horas aproximadas (null si depende de la escala), nota o ""].
     Cómo se va: "avion", "tren", "micro" o "ferry". Las horas son de viaje, sin contar llegar a la estación o al aeropuerto.
   Sin precios ni horarios exactos. De dónde sale cada duración: docs/fuentes-rutas.md.
   Si una ciudad todavía no está en la guía, la pantalla saltea la ruta entera (para no mostrar una ruta rota).
   Los textos se traducen con las listas de i18n/fuentes/ (ui.txt). */
window.GUIA_RUTAS = [
  { id: "argentina", icon: "🧉", region: "América del Sur", name: "Argentina: ciudad, cataratas y lagos",
    desc: "Lo más pedido de la Argentina: Buenos Aires, las Cataratas del Iguazú y los lagos de la Patagonia.",
    paradas: [["caba", 4], ["iguazu", 2], ["bariloche", 4]],
    tramos: [["avion", 2, "Vuelo directo desde Buenos Aires."], ["avion", null, "Casi siempre con escala en Buenos Aires: contá medio día de viaje."]] },
  { id: "rioplata", icon: "⛴️", region: "América del Sur", name: "Río de la Plata",
    desc: "Buenos Aires, Montevideo y las playas de Punta del Este, cruzando el río en barco.",
    paradas: [["caba", 3], ["montevideo", 2], ["puntadeleste", 3]],
    tramos: [["ferry", 3, "Hay barcos directos y otros que combinan con micro por Colonia."], ["micro", 2, ""]] },
  { id: "brasil", icon: "🏖️", region: "América del Sur", name: "Brasil de playa en playa",
    desc: "Salvador de Bahía, Río de Janeiro y Florianópolis: historia, ciudad y playas del sur.",
    paradas: [["salvador", 4], ["rio", 4], ["florianopolis", 4]],
    tramos: [["avion", 2, ""], ["avion", 1.5, ""]] },
  { id: "peru", icon: "🦙", region: "América del Sur", name: "Perú: Lima y Cusco",
    desc: "La cocina de Lima y la ciudad de los incas, puerta de Machu Picchu.",
    paradas: [["lima", 3], ["cusco", 4]],
    tramos: [["avion", 1.5, "Cusco está a más de 3.000 m de altura: el primer día tomalo con calma."]] },
  { id: "mexico", icon: "🌮", region: "América del Norte", name: "México: capital y Caribe",
    desc: "Museos, mercados y comida en Ciudad de México; después, playas de agua turquesa en Cancún.",
    paradas: [["cdmx", 4], ["cancun", 4]],
    tramos: [["avion", 2, ""]] },
  { id: "eeuu", icon: "🗽", region: "América del Norte", name: "Nueva York y Florida",
    desc: "Una semana larga en Nueva York y después el sol de Miami y los parques de Orlando.",
    paradas: [["nuevayork", 5], ["miami", 3], ["orlando", 3]],
    tramos: [["avion", 3, ""], ["tren", 3.5, "También se hace en auto o en micro."]] },
  { id: "europa", icon: "🏰", region: "Europa", name: "Europa clásica en 15 días",
    desc: "Londres, París, Ámsterdam y Berlín, todo en tren.",
    paradas: [["londres", 4], ["paris", 4], ["amsterdam", 3], ["berlin", 4]],
    tramos: [["tren", 2.5, "Por el túnel debajo del Canal de la Mancha."], ["tren", 3.5, ""], ["tren", 6.5, ""]] },
  { id: "italia", icon: "🍝", region: "Europa", name: "Italia en tren",
    desc: "Roma, Florencia, Venecia y Milán, unidas por trenes rápidos.",
    paradas: [["roma", 4], ["florencia", 3], ["venecia", 2], ["milan", 2]],
    tramos: [["tren", 1.5, ""], ["tren", 2, ""], ["tren", 2.5, ""]] },
  { id: "iberia", icon: "💃", region: "Europa", name: "Lisboa, Madrid y Barcelona",
    desc: "Lo mejor de Portugal y España en diez días.",
    paradas: [["lisboa", 3], ["madrid", 3], ["barcelona", 4]],
    tramos: [["avion", 1.5, "Entre Lisboa y Madrid no hay tren rápido directo."], ["tren", 2.5, "Tren de alta velocidad."]] },
  { id: "central", icon: "🎻", region: "Europa", name: "Europa central: de Berlín a Budapest",
    desc: "Cuatro capitales con historia, cafés y música, una después de otra en tren.",
    paradas: [["berlin", 3], ["praga", 3], ["viena", 3], ["budapest", 3]],
    tramos: [["tren", 4.5, ""], ["tren", 4, ""], ["tren", 2.5, ""]] },
  { id: "japon", icon: "🗾", region: "Asia", name: "Japón: Tokio y Osaka",
    desc: "La ciudad más grande del mundo y la capital de la comida japonesa.",
    paradas: [["tokio", 5], ["osaka", 4]],
    tramos: [["tren", 2.5, "Tren bala (Shinkansen)."]] },
  { id: "sudeste", icon: "🛺", region: "Asia", name: "Sudeste asiático",
    desc: "Bangkok, Kuala Lumpur y Singapur: templos, mercados de comida y rascacielos.",
    paradas: [["bangkok", 4], ["kualalumpur", 3], ["singapur", 3]],
    tramos: [["avion", 2, ""], ["avion", 1, "También hay micros, de unas 5 h."]] }
];
