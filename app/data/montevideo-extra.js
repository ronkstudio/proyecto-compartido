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
    "plaza-independencia": "3/3c/PlazaIndependencia2.jpg",
    "palacio-salvo": "4/4c/Palaciosalvouruguay.jpg",
    "mausoleo-de-artigas": "0/0d/Entrada_mausoleo_1.JPG",
    "puerta-de-la-ciudadela": "3/36/At_Montevideo_2023_480.jpg",
    "plaza-constitucion": "1/14/Fountain_in_Montevideo.jpg",
    "catedral-metropolitana": "5/51/Catedral_de_Montevideo_02.jpg",
    "cabildo-de-montevideo": "8/89/Museo_Histórico_Cabildo_2021.jpg",
    "palacio-legislativo": "f/fd/Palaciolegislativouruguay.JPG",
    "obelisco-a-los-constituyentes": "1/10/\"_Obelisco_a_los_Constituyentes_de_1830_\".jpg",
    "fuente-de-los-candados": "e/e8/Fuente_de_los_candados.JPG",
    "castillo-pittamiglio": "a/a8/CastPittamiglio2013.jpg",
    "memorial-del-holocausto": "3/32/Holocaust_Memorial,_Montevideo_01.jpg",
    "cementerio-central": "0/0b/Rotonda,_Cementerio_Central_01.jpg",
    "castillo-soneira": "1/1f/Casa_Quinta_de_Soneira,_Montevideo_20.jpg",
    "museo-torres-garcia": "9/9b/Museo_Torres_Garcia.jpg",
    "museo-del-carnaval": "3/34/Fachada_del_Museo_del_Carnaval.jpg",
    "museo-de-arte-precolombino-e-indigena": "7/75/At_Montevideo_2023_580.jpg",
    "museo-de-artes-decorativas-palacio-taranco": "7/75/Palacio_de_Don_Felix_Ortiz_de_Taranco.JPG",
    "museo-gurvich": "0/09/Museo_Gurvich.jpg",
    "museo-nacional-de-artes-visuales": "5/53/Entrega_del_Premio_Legion_del_Libro_en_el_Museo_Nacional_de_Artes_Visuales_-_20221215dicimouyaf0074.jpg",
    "museo-casa-vilamajo": "7/7a/Casa_Arq._Julio_Vilamajó.jpg",
    "museo-del-futbol": "5/53/Museu_do_Futebol,_Estádio_Centenário_-_Montevidéu_-_panoramio.jpg",
    "museo-naval": "0/01/Museo_Naval_Montevideo.JPG",
    "museo-de-historia-del-arte": "3/3d/MuHAr.jpg",
    "faro-de-punta-carretas": "3/3f/Маяк_Пунта_Брава.jpg",
    "parque-del-prado": "0/07/Puente_sobre_el_arroyo_Miguelete_en_el_Parque_del_Prado.JPG",
    "jardin-botanico": "6/6b/Jardín_Botánico_de_Montevideo.jpg",
    "parque-batlle": "a/a5/Monumento_La_Carreta_en_Montevideo.jpg",
    "fortaleza-del-cerro": "3/3f/Fortaleza_del_Cerro.jpg",
    "mercado-del-puerto": "2/2a/2016_Mercado_del_Puerto_de_Montevideo.jpg",
    "cafe-brasilero": "c/c9/Cafe_Brasilero_-_20230613dicimouysm17871.jpg",
    "oro-del-rhin": "f/f6/Oro_del_Rhin_Café_2020.jpg",
    "baar-fun-fun": "2/2e/BaarFunfun.jpg",
    "plaza-fabini": "2/2d/Centro_PzaEntrevero_110406_027ht.jpg",
    "casino-carrasco": "c/c8/Hotel_Casino_Carrasco_-_Sofitel_-_130308-3285-jikatu_(8538320491).jpg",
    "casino-parque-hotel": "c/cc/Casino_del_Parque_Rodo_art0552.jpg",
    "feria-de-antiguedades-de-la-plaza-matriz": "d/de/Plaza_Constitución_MRD.jpg",
    "mercado-agricola-de-montevideo": "7/74/Mercado_Agricola_Montevideo_entrada.jpg",
    "mercado-de-la-abundancia": "2/2a/San_José_1312-1.jpg",
    "mercado-ferrando": "d/d7/Mercado_Ferrando.jpg",
    "mercado-de-los-artesanos": "d/da/Mercado_de_los_Artesanos.jpg",
    "montevideo-shopping": "c/c4/Montevideo_Shopping_interior.jpg",
    "portones-shopping": "9/9e/Portones_Shopping_Entrada.png",
    "new-arapey-hotel": "3/38/New_Arapey_Hotel.jpg",
    "london-palace-hotel": "7/72/Hotel_London_Palace.jpg",
    "smart-hotel-montevideo": "d/d4/Smart_Hotel_Montevideo.jpg",
    "sheraton-montevideo": "2/22/Hotel_Sheraton_Montevideo_1.jpg",
    "sofitel-montevideo-casino-carrasco": "c/c8/Hotel_Casino_Carrasco_-_Sofitel_-_130308-3285-jikatu_(8538320491).jpg",
    "visita-guiada-al-palacio-legislativo": "f/fd/Palaciolegislativouruguay.JPG",
    "visita-guiada-al-teatro-solis": "1/10/Teatro_Solís_remodelado.jpg",
    "visita-al-estadio-centenario": "4/45/Estadio_Centenario_(vista_aérea).jpg",
    "bodega-bouza": "e/ef/Bodega_Bouza_-_Montevidéu,_Uruguai_-_panoramio.jpg",
    "degustacion-en-el-mercado-del-puerto": "2/2a/2016_Mercado_del_Puerto_de_Montevideo.jpg",
    "colonia-del-sacramento": "b/bd/Basilica_del_Sanctísimo_Sacramento.jpg",
    "san-jose-de-mayo": "3/3d/Sj_17495.jpg",
    "florida": "1/1f/Catedral_-_Plaza_Asamblea.JPG",
    "minas": "2/25/Plaza_Rivera,_Minas.jpg",
    "villa-serrana": "8/89/Observatorio_Eta_Carinae_durante_el_día.jpg",
    "isla-de-flores": "8/8e/Isla_de_Flores_2.jpg",
    "punta-del-este": "9/97/Panorama_Punta_Drone_-_200510-0899-jikatu-Pano.jpg",
    "casapueblo": "6/69/Casapueblo.JPG",
    "piriapolis": "d/d5/Piriápolisgeneral.jpg",
    "atlantida": "a/a2/Playa_Mansa_from_the_Planeta_Palace_Hotel,_Atlantida,_Uruguay.jpg",
    "cabo-polonio": "f/fb/Ranchos_del_Cabo.jpg",
    "punta-del-diablo": "7/73/Punta_del_Diablo_-_Uruguay.jpg",
    "excursion-privada-a-punta-del-este": "9/97/Panorama_Punta_Drone_-_200510-0899-jikatu-Pano.jpg",
    "estadio-centenario": "4/45/Estadio_Centenario_(vista_aérea).jpg",
    "gran-parque-central": "1/14/Eliminatorias_Uruguay-Colombia_2021.jpg",
    "estadio-campeon-del-siglo": "8/87/Estadio_Campeón_del_Siglo_setiembre_2021.jpg",
    "estadio-luis-franzini": "3/34/Estadio_Luis_Franzini,_enero_2026.jpg",
    "estadio-belvedere": "a/a2/BelvedereLFC.jpg",
    "yacht-club-uruguayo": "6/6a/Yacht_Club_Montevideo_4.JPG",
    "teatro-solis": "1/10/Teatro_Solís_remodelado.jpg",
    "auditorio-del-sodre": "a/af/Auditorio_Nacional_del_Sodre_doctora_Adela_Reta.jpg",
    "teatro-el-galpon": "c/c2/Cartel-Gigante-temporada-y-logos2-scaled.jpg",
    "sala-zitarrosa": "3/3c/Reapertura_de_la_Sala_Zitarrosa_-_20220609dicimouyaf0004v1.jpg",
    "cinemateca-uruguaya": "9/9d/Cinemateca_Uruguaya_1.jpg",
    "hipodromo-de-maronas": "c/c2/Hipodromo_Nacional.jpg",
    "parque-lecocq": "8/88/JaulaMonosLecocq.jpg"
  },
  stations: {
  }
};
