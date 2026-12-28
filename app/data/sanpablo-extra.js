/* Datos complementarios de San Pablo (tarjeta #388): sellos del pasaporte, colecciones, zonas para armar viajes,
   calendario, fotos y estaciones. Las claves son los ids de los lugares (nombre en minúsculas, sin acentos, con guiones). */
window.CITY_EXTRA = window.CITY_EXTRA || {};
window.CITY_EXTRA.sanpablo = {
  tz: "America/Sao_Paulo",

  stamps: [
    { id: "primer-paso", icon: "👣", name: "Primer paso", desc: "Visitá tu primer lugar", n: 1 },
    { id: "imperdibles", icon: "🏙️", name: "Lo esencial", desc: "5 imperdibles destacados", n: 5, cat: "ver", q: 3 },
    { id: "museos", icon: "🖼️", name: "Rata de museo", desc: "3 museos y centros culturales", n: 3, sub: "Museos y centros culturales" },
    { id: "parques", icon: "🌳", name: "Pulmón verde", desc: "2 parques o miradores", n: 2, sub: "Parques y miradores" },
    { id: "pizza", icon: "🍕", name: "Rey de la pizza", desc: "3 lugares de pizza o cocina italiana", n: 3, sub: "Pizza y cocina italiana" },
    { id: "japonesa", icon: "🍣", name: "Barrio japonés", desc: "2 lugares de cocina japonesa", n: 2, sub: "Cocina japonesa y oriental" },
    { id: "bares", icon: "🎶", name: "Noctámbulo", desc: "3 bares con música", n: 3, sub: "Bares y música en vivo" },
    { id: "barrios", icon: "🗺️", name: "Explorador de barrios", desc: "Lugares en 5 barrios distintos", n: 5, barrios: true },
    { id: "honorario", icon: "🏙️", name: "Paulistano honorario", desc: "20 lugares visitados", n: 20 }
  ],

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
      "Pasaporte vigente, y una copia en el celular",
      "Seguro de viaje con cobertura médica",
      "Adaptador de enchufe: en la ciudad suele ser de 127 V, revisá que tus cargadores acepten ese voltaje",
      "Llevar algo de efectivo en reales, para ferias y puestos",
      "Avisar al banco que vas a usar la tarjeta en el exterior",
      "Comprar una eSIM de viaje o un chip local",
      "Llevar un abrigo liviano y un piloto: el tiempo cambia mucho en el día",
      "Descargar esta guía antes de salir"
    ] },
    { title: "Al llegar", items: [
      "Elegir cómo salir del aeropuerto de Guarulhos: bus, tren o auto con chofer",
      "Guardar los teléfonos de emergencia",
      "Cuidar el celular en la calle: mejor sacarlo adentro de un local"
    ] }
  ],

  collections: [
    { name: "Clásicos de la ciudad", icon: "🏙️", filter: { q: "imperdible" }, cover: "avenida-paulista" },
    { name: "Museos y centros culturales", icon: "🖼️", filter: { cat: "ver", sub: "Museos y centros culturales" }, cover: "masp" },
    { name: "Pizza y cocina italiana", icon: "🍕", filter: { cat: "comer", sub: "Pizza y cocina italiana" } },
    { name: "Cocina japonesa y oriental", icon: "🍣", filter: { cat: "comer", sub: "Cocina japonesa y oriental" } },
    { name: "Bares y música en vivo", icon: "🎶", filter: { cat: "noche", sub: "Bares y música en vivo" } },
    { name: "San Pablo gratis", icon: "💸", filter: { prices: [0] }, cover: "avenida-paulista" },
    { name: "Excursiones de un día", icon: "🌿", filter: { cat: "escapadas" } }
  ],

  zones: [
    { name: "Avenida Paulista", barrios: ["Avenida Paulista"] },
    { name: "Centro histórico", barrios: ["Centro histórico"] },
    { name: "Liberdade y Bela Vista", barrios: ["Liberdade y Bela Vista"] },
    { name: "Ibirapuera y zona sur", barrios: ["Ibirapuera y zona sur"] },
    { name: "Vila Madalena y Pinheiros", barrios: ["Vila Madalena y Pinheiros"] },
    { name: "Ipiranga y este", barrios: ["Ipiranga y este"] }
  ],
  zonasDosDias: [["Paulista, Liberdade y Vila Madalena", [0, 2, 4]], ["Centro, Ibirapuera e Ipiranga", [1, 3, 5]]],
  zonaChicos: 3,

  synonyms: {
    desayuno: "café", brunch: "café", merienda: "café", cafeteria: "café",
    hotel: "hospedaje", hoteles: "hospedaje", dormir: "hospedaje", alojamiento: "hospedaje", hostal: "hostales",
    ninos: "chicos", nenes: "chicos", familia: "chicos", familias: "chicos", barato: "económico", baratos: "económico", gratuito: "gratis",
    tragos: "bares", cocktail: "bares", cocktails: "bares", terraza: "mirador", vista: "mirador", vistas: "mirador",
    excursion: "excursiones", escapada: "excursiones", shopping: "compras", souvenirs: "recuerdos",
    kiosco: "kioscos", almacen: "almacenes", supermercado: "supermercados", padaria: "panaderías", mortadela: "mercadão", futbol: "estadios"
  },

  /* Calendario: fechas leídas en Wikivoyage (San Pablo y Campos do Jordão) el 8/12/2026 (docs/fuentes-sanpablo.md). */
  events: [
    { m: [2, 3], when: "Entre fines de febrero y marzo", icon: "🎭", name: "Carnaval", desc: "Feriado nacional: los desfiles de las escuelas de samba se hacen en el sambódromo." },
    { m: [4, 5], when: "Abril o mayo", icon: "🎶", name: "Virada Cultural", desc: "Una maratón cultural gratuita de 24 horas, sobre todo en el centro histórico." },
    { m: [5, 6], when: "Mayo o junio, en el feriado de Corpus Christi", icon: "🏳️‍🌈", name: "Parada del Orgullo", desc: "Una de las más grandes del mundo, sobre la Avenida Paulista." },
    { m: [7], when: "Julio", icon: "🎏", name: "Festival do Japão", desc: "El mayor evento de la comunidad japonesa de la ciudad: comida, tiendas y espectáculos." },
    { m: [7], when: "Julio", icon: "🎻", name: "Festival de invierno de Campos do Jordão", desc: "Un festival de música clásica en la sierra, a unas dos horas de la ciudad." },
    { m: [8, 9, 10, 11, 12], when: "En el segundo semestre", icon: "🖼️", name: "Bienal de Arte", desc: "Una gran exposición de arte con artistas de Brasil y del mundo, en el pabellón del parque Ibirapuera." },
    { m: [11], when: "Noviembre", icon: "🏎️", name: "Gran Premio de Brasil de Fórmula 1", desc: "Se corre en el autódromo de Interlagos, en la zona sur." }
  ],

  practicalMore: [
    { icon: "🗣️", title: "Palabras que vas a ver", items: [
      { t: "Entrada · Saída", d: "Entrada y salida." },
      { t: "Padaria", d: "Panadería donde también se desayuna y se almuerza." },
      { t: "Mercado · Supermercado", d: "Almacén grande y supermercado." },
      { t: "Farmácia", d: "Farmacia." },
      { t: "Banheiro", d: "Baño." },
      { t: "Conta", d: "La cuenta." }
    ] },
    { icon: "🏥", title: "Salud y farmacias", items: [
      { t: "Urgencias", d: "Llamá al 192 (ambulancia)." },
      { t: "Seguro de viaje", d: "Viajá con un seguro que cubra atención médica en el exterior." }
    ] },
    { icon: "🔍", title: "Cómo elegimos los lugares", items: [
      { t: "Selección", d: "La guía incluye lugares verificados, cada uno ubicado en el mapa." },
      { t: "Niveles", d: "'Destacado' son los mejores de su categoría, 'Muy recomendado' es una apuesta segura y 'Buena opción' cumple bien pero no es imprescindible." },
      { t: "Opiniones al día", d: "En cada ficha, el botón 'Opiniones, horarios y fotos' abre el lugar en Google Maps con su puntaje, reseñas, horarios actualizados y fotos." },
      { t: "Precios", d: "Usamos niveles ($ a $$$$) en vez de montos porque los precios cambian seguido. En muchos lugares el nivel es una estimación, y se aclara." }
    ] }
  ],

  photos: {
    "masp": "7/75/Vista_aérea_de_la_Avenida_Paulista_de_São_Paulo_05.jpg",
    "parque-tenente-siqueira-campos-trianon": "5/57/Vista_do_Parque_Tenente_Siqueira_Campos_-_Parque_Trianon.jpg",
    "instituto-moreira-salles-ims": "d/d3/Livraria_do_Instituto_Moreira_Salles.jpg",
    "itau-cultural": "e/eb/At_Paulista_Avenue,_São_Paulo,_Brazil_2018_081.jpg",
    "vila-madalena": "6/6c/Rua_Heitor_Penteado_SP.jpg",
    "oca": "!a/af/Oca_-_Ibirapuera.jpg",
    "museu-lasar-segall": "2/27/Museu_Lasar_Segall_(11189470084).jpg",
    "parque-da-independencia": "3/32/Jardim_do_Parque_da_Independência_-_São_Paulo_-_20250102144841.jpg",
    "zoologico-de-sao-paulo": "1/1b/São_Paulo_Zoo_welcome_view.jpg",
    "jardim-botanico-de-sao-paulo": "b/b4/Photo_323_Jardim_Botânico.jpg",
    "aquario-de-sao-paulo": "2/24/Fachada_do_Aquário_de_São_Paulo_em_Janeiro_de_2026.jpg",
    "parque-cientec-da-usp": "6/66/Parque_Cientec_da_USP_-_46.jpg",
    "praca-da-se-y-catedral": "8/81/Catedral_da_Sé,_São_Paulo.jpg",
    "theatro-municipal": "b/bc/Teatro_Municipal_de_São_Paulo_8.jpg",
    "edificio-copan": "!5/55/Edifício_Copan,_SP.jpg",
    "farol-santander": "d/d3/Foto_Farol_Santander_-_Edifício_Altino_Arantes-02.jpg",
    "museu-da-lingua-portuguesa": "7/7a/Museu_da_Lingua_Portuguesa_2026.jpg",
    "museu-de-arte-sacra": "b/bc/Museu_de_Arte_Sacra_de_São_Paulo.jpg",
    "estacao-da-luz": "2/2d/Vista_da_Estação_da_Luz,_São_Paulo_SP.jpg",
    "catavento-cultural": "8/8d/Palácio_das_Indústrias,_São_Paulo.jpg",
    "edificio-italia-terraco-italia": "!8/80/Edifício_Itália,_SP.jpg",
    "padaria-bella-paulista": "8/83/Padaria_Bella_Paulista_03.jpg",
    "guaruja": "f/ff/Santos_-_Guarujá_(March_2023)_07.jpg",
    "pedra-grande-cantareira": "b/bc/Parque_Estadual_da_Cantareira.jpg",
    "autodromo-de-interlagos": "e/ed/Autódromo_de_Interlagos_em_Dezembro_de_2023.jpg",
    "cine-belas-artes": "e/ea/Novo_Cine_Belas_Artes_-_São_Paulo-SP.jpg",
    "cine-marquise": "b/b4/Cine_Marquise_Paulista_01.jpg",
    "auditorio-ibirapuera": "e/ea/Auditório_Ibirapuera_Parque_do_Ibirapuera_São_Paulo_2019-6180.jpg",
    "centro-cultural-sao-paulo": "!5/56/CCSP_05.JPG",
    "cripta-de-la-catedral-da-se": "9/92/Catedral_da_Sé_13.Nov.2022.jpg",
    "expresso-turistico-tren-desde-la-luz": "3/3f/Estaçao_jundiai_16.jpg",
    "allianz-parque-tour": "0/0c/Allianz_Parque_2025.jpg",
    "brunch-en-la-catedral-da-se": "9/92/Catedral_da_Sé_13.Nov.2022.jpg",
    "hopi-hari": "9/9b/Entrada_Hopi_Hari_(2018).jpg",
    "museu-de-arte-contemporanea-mac-usp": "!2/2d/MAC-USP,_fachada_6.JPG",
    "museu-de-imigracao-memorial-do-imigrante": "9/97/Immigration_Museum_of_the_State_of_São_Paulo_2017_032.jpg",
    "bunkyo-sociedad-brasilena-de-cultura-japonesa": "8/85/Museu_Histórico_da_Imigração_Japonesa_no_Brasil_01.jpg",
    "parque-estadual-da-cantareira": "b/bc/Parque_Estadual_da_Cantareira.jpg",
    "horto-florestal": "!f/f5/Palácio_do_Horto.jpg",
    "parque-do-carmo": "e/e8/Festa_das_Cerejeiras_2014_do_Parque_do_Carmo.jpg",
    "feira-oriental-feirinha-da-liberdade": "a/a5/Vista_do_Torii_da_Rua_Galvão_Bueno,_São_Paulo_SP.jpg",
    "rua-jose-paulino": "c/c0/Rua_José_Paulino_Bom_Retiro.JPG",
    "shopping-cidade-sao-paulo": "8/80/Shopping_Cidade_São_Paulo.jpg",
    "parque-ceret": "7/7f/Ceret_1.jpg",
    "renault-theater": "3/32/Teatro_Abril_(Paramount)_01.JPG",
    "tour-casa-do-povo-neo-quimica-arena": "!c/c6/ARENA_CORINTHIANS.jpg",
    "morumbis-tour": "7/77/Estádio_do_Morumbi.jpg",
    "kartodromo-granja-viana": "8/8d/Largada_Stock125_Foto_Claudio_Reis.jpg",
    "ponto-chic": "b/bd/Salada_completa_-_Ponto_Chic_(6601203517).jpg",
    "banri-hotel": "6/6f/Banri_(2602264397).jpg",
    "avenida-paulista": "a/ab/Vista_da_Avenida_Paulista_-_Sesc_Avenida_Paulista_por_Rodrigo_Tetsuo_Argenton_(1).jpg",
    "casa-das-rosas": "8/82/Casa_das_Rosas,_São_Paulo_-_2023-10-30_-_DSC09176.jpg",
    "japan-house": "f/f6/Japan_House_(4).jpg",
    "centro-cultural-fiesp": "d/da/Fiesp_building_10.jpg",
    "instituto-tomie-ohtake": "d/d5/Tomie_Ohtake_Institute_building.jpg",
    "museu-da-casa-brasileira": "5/5a/Museu_da_Casa_Brasileira_2018_107.jpg",
    "beco-do-batman": "7/70/Beco_do_Batman_-_Vila-Madalena,_São_Paulo_-_SP_07.jpg",
    "parque-ibirapuera": "1/11/Parque_do_ibirapuera_visto_do_céu.jpg",
    "museo-afro-brasil": "8/8e/Museu_Afro_Brasil_3.JPG",
    "monumento-as-bandeiras": "6/6b/00_1867_São_Paulo_-_Monumento_às_Bandeiras.jpg",
    "museu-do-ipiranga": "0/02/Acervo_do_Museu_Paulista_-_São_Paulo_-_20230301172625.jpg",
    "mosteiro-de-sao-bento": "d/d3/MosteiroSBento-SP.jpg",
    "vale-do-anhangabau": "0/07/Anhangabaú_panorama.jpg",
    "pinacoteca-do-estado": "c/c4/Pinacoteca_de_São_Paulo,_Brazil.jpg",
    "jardim-da-luz": "b/b1/Pracadaluz.jpg",
    "memorial-da-resistencia": "e/e4/Memorial_da_Resistência_04.jpg",
    "patio-do-colegio-y-museu-anchieta": "5/5c/Pátio_do_Colégio_-_São_Paulo_-_20240717114112.jpg",
    "museu-do-futebol-pacaembu": "d/d9/Estadio_Municipal_do_Pacaembú._-_panoramio.jpg",
    "memorial-da-america-latina": "3/36/Memorial_da_América_Latina_em_São_Paulo_Brasil.jpg",
    "liberdade": "1/14/Feira_da_liberdade_são_paulo_rua.jpg",
    "bixiga-bela-vista": "6/6c/Villa_Tavola,_Rua_Treze_de_Maio_(Bixiga).JPG",
    "mercado-municipal-mercadao": "d/de/Mercado_Municipal,_fachada_rua_da_Cantareira_2.JPG",
    "bar-estadao": "3/34/Webysther_20160305155145_-_Bar_e_Lanches_Estadão.jpg",
    "terraco-italia": "2/22/Edifício_Itália_views_2018_033.jpg",
    "skye-hotel-unique": "d/d4/Hotel_Unique,_Ruy_Ohtake_(5878056631).jpg",
    "simba-safari-zoologico": "5/5b/Zoo_Safari_-_panoramio.jpg",
    "embu-das-artes": "7/7c/Embu-sp-br02.jpg",
    "santana-de-parnaiba": "3/38/Webysther_20190718092638_-_Santana_de_Parnaíba.jpg",
    "paranapiacaba": "5/5f/Estação_de_Paranapiacaba_2.jpg",
    "hotel-unique": "d/d4/Hotel_Unique,_Ruy_Ohtake_(5878056631).jpg",
    "feira-de-artesanato-de-la-praca-da-republica": "2/24/Webysther_20190304125633_-_Praça_da_República.jpg",
    "rua-25-de-marco": "c/c4/Rua_25_de_março_(2008).jpg",
    "galeria-do-rock": "d/d0/Galeria_do_Rock_na_Virada_Cultural.jpg",
    "shopping-center-3": "a/ae/Shopping_Center_3.JPG",
    "shopping-frei-caneca": "b/b8/Shopping_Frei_Caneca.JPG",
    "shopping-patio-higienopolis": "6/6d/Shopping_Higienópolis_070912_REFON_1.JPG",
    "shopping-ibirapuera": "b/b7/Shopping-ibirapuera.JPG",
    "morumbi-shopping": "d/d2/Morumbi_Shopping.jpg",
    "jk-iguatemi": "4/48/Shopping_JK.JPG",
    "parque-villa-lobos": "b/b2/São_Paulo_Skyline_Marginal_Pinheiros.JPG",
    "estadio-do-pacaembu": "d/d9/Estadio_Municipal_do_Pacaembú._-_panoramio.jpg",
    "estadio-do-caninde": "e/ec/Estádio_do_Caninde.jpg",
    "espaco-petrobras-de-cinema": "0/00/Espaço_Itaú_Augusta_-_Decoração_do_teto.jpg",
    "reserva-cultural": "f/ff/Entrada_do_Reserva_Cultural_(3389172409).jpg",
    "cinemateca-brasileira": "d/d3/Cinemateca_Brasileira,_Lg._Sen._Raul_Cardoso_-_panoramio.jpg",
    "sala-sao-paulo": "f/ff/Sala_São_Paulo_(16627058179).jpg",
    "vibra-sao-paulo": "0/07/Credicardhall-sao-paulo.JPG",
    "centro-cultural-banco-do-brasil": "7/76/Centro_Cultural_Banco_do_Brasil_-_São_Paulo_-_20240717112619.jpg",
    "biblioteca-mario-de-andrade": "6/6a/Bibmarioandrade001.jpg",
  },

  stations: {
    "Línea 1 Azul": [["Ana Rosa", -23.58127, -46.63835], ["Armênia", -23.52550, -46.62935], ["Carandiru", -23.50916, -46.62493], ["Conceição", -23.63499, -46.64128], ["Jabaquara - Comitê Paralímpico Brasileiro", -23.64634, -46.64103], ["Japão - Liberdade", -23.55496, -46.63572], ["Jardim São Paulo - Ayrton Senna", -23.49248, -46.61704], ["Luz", -23.53707, -46.63364], ["Parada Inglesa", -23.48650, -46.60860], ["Paraíso", -23.57542, -46.64080], ["Portuguesa - Tietê", -23.51564, -46.62513], ["Praça da Árvore", -23.61044, -46.63790], ["Santa Cruz", -23.59905, -46.63667], ["Santana", -23.50207, -46.62472], ["Saúde – Ultrafarma", -23.61823, -46.63917], ["São Bento", -23.54411, -46.63415], ["São Joaquim", -23.56156, -46.63859], ["São Judas", -23.62580, -46.64090], ["Sé", -23.55064, -46.63280], ["Tiradentes", -23.53096, -46.63217], ["Tucuruvi", -23.48008, -46.60325], ["Vergueiro - Sebrae", -23.56871, -46.63990], ["Vila Mariana", -23.58919, -46.63465]],
    "Línea 2 Verde": [["Alto do Ipiranga", -23.60221, -46.61246], ["Ana Rosa", -23.58139, -46.63843], ["Brigadeiro", -23.56854, -46.64768], ["Chácara Klabin", -23.59239, -46.63062], ["Clínicas", -23.55398, -46.67095], ["Consolação", -23.55774, -46.66049], ["Paraíso", -23.57535, -46.64090], ["Sacomã", -23.60126, -46.60258], ["Santos - Imigrantes", -23.59574, -46.62095], ["Santuário Nossa Senhora de Fátima - Sumaré", -23.55095, -46.67766], ["Tamanduateí", -23.59279, -46.58957], ["Trianon-Masp", -23.56324, -46.65419], ["Vila Madalena", -23.54643, -46.69078], ["Vila Prudente", -23.58442, -46.58196]],
    "Línea 3 Roja": [["Anhangabaú", -23.54801, -46.63903], ["Artur Alvim", -23.54031, -46.48472], ["Belém", -23.54298, -46.58953], ["Bresser-Mooca", -23.54641, -46.60704], ["Brás", -23.54792, -46.61580], ["Carrão – Assaí Atacadista", -23.53794, -46.56426], ["Corinthians-Itaquera", -23.54234, -46.47107], ["Guilhermina-Esperança", -23.52940, -46.51660], ["Marechal Deodoro", -23.53391, -46.65578], ["Palmeiras - Barra Funda", -23.52603, -46.66746], ["Patriarca • Vila Ré", -23.53119, -46.50156], ["Pedro II", -23.54972, -46.62594], ["Penha - Lojas Besni", -23.53359, -46.54249], ["República", -23.54412, -46.64303], ["Santa Cecília", -23.53934, -46.64897], ["Sé", -23.55076, -46.63292], ["Tatuapé", -23.54055, -46.57645], ["Vila Matilde", -23.53196, -46.53087]],
    "Línea 4 Amarilla": [["Butantã", -23.57182, -46.70809], ["Faria Lima - PagBank", -23.56720, -46.69402], ["Fradique Coutinho", -23.56622, -46.68419], ["Higienópolis-Mackenzie (Linha 4)", -23.54894, -46.65230], ["Luz", -23.53624, -46.63455], ["Oscar Freire", -23.56068, -46.67196], ["Paulista", -23.55522, -46.66231], ["Pinheiros", -23.56721, -46.70195], ["República", -23.54402, -46.64264], ["São Paulo – Morumbi", -23.58622, -46.72381], ["São Paulo-Morumbi", -23.58627, -46.72380], ["Vila Sônia - Professora Elizabeth Tenreiro", -23.59342, -46.73482]],
    "Línea 5 Lila": [["AACD – Servidor", -23.59785, -46.65231], ["Adolfo Pinheiro - Unisa", -23.65008, -46.70419], ["Alto da Boa Vista", -23.64129, -46.69917], ["Borba Gato", -23.63356, -46.69287], ["Brooklin", -23.62664, -46.68794], ["Campo Belo", -23.61875, -46.68225], ["Campo Limpo", -23.64888, -46.75873], ["Capão Redondo", -23.65886, -46.76775], ["Chácara Klabin", -23.59295, -46.63091], ["Eucaliptos", -23.60976, -46.66851], ["Giovanni Gronchi", -23.64404, -46.73373], ["Hospital São Paulo", -23.59821, -46.64557], ["Largo Treze", -23.65447, -46.71012], ["Moema", -23.60386, -46.66218], ["Santa Cruz", -23.59853, -46.63723], ["Santo Amaro", -23.65569, -46.72092], ["Vila das Belezas", -23.64028, -46.74577]]
  }
};
