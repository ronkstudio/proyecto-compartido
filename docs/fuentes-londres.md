# Fuentes de Londres (tarjeta #246)

De dónde sale cada dato de Londres en la guía. Revisado entre el 25 y el 29/11/2026.

## Transporte

- **La web de TfL (tfl.gov.uk) y la de Visit London no se pudieron leer en forma automática**: piden una verificación anti-robots (Cloudflare) y no se salteó. Lo de pagar con la tarjeta sin contacto, el tope diario y semanal, el choque de tarjetas, la Oyster, la tarifa Hopper de los colectivos, que los colectivos no aceptan efectivo, el Night Tube (viernes y sábados en las líneas Central, Jubilee, Northern, Piccadilly y Victoria) y que los menores de 11 viajan gratis con un adulto **se escribió con lo que se sabe de TfL y hay que confirmarlo a mano en tfl.gov.uk desde el navegador**. Por eso en la app dice "si algo no coincide, valen los carteles del transporte y la web oficial".
- heathrow.com (leída en el navegador de la sesión, 25/11/2026): el aeropuerto y su página de trenes (Elizabeth line, Piccadilly line y Heathrow Express). Lo de Gatwick, Stansted, Luton y London City está en términos generales.
- Estaciones del metro por línea: **Wikidata** (25/11/2026), estaciones unidas a cada línea (propiedad "línea", P81) con su ubicación, porque los tres servidores de Overpass (OpenStreetMap) no respondían. Wikidata no une todas las estaciones a la Elizabeth line: se sumaron las del centro que comparte con el metro (Paddington, Bond Street, Tottenham Court Road, Farringdon, Whitechapel y Canary Wharf). Old Oak Common se sacó porque todavía no abre. 436 estaciones en 13 líneas.

## Entrada al país

- gov.uk, "Get an electronic travel authorisation (ETA)" (leída el 25/11/2026): la ETA la necesita la mayoría de los visitantes que no necesitan visa (Europa, Estados Unidos y otros), cada persona, chicos y bebés incluidos; hay que sacarla en gov.uk o en la app oficial y desconfiar de otras webs que cobran más. Algunas nacionalidades necesitan visa: se remite a "Check if you need a UK visa".
- App UK ETA: el número del App Store y el nombre en Google Play salen de los enlaces de gov.uk.

## Emergencias y salud

- nhs.uk, "When to use NHS 111" (25/11/2026): para qué sirve el 111 y que en una emergencia se llama al 999 o se va a A&E.
- 999 y 112 (emergencias), 101 (policía, no urgente), 0808 2000 247 (violencia doméstica, línea nacional) y 116 123 (Samaritans): números públicos del Reino Unido.

## Información turística, policía y hospitales

- OpenStreetMap con Nominatim (25/11/2026): City of London Information Centre (tourism=information) y el centro de visitantes del Old Royal Naval College en Greenwich.
- Comisarías (amenity=police): Charing Cross, Bishopsgate (Policía de la City), Kentish Town y Brixton. No se encontraron en OpenStreetMap las de Kensington y Holborn.
- Hospitales con guardia (amenity=hospital, emergency=yes): St Thomas', University College Hospital, St Mary's, Chelsea and Westminster y Royal London.

## Consulados

- Direcciones de la **lista oficial de embajadas del gobierno británico** (London Diplomatic List, gov.uk, noviembre de 2026), como en Tokio se usó la lista del gobierno japonés:
  - Argentina: Consulado General, 27 Three Kings Yard, W1K 4DF.
  - Brasil: Consulado General, 1-45 Durham Street, SE1 5JH (en la lista dice SE1; la calle está en Vauxhall, SE11).
  - Chile: Consulado General, 37-41 Old Queen Street, SW1H 9JA (mismo edificio que la embajada).
  - Colombia: Consulado General, 35 Portland Place, W1B 1AE.
  - España: Consulado General, 20 Draycott Place, SW3 2RZ.
  - Italia: Sección consular, Harp House, 83-86 Farringdon Street, EC4A 4BL.
  - México: Sección consular, 16 St George Street, W1S 1FD.
  - Perú: Embajada, 15 Buckingham Gate, SW1E 6LB.
  - Uruguay: Embajada, 150 Brompton Road, SW3 1HX.
  - Estados Unidos: Embajada, 33 Nine Elms Lane, SW11 7US.
- Ubicación: OpenStreetMap (office=diplomatic). En OpenStreetMap, Brasil (3 Vere Street) y Perú (52 Sloane Street) siguen en sus direcciones viejas: se usó la dirección de la lista oficial y la ubicación quedó aproximada.

## Lugares

- 167 lugares en `app/data/londres-lugares.js`. Cada uno se buscó por nombre y por dirección en OpenStreetMap (Nominatim, 25/11/2026) con `herramientas/ciudad/geociudad.pl`; los que no coincidían se corrigieron a mano con su ficha de OpenStreetMap (por ejemplo, el Connaught Bar había caído en un bar homónimo de Newham, Seven Sisters en la estación de Tottenham y los Cotswolds en Hatfield).
- 163 tienen ubicación; 4 tours sin punto fijo no la llevan.
- Cambio por OpenStreetMap: Masters Superfish está en el 191 de Waterloo Road (no en Lower Marsh).
- Excursiones: la ubicación es la del lugar (Bibury para los Cotswolds, el Seven Sisters Country Park para los acantilados).
- Para no escribir horarios exactos se sacó que Beigel Bake abre las 24 horas ("abre hasta muy tarde").

## Dietas

- Solo veganos marcados "diet:vegan=only" en OpenStreetMap, leídos con Nominatim (25/11/2026): Mildreds (Soho), Purezza (Camden), Unity Diner, Wulf & Lamb y Tofu Vegan (Commercial Street). No hay lugares sin TACC con fuente.

## Hoy en Londres

- Columbia Road Flower Market (domingos) y Maltby Street Market (sábados y domingos): horario del mercado en OpenStreetMap (opening_hours), 25/11/2026.
- Los días de antigüedades de Portobello (sábado) y Spitalfields (jueves) quedaron como consejo en la ficha, no en "Hoy": no se pudieron confirmar en una web oficial.

## Apps

- Número del App Store y nombre en Google Play: Citymapper (también en Wikidata), Uber, Bolt, FREENOW, Google Maps, Uber Eats, Too Good To Go y WhatsApp, los mismos que ya se revisaron para otras ciudades; OpenTable (apps.apple.com y play.google.com, 25/11/2026), Deliveroo (ya revisada) y UK ETA (enlaces de gov.uk). TfL Go no se cargó: no se pudo confirmar su número en las tiendas.

## Direcciones web

- Abiertas el 30/11/2026: heathrow.com, 111.nhs.uk, ee.co.uk, o2.co.uk, vodafone.co.uk, three.co.uk, europcar.co.uk, hertz.co.uk, avis.co.uk, sixt.co.uk, nationalrail.co.uk (y su página de problemas en los trenes) y timeout.com/london.
- tfl.gov.uk, visitlondon.com, gatwickairport.com y la denuncia online de met.police.uk responden con la verificación anti-robots (existen, pero no se pueden abrir desde un programa): revisarlas en el navegador.
- Las de las aerolíneas son las mismas que se revisaron para las otras ciudades. Google Noticias y Google Maps usan el mismo formato que en las otras ciudades.

## Fotos

- 136 fotos de Wikimedia Commons con licencia libre (30/11/2026): 120 candidatas de Wikidata (`fotos3.js`) y 47 de la tercera pasada (`fotos4.js`, modos "cerca" y "commons"). Se revisó cada una por el elemento de Wikidata del que sale o por el título de la foto, y a ojo con las miniaturas que se pudieron bajar (Wikimedia limitó mucho las descargas desde la sesión).
- Se descartaron las que mostraban otra cosa: un mapa de ferrocarril (Shoreditch), la calle Seven Dials (Hawksmoor y Seven Dials Market), la estación de Covent Garden y otra sucursal (Dishoom), un músico (100 Club), un pasaje al lado (Savoy), el Wembley viejo, un carruaje (Royal Albert Hall), una foto genérica (musicales), una vista aérea de la estación (andén 9¾), un cartel (Hampstead Heath), pubs, sinagogas y edificios vecinos (Golden Hind, Purezza, YHA, Zetter, Bao) y el centro de información del canal.
- 17 fotos miden menos de 960 px de ancho: van con "!" adelante para que la app use la original.

## Más fotos (tarjeta #254, 30/11/2026)

- 21 fotos más, revisadas a ojo una por una: de 136 a 157 lugares con foto.
- Por Wikidata (foto principal del elemento): The O2 ("Millennium Dome 2011"), la fachada del 100 Club, un barco de Thames Clippers (barco por el Támesis) y el pub Ten Bells (tour de Jack el Destripador: es el pub de la historia de las víctimas).
- Por búsqueda en Commons con el nombre (a través del servicio de consultas de Wikidata, porque Commons cortaba los pedidos directos): Seven Dials Market, Purezza Camden, Clink78, Lamb and Flag, Swift, Masters Super Fish (se ve el 191 de Waterloo Road), el carrito del andén 9¾, YHA London Central (el cartel de la puerta) y la vista desde Parliament Hill (Hampstead Heath, en vez del cartel de la entrada).
- Por la dirección del edificio en el título: The Hoxton Holborn ("199-206 High Holborn") y Wombat's (la entrada del viejo Sailors' Home de Dock Street, donde está el hostel).
- Tours y paseos sin punto fijo, con una foto de lo que se ve: turistas en Parliament Square (free tour de Westminster), un mural de Shoreditch, el mercado de Brick Lane (tour de comida), un colectivo rojo de dos pisos en Trafalgar Square, la calle de los teatros del West End (Shaftesbury Avenue) y el Waterbus del Regent's Canal junto al zoológico.
- Descartadas: fotos de otro lugar con el mismo nombre (un Tofu Vegan de Brighton, un avión "Kricket", hornos, carreras "gymkhana"), la calle Pavilion Road (Wulf & Lamb), un detalle de las macetas de Tayēr + Elementary, edificios vecinos de Albemarle Street, Brewer Street y Lexington Street, y fotos de restaurantes sin nada que las una con el lugar.
- Siguen sin foto 10 locales (Gymkhana, Kricket, Core by Clare Smyth, Brat, Bao Soho, Kiln, Unity Diner, Wulf & Lamb, Tofu Vegan y Tayēr + Elementary): no hay fotos libres en Commons. Las que tienen en sus webs tienen derechos de autor.

## Opciones por precio y kioscos (#326, 4/12/2026)

Niveles de precio (sin montos): salen de la web oficial de cada lugar cuando se pudo leer (Thames Rockets, The London Helicopter, Warner Bros., Royal Parks, Better para London Fields Lido, Coram's Fields, Mudchute, Hackney City Farm, Vauxhall City Farm, Prince Charles Cinema, London Greeters) y, si no, de las fichas de Wikivoyage en inglés (barrios de Londres, St Albans, Bletchley, Eton, Portsmouth), que pueden estar desactualizadas. Belmond (British Pullman) no publica el precio en su portada: se puso en el nivel más alto por ser un tren de lujo.
Almacenes y supermercados: fichas de OpenStreetMap, con la sucursal exacta. Ubicaciones: OpenStreetMap y, para Coram's Fields, Hackney City Farm, Serpentine, The D-Day Story y el zoo de Battersea (centro del parque), coordenadas de Wikipedia.

Huecos que quedan por falta de fuente leída: noche $$$ (1) y $$$$ (2); tours gratis (1), $$$ (2) y $$$$ (1); excursiones $$$$ (2); hospedaje $$ (1); compras $$ (1) y $$$$ (3); deportes gratis (1), $ (1), $$$ (3) y $$$$ (3); entretenimiento $$$$ (2).
No entraron por no tener ubicación o web legible: estación Aldwych, Lincoln House Hotel, Mudchute; English Heritage y Southbank Centre piden verificación.

## Clima mes por mes (tarjeta #459)

- Temperatura máxima y mínima promedio y lluvia de cada mes (pantalla "¿Cuándo conviene ir?", `app/data/clima.js`): tabla "Climate" de la Wikipedia en inglés, https://en.wikipedia.org/wiki/Template:London_weatherbox (estación: London (LHR)). Bajado el 29/12/2026 con `herramientas/ciudad/clima.pl`.
- Meses con más o menos gente y mejores meses: lo que ya dice Info de esta ciudad ("Clima y cuándo venir"), con las fuentes de este archivo.
- Fiestas de cada mes: el calendario de la ciudad (`events` de `app/data/londres-extra.js`).
