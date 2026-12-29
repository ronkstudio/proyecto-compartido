/* Desafíos por ciudad (tarjeta #471): retos para chicos (y grandes) con lugares que ya están en la guía.
   Al cumplir uno se gana un sello en el pasaporte (#/pasaporte). Los textos de cada modelo están en js/desafios.js.

   Cada fila: [modelo, cuántos lugares hay que visitar, [lugares]]. Los lugares son el nombre interno (como en data/<ciudad>-coords.js).
   Modelos: iconos, mirador, museo, parque, comida, dulce, mercado, historia, agua, animales, cupulas, barrio.
   Si una revisión saca un lugar, el desafío sigue andando: se cuenta sobre los que quedan.
   Para sumar una ciudad: agregar su bloque acá (8 a 12 desafíos), sin bares ni salidas de noche. Se eligieron las 10 ciudades con más lugares. */
window.DESAFIOS = {
  caba: [
    ["iconos", 3, ["obelisco-y-avenida-corrientes", "palacio-barolo", "plaza-de-mayo-y-casa-rosada", "cementerio-de-la-recoleta"]],
    ["mirador", 1, ["palacio-barolo", "torre-monumental", "galeria-guemes-y-su-mirador"]],
    ["museo", 2, ["planetario-galileo-galilei", "museo-argentino-de-ciencias-naturales", "buque-museo-fragata-presidente-sarmiento", "la-bombonera-y-museo-de-la-pasion-boquense", "museo-nacional-de-bellas-artes"]],
    ["parque", 2, ["bosques-de-palermo-y-rosedal", "jardin-japones", "ecoparque", "reserva-ecologica-costanera-sur"]],
    ["comida", 1, ["pizzeria-guerrin", "el-cuartito", "don-julio", "parrilla-pena"]],
    ["dulce", 1, ["cadore", "rapanui", "scannapieco", "obrador-florida"]],
    ["mercado", 1, ["san-telmo-y-la-feria-de-los-domingos", "mercado-de-san-telmo", "feria-de-mataderos", "feria-de-plaza-francia"]],
    ["historia", 2, ["cabildo-de-buenos-aires", "plaza-de-mayo-y-casa-rosada", "cementerio-de-la-recoleta", "palacio-de-aguas-corrientes"]],
    ["agua", 1, ["paseo-en-barco-por-el-rio-de-la-plata", "costanera-norte", "parque-de-los-ninos"]],
    ["animales", 1, ["museo-de-los-ninos", "centro-cultural-de-la-ciencia-c3", "prohibido-no-tocar", "planetario-galileo-galilei", "ecoparque"]],
    ["cupulas", 2, ["catedral-metropolitana", "centro-cultural-recoleta-y-basilica-del-pilar", "basilica-de-san-francisco", "centro-cultural-islamico-rey-fahd"]],
    ["barrio", 1, ["paseo-de-la-historieta-y-mafalda", "caminito"]]
  ],
  singapur: [
    ["iconos", 2, ["chinatown", "little-india", "mezquita-del-sultan", "jardin-botanico-de-singapur"]],
    ["mirador", 1, ["marina-bay-sands", "singapore-flyer", "merlion-park"]],
    ["museo", 1, ["museo-artscience"]],
    ["parque", 2, ["gardens-by-the-bay", "jardin-botanico-de-singapur", "marina-barrage"]],
    ["comida", 1, ["maxwell-food-centre", "lau-pa-sat", "tekka-centre", "chinatown-complex"]],
    ["mercado", 1, ["bugis-street", "tekka-centre", "haji-lane", "arab-street"]],
    ["historia", 2, ["chinatown", "little-india", "kampong-glam"]],
    ["agua", 1, ["paseo-en-barco-por-el-rio-singapur", "caminata-por-el-rio-singapur"]],
    ["animales", 1, ["singapore-oceanarium", "universal-studios-singapore", "adventure-cove-waterpark", "pororo-park"]],
    ["cupulas", 2, ["mezquita-del-sultan", "templo-thian-hock-keng", "templo-sri-mariamman", "templo-y-museo-de-la-reliquia-del-diente-de-buda"]]
  ],
  dubai: [
    ["iconos", 3, ["burj-khalifa", "fuente-de-dubai", "marco-de-dubai", "museo-del-futuro", "burj-al-arab"]],
    ["mirador", 1, ["burj-khalifa", "marco-de-dubai", "ain-dubai"]],
    ["museo", 1, ["museo-del-futuro", "museo-de-dubai"]],
    ["parque", 1, ["parque-zabeel", "parque-safa", "dubai-garden-glow", "parque-burj"]],
    ["comida", 1, ["amanos-restaurant-and-cafe", "b-to-b-lebanese-restaurant", "afghan-khorasan-restaurant", "tibba-restaurant-for-mandi-and-madhbi-business-bay"]],
    ["mercado", 2, ["zoco-del-oro", "zoco-de-las-especias", "madinat-jumeirah", "souk-al-bahar"]],
    ["historia", 1, ["barrio-historico-de-al-fahidi", "torre-del-reloj-de-deira"]],
    ["agua", 1, ["paseo-en-abra-por-el-creek", "playa-de-jumeirah", "paseo-de-dubai-marina", "palm-jumeirah"]],
    ["animales", 1, ["acuario-de-dubai", "dolphinarium-de-dubai", "the-green-planet"]],
    ["cupulas", 1, ["mezquita-de-jumeirah", "gran-mezquita-de-dubai", "mezquita-al-farooq-omar-bin-al-khattab"]]
  ],
  berlin: [
    ["iconos", 3, ["puerta-de-brandeburgo", "torre-de-television", "isla-de-los-museos", "catedral-de-berlin", "palacio-de-charlottenburg"]],
    ["mirador", 1, ["reichstag-y-su-cupula", "torre-de-television", "columna-de-la-victoria", "weltballon-el-globo-mirador"]],
    ["museo", 2, ["museo-aleman-de-la-tecnica", "museo-de-historia-natural", "ddr-museum", "futurium", "computerspielemuseum"]],
    ["parque", 2, ["tiergarten", "tempelhofer-feld", "volkspark-friedrichshain", "jardines-del-mundo"]],
    ["comida", 1, ["curry-36", "konnopke-s-imbiss", "max-und-moritz", "henne"]],
    ["dulce", 1, ["jones-ice-cream", "rausch-schokoladenhaus", "konditorei-buchwald"]],
    ["mercado", 1, ["markthalle-neun", "mercado-turco-del-maybachufer", "mercado-de-pulgas-del-mauerpark", "mercado-de-winterfeldtplatz"]],
    ["historia", 2, ["memorial-del-muro-de-berlin", "east-side-gallery", "ciudadela-de-spandau", "puerta-de-brandeburgo"]],
    ["agua", 1, ["paseo-en-barco-por-el-spree", "treptower-park", "puente-oberbaum"]],
    ["animales", 1, ["zoologico-de-berlin", "acuario-de-berlin", "tierpark-berlin"]],
    ["cupulas", 1, ["catedral-de-berlin", "iglesia-del-recuerdo", "catedral-francesa", "nikolaikirche"]],
    ["barrio", 2, ["nikolaiviertel", "hackesche-hofe", "unter-den-linden", "karl-marx-allee"]]
  ],
  estambul: [
    ["iconos", 3, ["santa-sofia", "mezquita-azul", "palacio-de-topkap", "cisterna-basilica", "torre-de-galata"]],
    ["mirador", 1, ["torre-de-galata", "torre-de-caml-ca", "mirador-de-sapphire"]],
    ["museo", 1, ["museo-rahmi-m-koc", "museo-del-juguete", "museo-del-ferrocarril", "museo-de-historia-de-la-ciencia-islamica"]],
    ["parque", 1, ["parque-gulhane", "miniaturk", "parque-y-ld-z", "parque-emirgan-emirgan-korusu"]],
    ["comida", 1, ["hunkar", "hac-abdullah", "pudding-shop"]],
    ["mercado", 1, ["gran-bazar", "bazar-de-las-especias", "mercado-de-kad-koy", "bazar-arasta"]],
    ["historia", 2, ["palacio-de-topkap", "palacio-de-dolmabahce", "hipodromo-de-constantinopla", "fortaleza-de-rumelihisar"]],
    ["agua", 1, ["torre-de-la-doncella", "ortakoy", "puente-de-galata"]],
    ["animales", 1, ["delfinario-de-estambul", "museo-de-historia-de-la-ciencia-islamica"]],
    ["cupulas", 2, ["mezquita-de-suleymaniye", "mezquita-nueva", "mezquita-de-rustem-pasha", "iglesia-de-san-salvador-en-chora"]],
    ["barrio", 1, ["balat", "ortakoy"]]
  ],
  paris: [
    ["iconos", 2, ["torre-eiffel", "arco-del-triunfo", "opera-garnier", "catedral-de-notre-dame"]],
    ["mirador", 1, ["torre-eiffel", "arco-del-triunfo", "cupula-del-sagrado-corazon", "terraza-de-las-galerias-lafayette"]],
    ["museo", 2, ["gran-galeria-de-la-evolucion", "museo-del-louvre", "museo-de-orsay", "atelier-des-lumieres", "ciudad-de-las-ciencias-y-de-la-industria"]],
    ["parque", 2, ["jardin-de-luxemburgo", "jardin-des-plantes", "parque-de-la-villette", "jardin-de-las-tullerias"]],
    ["comida", 1, ["bouillon-chartier", "chez-janou", "le-comptoir-du-relais"]],
    ["dulce", 1, ["angelina", "berthillon", "du-pain-et-des-idees", "poilane"]],
    ["mercado", 1, ["marche-d-aligre", "marche-bastille", "marche-raspail", "marche-president-wilson"]],
    ["historia", 2, ["los-invalidos-y-la-tumba-de-napoleon", "panteon", "la-conciergerie", "catacumbas-de-paris"]],
    ["agua", 1, ["bateaux-mouches", "batobus", "orillas-del-sena", "vedettes-du-pont-neuf"]],
    ["animales", 1, ["jardin-d-acclimatation", "menagerie-del-jardin-des-plantes", "aquarium-de-paris", "ciudad-de-las-ciencias-y-de-la-industria"]],
    ["cupulas", 2, ["catedral-de-notre-dame", "sainte-chapelle", "basilica-del-sagrado-corazon", "iglesia-de-saint-sulpice"]],
    ["barrio", 1, ["isla-saint-louis", "canal-saint-martin", "galerie-vivienne", "coulee-verte-rene-dumont"]]
  ],
  roma: [
    ["iconos", 3, ["coliseo", "panteon", "fontana-di-trevi", "plaza-de-espana", "castillo-sant-angelo"]],
    ["mirador", 1, ["castillo-sant-angelo", "altar-de-la-patria", "basilica-de-san-pedro", "palatino"]],
    ["museo", 1, ["museos-vaticanos-y-capilla-sixtina", "museos-capitolinos", "galeria-borghese"]],
    ["parque", 1, ["villa-borghese", "villa-doria-pamphilj", "parque-de-los-acueductos", "villa-torlonia"]],
    ["comida", 1, ["da-enzo-al-29", "armando-al-pantheon", "felice-a-testaccio"]],
    ["dulce", 1, ["giolitti", "fatamorgana", "gelateria-del-teatro", "come-il-latte"]],
    ["mercado", 1, ["campo-de-fiori", "mercado-de-testaccio", "mercado-trionfale"]],
    ["historia", 2, ["coliseo", "foro-romano", "palatino", "termas-de-caracalla", "mercados-de-trajano"]],
    ["animales", 1, ["bioparco", "explora", "technotown"]],
    ["cupulas", 2, ["basilica-de-san-pedro", "panteon", "santa-maria-in-trastevere", "san-luis-de-los-franceses"]],
    ["barrio", 2, ["piazza-navona", "trastevere", "piazza-del-popolo", "campo-de-fiori"]]
  ],
  viena: [
    ["iconos", 3, ["catedral-de-san-esteban", "palacio-de-schonbrunn", "belvedere-superior", "casa-hundertwasser", "museo-de-historia-del-arte"]],
    ["mirador", 1, ["noria-gigante-del-prater", "donauturm", "torre-sur-de-la-catedral", "kahlenberg"]],
    ["museo", 2, ["museo-tecnico-de-viena", "museo-de-historia-natural", "museo-de-historia-del-arte", "albertina"]],
    ["parque", 1, ["stadtpark", "volksgarten", "wurstelprater"]],
    ["comida", 1, ["figlmuller", "schnitzelwirt", "plachutta-wollzeile", "amerlingbeisl"]],
    ["dulce", 1, ["demel", "gerstner", "eissalon-am-schwedenplatz", "zanoni-zanoni"]],
    ["mercado", 1, ["naschmarkt", "karmelitermarkt", "brunnenmarkt-y-yppenplatz"]],
    ["historia", 2, ["palacio-de-schonbrunn", "apartamentos-imperiales-del-hofburg", "belvedere-inferior", "hermesvilla"]],
    ["agua", 1, ["barco-por-el-canal-y-el-danubio-ddsg"]],
    ["animales", 1, ["zoologico-de-schonbrunn", "planetario-del-prater", "museo-tecnico-de-viena"]],
    ["cupulas", 2, ["catedral-de-san-esteban", "iglesia-de-san-carlos-borromeo", "peterskirche", "votivkirche"]]
  ],
  venecia: [
    ["iconos", 3, ["piazza-san-marco", "basilica-di-san-marco", "ponte-di-rialto", "palazzo-ducale", "campanile-di-san-marco"]],
    ["mirador", 1, ["campanile-di-san-marco", "scala-contarini-del-bovolo", "campanile-di-san-giorgio-maggiore"]],
    ["museo", 1, ["museo-di-storia-naturale", "museo-storico-navale", "gallerie-dell-accademia", "collezione-peggy-guggenheim"]],
    ["parque", 1, ["giardini-napoleonici", "giardini-papadopoli", "parco-savorgnan"]],
    ["comida", 1, ["trattoria-alla-madonna", "osteria-al-squero"]],
    ["dulce", 1, ["pasticceria-tonolo", "pasticceria-rizzardini", "rosa-salva", "caffe-florian"]],
    ["mercado", 1, ["mercado-de-rialto", "strada-nova", "mercerie"]],
    ["historia", 2, ["palazzo-ducale", "ca-rezzonico", "scuola-grande-di-san-rocco", "torre-dell-orologio"]],
    ["agua", 1, ["paseo-en-gondola", "fondamenta-della-misericordia"]],
    ["cupulas", 2, ["basilica-di-san-marco", "santa-maria-della-salute", "basilica-dei-frari", "basilica-di-san-giorgio-maggiore"]],
    ["barrio", 1, ["isola-di-burano"]]
  ],
  pekin: [
    ["iconos", 3, ["ciudad-prohibida", "plaza-de-tiananmen", "templo-del-cielo", "palacio-de-verano", "estadio-nacional-nido-de-pajaro"]],
    ["mirador", 1, ["parque-jingshan", "torres-del-tambor-y-de-la-campana", "zhengyangmen"]],
    ["museo", 1, ["museo-de-ciencia-y-tecnologia-de-china", "museo-de-historia-natural-de-pekin", "antiguo-observatorio", "museo-nacional-de-china"]],
    ["parque", 2, ["parque-beihai", "parque-jingshan", "parque-ritan", "parque-zhongshan"]],
    ["comida", 1, ["siji-minfu", "huguosi-xiaochi", "bianyifang", "yaoji-chaogan"]],
    ["dulce", 1, ["daoxiangcun", "nailao-wei"]],
    ["mercado", 1, ["panjiayuan", "calle-niujie", "calle-huguosi"]],
    ["historia", 2, ["ciudad-prohibida", "palacio-de-verano", "mansion-del-principe-gong", "ruinas-del-antiguo-palacio-de-verano"]],
    ["animales", 1, ["zoologico-de-pekin", "acuario-de-pekin", "planetario-de-pekin", "teatro-de-titeres-de-china"]],
    ["cupulas", 2, ["templo-del-cielo", "templo-de-los-lamas", "templo-de-confucio-y-guozijian", "templo-de-la-nube-blanca"]],
    ["barrio", 1, ["nanluoguxiang", "wudaoying-hutong", "dashilan", "calle-guozijian"]]
  ]
};
