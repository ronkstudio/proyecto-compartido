/* Zonas de Florianópolis para el mapa (tarjeta #415): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITALES Y TERMINALES: ubicaciones de OpenStreetMap (Nominatim) del 22/12/2026. La Delegacia de Proteção ao Turista figura en OpenStreetMap
   en la Rodoviária Rita Maria. Hospitales: Celso Ramos y Universitario (públicos), Infantil Joana de Gusmão (niños) y Hospital Florianópolis (privado).
   CONSULADOS: el de Argentina, de la web de la Cancillería argentina (cancilleria.gob.ar, 22/12/2026); su ubicación en el mapa es aproximada.
   Los demás consulados de la región están en Río de Janeiro (direcciones de la lista oficial de Riotur, 18/11/2026) y van como "lejos".
   Pendiente: puntos de información turística (sin fuente leída todavía), Uruguay (dos direcciones distintas en las fuentes). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.florianopolis = {
  guide: {
  },
  layers: [],

  helpTypes: {
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con guardia 24 h", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuerto y terminales", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-cat", type: "info", name: "CAT Florianópolis (Mercado Público)", address: "Box 79, Mercado Público, Rua Deodoro, Centro", ll: [-27.59733, -48.55306],
      note: "El centro de atención al turista de la ciudad, dentro del Mercado Público." },
    { id: "p-dpt", type: "policia", name: "Delegacia de Proteção ao Turista", address: "Avenida Paulo Fontes 1101, Centro", ll: [-27.59709, -48.55924],
      note: "La comisaría para turistas, en la terminal de micros Rita Maria. Para denunciar un robo o una pérdida." },
    { id: "p-1dp", type: "policia", name: "1ª Delegacia de Polícia · Centro", address: "Avenida Prefeito Osmar Cunha 263, Centro", ll: [-27.59322, -48.55146],
      note: "Comisaría de la Policía Civil del Centro." },
    { id: "p-5dp", type: "policia", name: "5ª Delegacia de Polícia · Trindade", address: "Rua Lauro Linhares 208, Trindade", ll: [-27.58158, -48.52681],
      note: "Comisaría de la Policía Civil de Trindade, cerca de la universidad." },
    { id: "p-7dp", type: "policia", name: "7ª Delegacia de Polícia · Canasvieiras", address: "Rodovia Tertuliano Brito Xavier 209, Canasvieiras", ll: [-27.43490, -48.45882], far: true,
      note: "Comisaría de la Policía Civil para las playas del norte." },
    { id: "h-celso-ramos", type: "salud", name: "Hospital Governador Celso Ramos", address: "Rua Irmã Benwarda 297, Centro", ll: [-27.58839, -48.55072],
      note: "Hospital público con emergencias, en el Centro." },
    { id: "h-hu", type: "salud", name: "Hospital Universitário (UFSC)", address: "Rua Professora Maria Flora Pausewang, Trindade", ll: [-27.59738, -48.51806],
      note: "Hospital público universitario, en Trindade." },
    { id: "h-joana", type: "salud", name: "Hospital Infantil Joana de Gusmão", address: "Rua Rui Barbosa 152, Agronômica", ll: [-27.57689, -48.53529],
      note: "Hospital público para niños y adolescentes." },
    { id: "h-florianopolis", type: "salud", name: "Hospital Florianópolis", address: "Rua Santa Rita de Cássia 1665, Estreito", ll: [-27.58939, -48.58699], far: true,
      note: "Hospital privado, en el continente. Pedí el seguro de viaje antes de que te atiendan." },
    { id: "cons-ar", type: "consul", name: "Argentina · Consulado en Florianópolis", address: "Rodovia José Carlos Daux (SC-401) 5500, Square Corporate, Torre Campeche A, sala 218", ll: [-27.5410, -48.4930], aprox: true,
      note: "Pasaportes, trámites y ayuda si te roban los documentos. Teléfono +55 48 3024-3035. Dirección de la web de la Cancillería argentina." },
    { id: "cons-bo", type: "consul", name: "Bolivia · Consulado General en Río", address: "Avenida Rui Barbosa 664, sala 101, Flamengo", ll: [-22.94187, -43.17377], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Teléfono +55 21 2551-1796. Dirección de la lista oficial de Riotur." },
    { id: "cons-co", type: "consul", name: "Colombia · Consulado General en Río", address: "Praia de Botafogo 228, Botafogo", ll: [-22.94244, -43.18143], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. En el mismo edificio que el consulado argentino. Dirección de la lista oficial de Riotur." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado General en Río", address: "Praia do Flamengo 244, oficina 701, Flamengo", ll: [-22.93380, -43.17450], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Dirección de la lista oficial de Riotur." },
    { id: "cons-es", type: "consul", name: "España · Consulado General en Río", address: "Rua Lauro Müller 116, Botafogo", ll: [-22.95725, -43.17625], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. En la Torre del Rio Sul. Dirección de la lista oficial de Riotur." },
    { id: "cons-fr", type: "consul", name: "Francia · Consulado General en Río", address: "Avenida Presidente Antônio Carlos 58, Centro", ll: [-22.91013, -43.17155], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Dirección de la lista oficial de Riotur." },
    { id: "cons-it", type: "consul", name: "Italia · Consulado General en Río", address: "Avenida Presidente Antônio Carlos 40, Centro", ll: [-22.91049, -43.17147], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Dirección de la lista oficial de Riotur." },
    { id: "cons-mx", type: "consul", name: "México · Consulado General en Río", address: "Avenida Atlântica 1130, piso 7, Copacabana", ll: [-22.96483, -43.17419], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Dirección de la lista oficial de Riotur." },
    { id: "cons-py", type: "consul", name: "Paraguay · Consulado General en Río", address: "Rua Barão do Flamengo 22, sala 102, Flamengo", ll: [-22.93298, -43.17543], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Teléfono +55 21 2553-2294. Dirección de la lista oficial de Riotur." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General en Río", address: "Avenida Rui Barbosa 214, piso 2, Flamengo", ll: [-22.93900, -43.17160], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Teléfono +55 21 2551-4496. Dirección de la lista oficial de Riotur." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Consulado General en Río", address: "Avenida Atlântica 1130, piso 6, Copacabana", ll: [-22.96474, -43.17396], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. En el mismo edificio que el consulado de México. Dirección de la lista oficial de Riotur." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Consulado General en Río", address: "Avenida Presidente Wilson 147, Centro", ll: [-22.91136, -43.17405], far: true,
      note: "Está en Río de Janeiro, a más de 1.000 km. Atención a ciudadanos con turno. Dirección de la web oficial de la embajada." },
    { id: "t-fln", type: "transporte", name: "Aeropuerto Hercílio Luz (FLN)", address: "Avenida Deputado Diomício Freitas, Carianos", ll: [-27.67006, -48.54499], far: true,
      note: "El aeropuerto, en el sur de la isla, a unos 12 km del Centro." },
    { id: "t-rita-maria", type: "transporte", name: "Terminal de micros Rita Maria", address: "Avenida Paulo Fontes 1101, Centro", ll: [-27.59717, -48.55803],
      note: "La terminal de micros de larga distancia. Llegá y salí en app o en taxi." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa. Muchas abren las 24 horas.", href: "https://www.google.com/maps/search/?api=1&query=farm%C3%A1cia+Florian%C3%B3polis" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Florian%C3%B3polis" }
  ],
  nearby: [["💊", "Farmacia", "Farmácia"], ["🏧", "Cajero", "Caixa eletrônico"], ["🛒", "Supermercado", "Supermercado"], ["🧺", "Lavandería", "Lavanderia"], ["🧳", "Guardaequipaje", "Guarda-volumes"], ["🍹", "Kiosco de playa", "Quiosque"], ["☕", "Café", "Café"], ["👮", "Comisaría", "Delegacia"]],

  barrios: {
  }
};
