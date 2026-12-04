/* Zonas de Praga para el mapa (tarjeta #312): puntos de ayuda y búsquedas "cerca mío".

   HOSPITALES, POLICÍA, CONSULADOS E INFORMACIÓN: OpenStreetMap (4/12/2026).
   LÍMITES DE BARRIOS Y CAPAS: todavía no están (son opcionales). */
window.CITY_ZONES = window.CITY_ZONES || {};
window.CITY_ZONES.praga = {
  guide: {
  },
  layers: [],

  helpTypes: {
    info: { name: "Información turística", icon: "ℹ️", color: "#1a73c8" },
    policia: { name: "Policía y denuncias", icon: "👮", color: "#364fc7" },
    salud: { name: "Hospitales", icon: "🏥", color: "#e03131" },
    consul: { name: "Consulados", icon: "🛂", color: "#0b7285" },
    transporte: { name: "Aeropuertos y estaciones", icon: "🚉", color: "#5f3dc4" }
  },
  help: [
    { id: "i-staromest", type: "info", name: "Prague City Tourism (Ciudad Vieja)", address: "Staroměstské náměstí 3", ll: [50.08692, 14.42032] },
    { id: "i-rytirska", type: "info", name: "Prague City Tourism (Rytířská)", address: "Rytířská 12", ll: [50.08475, 14.42226] },
    { id: "i-mostecka", type: "info", name: "Información turística (Malá Strana)", address: "Mostecká 4", ll: [50.08735, 14.40651] },
    { id: "p-bartolomejska", type: "policia", name: "Policía checa (Bartolomějská)", address: "Bartolomějská 14", ll: [50.08311, 14.41793],
      note: "Para una urgencia llamá al 158 o al 112." },
    { id: "p-mustek", type: "policia", name: "Policía checa (Můstek)", address: "Jungmannovo náměstí 9", ll: [50.08381, 14.42326] },
    { id: "p-malastrana", type: "policia", name: "Policía checa (Malá Strana)", address: "Vlašská 3", ll: [50.08728, 14.40042] },
    { id: "s-frantisku", type: "salud", name: "Nemocnice Na Františku", address: "Na Františku 8", ll: [50.09240, 14.42120],
      note: "Para una urgencia llamá al 155 o al 112." },
    { id: "s-petrin", type: "salud", name: "Hospital bajo Petřín (San Carlos Borromeo)", address: "Vlašská 36", ll: [50.08689, 14.39558] },
    { id: "s-vinohrady", type: "salud", name: "Fakultní nemocnice Královské Vinohrady", address: "Šrobárova 50", ll: [50.07464, 14.47892] },
    { id: "c-ar", type: "consul", name: "Embajada de Argentina", address: "Panská 6", ll: [50.08459, 14.42680] },
    { id: "c-br", type: "consul", name: "Embajada de Brasil", address: "Panská 5", ll: [50.08467, 14.42714] },
    { id: "c-cl", type: "consul", name: "Embajada de Chile", address: "Praha 1", ll: [50.08025, 14.42979] },
    { id: "c-es", type: "consul", name: "Embajada de España", address: "Badeniho 4", ll: [50.09728, 14.40817] },
    { id: "c-fr", type: "consul", name: "Embajada de Francia", address: "Velkopřevorské náměstí 2", ll: [50.08590, 14.40651] },
    { id: "c-de", type: "consul", name: "Embajada de Alemania", address: "Vlašská 19", ll: [50.08727, 14.39803] },
    { id: "c-us", type: "consul", name: "Embajada de Estados Unidos", address: "Tržiště 15", ll: [50.08731, 14.40119] },
    { id: "c-gb", type: "consul", name: "Embajada del Reino Unido", address: "Thunovská 14", ll: [50.08940, 14.40283] },
    { id: "c-ca", type: "consul", name: "Embajada de Canadá", address: "Ve Struhách 2", ll: [50.10811, 14.40151] },
    { id: "c-jp", type: "consul", name: "Embajada de Japón", address: "Klicperova 12", ll: [50.06959, 14.40193] },
    { id: "c-pe", type: "consul", name: "Embajada del Perú", address: "Muchova 9", ll: [50.09824, 14.40628] },
    { id: "c-mx", type: "consul", name: "Embajada de México", address: "V Jirchářích 10", ll: [50.08010, 14.41686] },
    { id: "c-pt", type: "consul", name: "Embajada de Portugal", address: "Na Zátorce 10", ll: [50.09989, 14.41043] },
    { id: "c-it", type: "consul", name: "Embajada de Italia", address: "Nerudova 20", ll: [50.08860, 14.40042] },
    { id: "c-uy", type: "consul", name: "Consulado de Uruguay", address: "Praha 1", ll: [50.08513, 14.42760],
      note: "Es un consulado honorario." },
    { id: "t-prg", type: "transporte", name: "Aeropuerto Václav Havel (PRG)", address: "Aviatická, Praha 6", ll: [50.10620, 14.26750],
      note: "Se llega al centro con colectivo y metro o en taxi." },
    { id: "t-hlavni", type: "transporte", name: "Estación central (Praha hlavní nádraží)", address: "Wilsonova", ll: [50.08300, 14.43530] },
    { id: "t-florenc", type: "transporte", name: "Terminal de micros de Florenc", address: "Křižíkova", ll: [50.08967, 14.44044] }
  ],
  channels: [
    { icon: "📞", name: "Emergencias: 112", desc: "Número único europeo.", href: "tel:112" },
    { icon: "💊", name: "Farmacias en el mapa", desc: "Busca farmacias cerca tuyo (lékárna).", href: "https://www.google.com/maps/search/?api=1&query=l%C3%A9k%C3%A1rna+Praha" },
    { icon: "🛂", name: "Embajada de Colombia: buscarla", desc: "Busca la embajada que te atiende en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=Embassy+of+Colombia+Prague" },
    { icon: "🛂", name: "Encontrar mi consulado", desc: "Busca consulados y embajadas en el mapa.", href: "https://www.google.com/maps/search/?api=1&query=embassy+Prague" }
  ],
  nearby: [["💊", "Farmacia", "Lékárna"], ["🏧", "Cajero", "Bankomat"], ["🏪", "Almacén", "Potraviny večerka"], ["📰", "Kiosco", "Trafika"], ["🛒", "Supermercado", "Supermarket"], ["🧺", "Lavandería", "Prádelna samoobslužná"], ["🧳", "Guardaequipaje", "Úschovna zavazadel"], ["🍨", "Heladería", "Zmrzlina"]],

  barrios: {
  }
};
