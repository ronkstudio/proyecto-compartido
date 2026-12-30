/* Zonas de Sevilla para el mapa (tarjeta #475): puntos de ayuda, canales a distancia y búsquedas "cerca mío".

   POLICÍA, HOSPITALES, ESTACIONES E INFORMACIÓN: ubicaciones de OpenStreetMap del 29/12/2026 (nombres tal como figuran ahí).
   Los consulados y embajadas están en Madrid (lista oficial del Ministerio de Asuntos Exteriores de España) y van como puntos lejanos. */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.sevilla = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales con guardia 24 h", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados y embajadas", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Terminales y aeropuertos", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "ti-municipal", type: "info", name: "Oficina Municipal de Turismo", address: "Zona de la Avenida de Roma", ll: [37.37600, -5.99160], aprox: true,
      note: "Oficina de información para viajeros, con mapas y consejos. Si te robaron o perdiste documentos, te orientan con la denuncia." },
    { id: "ti-esteban", type: "info", name: "Información turística · Calle San Esteban", address: "Calle San Esteban 34", ll: [37.38970, -5.98630],
      note: "Punto de información y venta de entradas en el casco antiguo." },
    { id: "p-centro", type: "policia", name: "Comisaría de Policía Sevilla-Centro", address: "Zona de la Alameda y la Macarena", ll: [37.40022, -5.99415], aprox: true,
      note: "Policía Nacional del distrito centro. Para denunciar un robo o una pérdida. En una urgencia llamá al 112 o al 091." },
    { id: "p-jefatura", type: "policia", name: "Jefatura Superior de Policía", address: "Zona de Los Remedios", ll: [37.37616, -6.00630], aprox: true,
      note: "Jefatura de la Policía Nacional en la ciudad, del lado de Los Remedios." },
    { id: "p-local", type: "policia", name: "Policía Local", address: "Casco antiguo", ll: [37.40159, -5.99450], aprox: true,
      note: "Policía municipal. Para una emergencia llamá al 112." },
    { id: "p-extranjeria", type: "policia", name: "Brigada Provincial de Extranjería y Fronteras", address: "Zona de Triana y Los Remedios", ll: [37.37450, -6.01058], aprox: true,
      note: "Oficina de la Policía Nacional para trámites de extranjeros y documentación." },
    { id: "h-rocio", type: "salud", name: "Hospital Universitario Virgen del Rocío", address: "Zona sur, junto a la ronda", ll: [37.36305, -5.97925], aprox: true,
      note: "Gran hospital público con guardia las 24 horas. Para una ambulancia llamá al 112." },
    { id: "h-macarena", type: "salud", name: "Hospital Universitario Virgen Macarena", address: "Avenida Doctor Fedriani 3", ll: [37.40678, -5.98678],
      note: "Hospital público con guardia las 24 horas, en el barrio de la Macarena." },
    { id: "h-victoria", type: "salud", name: "Hospital Victoria Eugenia", address: "Zona de Nervión y la Macarena", ll: [37.40046, -5.98270], aprox: true,
      note: "Hospital de la Cruz Roja. Preguntá por la guardia antes de ir." },
    { id: "h-quiron", type: "salud", name: "Hospital Quirón Salud Infanta Luisa", address: "Zona de Triana y Los Remedios", ll: [37.38115, -6.00815], aprox: true,
      note: "Hospital privado: sirve con seguro de viaje." },
    { id: "cons-ar", type: "consul", name: "Argentina · Consulado General", address: "Paseo de la Castellana 16, 28046", ll: [40.42841, -3.68908], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-uy", type: "consul", name: "Uruguay · Consulado General", address: "Paseo del Pintor Rosales 32, 28008", ll: [40.4273, -3.71978], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-cl", type: "consul", name: "Chile · Consulado General", address: "Calle de Rafael Calvo 18, 28010", ll: [40.43387, -3.69421], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-br", type: "consul", name: "Brasil · Consulado General", address: "Calle de Goya 5-7, pasaje, 28001", ll: [40.42578, -3.68901], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-mx", type: "consul", name: "México · Embajada y sección consular", address: "Carrera de San Jerónimo 46, 28014", ll: [40.41604, -3.69735], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-co", type: "consul", name: "Colombia · Consulado General", address: "Calle de Lagasca 88, 28001", ll: [40.43001, -3.68468], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-pe", type: "consul", name: "Perú · Consulado General", address: "Paseo del Pintor Rosales 30, 28008", ll: [40.42715, -3.71963], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-py", type: "consul", name: "Paraguay · Embajada y sección consular", address: "Calle del Doctor Fleming 3, 28036", ll: [40.45489, -3.68942], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-bo", type: "consul", name: "Bolivia · Consulado General", address: "Calle del Aviador Lindbergh 3, 28002", ll: [40.44246, -3.6797], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-ec", type: "consul", name: "Ecuador · Consulado General", address: "Calle de Alenza 1, 28003", ll: [40.44257, -3.70085], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-ve", type: "consul", name: "Venezuela · Consulado General", address: "Calle de Apolonio Morales 3, 28036", ll: [40.46347, -3.68414], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-cr", type: "consul", name: "Costa Rica · Consulado General", address: "Calle de Ríos Rosas 54, 28003", ll: [40.44154, -3.6956], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-us", type: "consul", name: "Estados Unidos · Embajada y sección consular", address: "Calle de Serrano 75, 28006", ll: [40.43464, -3.68679], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-it", type: "consul", name: "Italia · Consulado General", address: "Calle de Agustín de Betancourt 3, 28003", ll: [40.44241, -3.69524], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "cons-fr", type: "consul", name: "Francia · Consulado General", address: "Calle del Marqués de la Ensenada 10, 28004", ll: [40.42448, -3.69235], far: true, note: "Está en Madrid: se llega en tren de alta velocidad. Pasaportes, documentos y ayuda a sus ciudadanos. Dirección confirmada en la lista oficial del Ministerio de Asuntos Exteriores de España." },
    { id: "t-santajusta", type: "transporte", name: "Estación de Santa Justa", address: "Zona de Nervión y San Pablo", ll: [37.39209, -5.97521], aprox: true,
      note: "La estación de trenes principal: alta velocidad, trenes regionales y Cercanías. Hay buses al centro." },
    { id: "t-plazaarmas", type: "transporte", name: "Estación de Autobuses Plaza de Armas", address: "Plaza de Armas, junto al río", ll: [37.39123, -6.00395],
      note: "Buses de larga distancia, a pocos minutos a pie del casco antiguo." },
    { id: "t-prado", type: "transporte", name: "Estación de Autobuses Prado de San Sebastián", address: "Prado de San Sebastián", ll: [37.38125, -5.98540],
      note: "Buses a localidades de la provincia y excursiones, junto al tranvía y al metro." },
    { id: "t-svq", type: "transporte", name: "Aeropuerto de Sevilla (SVQ)", address: "A unos diez kilómetros al noreste del centro", ll: [37.41762, -5.89498], far: true,
      note: "El aeropuerto de la ciudad: hay bus al centro y taxis." }
  ],
  /* Canales a distancia y búsquedas rápidas "cerca mío" (abren Google Maps). */
  channels: [
    { icon: "💊", name: "Farmacias", desc: "Las farmacias abiertas, en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=farmacia+Sevilla" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa. La mayoría está en Madrid.", href: "https://www.google.com/maps/search/?api=1&query=consulado+Sevilla" }
  ],
  nearby: [["💊", "Farmacia", "Farmacia"], ["🏧", "Cajero", "Cajero automático"], ["🛒", "Supermercado", "Supermercado"], ["🏪", "Tienda de ultramarinos", "Ultramarinos"], ["🧺", "Lavandería", "Lavandería autoservicio"], ["🧳", "Guardaequipaje", "Consigna equipaje"], ["🍫", "Churrería", "Churrería"], ["👮", "Comisaría", "Comisaría Policía Nacional"]],

  barrios: {
  }
};
