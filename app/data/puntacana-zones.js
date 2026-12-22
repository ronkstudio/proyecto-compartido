/* Zonas de Punta Cana para el mapa (tarjeta #426): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, CLÍNICAS Y CONSULADOS: ubicaciones de OpenStreetMap del 22/12/2026 y de Wikivoyage (Punta Cana, clínicas y farmacias).
   En Punta Cana casi no hay consulados: la mayoría está en Santo Domingo, a unas tres horas en auto, y va como "lejos".
   Argentina: dirección de la web de la Cancillería argentina (22/12/2026); su ubicación en el mapa es aproximada.
   Pendiente: puntos de información turística (sin fuente leída todavía). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.puntacana = {
  guide: {
  },
  layers: [],

  helpTypes: {
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Clínicas con guardia", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados y embajadas", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuerto y terminales", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-villa-polonia", type: "info", name: "Villa Polonia Tours (información y excursiones)", address: "Cortecito, Bávaro", ll: [18.68745, -68.42091],
      note: "Oficina de información y excursiones en la zona de Cortecito." },
    { id: "p-politur", type: "policia", name: "Politur · Policía Turística", address: "Zona de Friusa, Bávaro", ll: [18.68288, -68.45205],
      note: "La policía para turistas. Para denunciar un robo o una pérdida. Teléfono 809-222-2026." },
    { id: "p-veron", type: "policia", name: "Destacamento Policía Verón", address: "Verón, cerca del aeropuerto", ll: [18.60002, -68.41951], far: true,
      note: "Destacamento policial de Verón, en la zona del aeropuerto." },
    { id: "h-cmpc", type: "salud", name: "Centro Médico Punta Cana", address: "Avenida España, Friusa", ll: [18.68648, -68.44863],
      note: "Clínica privada con personal que habla varios idiomas y farmacia propia, cerca de Plaza Bávaro." },
    { id: "h-imc", type: "salud", name: "International Medical Center", address: "Plaza Brisas de Bávaro", ll: [18.68875, -68.44394],
      note: "Clínica privada en Bávaro. Pedí el seguro de viaje antes de que te atiendan." },
    { id: "h-imc2", type: "salud", name: "International Medical Center · Avenida Alemania", address: "Avenida Alemania, Bávaro", ll: [18.68952, -68.42150],
      note: "Otra sede de la clínica, en la zona de Cortecito." },
    { id: "h-hospiten", type: "salud", name: "Hospiten Bávaro", address: "Cerca del aeropuerto", ll: [18.59848, -68.41417], far: true,
      note: "Clínica con guardia las 24 horas y personal que habla varios idiomas." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Agencia consular en Bávaro", address: "Bávaro", ll: [18.67085, -68.41713],
      note: "Agencia consular de Estados Unidos para sus ciudadanos, en Bávaro." },
    { id: "cons-ar", type: "consul", name: "Argentina · Embajada en Santo Domingo", address: "Avenida Máximo Gómez 10, Gazcue, Santo Domingo", ll: [18.4695, -69.9010], far: true, aprox: true,
      note: "Está en Santo Domingo, a unas tres horas en auto. Teléfono 809-682-0976. Dirección de la web de la Cancillería argentina." },
    { id: "cons-br", type: "consul", name: "Brasil · Embajada en Santo Domingo", address: "Santo Domingo", ll: [18.45082, -69.95267], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-mx", type: "consul", name: "México · Embajada en Santo Domingo", address: "Calle Eduardo Jenner, Santo Domingo", ll: [18.46621, -69.92231], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Embajada en Santo Domingo", address: "Avenida Gustavo Mejía Ricart, Santo Domingo", ll: [18.47505, -69.92845], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-py", type: "consul", name: "Paraguay · Embajada en Santo Domingo", address: "Avenida Pedro Henríquez Ureña, Santo Domingo", ll: [18.46638, -69.92359], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-ve", type: "consul", name: "Venezuela · Embajada en Santo Domingo", address: "Calle Ramón del Orbe, Santo Domingo", ll: [18.44332, -69.95804], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-fr", type: "consul", name: "Francia · Embajada en Santo Domingo", address: "Calle Filomena Gómez de Cova, Santo Domingo", ll: [18.47605, -69.93444], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-it", type: "consul", name: "Italia · Embajada en Santo Domingo", address: "Avenida José Núñez de Cáceres, Santo Domingo", ll: [18.45077, -69.95184], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-de", type: "consul", name: "Alemania · Embajada en Santo Domingo", address: "Avenida José Núñez de Cáceres, Santo Domingo", ll: [18.45074, -69.95189], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-uk", type: "consul", name: "Reino Unido · Embajada en Santo Domingo", address: "Avenida Winston Churchill, Santo Domingo", ll: [18.46977, -69.93946], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-ca", type: "consul", name: "Canadá · Embajada en Santo Domingo", address: "Avenida Winston Churchill, Santo Domingo", ll: [18.46962, -69.93941], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-jp", type: "consul", name: "Japón · Embajada en Santo Domingo", address: "Avenida Winston Churchill, Santo Domingo", ll: [18.46985, -69.93945], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-cn", type: "consul", name: "China · Embajada en Santo Domingo", address: "Calle Freddy Prestol Castillo, Santo Domingo", ll: [18.47157, -69.94004], far: true,
      note: "Está en Santo Domingo, a unas tres horas en auto." },
    { id: "cons-co", type: "consul", name: "Colombia · Consulado en Santo Domingo", address: "Santo Domingo", ll: [18.4715, -69.8868], far: true, aprox: true,
      note: "Trámites y ayuda consular." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado en Santo Domingo", address: "Santo Domingo", ll: [18.4715, -69.8868], far: true, aprox: true,
      note: "Trámites y ayuda consular." },
    { id: "cons-es", type: "consul", name: "España · Consulado en Santo Domingo", address: "Santo Domingo", ll: [18.4715, -69.8868], far: true, aprox: true,
      note: "Trámites y ayuda consular." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado en Santo Domingo", address: "Santo Domingo", ll: [18.4715, -69.8868], far: true, aprox: true,
      note: "Trámites y ayuda consular." },
    { id: "t-puj", type: "transporte", name: "Aeropuerto Internacional de Punta Cana (PUJ)", address: "Carretera Aeropuerto, Punta Cana", ll: [18.57058, -68.36645], far: true,
      note: "El aeropuerto, de techo de paja y diseño abierto. Los traslados de hotel y los taxis salen a la derecha de la aduana." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa. Algunas llevan pedidos a los hoteles.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+B%C3%A1varo+Punta+Cana" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Punta+Cana" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Colmado", "Colmado"], ["🧺", "Lavandería", "Lavandería"], ["🧳", "Guardaequipaje", "Guardaequipaje"], ["☕", "Café", "Café"], ["👮", "Policía", "Politur"]],

  barrios: {
  }
};
