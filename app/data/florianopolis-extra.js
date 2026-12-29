/* Datos complementarios de Florianópolis (tarjeta #415): sellos del pasaporte, niveles de recomendación, colecciones,
   zonas para armar viajes, calendario y bloques de Info práctica.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.florianopolis = {
  tz: "America/Sao_Paulo",

  /* Pasaporte de Floripa: sellos que se ganan marcando "Ya fui" en los lugares. Mismo formato que data/rio-extra.js. */
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏝️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "playas", icon: "🏖️", name: "De playa en playa", desc: "5 playas", n: 5, sub: "Playas" },
    { id: "miradores", icon: "🌄", name: "La isla desde arriba", desc: "2 miradores", n: 2, tag: ["mirador"] },
    { id: "ostras", icon: "🦪", name: "Ostras de la isla", desc: "2 lugares de mariscos y ostras", n: 2, sub: "Mariscos y ostras" },
    { id: "dunas", icon: "🏜️", name: "Sandboard en las dunas", desc: "Un plan en las dunas", n: 1, tag: ["dunas"] },
    { id: "surf", icon: "🏄", name: "Surfista", desc: "2 lugares de surf", n: 2, tag: ["surf"] },
    { id: "historia", icon: "🏛️", name: "Historia azoriana", desc: "3 lugares de historia y museos", n: 3, sub: "Historia y museos" },
    { id: "noche", icon: "🍹", name: "Trasnochador", desc: "2 salidas de noche", n: 2, cat: "noche" },
    { id: "escapada", icon: "🚌", name: "Escapada", desc: "Una excursión fuera de la isla", n: 1, cat: "escapadas" },
    { id: "barrios", icon: "🏘️", name: "Explorador de barrios", desc: "Lugares en 4 zonas distintas", n: 4, barrios: true },
    { id: "honorario", icon: "🇧🇷", name: "Manezinho honorario", desc: "20 lugares visitados", n: 20 }
  ],

  /* Nivel de recomendación: 3 = Destacado, 2 = Muy recomendado, 1 = Buena opción. */
  quality: {
    3: ["praia-mole", "praia-da-joaquina", "praia-do-campeche", "ponte-hercilio-luz", "mercado-publico-de-florianopolis",
      "trilha-da-costa-da-lagoa", "lagoa-da-conceicao", "ribeirao-da-ilha", "santo-antonio-de-lisboa", "bar-do-arante"],
    1: ["hard-rock-cafe-florianopolis", "outback-steakhouse", "camelodromo-municipal", "beto-carrero-world", "hotel-ibis-florianopolis"]
  },
  awards: {
  },

  /* Dietas: sin fuente, no se marca ninguna. */
  diet: {
  },
  dietFull: [],

  /* Días que abren o cierran (0 = domingo … 6 = sábado): sin datos fijos confirmados. */
  only: {
  },
  closed: {
  },

  /* Lista de preparación del viaje (se tilda y queda guardada en el dispositivo). */
  checklist: [
    { title: "Antes de viajar", items: [
      "Pasaporte o documento vigente (con el del Mercosur alcanza), y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe tipo N, el de tres patas redondas",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Reservar con anticipación si vas entre diciembre y febrero",
      "Protector solar, sombrero y ojotas",
      "Descargar esta guía y los mapas de Google sin conexión"
    ] },
    { title: "Al llegar", items: [
      "Salir del aeropuerto en app o en taxi oficial",
      "Comprar un chip prepago o activar la eSIM",
      "Cargar la tarjeta de transporte o bajar la app de colectivos",
      "Mirar las banderas y las corrientes antes de meterte al mar"
    ] }
  ],

  /* Colecciones del inicio: cada una es un filtro de Explorar. */
  collections: [
    { name: "Playas", icon: "🏖️", filter: { cat: "ver", sub: "Playas" }, cover: "praia-mole" },
    { name: "Clásicos de Floripa", icon: "🏝️", filter: { q: "imperdible" }, cover: "ponte-hercilio-luz" },
    { name: "Miradores", icon: "🌄", filter: { q: "mirador" }, cover: "mirante-da-lagoa-da-conceicao" },
    { name: "Floripa gratis", icon: "💸", filter: { prices: [0] }, cover: "dunas-da-joaquina" },
    { name: "Ostras y mariscos", icon: "🦪", filter: { cat: "comer", sub: "Mariscos y ostras" }, cover: "bar-do-arante" },
    { name: "Surf y aventura", icon: "🏄", filter: { q: "surf" }, cover: "praia-da-joaquina" },
    { name: "Senderos", icon: "🥾", filter: { q: "trilha" }, cover: "trilha-da-costa-da-lagoa" },
    { name: "Pueblos de pescadores", icon: "⛵", filter: { q: "pueblo" }, cover: "ribeirao-da-ilha" },
    { name: "Con chicos", icon: "🧒", filter: { q: "familias" }, cover: "projeto-tamar-florianopolis" },
    { name: "Excursiones de un día", icon: "🚌", filter: { cat: "escapadas" }, cover: "blumenau" }
  ],

  /* Zonas para el armado automático de viajes, en orden de prioridad (las dos primeras forman el viaje de un día). */
  zones: [
    { name: "Centro histórico", barrios: ["Centro"] },
    { name: "Lagoa, dunas y playas del este", barrios: ["Lagoa y Este"] },
    { name: "Campeche y el sur", barrios: ["Sur"] },
    { name: "Playas del norte", barrios: ["Norte"] }
  ],
  zonasDosDias: [["Centro y Lagoa", [0, 1]], ["Sur y norte de la isla", [2, 3]]],
  zonaChicos: 3,

  /* Palabras que la gente escribe → cómo figura en la guía. */
  synonyms: {
    desayuno: "cafe", brunch: "cafe", merienda: "cafe", cafeteria: "cafe",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel",
    ninos: "chicos", nenes: "chicos", familia: "familias", barato: "economico", baratos: "economico", gratuito: "gratis",
    tragos: "bar", boliche: "club", discoteca: "club", bailar: "club",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "compras",
    praia: "playa", playas: "playa", ostra: "ostras", marisco: "mariscos", pescado: "mariscos",
    trekking: "trilha", senderismo: "trilha", sendero: "trilha", caminata: "trilha", vista: "mirador", vistas: "mirador",
    laguna: "lagoa", olas: "surf", sandboard: "dunas", arena: "dunas"
  },

  /* Calendario: fechas habituales, a confirmar cada año. m = meses (1-12). */
  events: [
    { m: [12, 1, 2], when: "Diciembre a febrero", icon: "☀️", name: "Temporada alta", desc: "Pleno verano: las playas, los bares y los colectivos van llenos y los hospedajes suben de precio. Conviene reservar con mucha anticipación." },
    { m: [12], when: "31 de diciembre", icon: "🎆", name: "Fin de año en la playa", desc: "Se recibe el año en las playas, con shows y fuegos artificiales, sobre todo en Jurerê y Canasvieiras." },
    { m: [2, 3], when: "Febrero o marzo", icon: "🎭", name: "Carnaval", desc: "Bailes y bloques en el Centro y en las playas, con mucha gente de paso." },
    { m: [3, 4], when: "Marzo y abril", icon: "🦪", name: "Fiesta de la Ostra", desc: "Los pueblos de pescadores del sur celebran la cosecha de ostras con degustaciones y música; la fecha cambia cada año." },
    { m: [6, 7], when: "Junio y julio", icon: "🌽", name: "Fiestas juninas", desc: "Comidas de maíz, quentão y baile de cuadrillas en barrios, escuelas e iglesias." },
    { m: [5, 6, 7, 8, 9], when: "Mayo a septiembre", icon: "🐋", name: "Temporada de ballenas", desc: "En el invierno austral se pueden ver ballenas francas cerca de la costa sur y de Garopaba." },
    { m: [9, 10, 11], when: "Septiembre a noviembre", icon: "🌸", name: "Primavera tranquila", desc: "Playas casi vacías, clima agradable y precios más bajos que en el verano." }
  ],

  /* Bloques extra para Info práctica. */
  practicalMore: [
    { icon: "🗣️", title: "Palabras en portugués que vas a ver", items: [
      { t: "Entrada · Saída", d: "Entrada y salida: en las terminales, en los shoppings y en los negocios." },
      { t: "Aberto · Fechado", d: "Abierto y cerrado." },
      { t: "Rua · Avenida · Praça", d: "Calle, avenida y plaza: los vas a ver en todas las direcciones." },
      { t: "Praia", d: "Playa: cada una tiene su nombre y su carácter, y todas son públicas." },
      { t: "Trilha", d: "Sendero para caminar, muy común en la isla." },
      { t: "Mercadinho", d: "Almacén o minimercado de barrio." },
      { t: "Farmácia · Drogaria", d: "Farmacia." },
      { t: "Ostras", d: "Ostras: la especialidad de los pueblos del sur de la isla." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Ambulancia: 192. Los hospitales públicos atienden urgencias, pero suelen estar llenos; con seguro, andá a uno privado." },
      { t: "Farmacias", d: "Hay muchas y venden remedios simples sin receta." },
      { t: "Sol y mar", d: "El sol es fuerte: protector, sombrero y agua. Mirá las banderas y las corrientes antes de entrar al mar." },
      { t: "Mosquitos", d: "En verano usá repelente, sobre todo al atardecer." },
      { t: "Seguro de viaje", d: "Muy recomendable: sin cobertura, la atención privada sale cara." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye solo lugares que existen y se pueden visitar, tomados de guías de viaje y de mapas abiertos." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido." }
    ] }
  ],

  /* Fotos: de Wikimedia Commons con licencia libre (ver docs/fuentes-florianopolis.md). Todavía sin cargar. */
  stations: {
    "Terminales": [["Terminal Rita Maria", -27.59717, -48.55803], ["Aeropuerto Hercílio Luz", -27.67006, -48.54499]]
  },
  photos: {
    "praia-dos-ingleses": "0/0f/Praia_dos_Ingleses_-_Florianópolis,_Santa_Catarina,_Brazil_-_22_Jan._2010.jpg",
    "praia-mole": "b/b4/Praia_Mole_-_Florianopolis_-_Brasil.JPG",
    "praia-do-matadeiro": "8/83/Praia_do_Matadeiro_Florianopolis-SC_By_Mauro_Soares_-_panoramio.jpg",
    "praia-da-armacao": "!b/bd/Praia_da_Armação_do_Pântano_do_Sul.jpg",
    "mirante-da-praia-brava": "c/c0/Floripa_12_2014_Brava_1079.JPG",
    "mercado-publico-de-florianopolis": "7/78/Mercado_Publico_de_Florianopolis_Santa_Catarina_-_panoramio.jpg",
    "santo-antonio-de-lisboa": "1/1d/Praia_Santo_Antônio_de_Lisboa_2005-12-29.jpg",
    "beto-carrero-world": "e/e2/Casa-Beto-Carrero.jpg",
    "surf-en-praia-mole": "7/7d/Surf_da_mole_(24690655641).jpg",
    "parque-ecologico-do-corrego-grande": "2/20/Horto_Florestal_Corrego_Grande_II.jpg",
    "partido-del-figueirense-en-el-orlando-scarpelli": "7/72/Estádio_Orlando_Scarpelli.jpg",
    "guarda-do-embau": "4/46/Guarda_do_Embaú,_Santa_Catarina,_Brasil_(3591497314).jpg",
    "praia-do-rosa": "3/3c/Praia_do_Rosa,_Imbutuba,_março_de_2023_(5).jpg",
    "praia-do-campeche": "f/fd/Campeche_praia.jpg",
    "praia-de-canasvieiras": "3/39/Brasil_-_Florianópolis_-_Canasvieiras_-_vista_playa_3.jpg",
    "garopaba": "!0/0e/29122005Garopaba_070CapelaMaior.jpg",
    "bombinhas": "e/e2/Canto_Grande_Mariscal_Bombinhas.jpg",
    "villa-romana-shopping": "a/a5/Shopping_Iguatemi_Florianopolis_2017-07.jpg",
    "beiramar-shopping": "2/25/Shopping_Beiramar_Christmas_20181210_114734.jpg",
    "teatro-ademir-rosa-teatro-do-cic": "d/d7/Teatro_do_CIC_Ademir_Rosa_-_1.jpg",
    "cine-en-villa-romana-shopping": "c/c0/Shopping_Iguatemi_Florianopolis_Natal_2017.jpg",
    "partido-del-avai-en-la-ressacada": "!6/69/Ressacada.jpg",
    "praia-da-joaquina": "e/e6/Praia_da_Joaquina.jpg",
    "praia-da-barra-da-lagoa": "!a/a2/Farolzinho_da_Barra_da_Lagoa_-_Florianópolis_-_panoramio_-_Vanderlei_Bissiato.jpg",
    "trilha-da-boa-vista": "8/80/Trilha_Boa_Vista.jpg",
    "projeto-tamar-florianopolis": "5/50/Captive_turtle_at_Projeto_Tamar,_Florianópolis_1.jpg",
    "jardim-botanico-de-florianopolis": "e/e8/Jardim_Botânico_de_Florianópolis_-_parque_infantil.jpg",
    "praia-da-ferrugem": "a/a1/Nascer_na_Praia_da_Ferrugem.JPG",
    "majestic-palace-hotel": "d/d5/Hotel_Majestic_Palace.jpg",
    "spa-del-costao-do-santinho": "9/97/Costão_do_Santinho,_Florianópolis,_SC.jpg",
    "praia-dos-naufragados": "4/4d/NaufragadosBeachFlorianópolis.jpg",
    "praia-brava": "c/c0/Floripa_12_2014_Brava_1079.JPG",
    "jurere": "e/e3/Jurerê.jpg",
    "praia-do-santinho": "1/19/Monumento_na_Praia_do_Santinho.jpg",
    "mirante-do-morro-da-cruz": "b/bd/Panorama_Florianópolis_2006.jpg",
    "praca-xv-de-novembro-y-velha-figueira": "e/e2/Praca_XVdeNovembro_Florianopolis.jpg",
    "ponte-hercilio-luz": "0/02/Ponte_Hercílio_Luz_-_Florianópolis_-_20220911165825.jpg",
    "catedral-metropolitana-de-florianopolis": "9/95/CatedralFloripa.jpg",
    "palacio-cruz-e-sousa-museu-historico-de-santa-catarina": "3/37/Palácio_Cruz_e_Sousa_06.jpg",
    "museu-victor-meirelles": "8/8b/Casa_Natal_de_Victor_Meirelles_-_Florianópolis_-_20230325130232.jpg",
    "casa-da-alfandega": "0/0c/Alfândega_de_Florianópolis.jpg",
    "teatro-alvaro-de-carvalho": "3/3e/Teatro_Álvaro_de_Carvalho,_Florianópolis,_Brasil_.JPG",
    "fortaleza-de-sao-jose-da-ponta-grossa": "c/c4/Fortaleza_Sao_Jose-Florianopolis-Brasil.JPG",
    "fortaleza-de-santa-cruz-de-anhatomirim": "0/07/Fortaleza_de_Anhatomirim.jpg",
    "fortaleza-de-santo-antonio-de-ratones": "3/37/1998_fort_s_a_ratones_2.jpg",
    "balneario-camboriu": "5/59/Balneário_Camboriú_from_Unipraias_Park_2023-04-02.jpg",
    "blumenau": "8/8a/Foto_aérea_Blumenau.jpg",
    "floripa-shopping": "7/76/FloripaShopping.jpg",
    "caminata-a-lagoinha-do-leste": "0/0e/Parque_Natural_Municipal_da_Lagoinha_do_Leste_(03).jpg",
  }
};
