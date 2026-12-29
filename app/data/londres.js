/* Datos de la ciudad: Londres (tarjeta #246).
   Tiene la estructura y toda la información de "Info". Los lugares están en data/londres-lugares.js.
   price: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.

   De dónde salen los datos (25/11/2026; detalle en docs/fuentes-londres.md):
   gov.uk (ETA para entrar al país y lista oficial de embajadas), nhs.uk (la línea 111) y heathrow.com.
   Las webs de TfL (transporte) y Visit London piden una verificación anti-robots y no se pudieron leer en forma automática:
   lo de transporte hay que confirmarlo a mano en tfl.gov.uk (queda anotado en las fuentes).
   Sin precios ni horarios exactos: cambian seguido. */
window.CITY_DATA = window.CITY_DATA || {};
window.CITY_DATA.londres = {
  id: "londres",
  name: "Londres",
  fullName: "Londres",
  country: "Reino Unido",
  tz: "Europe/London",
  currency: "GBP",
  tagline: "Todo lo que necesitás para recorrer la ciudad",
  updated: "Noviembre 2026",

  categories: [
    { id: "ver", name: "Imperdibles", icon: "🏛️", color: "#2f7fd1", desc: "Palacios, museos gratis, parques y miradores" },
    { id: "comer", name: "Dónde comer", icon: "🍽️", color: "#d1552f", desc: "Fish and chips, té de la tarde, curry y mercados" },
    { id: "noche", name: "Noche", icon: "🍸", color: "#8a4fd1", desc: "Pubs, cócteles, jazz y boliches" },
    { id: "tours", name: "Tours y guías", icon: "🧭", color: "#1f9d8a", desc: "A pie, en barco y en colectivo de dos pisos" },
    { id: "escapadas", name: "Excursiones", icon: "🚆", color: "#3a9a3f", desc: "Oxford, castillos, Stonehenge y la costa" },
    { id: "dormir", name: "Hospedaje", icon: "🛏️", color: "#c58a12", desc: "Hostels, hoteles y dónde alojarse" },
    { id: "compras", name: "Compras y mercados", icon: "🛍️", color: "#d13f7a", desc: "Mercados, grandes tiendas y librerías" },
    { id: "deporte", name: "Deportes", icon: "⚽", color: "#0b7285", desc: "Fútbol, tenis, cricket y rugby" },
    { id: "ocio", name: "Entretenimiento", icon: "🎡", color: "#e8590c", desc: "Musicales, conciertos y planes con chicos" }
  ],

  /* Los lugares están en data/londres-lugares.js. */
  places: [],

  barrios: [
    { name: "Westminster", vibe: "El Londres de las postales", desc: "El Parlamento y el Big Ben, la Abadía de Westminster, el Palacio de Buckingham, St James's Park y Whitehall, con Downing Street.", stay: "Lindo para pasear; pocos hoteles y poca vida de noche." },
    { name: "Soho y Covent Garden", vibe: "El corazón del West End", desc: "Teatros y musicales, Trafalgar Square, Piccadilly Circus, Leicester Square, el barrio chino y las callecitas del Soho, llenas de bares y restaurantes.", stay: "Lo más céntrico; caro y con ruido hasta tarde." },
    { name: "Mayfair y Marylebone", vibe: "Elegancia y compras", desc: "Oxford Street, Regent Street y Bond Street, los hoteles de lujo de Mayfair y la calle principal de Marylebone, con aire de pueblo.", stay: "Muy bien ubicado y tranquilo de noche; de lo más caro." },
    { name: "Bloomsbury y King's Cross", vibe: "Museos, libros y trenes", desc: "El Museo Británico, plazas con árboles, universidades, las estaciones de King's Cross y St Pancras, y Coal Drops Yard junto al canal.", stay: "Buena relación entre precio y ubicación; ideal si llegás en el Eurostar." },
    { name: "La City y la Torre", vibe: "Rascacielos y dos mil años de historia", desc: "El centro financiero, sobre la ciudad romana: la Catedral de San Pablo, la Torre de Londres, el Tower Bridge y miradores gratis en los rascacielos.", stay: "Lleno de gente en la semana y vacío los fines de semana." },
    { name: "South Bank y Southwark", vibe: "La orilla de la cultura", desc: "La costanera del London Eye al Tower Bridge, con la Tate Modern, el Globe de Shakespeare, el Borough Market y el Shard.", stay: "Céntrico y bien conectado, con vista al río." },
    { name: "Shoreditch y el East End", vibe: "Arte callejero y mercados", desc: "El viejo barrio obrero e inmigrante: Brick Lane y sus currys, murales, mercados de domingo, bares de moda y, más al este, el Parque Olímpico.", stay: "Para salir de noche; más barato que el centro." },
    { name: "Kensington y Chelsea", vibe: "Museos y palacios", desc: "Los tres grandes museos gratis de South Kensington, el Royal Albert Hall, el Palacio de Kensington, Harrods, Hyde Park y la elegante King's Road.", stay: "Elegante, seguro y con buen metro; caro." },
    { name: "Camden y Regent's Park", vibe: "Rock y parques", desc: "El mercado de Camden, salas de música en vivo, el Regent's Canal, Primrose Hill y Regent's Park con el zoológico. Abbey Road queda cerca.", stay: "Ambiente alternativo y mucha noche en Camden." },
    { name: "Notting Hill", vibe: "Casas de colores", desc: "Calles con casas pastel, el mercado de Portobello Road, pubs con flores y algunos de los mejores restaurantes de Londres.", stay: "Residencial y lindo; un poco lejos del centro." },
    { name: "Greenwich", vibe: "El meridiano y el río", desc: "El Real Observatorio, el Cutty Sark, un parque con vista a la ciudad y, en la península, The O2 y el teleférico sobre el río.", stay: "Tranquilo; a media hora del centro en tren o en barco." },
    { name: "Richmond y Wimbledon", vibe: "Jardines y palacios del sudoeste", desc: "Kew Gardens, el Palacio de Hampton Court, Richmond Park con sus ciervos, el estadio de Twickenham y el club de tenis de Wimbledon.", stay: "Para visitar en el día; lejos del centro." },
    { name: "Norte de Londres", vibe: "Colinas, cementerios y estadios", desc: "Hampstead Heath y su vista, el Cementerio de Highgate, pubs antiguos y los estadios del Arsenal, el Tottenham y Wembley.", stay: "Residencial; mejor para pasear que para dormir." }
  ],

  /* Planes armados. Cada paso nombra un lugar de data/londres-lugares.js ("ref" = nombre exacto). */
  itineraries: [
    { id: "1-dia", name: "Londres en 1 día", icon: "⚡", desc: "Lo esencial si tenés solo una jornada.", steps: [
      { when: "Mañana", ref: "Palacio de Buckingham", note: "Fijate si ese día hay cambio de guardia." },
      { when: "Mañana", ref: "St James's Park" },
      { when: "Mañana", ref: "Abadía de Westminster" },
      { when: "Mañana", ref: "Big Ben y el Parlamento" },
      { when: "Mediodía", ref: "Trafalgar Square", note: "Un vistazo a la National Gallery, que es gratis." },
      { when: "Tarde", ref: "Paseo del South Bank", note: "Cruzá el río y caminá por la costanera hasta la Tate Modern." },
      { when: "Tarde", ref: "Borough Market" },
      { when: "Atardecer", ref: "Tower Bridge" },
      { when: "De noche", ref: "Musicales del West End" }
    ] },
    { id: "3-dias", name: "3 días clásicos", icon: "🗓️", desc: "El recorrido completo para una primera visita.", steps: [
      { when: "Día 1 · mañana", ref: "Palacio de Buckingham" },
      { when: "Día 1 · mañana", ref: "Abadía de Westminster" },
      { when: "Día 1 · mediodía", ref: "Big Ben y el Parlamento" },
      { when: "Día 1 · tarde", ref: "National Gallery" },
      { when: "Día 1 · tarde", ref: "Covent Garden" },
      { when: "Día 1 · noche", ref: "Musicales del West End" },
      { when: "Día 2 · mañana", ref: "Torre de Londres", note: "Llegá a la apertura y andá directo a las Joyas de la Corona." },
      { when: "Día 2 · mañana", ref: "Tower Bridge" },
      { when: "Día 2 · mediodía", ref: "Borough Market" },
      { when: "Día 2 · tarde", ref: "Tate Modern" },
      { when: "Día 2 · tarde", ref: "Catedral de San Pablo", note: "Cruzá por el Millennium Bridge." },
      { when: "Día 2 · noche", ref: "Ye Olde Cheshire Cheese" },
      { when: "Día 3 · mañana", ref: "Museo de Historia Natural" },
      { when: "Día 3 · mediodía", ref: "Harrods", note: "Mirá los salones de comida." },
      { when: "Día 3 · tarde", ref: "Hyde Park" },
      { when: "Día 3 · tarde", ref: "Notting Hill" },
      { when: "Día 3 · noche", ref: "The Churchill Arms" }
    ] },
    { id: "lluvia", name: "Día de lluvia", icon: "🌧️", desc: "Todo bajo techo.", steps: [
      { when: "Mañana", ref: "Museo Británico" },
      { when: "Mediodía", ref: "Dishoom Covent Garden" },
      { when: "Tarde", ref: "National Gallery" },
      { when: "Tarde", ref: "Fortnum & Mason", note: "Un té de la tarde para secarse." },
      { when: "De noche", ref: "Ronnie Scott's" }
    ] },
    { id: "salir-de-noche", name: "Salir de noche", icon: "🌙", desc: "Atardecer, cena y salida.", steps: [
      { when: "Atardecer", ref: "Trafalgar Square" },
      { when: "De noche", ref: "Rules" },
      { when: "De noche", ref: "Lamb and Flag" },
      { when: "Trasnoche", ref: "Ronnie Scott's" }
    ] },
    { id: "dia-gastronomico", name: "Día gastronómico", icon: "🍽️", desc: "Un día para comer lo más típico.", steps: [
      { when: "Mañana", ref: "Monmouth Coffee" },
      { when: "Mediodía", ref: "Borough Market" },
      { when: "Tarde", ref: "Fortnum & Mason" },
      { when: "De noche", ref: "Dishoom Covent Garden" }
    ] },
    { id: "gratis", name: "Londres gratis", icon: "💸", desc: "Lo mejor sin gastar en entradas.", steps: [
      { when: "Mañana", ref: "Palacio de Buckingham", note: "El cambio de guardia es gratis." },
      { when: "Mañana", ref: "St James's Park" },
      { when: "Mediodía", ref: "Museo Británico" },
      { when: "Tarde", ref: "Tate Modern" },
      { when: "Tarde", ref: "Paseo del South Bank" },
      { when: "Atardecer", ref: "Sky Garden", note: "Reservá el turno gratis con anticipación." }
    ] },
    { id: "chicos", name: "Con chicos", icon: "🧒", desc: "Un día pensado para chicos.", steps: [
      { when: "Mañana", ref: "Museo de Historia Natural" },
      { when: "Mediodía", ref: "Science Museum" },
      { when: "Tarde", ref: "Hyde Park", note: "En los Jardines de Kensington hay una plaza de juegos con un barco pirata." },
      { when: "Tarde", ref: "Hamleys" }
    ] }
  ],

  /* ───────────── TRANSPORTE ───────────── */
  subte: [
    { line: "Bakerloo", color: "#b36305", route: "Harrow & Wealdstone – Elephant & Castle", useful: "Baker Street, Oxford Circus, Piccadilly Circus, Charing Cross (Trafalgar Square), Embankment y Waterloo" },
    { line: "Central", color: "#e32017", route: "West Ruislip y Ealing Broadway – Epping", useful: "Notting Hill Gate, Marble Arch, Oxford Circus, Holborn (Museo Británico), St Paul's, Bank, Liverpool Street y Stratford (Parque Olímpico)" },
    { line: "Circle", color: "#ffd300", route: "Hammersmith – Edgware Road, dando la vuelta al centro", useful: "Paddington, Baker Street, King's Cross, Liverpool Street, Tower Hill, Westminster y South Kensington (museos)" },
    { line: "District", color: "#00782a", route: "Richmond, Ealing y Wimbledon – Upminster", useful: "Kew Gardens, Richmond, Wimbledon, Fulham Broadway (Chelsea), South Kensington, Westminster, Embankment y Tower Hill" },
    { line: "Hammersmith & City", color: "#f3a9bb", route: "Hammersmith – Barking", useful: "Paddington, Baker Street, King's Cross, Liverpool Street y Whitechapel" },
    { line: "Jubilee", color: "#a0a5a9", route: "Stanmore – Stratford", useful: "Baker Street, Bond Street, Westminster, Waterloo, London Bridge, Canary Wharf, North Greenwich (The O2) y Wembley Park" },
    { line: "Metropolitan", color: "#9b0056", route: "Aldgate – Amersham, Chesham, Watford y Uxbridge", useful: "Liverpool Street, King's Cross, Baker Street y Wembley Park, con pocas paradas" },
    { line: "Northern", color: "#000000", route: "Edgware y High Barnet – Morden y Battersea", useful: "Camden Town, Hampstead, King's Cross, Euston, Leicester Square, Charing Cross, Bank, London Bridge y Waterloo" },
    { line: "Piccadilly", color: "#003688", route: "Heathrow y Uxbridge – Cockfosters", useful: "El aeropuerto de Heathrow, South Kensington, Knightsbridge (Harrods), Piccadilly Circus, Leicester Square, Covent Garden, Holborn y King's Cross" },
    { line: "Victoria", color: "#0098d4", route: "Brixton – Walthamstow Central", useful: "Victoria, Green Park (Buckingham), Oxford Circus, Euston y King's Cross: la más rápida para cruzar el centro" },
    { line: "Waterloo & City", color: "#95cdba", route: "Waterloo – Bank", useful: "Solo dos estaciones: une Waterloo con la City" },
    { line: "Elizabeth", color: "#6950a1", route: "Reading y Heathrow – Shenfield y Abbey Wood", useful: "Heathrow, Paddington, Bond Street, Tottenham Court Road, Farringdon, Liverpool Street y Canary Wharf: moderna y rápida" },
    { line: "DLR", color: "#00a4a7", route: "Bank y Tower Gateway – Lewisham, Beckton y Stratford", useful: "Canary Wharf, Cutty Sark (Greenwich) y el aeropuerto London City. Trenes sin conductor: sentate adelante" }
  ],
  transport: [
    /* Revisado el 25/11/2026. La web de TfL pide una verificación anti-robots y no se pudo leer en forma automática:
       confirmar estos datos a mano en tfl.gov.uk (docs/fuentes-londres.md). */
    { icon: "💳", title: "Cómo pagar: lo primero", items: [
      { t: "Con la tarjeta del banco o el celular", d: "En el metro, los colectivos, la Elizabeth line, el DLR, los trenes de la ciudad y los barcos de línea se paga apoyando la tarjeta del banco sin contacto, o el celular, en el lector amarillo. Sale lo mismo que con la Oyster." },
      { t: "Al entrar y al salir", d: "En el metro y los trenes, apoyá la tarjeta al entrar y otra vez al salir: si no, te cobran el viaje más caro. En el colectivo, solo al subir." },
      { t: "Tope por día y por semana", d: "Lo que pagás en un día tiene un tope: pasado cierto gasto, el resto de los viajes del día es gratis. Con la tarjeta del banco hay también un tope semanal, de lunes a domingo." },
      { t: "Una tarjeta por persona", d: "Cada uno paga con su propia tarjeta o celular. Y usá siempre la misma: si cambiás entre el celular y la tarjeta, los viajes no se suman para el tope." },
      { t: "Cuidado con el choque de tarjetas", d: "Sacá de la billetera la tarjeta que vas a usar antes de apoyarla: si el lector detecta dos, puede cobrarle a la que no querías." },
      { t: "Oyster", d: "La tarjeta recargable de Londres, para quien no tiene una tarjeta sin contacto. Se compra en las máquinas de las estaciones y se le carga saldo." },
      { t: "Chicos", d: "Los menores de 11 años viajan gratis en el metro y los colectivos si van con un adulto que paga." },
      { t: "Última revisión", d: "25 de noviembre de 2026. Si algo no coincide, valen los carteles del transporte y la web oficial, tfl.gov.uk." }
    ] },
    { icon: "🚇", title: "Metro de Londres", items: [
      { t: "El Tube", d: "El metro más antiguo del mundo, con 11 líneas de colores, más la Elizabeth line, el DLR y el Overground, que se usan igual." },
      { t: "Zonas", d: "La ciudad está dividida en zonas, del 1 (el centro) hacia afuera. Casi todo lo turístico está en las zonas 1 y 2; el precio depende de las zonas que cruzás." },
      { t: "Night Tube", d: "Los viernes y los sábados algunas líneas funcionan toda la noche: Central, Jubilee, Northern, Piccadilly y Victoria." },
      { t: "Escaleras mecánicas", d: "Parate a la derecha y dejá libre la izquierda para los que caminan." },
      { t: "Mind the gap", d: "Cuidado con el espacio entre el tren y el andén: en algunas estaciones es grande." }
    ] },
    { icon: "🚌", title: "Colectivos", items: [
      { t: "Rojos y de dos pisos", d: "Recorren toda la ciudad, y muchas líneas también de noche (las que tienen una N adelante)." },
      { t: "Sin efectivo", d: "No se paga con plata: solo con tarjeta sin contacto, celular u Oyster. Se apoya al subir." },
      { t: "Tarifa Hopper", d: "Con la misma tarjeta, durante una hora después del primer colectivo podés tomar otros sin pagar de nuevo." },
      { t: "Parada y timbre", d: "En la parada, hacé seña con la mano para que pare; para bajarte, tocá el timbre." }
    ] },
    { icon: "🚆", title: "Trenes y barcos", items: [
      { t: "Estaciones de larga distancia", d: "King's Cross y St Pancras (al norte y el Eurostar), Paddington (al oeste: Oxford, Bath, Windsor), Waterloo (al sudoeste), Victoria y London Bridge (al sur, a Brighton) y Euston (a Liverpool y Manchester)." },
      { t: "Comprá antes", d: "Los pasajes de tren comprados con anticipación salen mucho más baratos que el mismo día." },
      { t: "Eurostar", d: "El tren bajo el Canal de la Mancha sale de St Pancras, a París y Bruselas. Llegá con tiempo: hay control de pasaportes." },
      { t: "Barcos por el Támesis", d: "Los barcos de línea (Uber Boat by Thames Clippers) van de Westminster a Greenwich, entre otros muelles, y se pagan como el metro." }
    ] },
    { icon: "✈️", title: "Aeropuertos", items: [
      { t: "Heathrow (LHR)", d: "El principal, al oeste. Al centro: la Elizabeth line (rápida y directa a Paddington, Bond Street y la City), la línea Piccadilly del metro (la más barata, pero lenta) o el Heathrow Express (sin paradas hasta Paddington, el más caro)." },
      { t: "Gatwick (LGW)", d: "Al sur. El Gatwick Express va a Victoria; los trenes Thameslink y Southern son más baratos." },
      { t: "Stansted (STN)", d: "Al noreste, para muchas aerolíneas low cost. El Stansted Express va a Liverpool Street." },
      { t: "Luton (LTN)", d: "Al norte. Un trencito lleva a la estación Luton Airport Parkway, y de ahí hay trenes a St Pancras." },
      { t: "London City (LCY)", d: "El más cercano al centro, junto a Canary Wharf, con estación del DLR." }
    ] },
    { icon: "🚕", title: "Taxis y apps", items: [
      { t: "Taxis negros", d: "Los black cabs clásicos: se paran con la mano en la calle y funcionan con reloj. Los choferes conocen cada calle (pasan un examen famoso, The Knowledge). Son caros." },
      { t: "Apps", d: "Uber, Bolt y FREENOW funcionan bien." },
      { t: "Minicabs", d: "Los autos con chofer que no son taxis negros no pueden levantarte en la calle: se piden solo por app o por teléfono. No subas a uno que te ofrezca viaje en la vereda." }
    ] },
    { icon: "🚲", title: "A pie y en bici", items: [
      { t: "Caminar", d: "El centro se recorre muy bien a pie: muchas estaciones están más cerca entre sí de lo que parece en el mapa del metro." },
      { t: "Mirá a la derecha", d: "Los autos van por la izquierda: antes de cruzar, mirá primero a la derecha. En el piso de muchas esquinas dice LOOK RIGHT." },
      { t: "Bicis públicas", d: "Las bicis de alquiler de TfL se sacan con el celular en cientos de estaciones del centro." }
    ] }
  ],

  /* ───────────── SEGURIDAD ───────────── */
  emergencies: [
    { n: "999", t: "Emergencias: policía, ambulancia y bomberos (también funciona el 112)" },
    { n: "111", t: "NHS 111: te dicen a dónde ir si necesitás un médico y no es una emergencia" },
    { n: "101", t: "Policía, para denuncias que no son urgentes" },
    { n: "0808 2000 247", t: "Violencia doméstica (gratis, todo el día)" },
    { n: "116 123", t: "Samaritans: apoyo emocional, gratis, todo el día" }
  ],
  safety: [
    { icon: "👜", title: "Lo más común: carteristas y robo de celulares", tone: "warn", items: [
      "Londres es una ciudad segura para visitar, pero hay carteristas donde se junta gente: Oxford Street, Leicester Square, Covent Garden, Camden y el metro lleno.",
      "Hay robos de celulares desde bicis y motos: no uses el celular en el borde de la vereda y guardalo cuando no lo estés usando.",
      "En pubs y cafés, no cuelgues la mochila del respaldo de la silla ni dejes el celular sobre la mesa."
    ] },
    { icon: "🗺️", title: "Zonas para ir con atención", tone: "warn", items: [
      "Leicester Square, Piccadilly Circus y el Soho, de madrugada, cuando hay mucha gente tomando.",
      "Camden y Shoreditch, tarde a la noche.",
      "Calles vacías y estaciones con poca gente, muy tarde."
    ] },
    { icon: "🎭", title: "Estafas típicas", tone: "warn", items: [
      "En el puente de Westminster hay juegos de \"adiviná dónde está la bolita\": es una estafa, con cómplices que se hacen pasar por ganadores.",
      "Gente con planillas que te pide firmar por una causa y después te pide plata: seguí de largo.",
      "Autos que te ofrecen viaje en la calle sin ser taxis negros: son ilegales y no tienen seguro."
    ] },
    { icon: "🚦", title: "Tránsito por la izquierda", tone: "warn", items: [
      "Antes de cruzar, mirá a la derecha: los autos vienen del lado contrario al que estás acostumbrado.",
      "Cruzá en las esquinas con semáforo y cuidate de las bicis, que van rápido."
    ] },
    { icon: "✅", title: "Buenas prácticas", tone: "ok", items: [
      "Con estas precauciones, la gran mayoría de las visitas transcurre sin problemas.",
      "Si te roban, llamá al 999 si es una emergencia; si no, hacé la denuncia al 101 o en la web de la Policía Metropolitana.",
      "Si te roban el pasaporte, después de la denuncia andá a tu consulado: en Info > Ayuda están en el mapa.",
      "Contratá un seguro de viaje: la atención médica para turistas se paga."
    ] }
  ],

  /* ───────────── INFO PRÁCTICA ───────────── */
  practical: [
    { icon: "💷", title: "Dinero y pagos", items: [
      { t: "Moneda", d: "Libra esterlina (GBP)." },
      { t: "Tarjetas", d: "Se paga con tarjeta sin contacto casi en todos lados, hasta en los puestos de los mercados. Algunos lugares no aceptan efectivo." },
      { t: "Cajeros", d: "Usá los cajeros de los bancos, que suelen ser gratis. Si el cajero o el lector de tarjetas te ofrece cobrarte en tu moneda, elegí libras." },
      { t: "Propina", d: "En los restaurantes con mozos, la cuenta muchas veces ya trae un cargo por servicio (service charge): fijate antes de dejar más. En los pubs no se deja propina." }
    ] },
    { icon: "🕘", title: "Horarios de Londres", items: [
      { t: "Comidas", d: "Se almuerza y se cena temprano, mucho antes que en la Argentina o en España. Muchas cocinas cierran temprano." },
      { t: "Pubs", d: "Muchos pubs cierran más temprano de lo que estás acostumbrado. Antes de cerrar tocan una campana: es la última vuelta (\"last orders\")." },
      { t: "Comercios", d: "Los domingos las tiendas grandes abren menos horas." },
      { t: "Museos", d: "La mayoría de los museos nacionales es gratis y abre todos los días; algunos piden reservar la entrada." }
    ] },
    { icon: "🌦️", title: "Clima y cuándo venir", items: [
      { t: "Primavera", d: "Templado, con los parques en flor." },
      { t: "Verano", d: "Días largos y templados, con algunas olas de calor. Muchas casas y el metro no tienen aire acondicionado." },
      { t: "Otoño", d: "Fresco, con hojas de colores en los parques y más lluvia." },
      { t: "Invierno", d: "Frío y húmedo, pero rara vez nieva. Oscurece muy temprano." },
      { t: "Lluvia", d: "Llueve seguido pero poco: llevá siempre un paraguas chico o una campera impermeable." }
    ] },
    { icon: "🔌", title: "Datos útiles", items: [
      { t: "Electricidad", d: "230 V. Enchufes tipo G, de tres patas rectangulares: casi seguro necesitás adaptador." },
      { t: "Agua", d: "El agua de la canilla es potable." },
      { t: "Internet", d: "El Reino Unido no está en la Unión Europea: aunque tengas un chip europeo, fijate si tu compañía te cobra roaming. Si no, una eSIM o un chip local." },
      { t: "Idioma", d: "Inglés." },
      { t: "Salud", d: "Hay farmacias en todos los barrios (Boots es la cadena más grande). Si necesitás un médico y no es una emergencia, llamá al 111." }
    ] },
    { icon: "🛂", title: "Para entrar al país", items: [
      { t: "ETA", d: "La mayoría de los visitantes que no necesitan visa (de Europa, Estados Unidos y otros países) tiene que sacar antes de viajar una autorización electrónica (ETA). La necesita cada persona, incluidos los chicos y los bebés." },
      { t: "Dónde se saca", d: "En gov.uk o en la app oficial del gobierno británico. Desconfiá de otras webs que cobran más." },
      { t: "Visa", d: "Algunas nacionalidades necesitan visa en vez de ETA: fijate en gov.uk (\"Check if you need a UK visa\") antes de comprar el pasaje." }
    ] },
    { icon: "🫖", title: "Costumbres", items: [
      { t: "Filas", d: "Se hace fila para todo, y colarse está muy mal visto." },
      { t: "En el pub", d: "Se pide y se paga en la barra: no hay mozos. Una \"pint\" es una pinta, algo más de medio litro." },
      { t: "Trato", d: "Se dice mucho \"sorry\", \"please\" y \"thank you\": usalos sin miedo." },
      { t: "Para probar", d: "Fish and chips, el Sunday roast, el desayuno inglés completo, pie and mash, scones con crema y mermelada, un curry y una pinta de cerveza ale." }
    ] }
  ]
};
