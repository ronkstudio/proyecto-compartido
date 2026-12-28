/* Datos complementarios de Lima (tarjeta #318): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario, fotos y estaciones.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.lima = {
  tz: "America/Lima",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos y arte" },
    { id: "huacas", icon: "🏺", name: "Entre huacas", desc: "2 sitios arqueológicos", n: 2, sub: "Sitios arqueológicos" },
    { id: "mercados", icon: "🧺", name: "De mercado en mercado", desc: "2 mercados", n: 2, sub: "Mercados y ferias" },
    { id: "cebiche", icon: "🐟", name: "Paladar de mar", desc: "2 cebicherías", n: 2, sub: "Cebicherías y pescados" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🇵🇪", name: "Limeño honorario", desc: "20 lugares visitados", n: 20 }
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
      "Mirar cuántos días te dieron al entrar",
      "Tomar el taxi o traslado en un mostrador dentro del aeropuerto",
      "Conseguir monedas y billetes chicos"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏛️", filter: { q: "imperdible" }, cover: "plaza-mayor-de-lima" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos y arte" }, cover: "museo-larco" },
    { name: "Huacas y arqueología", icon: "🏺", filter: { cat: "ver", sub: "Sitios arqueológicos" }, cover: "huaca-pucllana" },
    { name: "Miradores sobre el mar", icon: "🌅", filter: { cat: "ver", sub: "Miradores" }, cover: "malecon-de-miraflores" },
    { name: "Cebiche y pescados", icon: "🐟", filter: { cat: "comer", sub: "Cebicherías y pescados" }, cover: "punto-azul" },
    { name: "Mercados", icon: "🧺", filter: { cat: "compras", sub: "Mercados y ferias" }, cover: "mercado-central-de-lima" },
    { name: "Lima gratis", icon: "💸", filter: { prices: [0] }, cover: "parque-del-amor" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "circuito-magico-del-agua" },
    { name: "Excursiones", icon: "⛰️", filter: { cat: "escapadas" }, cover: "pachacamac" }
  ],

  zones: [
    { name: "Centro Histórico", barrios: ["Centro Histórico"] },
    { name: "Miraflores", barrios: ["Miraflores"] },
    { name: "Barranco", barrios: ["Barranco"] },
    { name: "San Isidro", barrios: ["San Isidro"] },
    { name: "Pueblo Libre y Callao", barrios: ["Pueblo Libre y Jesús María", "Callao"] },
    { name: "San Borja y Surco", barrios: ["San Borja y Surco"] },
    { name: "Fuera de Lima", barrios: ["Fuera de Lima"] }
  ],
  zonasDosDias: [["Centro, Pueblo Libre y Callao", [0, 4]], ["Miraflores, Barranco y San Isidro", [1, 2, 3]]],
  zonaChicos: 4,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café", lonche: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", futbol: "fútbol", ceviche: "cebiche", cebicheria: "cebiche",
    chino: "chifa", japones: "nikkei", huaca: "arqueológicos", ruinas: "arqueológicos",
    shopping: "compras", souvenirs: "recuerdos", mall: "centro comercial", malls: "centro comercial",
    kiosco: "bodega", almacen: "bodega", super: "supermercado", museo: "museo", museos: "museo"
  },

  /* Calendario: fechas en docs/fuentes-lima.md. */
  events: [
    { m: [1], when: "18 de enero", icon: "🎉", name: "Aniversario de Lima", desc: "La ciudad celebra su fundación con actividades en el centro." },
    { m: [3, 4], when: "Semana Santa", icon: "⛪", name: "Semana Santa", desc: "Procesiones y visitas a las iglesias del centro histórico." },
    { m: [7], when: "Fines de julio", icon: "📚", name: "Feria Internacional del Libro", desc: "La gran feria de libros, con charlas y presentaciones." },
    { m: [7], when: "28 y 29 de julio", icon: "🇵🇪", name: "Fiestas Patrias", desc: "Se celebra la independencia, con desfile militar. Los viajes se llenan." },
    { m: [8], when: "Primera quincena de agosto", icon: "🎬", name: "Festival de Cine de Lima", desc: "Muestra de cine latinoamericano en varias salas." },
    { m: [8], when: "Fines de agosto", icon: "🌹", name: "Santa Rosa de Lima", desc: "Muchos fieles visitan su santuario en el centro." },
    { m: [10], when: "Octubre", icon: "🕯️", name: "Señor de los Milagros", desc: "Procesiones multitudinarias, con fieles vestidos de morado. Hay calles cortadas." },
    { m: [10], when: "31 de octubre", icon: "🎶", name: "Día de la Canción Criolla", desc: "Música criolla y afroperuana en peñas y plazas." }
  ],

  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 106 pide una ambulancia y el 105 llama a la policía." },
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
    "convento-de-santo-domingo": "7/7d/Convento_Santo_Domingo_-_Lima.jpg",
    "parque-del-amor": "b/bb/2017_Lima_-_Parque_del_amor.jpg",
    "parque-kennedy": "1/15/Lima_CentralPark_7_June.JPG",
    "submarino-abtao": "9/9b/Submarinoabtao_callao.jpg",
    "cafe-del-museo-larco": "c/c7/Lima_museo_larco.jpg",
    "chosica": "d/d5/Plaza_de_Chosica,_Perú.jpg",
    "hipodromo-de-monterrico": "f/f7/Jockey_Club_del_Perú_-_Santiago_de_Surco,_Lima,_Peru_002.jpg",
    "bosque-el-olivar-para-correr": "8/8a/Los_Olivos.jpg",
    "basilica-de-la-merced": "7/70/Basilica_de_Nuestra_Señora_de_la_Merced._Lima,_Perú.jpg",
    "iglesia-de-san-pedro": "0/01/Basílica_de_San_Pedro.JPG",
    "plaza-de-barranco": "6/6b/Plaza_en_barranco_.jpg",
    "museo-del-banco-central-de-reserva": "5/5f/FOTO_19_Museo_Del_Banco_Central_De_Reserva_Del_Perú.jpg",
    "bares-del-jw-marriott": "2/20/Hotel_JW_Marriott_Miraflores,_Lima.jpg",
    "caminata-por-el-centro-historico": "5/51/Grupo_de_Turistas_extranjeros_reunidos_en_la_Plaza_Mayor_de_Armas,_en_el_centro_histórico_del_Perú.jpg",
    "catacumbas-de-san-francisco": "6/6a/20250628_104404_Museo_del_Convento_de_San_Francisco_y_Catacumbas_-_Iglesia.jpg",
    "isla-san-lorenzo-e-islas-palomino": "b/b7/Lima_Peru_-_Islas_Palominas_-_7989493279.jpg",
    "mirabus": "4/47/Mirabus_F4R-890_(41640346300).jpg",
    "hotel-la-hacienda": "a/aa/Casino_La_Hacienda.jpg",
    "westin-lima-hotel": "8/86/Hotel_Westin_Lima_San_Isidro.jpg",
    "circuito-magico-del-agua": "d/db/El_Circuito_Mágico_del_Agua_octubre_2019.jpg",
    "plaza-mayor-de-lima": "d/da/Plaza_de_Armas,_Lima,_Peru.jpg",
    "catedral-de-lima": "6/64/Fachada_principal_de_la_Catedral_de_Lima.jpg",
    "convento-de-san-francisco": "1/14/Iglesia_de_San_Francisco,_Lima,_Perú,_2015-07-28,_DD_70.jpg",
    "santuario-de-santa-rosa-de-lima": "6/6c/Iglesia_Santa_Rosa,_Lima,_Perú,_2015-07-28,_DD_08.JPG",
    "convento-de-los-descalzos": "c/c5/Convento_de_los_Descalzos_-_panoramio.jpg",
    "plaza-san-martin": "0/06/Plaza_San_Martín,_Lima_Peru.jpg",
    "parque-de-la-reserva": "f/f5/Parque_Reserva_DSCF2656.jpg",
    "parque-de-la-exposicion": "7/78/Pabellonbizantino.jpg",
    "palacio-de-gobierno-del-peru": "c/cd/Palacio_de_Gobierno_del_Perú_2017.jpg",
    "casa-de-aliaga": "d/dd/Casa_de_Aliaga,_Lima,_Perú,_2015-07-28,_DD_44.JPG",
    "fortaleza-del-real-felipe": "d/d5/Realfelipe.JPG",
    "barrio-chino-de-lima": "b/bb/Chinatown_Lima_Peru.jpg",
    "cerro-san-cristobal-de-lima": "8/8d/Cerro_San_Cristobal_en_el_Valle_del_Río_Rimac.jpg",
    "faro-de-la-marina": "c/c7/Faro_La_Marina,_Miraflores_(6905145089).jpg",
    "puente-de-los-suspiros": "4/4d/Barranco_PuenteDeLosSuspiros.jpg",
    "iglesia-la-ermita-de-barranco": "1/1d/Ermita_de_Barranco.JPG",
    "huaca-huallamarca": "8/83/Huallamarca_Archaeological_site_-_pyramid.jpg",
    "huaca-san-borja": "f/f2/Huaca_San_Borja_Archaeological_site_-_overview.jpg",
    "puruchuco": "4/48/Puruchuco_Archaeological_site_-_overview.jpg",
    "museo-larco": "c/c7/Lima_museo_larco.jpg",
    "museo-de-arte-de-lima": "4/47/Inauguración_Fachada_MALI_HM_7198_F.jpg",
    "museo-de-arte-contemporaneo-de-lima": "0/00/Barranco_06.jpg",
    "museo-pedro-de-osma": "2/2d/Barranco_Museo_Pedro_de_Osma.jpg",
    "mate-museo-mario-testino": "3/38/MATE_-_Museo_Mario_Testino.jpg",
    "museo-nacional-de-arqueologia-antropologia-e-historia": "9/9b/Plaza_Bolivar._Pueblo_Libre,_Lima,_Perú_01.jpg",
    "museo-de-oro-del-peru": "7/72/MuseoOroPerou_08.jpg",
    "lugar-de-la-memoria": "c/c8/Museo_de_la_Memoria_(Perú).jpg",
    "casa-museo-ricardo-palma": "3/3d/Casa_Museo_Ricardo_Palma_(1).jpg",
    "museo-amano": "e/e6/Visita_al_Museo_Amano,_textiles_del_antiguo_Perú,_Miraflores,_Lima_09.jpg",
    "museo-naval-del-peru": "f/f0/MUSEO_NAVAL_DEL_PERÚ_-_53170016842.jpg",
    "parque-de-las-leyendas": "5/59/Parque_de_las_leyendas_entrada.jpg",
    "bosque-el-olivar": "8/8a/Los_Olivos.jpg",
    "pantanos-de-villa": "7/7b/2014_view_of_Laguna_Principal,_Refugio_de_Vida_Silvestre_los_Pantanos_de_Villa.jpg",
    "huacachina": "b/b3/Huacachina_-_Ica,_Peru.jpg",
    "ancon": "3/39/Ancon,_Peru_002_-_Lima,_Peru.jpg",
    "la-rosa-nautica": "6/69/2017_Lima_-_La_Rosa_Náutica.jpg",
    "central": "3/39/Central_Restaurante_-_Lima,_Peru.JPG",
    "antigua-taberna-queirolo": "3/34/Antigua_Taberna_Queirolo_(2).jpg",
    "bar-del-gran-hotel-bolivar": "3/3d/2010-0109-Lima-HotelBolivar.jpg",
    "bajada-de-banos": "b/b7/Bajada_de_los_Baños,_Barranco.jpg",
    "calle-de-las-pizzas": "2/25/SanRamonLima.jpg",
    "mirador-nocturno-de-larcomar": "f/f0/Larcomar-lima.jpg",
    "lancha-desde-la-punta": "7/70/Callao,_malecon_-_panoramio.jpg",
    "la-punta": "7/70/Callao,_malecon_-_panoramio.jpg",
    "lunahuana": "c/c9/Lunahuana_Principal_Church.jpg",
    "marcahuasi": "5/5a/Marcahuasi_1.jpg",
    "hotel-espana": "6/63/Hotel_España_en_Lima_05.jpg",
    "gran-hotel-bolivar": "3/3d/2010-0109-Lima-HotelBolivar.jpg",
    "sheraton-lima-historic-center": "7/75/SheratonLima.jpg",
    "country-club-lima-hotel": "3/36/Country_Club_Lima_Hotel.jpg",
    "jw-marriott-hotel-lima": "f/f4/Lima_Peru_Modern_Highrise_Skyscraper.jpg",
    "mercado-central-de-lima": "9/94/Mercado_Central_de_Lima_22.jpg",
    "mercado-n-2-de-surquillo": "2/20/Surquillo1_(10).jpg",
    "larcomar": "f/f0/Larcomar-lima.jpg",
    "jockey-plaza": "c/c0/Lima_Peru_Modern_Shopping.jpg",
    "real-plaza-centro-civico": "2/23/Centro_civico_Lima.jpg",
    "estadio-nacional-del-peru": "9/9f/Vista_aérea_del_estadio_nacional_del_Perú_(2021).jpg",
    "estadio-monumental": "c/c4/Estadio_Monumental_2021.jpg",
    "estadio-alejandro-villanueva": "5/57/Vista_aérea_del_Estadio_Alejandro_Villanueva_2023.jpg",
    "estadio-alberto-gallardo": "2/29/Extremosanmartín.jpg",
    "lima-golf-club": "a/aa/Lima_Golf_Club,_San_Isidro_District.jpg",
    "parque-maria-reiche": "7/75/Costa_Verde_Viewpoint.jpg",
    "gran-teatro-nacional": "5/56/Museo_de_la_Nación_y_Teatro_Nacional.jpg",
    "teatro-marsano": "b/b4/Cine_Marsano_-_Circuito_Miraflores_-_ED_-_2.jpg",
    "cine-larcomar": "f/f0/Larcomar-lima.jpg",
    "bar-cordano": "6/6f/Bar_Restaurant_Cordano.jpg",
    "iquitos-y-la-amazonia-en-avion": "e/e7/Iquitos_en_la_noche.JPG",
    "huaca-pucllana": "d/de/Huaca_Pucllana_Miraflores.jpg",
    "pachacamac": "a/af/Pachacamac_-_51163366566.jpg",
    "caral": "4/4a/Mayor_Pyramid_and_circular_enclosure._Caral,_Peru.jpg",
    "paracas-e-islas-ballestas": "0/0e/Islas_Ballestas_-_panoramio_(3).jpg",
    "lineas-de-nazca": "f/f7/Líneas_de_Nazca,_Nazca,_Perú,_2015-07-29,_DD_49.JPG",
    "cusco-y-machu-picchu-en-avion": "b/bb/Machu_Picchu,_2023_(012).jpg",
    "punta-hermosa": "8/80/El_Silencio_Lima_Peru_5.jpg"
  },

  stations: {
    "Metro Línea 1": [["Angamos", -12.11042, -77.00036], ["Arriola", -12.07472, -77.01110], ["Atocongo", -12.15088, -76.97939], ["Ayacucho", -12.13491, -76.99680], ["Bayóvar", -11.95956, -76.98741], ["Cabitos", -12.12727, -77.00042], ["Caja de Agua", -12.02764, -77.01115], ["El Ángel", -12.04606, -77.00975], ["Gamarra", -12.06532, -77.01236], ["Jorge Chávez", -12.14261, -76.99097], ["La Cultura", -12.08680, -77.00376], ["Los Jardines", -12.00687, -77.00540], ["Los Postes", -11.99613, -77.00996], ["María Auxiliadora", -12.16120, -76.95623], ["Miguel Grau", -12.05415, -77.01274], ["Parque Industrial", -12.19638, -76.93985], ["Pirámide del Sol", -12.01819, -77.00282], ["Presbítero Maestro", -12.04171, -77.01167], ["Pumacahua", -12.18151, -76.94700], ["San Borja Sur", -12.10037, -77.00178], ["San Carlos", -11.98505, -77.00679], ["San Juan", -12.15655, -76.96555], ["San Martín", -11.97470, -77.00004], ["Santa Rosa", -11.96801, -76.99343], ["Villa El Salvador", -12.20733, -76.93328], ["Villa María", -12.16928, -76.95029]],
    "Metropolitano": [["2 de Mayo", -12.04567, -77.04281], ["28 de Julio", -12.12938, -77.02284], ["Angamos", -12.11321, -77.02598], ["Aramburú", -12.10266, -77.02733], ["Balta", -12.14016, -77.01779], ["Benavides", -12.12519, -77.02420], ["Bulevar", -12.14849, -77.02014], ["Canadá", -12.08241, -77.02658], ["Canaval y Moreyra", -12.09661, -77.02499], ["Caquetá", -12.03653, -77.04364], ["Central", -12.05773, -77.03598], ["Colmena", -12.05229, -77.03284], ["Domingo Orué", -12.10848, -77.02645], ["El Milagro", -12.01130, -77.05294], ["Escuela Militar", -12.15952, -77.01892], ["España", -12.05761, -77.04179], ["Estadio Nacional", -12.06853, -77.03214], ["Estadio Unión", -12.15296, -77.01969], ["Honorio Delgado", -12.01745, -77.05154], ["Javier Prado", -12.08935, -77.02352], ["Jirón de la Unión", -12.04929, -77.03277], ["Los Jazmines", -12.00184, -77.05482], ["México", -12.07610, -77.02922], ["Parque del Trabajo", -12.02957, -77.04423], ["Plaza de Flores", -12.13594, -77.01867], ["Quilca", -12.05220, -77.04226], ["Ricardo Palma", -12.11896, -77.02593], ["Rosario de Villa", -12.17302, -77.01511], ["Tacna", -12.04617, -77.03786], ["Terán", -12.16864, -77.01862], ["Tomas Valle", -12.00653, -77.05398], ["UNI", -12.02405, -77.04911]]
  }
};
