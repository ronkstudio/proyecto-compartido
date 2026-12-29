# Fuentes de Nueva York (tarjeta #272)

Leídas el 2/12/2026:
- https://www.mta.info/fares-tolls — se paga tocando con tarjeta sin contacto, celular u OMNY Card.
- https://www.mta.info/guides/airports/jfk y /newark-ewr — cómo llegar a JFK (subte + AirTrain, LIRR + AirTrain) y a Newark (NJ Transit, PATH + bus 62).
- https://www.nyctourism.com/ — los cinco distritos.

No se pudieron leer (pendientes): travel.state.gov (403, ESTA), nycgo.com (certificado vencido), números 911/311 en nyc.gov.

## Lugares verificados en OpenStreetMap (Nominatim, 2/12/2026, tanda 1)

Existen y caen en Nueva York. Falta escribir sus filas en data/nuevayork-lugares.js. id, latitud, longitud:

```
estatua-de-la-libertad	40.6892532	-74.0445482
ellis-island	40.6991311	-74.0395482
empire-state	40.7484421	-73.9856589
top-of-the-rock	40.7590344	-73.9793952
summit-one-vanderbilt	40.7528374	-73.9785218
one-world-observatory	40.7129490	-74.0130438
memorial-911	40.7113675	-74.0132704
central-park	40.7827725	-73.9653627
puente-de-brooklyn	40.7057498	-73.9962765
times-square	40.7570095	-73.9859724
grand-central	40.7526944	-73.9772530
high-line	40.7477038	-74.0048912
met	40.7794396	-73.9633825
museo-de-historia-natural	40.7811007	-73.9742362
guggenheim	40.7829932	-73.9589250
whitney	40.7396451	-74.0089210
the-cloisters	40.8648286	-73.9317130
museo-del-barrio	40.7931208	-73.9513351
tenement-museum	40.7187837	-73.9900266
st-patricks	40.7585578	-73.9763641
rockefeller-center	40.7592576	-73.9799569
chrysler	40.7516028	-73.9753441
washington-square	40.7308955	-73.9976000
bryant-park	40.7537509	-73.9835428
brooklyn-bridge-park	40.6982888	-73.9999297
dumbo	40.7035306	-73.9895592
prospect-park	40.6617743	-73.9710896
jardin-botanico-brooklyn	40.6676619	-73.9636261
museo-de-brooklyn	40.6709546	-73.9632948
jardin-botanico-bronx	40.8622431	-73.8771541
zoo-del-bronx	40.8493045	-73.8771379
yankee-stadium	40.8295828	-73.9265212
moma-ps1	40.7455823	-73.9474668
noguchi	40.7669901	-73.9376072
museum-of-the-moving-image	40.7561949	-73.9240069
citi-field	40.7570308	-73.8457626
ferry-staten-island	40.7009643	-74.0130554
katz	40.7223431	-73.9873530
joes-pizza	40.7305674	-74.0020920
lombardis	40.7215933	-73.9956147
di-fara	40.6250470	-73.9614948
grimaldis	40.7025856	-73.9932350
russ-daughters	40.7225826	-73.9881925
ess-a-bagel	40.7486317	-73.9893492
chelsea-market	40.7420513	-74.0048973
xi-an-famous-foods	40.7578902	-73.8295372
levain-bakery	40.7815243	-73.9792638
nom-wah	40.7144593	-73.9981968
peter-luger	40.7098661	-73.9625564
the-russian-tea-room	40.7650339	-73.9793005
sylvia	40.8086285	-73.9445189
red-rooster	40.8079659	-73.9449105
le-bernardin	40.7613945	-73.9816910
per-se	40.7682549	-73.9828519
eleven-madison-park	40.7415982	-73.9871904
gramercy-tavern	40.7383894	-73.9884140
balthazar	40.7226578	-73.9981644
carbone	40.7280028	-74.0002252
smorgasburg	40.6589441	-73.9664547
eataly	40.7422130	-73.9895802
veniero	40.7294715	-73.9844822
mamoun	40.7302366	-74.0004281
momofuku-noodle	40.7291861	-73.9843786
astoria-seafood	40.7788277	-73.9226552
```

No aparecieron con esa consulta (probar de nuevo con otro nombre): Edge, MoMA, Frick, Intrepid, Biblioteca Pública, Little Island, Flushing Meadows, Snug Harbor, Wall Street, Absolute Bagels, Los Tacos No. 1, Halal Guys, Shake Shack Madison, Joe's Shanghai, Junior's, Ippudo, Jackson Diner, Flatiron y Coney Island (coordenadas erróneas, descartadas).

## Lugares verificados en OpenStreetMap, tanda 2 (Nominatim, 2/12/2026)

Existen y caen en Nueva York o sus alrededores (excursiones). Lo que Nominatim no encontró se dejó afuera por ahora y se reintenta con Overpass: Edge (Hudson Yards), Joe's Shanghai, Nathan's Famous, Shake Shack, Absolute Bagels, Masa, Jackson Diner, Bemelmans Bar, Rainbow Room, The Carlyle, Greenmarket de Union Square, Artists & Fleas, Bloomingdale's, Tiffany, Cartier, Hudson News, bodegas de Chinatown, Loeb Boathouse, Rucker Park, Citi Bike, Metropolitan Opera, Delacorte, SummerStage, Big Apple Greeter, NYC Ferry, Bike and Roll, Liberty Helicopters.
Las descripciones de la tanda 2 son generales y sin horarios ni precios; pendiente contrastarlas con webs oficiales en la corrida de textos.

## Lugares verificados en OpenStreetMap, tanda 4 (Nominatim y Overpass, 2/12/2026)

Existen y caen en Nueva York o sus alrededores: Roosevelt Island Tramway, Downtown Manhattan Heliport, Brooklyn Brewery, Central Park Tennis Center, MetLife Stadium, Belmont Park, The Rink at Rockefeller Center, Pier 25 (Hudson River Park), New York Botanical Garden, Brooklyn Botanic Garden, Brooklyn Bridge Park, Hudson River Park, Rockaway Beach, Jacob Riis Park, Please Don't Tell, Bowery Ballroom, Hermès (Madison Avenue), Fairway Market, Key Food, Barney Greengrass, Bronx Zoo.
Bodegas y delis (tienda de barrio, `shop=convenience` en OpenStreetMap): Hanover Gourmet Deli, Chelsea Gourmet Deli, Sunset Gourmet Deli, Soha Gourmet Market.
No aparecieron (se reintentan o se dejan afuera): Circle Line (ya cargada con otra búsqueda), Classic Harbor Line, Big Bus, Chelsea Piers Golf, Wollman Rink, Bloomingdale's, Tiffany, Cartier, Rainbow Room, Bemelmans Bar, Union Square Greenmarket.
Las descripciones son generales, sin horarios ni precios; pendiente contrastar con webs oficiales en la corrida de textos.

## Lugares verificados en OpenStreetMap, tanda 5 (Nominatim, 2/12/2026)

Existen y caen donde se indica (coordenadas para el paso 3):

```
liberty-state	40.7012953	-74.0526349
walkway	41.7105813	-73.9417999
jones-beach	40.5903821	-73.5463473
vanderbilt	41.7970380	-73.9420024
philipsburg	41.0886008	-73.8639840
massmoca	42.7012857	-73.1158854
phila	39.9655661	-75.1815202
newport-breakers	41.4697373	-71.2982119
mohonk	41.7764373	-74.1490884
kings-county	40.6997885	-73.9802043
navy-yard	40.6993266	-73.9755562
nbc-tour	40.7591232	-73.9795560
nordstrom	40.7666194	-73.9820476
ralph	40.7714825	-73.9654692
vuitton	40.7624493	-73.9734192
lucky-strike	40.7614528	-74.0009667
mckittrick	40.7506815	-74.0038103
rodgers	40.7590309	-73.9867479
gershwin	40.7623619	-73.9852044
cp-carousel	40.7699427	-73.9752475
coney-ferris	40.5740414	-73.9791450
brooklyn-flea	40.5743088	-73.9838191
```

No aparecieron (se reintentan o se dejan afuera): Edge de Hudson Yards, Le Bain, Overstory, Rainbow Room, Bemelmans Bar, Statue City Cruises, Spirit Cruises, Bloomingdale's, Tiffany, Cartier, Kykuit, Boscobel, Lyndhurst, Olana, Hunter Mountain. Las descripciones son generales, sin horarios ni precios; pendiente contrastar con webs oficiales.

## Tanda 6 (OpenStreetMap, Nominatim, 2/12/2026): id, latitud, longitud

```
carnegie-hall	40.7650300	-73.9798868
lincoln-center	40.7725184	-73.9842184
seaglass-carousel	40.7021621	-74.0150044
radio-city-visita	40.7598116	-73.9792791
helipuerto-calle-30	40.7552901	-74.0067406
lyndhurst	41.0539676	-73.8673634
wolffer-estate	40.9440882	-72.2741646
mirbeau-rhinebeck	41.9257660	-73.9144188
blantyre-lenox	42.3367778	-73.2587564
van-cortlandt-golf	40.8872792	-73.8904568
madison-square-garden	40.7505129	-73.9935159
bethpage-black	40.7484602	-73.4612816
```
No aparecieron en el mapa y quedaron afuera: Metropolitan Opera (se ubicó el Lincoln Center), Skyports, NYC Ferry, Jane's Carousel, Gurney's, Kykuit, Boscobel.

## Corrida del 2/12/2026 (tarde)
- https://flynyon.com/ — vuelos en helicóptero con puertas abiertas para sacar fotos de Nueva York; ubicación en OpenStreetMap: Kearny Point, Nueva Jersey (fila "FlyNYON").
- https://www.nyc.gov/site/911reporting/index.page — el 911 lo operan en conjunto la policía (NYPD) y los bomberos (FDNY); la misma página enlaza al 311.
- https://esta.cbp.dhs.gov/ — sitio oficial del ESTA (Aduanas y Protección de Fronteras de EE. UU.); el contenido necesita JavaScript, así que las condiciones del trámite se confirman en esa web y no se detallan en la guía.
- Ubicaciones de los 247 lugares: OpenStreetMap (Nominatim) con geociudad.pl, 2/12/2026.

## Info completa (tarjeta #288, 3/12/2026)

- Curb: número del App Store (iTunes Search API) y página de Google Play revisados.
- 1-800-222-1222 (centro de toxicología): poison.org.

## Consulados (tarjeta #291, 3/12/2026)

- Chile: https://www.chile.gob.cl/nueva-york/sobre-el-consulado/donde-estamos/donde-estamos
- Uruguay: https://embassyofuruguay.us/newyork (enlazada por la cancillería uruguaya).
- Colombia: 10 East 46th Street, según un aviso de noviembre de 2022 del sitio nuevayork.consulado.gov.co, leído con el buscador (la web rechaza programas). **Confirmar a mano.**
- Ubicaciones: OpenStreetMap (Nominatim).

## Agenda de "Hoy" y desfiles (#304, 3/12/2026)
- Eventos públicos de los parques: NYC Parks Public Events – Upcoming 14 Days, datos abiertos de la Ciudad (https://data.cityofnewyork.us/d/w3wp-dpdi). Lo baja herramientas/armar-hoy-nuevayork.ps1 cada hora.
- Desfiles y carreras con calles cortadas: NYC Permitted Event Information (https://data.cityofnewyork.us/d/tvpp-9vvx). Lo usa herramientas/armar-avisos.ps1.

## Clima mes por mes (tarjeta #459)

- Temperatura máxima y mínima promedio y lluvia de cada mes (pantalla "¿Cuándo conviene ir?", `app/data/clima.js`): tabla "Climate" de la Wikipedia en inglés, https://en.wikipedia.org/wiki/Template:New_York_City_weatherbox (estación: New York (Belvedere Castle, Central Park), 1991–2020 normals). Bajado el 29/12/2026 con `herramientas/ciudad/clima.pl`.
- Meses con más o menos gente y mejores meses: lo que ya dice Info de esta ciudad ("Clima y cuándo venir"), con las fuentes de este archivo.
- Fiestas de cada mes: el calendario de la ciudad (`events` de `app/data/nuevayork-extra.js`).
