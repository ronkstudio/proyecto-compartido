/* Datos complementarios de Salvador de Bahía (tarjeta #438): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario y fotos.
   Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.salvador = {
  tz: "America/Bahia",
  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏛️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "iglesias", icon: "⛪", name: "Peregrino", desc: "3 iglesias", n: 3, sub: "Iglesias" },
    { id: "playas", icon: "🏖️", name: "Rey de la playa", desc: "3 playas", n: 3, sub: "Playas" },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos", n: 3, sub: "Museos" },
    { id: "fuertes", icon: "🏰", name: "Guardián de la bahía", desc: "2 fuertes o faros", n: 2, sub: "Fuertes y faros" },
    { id: "acaraje", icon: "🍤", name: "Probador de acarajé", desc: "2 lugares de cocina bahiana", n: 2, sub: "Cocina bahiana" },
    { id: "barrios", icon: "🗺️", name: "Explorador de la ciudad", desc: "Lugares en 4 barrios distintos", n: 4, barrios: true },
    { id: "honorario", icon: "🇧🇷", name: "Soteropolitano honorario", desc: "20 lugares visitados", n: 20 }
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
    { title: "Para el calor y la playa", items: [
      "Protector solar, gorra y ropa liviana",
      "Una campera fina para la lluvia, que cae fuerte entre abril y julio",
      "Calzado cómodo para las calles empedradas del centro histórico"
    ] }
  ],
  collections: [
    { name: "Clásicos de Salvador", icon: "🏛️", filter: { q: "imperdible" }, cover: "largo-do-pelourinho" },
    { name: "Playas", icon: "🏖️", filter: { cat: "ver", sub: "Playas" }, cover: "praia-do-porto-da-barra" },
    { name: "Iglesias", icon: "⛪", filter: { cat: "ver", sub: "Iglesias" }, cover: "igreja-senhor-do-bonfim" },
    { name: "Museos", icon: "🖼️", filter: { cat: "ver", sub: "Museos" }, cover: "museu-afro-brasileiro" },
    { name: "Cocina bahiana", icon: "🍤", filter: { cat: "comer", sub: "Cocina bahiana" }, cover: "restaurante-tropicalia" },
    { name: "Salvador gratis", icon: "💸", filter: { prices: [0] }, cover: "largo-do-pelourinho" },
    { name: "Con chicos", icon: "🧒", filter: { cat: "ocio" }, cover: "magic-games" },
    { name: "Excursiones", icon: "🚌", filter: { cat: "escapadas" }, cover: "ilha-de-itaparica" }
  ],
  zones: [
    { name: "Pelourinho y Centro Histórico", barrios: ["Pelourinho y Centro Histórico"] },
    { name: "Comercio y Ciudad Baja", barrios: ["Comercio y Ciudad Baja"] },
    { name: "Barra y Ondina", barrios: ["Barra y Ondina"] },
    { name: "Rio Vermelho y Amaralina", barrios: ["Rio Vermelho y Amaralina"] },
    { name: "Pituba, Stella Maris e Itapuã", barrios: ["Pituba, Stella Maris e Itapuã"] },
    { name: "Bonfim e Itapagipe", barrios: ["Bonfim e Itapagipe"] }
  ],
  zonasDosDias: [["Centro histórico y ciudad baja", [0, 1, 5]], ["Barra, Rio Vermelho y las playas", [2, 3, 4]]],
  zonaChicos: 2,
  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostel", pousada: "posada",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", asado: "parrilla", carne: "parrilla",
    shopping: "compras", souvenirs: "recuerdos", mall: "centro comercial", malls: "centro comercial",
    kiosco: "almacén", banca: "kiosco", mercadinho: "almacén", autoservicio: "almacén", super: "supermercado", museo: "museo", museos: "museo",
    acaraje: "acarajé", moqueca: "cocina bahiana", capoeira: "capoeira", candomble: "candomblé", mar: "playas"
  },
  /* Calendario: fechas en docs/fuentes-salvador.md. */
  events: [
    { m: [12, 1, 2], when: "De diciembre a marzo", icon: "☀️", name: "Verano", desc: "Es temporada de calor y de playa: más gente y precios más altos, sobre todo en enero y febrero." },
    { m: [1], when: "1 de enero", icon: "🎆", name: "Año Nuevo", desc: "Feriado nacional: muchos comercios y servicios funcionan distinto." },
    { m: [2, 3], when: "Febrero o marzo, según el año", icon: "🎭", name: "Carnaval", desc: "El carnaval de Salvador dura una semana y es de los más grandes del mundo, con desfiles en el centro histórico, en Campo Grande y entre la Barra y Ondina. Las fechas cambian cada año: reservá con mucha anticipación." },
    { m: [3, 4], when: "Marzo o abril, según el año", icon: "🕊️", name: "Viernes Santo", desc: "Es feriado en muchos lugares: confirmá cómo funcionan comercios y transporte." },
    { m: [4], when: "21 de abril", icon: "🇧🇷", name: "Tiradentes", desc: "Feriado nacional." },
    { m: [5], when: "1 de mayo", icon: "🛠️", name: "Día del Trabajador", desc: "Feriado nacional." },
    { m: [7], when: "2 de julio", icon: "🎉", name: "Independencia de Bahía", desc: "Feriado del estado de Bahía, con desfiles y fiestas en la ciudad." },
    { m: [9], when: "7 de septiembre", icon: "🇧🇷", name: "Independencia de Brasil", desc: "Feriado nacional." },
    { m: [10], when: "12 de octubre", icon: "⛪", name: "Nuestra Señora Aparecida", desc: "Feriado nacional." },
    { m: [11], when: "2 y 15 de noviembre", icon: "🕯️", name: "Finados y República", desc: "Dos feriados nacionales." },
    { m: [11], when: "20 de noviembre", icon: "✊", name: "Día de la Conciencia Negra", desc: "Día en homenaje a Zumbi dos Palmares, con actividades culturales." },
    { m: [12], when: "25 de diciembre", icon: "🎄", name: "Navidad", desc: "Feriado nacional, en plena temporada de verano." }
  ],
  practicalMore: [
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Emergencias", d: "El 190 es la policía y el 192 es el servicio de ambulancia." },
      { t: "Playas", d: "Antes de bañarte, mirá el boletín de balneabilidad del organismo ambiental del estado: algunas playas no son aptas." },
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
    "igreja-da-ordem-terceira-do-carmo": "8/83/Igreja_da_Ordem_3ª_do_Carmo_-_Foto-_Tereza_Torres_(9368895699).jpg",
    "basilica-santuario-nossa-senhora-da-conceicao-da-praia": "3/3b/Salvador,_chiesa_di_nossa_senhora_da_conceiçao_da_praia,_ext._01.JPG",
    "igreja-e-mosteiro-de-nossa-senhora-do-monte-serrat": "f/fb/Igreja_e_Mosteiro_de_Nossa_Senhora_do_Monte_Serrat_-_Salvador_-_20200210154055.jpg",
    "forte-de-monte-serrat": "5/5f/MonteSerrateFortress-Salvador-CCBY.jpg",
    "museu-da-cidade": "!6/6f/Alexius_Salvador_Bahia_Museu_da_Cidade.JPG",
    "museu-nautico-da-bahia": "2/29/Museu_Náutico_da_Bahia_-_Salvador_BA_(52113285390).jpg",
    "memorial-irma-dulce": "8/85/Memorial_Irmã_Dulce,_objetos_pessoais.jpg",
    "terreiro-casa-branca": "e/e5/Ilé_Axé_Iya_Nassô_Oká_Casa_Branca.JPG",
    "terreiro-do-gantois": "9/96/Terreiro_do_Gantois_-_Salvador_-_20250712121703.jpg",
    "parque-zoobotanico-getulio-vargas": "b/b1/Parque_Zoobotânico_Getúlio_Vargas._Foto_Tereza_Torres_(9367315086).jpg",
    "parque-da-cidade": "6/69/Parque_da_Cidade._Foto_Tereza_Torres_(9356635285).jpg",
    "passeio-publico": "6/66/Passeio_Público_Salvador_Bahia_2018-0141.jpg",
    "parque-das-dunas": "1/11/Parque_Dunas,_Salvador.jpg",
    "casa-do-olodum": "c/cc/Casa_do_Olodum_-_05.jpg",
    "visita-guiada-por-el-centro-historico": "5/5b/Largo_do_Pelourinho,_Salvador_20150719-DSC05452.JPG",
    "clase-de-capoeira-en-el-forte-da-capoeira": "0/01/ForteSantoAntonioAlemDoCarmoInterno1.JPG",
    "terminal-turistico-nautico-da-bahia": "6/6c/Centro_Náutico_da_Bahia_03.jpg",
    "praia-do-forte": "0/09/Praia_do_Forte-BA.jpg",
    "projeto-tamar-praia-do-forte": "!4/4a/Museu_Tamar_e_base_de_pesquisa.jpg",
    "aracaju": "3/39/Colina_Do_Sntº_Antônio_Aracaju_Se_(220540133).jpeg",
    "convento-do-carmo": "f/f7/Convento_do_Carmo_-_panoramio_(1).jpg",
    "mercure-hotel": "d/dc/Salvador_-_Mercure_Rio_Vermelho_-_panoramio.jpg",
    "novotel-salvador-rio-vermelho": "b/b4/Golden_Tulip_Rio_Vermelho_e_Vila_Caramuru,_Rio_Vermelho,_Salvador,_Bahia_(2017-4671).jpg",
    "shopping-barra": "6/60/Shopping_Barra_-_Salvador,_Brazil.jpg",
    "surf-en-praia-de-amaralina": "!b/b7/O_Mar_da_Praia_da_Amaralina.jpg",
    "teatro-faresi": "2/29/Teatro_ISBA.jpg",
    "imbassai": "a/a1/Imbassaí,_Mata_de_São_João,_Bahia_-_20250729_132035.jpg",
    "ilha-dos-frades": "f/f5/Vista_superior_Ilha_dos_Frades.jpg",
    "ilha-de-boipeba": "9/9d/Mangle_solitario._Bahia,_Brasil.jpg",
    "feira-de-sete-portas": "c/cb/Quiabos_da_Feira_das_Sete_Portas_-_Salvador,_Bahia.jpg",
    "mercado-do-rio-vermelho": "7/77/Mercado_do_Rio_Vermelho_02.jpg",
    "cidade-da-musica-da-bahia": "f/f0/Cidade_da_música_Comércio,_Salvador_Bahia_setembro_2024.jpg",
    "cinemam": "3/36/Saladearte_Cinemam_-_13.jpg",
    "espaco-carybe": "e/e4/Espaço_Carybé_de_Artes_-_Forte_de_São_Diogo,_Salvador,_Bahia_-_2025-07-16_-_DSCN2846.jpg",
    "largo-do-pelourinho": "c/ca/Salvadorpelourinho.jpg",
    "elevador-lacerda": "c/c4/Elevador_Lacerda_-_Salvador-_Ba.jpg",
    "terreiro-de-jesus": "8/8a/TerreiroJesus-Salvador1.jpg",
    "praca-da-se": "4/47/Praça_da_Sé_Salvador_Bahia-2028.jpg",
    "igreja-do-rosario-dos-pretos": "a/a1/Igreja_de_Nossa_Senhora_do_Rosário_dos_Pretos_Salvador_2018-1153.jpg",
    "igreja-do-santissimo-sacramento-do-passo": "a/a7/Igreja_da_Rua_do_Passo_(também_conhecida_como_Igreja_do_Santíssimo_Sacramento.jpg",
    "igreja-da-misericordia": "d/dd/Museu_da_Misericórdia.jpg",
    "igreja-senhor-do-bonfim": "5/59/Senhordobonfim.jpg",
    "farol-da-barra": "3/33/Фарол_да_барра.jpg",
    "forte-de-sao-marcelo": "9/98/Vista_aérea_do_Forte_de_São_Marcelo.jpg",
    "forte-de-santa-maria": "5/54/Salvador_Bahia_porto_da_barra_forte_2.jpg",
    "forte-de-sao-diogo": "7/73/Forte_s_diogo_vista_aerea_salvador.jpg",
    "museu-afro-brasileiro": "e/ec/Salvador,_museo_afro-brasileiro,_sala_02.JPG",
    "museu-de-arte-sacra": "9/91/Museu_de_Arte_Sacra_da_Bahia_2019-8920.jpg",
    "casa-do-carnaval-da-bahia": "6/61/IMG_Casa_do_Carnaval_de_Salvador_-_01.jpg",
    "museu-de-arte-da-bahia": "5/5c/Museu_de_Arte_da_Bahia.jpg",
    "museu-de-arte-moderna-da-bahia": "a/a6/Espaço_expositivo_do_MAM_-_Bahia_-_01.jpg",
    "museu-carlos-costa-pinto": "2/21/Alexius_Salvador_Museu_Carlos_Costa_Pinto_7_de_Setembro.JPG",
    "fundacao-casa-de-jorge-amado": "5/50/Salvador-CCBY-2.jpg",
    "museu-da-gastronomia-baiana": "4/47/Alexius_Salvador_Bahia_Museu_da_Gastronomia_Baiana_(SENAC).JPG",
    "casa-do-benin": "6/62/Casa_do_Benin_Salvador_Bahia_2017-1353.jpg",
    "museu-tempostal": "5/57/Alexius_Salvador_Bahia_Museu_Tempostal.JPG",
    "ile-axe-opo-afonja": "6/63/Ilê_Axé_Opô_Afonjá_Salvador_Bahia_Casa_Ogun_2019-0832.jpg",
    "lagoa-do-abaete": "e/e7/Parque_Metropolitano_do_Abaeté,_Itapuã._10.jpg",
    "dique-do-tororo": "1/1a/Barco_no_dique_2.jpg",
    "morro-do-cristo": "5/59/Salvador_(43717592695).jpg",
    "deck-do-rio-vermelho": "8/88/Editatona_16_dias_16.jpg",
    "praia-do-porto-da-barra": "8/85/Praia_do_Porto_da_Barra_4.jpg",
    "praia-de-itapua": "9/97/Praia_em_Itapuã.jpg",
    "praia-de-piata": "5/55/Praieiros_(2836988403).jpg",
    "praia-da-barra": "5/5c/Farol_da_Barra_01.jpg",
    "praia-de-amaralina": "b/b7/O_Mar_da_Praia_da_Amaralina.jpg",
    "praia-da-pituba": "e/e5/Praia_da_Pituba_(1-2)_(2696790581).jpg",
    "praia-de-jaguaribe": "0/02/Praia_de_Jaguaribe,_Salvador.jpg",
    "casa-de-angola": "d/d7/Solar_do_Gravatá_Centro_Cultural_Casa_de_Angola_na_Bahia_2018-0920.jpg",
    "ilha-de-itaparica": "6/6a/Itaparicadrone.jpg",
    "morro-de-sao-paulo": "9/94/FarolMorroSaoPaulo.jpg",
    "mercado-modelo": "a/ad/Fachada_Mercado_Modelo.jpg",
    "feira-de-sao-joaquim": "3/39/Feira_de_São_Joaquim,_2012_c.jpg",
    "paseo-en-velero-en-yacht-clube-da-bahia": "3/35/Iate_Clube_Salvador.JPG",
    "bahia-marina": "2/29/Bahia_Marina.jpg",
    "arena-da-capoeira": "9/94/Salvador_-_BA_(Sep_2024)_0338.jpg",
    "teatro-castro-alves": "4/44/Frente_do_Teatro_Castro_Alves,_em_26_de_julho_de_2019.jpg",
    "teatro-vila-velha": "d/d4/Teatro_Vila_Velha-12159.jpg",
    "teatro-gregorio-de-matos": "9/9d/Teatro_Gregório_de_Matos_-_01.jpg",
    "teatro-jorge-amado": "9/94/Teatro_Jorge_Amado_em_Salvador.jpg",
    "cine-glauber-rocha": "7/76/Espaco_Itau_Glauber_Rocha_Frente.JPG",
    "cinemark": "c/c7/Ciknemark_Salvador_Shopping_-_04.jpg",
    "uci-orient-shopping-barra": "7/7b/Fachada_do_UCI_Orient_Shopping_Barra.jpg",
    "caixa-cultural": "8/87/Caixa_Cultural,_Salvador,_Bahia.JPG",
    "parque-pedra-de-xango": "c/cc/Pedra_de_Xangô.jpg",
  },
  stations: {
    "Línea 1": [["Lapa", -12.98236, -38.51229], ["Campo da Pólvora", -12.97933, -38.50791], ["Brotas", -12.97932, -38.49908], ["Acesso Norte", -12.96892, -38.47701], ["Retiro", -12.95603, -38.47212], ["Bonocô", -12.98387, -38.48378], ["Bom Juá", -12.94072, -38.47053], ["Pirajá", -12.92432, -38.46753], ["Campinas", -12.91556, -38.46232], ["Rodoviária", -12.89612, -38.44459]],
    "Línea 2": [["Acesso Norte", -12.96892, -38.47701], ["Detran", -12.97801, -38.47110], ["Iguatemi", -12.97838, -38.46343], ["Pernambués", -12.97565, -38.45785], ["Imbuí", -12.96449, -38.43622], ["CAB", -12.95573, -38.42901], ["Pituaçu", -12.94542, -38.42134], ["Flamboyant", -12.93793, -38.40573], ["Tamburugy", -12.93459, -38.39449], ["Bairro da Paz", -12.92573, -38.38123], ["Mussurunga", -12.92151, -38.35902], ["Aeroporto", -12.90419, -38.34109]]
  }
};
