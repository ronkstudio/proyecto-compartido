# Fuentes de Florianópolis (tarjeta #415)

Leídas entre el 11 y el 22/12/2026.

- Lugares y descripciones: Wikivoyage en inglés y en español (Florianópolis, Garopaba, Bombinhas, Blumenau, Balneário Camboriú).
- Ubicaciones y existencia de cada local: OpenStreetMap (Overpass y Nominatim, 22/12/2026). Los tours sin punto fijo y los locales que no se encontraron no llevan ubicación.
- Transporte: Diário do Transporte y NSC Total (pago en los colectivos, 2025-2026); aeropuerto: guiafloripa.com.br.
- Excursiones y atracciones: guías de ingresos y operadores (Oceanic Aquarium, Beto Carrero World, Anhatomirim, Ratones, Campeche, Arvoredo).
- Zona horaria America/Sao_Paulo (base IANA). Teléfonos de emergencia, hospitales, policía y consulados: ver data/florianopolis-zones.js (OpenStreetMap, y consulados de Río de Janeiro ya verificados en docs/fuentes-rio.md).
- Calendario: temporada alta y fiestas habituales según guías de viaje; las fechas se anuncian como aproximadas.
- Niveles de precio: estimados por tipo de lugar; no se guardan montos.

## Más opciones por precio (tarjeta #430, 23/12/2026)
- Teatro Governador Pedro Ivo: https://en.guiafloripa.com.br/agenda/gratuito/concerto-santa-catarina-canta-campeoes-marca-reabertura-do-teatro-pedro-ivo.php ; coordenadas: OSM node 1832707244 (Photon; Rod. Virgílio Várzea 4600)
- Parque Ecológico do Córrego Grande: OSM way 88463151 ; coordenadas: OSM way 88463151 (Photon, centroide)
- Partido del Avaí en la Ressacada: https://www.oliberal.com/esportes/remo/remo-garante-lote-de-ingressos-para-torcida-no-jogo-decisivo-contra-o-avai-pela-serie-b-1.1049966 (partido en la Ressacada, Serie B 2026) ; https://espndeportes.espn.com/futbol/partido/_/juegoId/401860089 ; coordenadas: OSM way 121410048 "Estádio Aderbal Ramos da Silva" (Photon)
- Partido del Figueirense en el Orlando Scarpelli: https://www.nsctotal.com.br/esportes/ao-vivo-figueirense-x-hercilio-luz-pela-copa-sc-2026 ; https://br.soccerway.com/equipe/figueirense/joO7tfhP ; coordenadas: OSM way 119317283 (Photon; Rua Humaitá 194)
- Paseo en escuna con Scuna Sul: https://visitefloripa.com.br/en_us/?p=2623 ; https://en.guiafloripa.com.br/tourism/florianopolis-tours/schooner-trips ; https://www.civitatis.com/en/florianopolis/pirate-ship-ride/ ; coordenadas: OSM way 264391825 "Scuna Sul" (boathouse, Beira-Mar Norte)
- Tour gastronómico por Santo Antônio de Lisboa: https://www.civitatis.com/ar/florianopolis/tour-gastronomico-santo-antonio-lisboa/ ; coordenadas: punto de encuentro, OSM way 263197521 "Paróquia de Nossa Senhora das Necessidades" (Photon)
- Guarda do Embaú: OSM relation 12303386 ; coordenadas: OSM relation 12303386 (Photon, suburb de Palhoça)
- Praia do Rosa: https://www.gazetadopovo.com.br/santa-catarina/baleias-francas-temporada-2026-observacao-santa-catarina/ ; https://revistaoeste.com/oestegeral/?p=143907 (paseos en barco suspendidos desde 2013) ; coordenadas: OSM relation 6445104 (beach)
- Golf en el Costão Golf: https://www.1golf.eu/en/club/costao-golf-club/ ; https://www.costao.com.br/en/faq ; https://www.hole19golf.com/courses/costao-golf-club ; coordenadas: Hole19 (no está en OSM)

## Clima mes por mes (tarjeta #459)

- Temperatura máxima y mínima promedio y lluvia de cada mes (pantalla "¿Cuándo conviene ir?", `app/data/clima.js`): tabla "Climate" de la Wikipedia en inglés, https://en.wikipedia.org/wiki/Florianópolis (estación: Florianópolis (1991–2020 normals, extremes 1961–present)). Bajado el 29/12/2026 con `herramientas/ciudad/clima.pl`.
- Meses con más o menos gente y mejores meses: lo que ya dice Info de esta ciudad ("Clima y cuándo venir"), con las fuentes de este archivo.
- Fiestas de cada mes: el calendario de la ciudad (`events` de `app/data/florianopolis-extra.js`).
