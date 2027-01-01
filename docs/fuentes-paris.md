# Fuentes de París

## Opciones por precio (tarjeta #355, 4/12/2026)

Se sumaron 15 lugares. La ciudad ya pasaba de 200 (tope orientativo).

- Wikivoyage en inglés (distritos de París): calles y plazas con bares (distrito 11 y plaza de la República), tiendas de Hermès, Chanel, Louis Vuitton y Lanvin, Torre Jean-sans-Peur, Aquaboulevard y Hotel Le Lavoisier (categoría y nivel).
- Wikipedia en francés: Rue Oberkampf, Rue de Lappe, Lanvin, Château d'Écouen, Théâtre des Champs-Élysées, Opéra-Comique.
- Webs oficiales: ducasse-seine.com, musee-renaissance.fr (días de cierre y obras), aquaboulevard.fr, lelavoisier.com.
- Mirador de la Torre Montparnasse: se quita porque tourmontparnasse56.com avisa que cerró el 31/3/2026 por obras de varios años.
- Parque de Belleville pasa al tipo Mirador para que el tipo tenga 4 lugares.
- Ubicaciones: OpenStreetMap (Nominatim).
- Sin fuente suficiente quedan: imperdibles $ y $$$; tours $, $$$ y $$$$; excursiones $, $$$ y $$$$; deporte $$ y $$$$; entretenimiento gratis y $$$$.

## Revisión del 9/12/2026 (tarjeta #382)

- Se miraron 40 lugares de comer. Ninguno quedó confirmado ni sacado: en esa sesión no se pudo abrir ninguna web oficial (red restringida) y los servidores de OpenStreetMap (Overpass) no respondieron. Quedan "sin confirmar" y vuelven a la lista; detalle en `docs/revisiones/paris.tsv`.
- Poilâne: leída el 9/12/2026 la nota de Sortir à Paris, que cuenta que la empresa entró en redressement judiciaire en enero de 2026 y que la tienda de rue du Cherche-Midi seguía abierta en febrero. Sin confirmar el estado actual.
- Destacados de Luces y Mercado de Navidad (`paris-hoy.js`): vencen el 3 y 4/1/2027, todavía vigentes; se retoman en la próxima revisión.

## Revisión del 28/12/2026 (tarjeta #382)

Se miraron 40 lugares de comer y noche: 31 siguen, 5 cambian, 1 sale y 3 quedan sin confirmar. Detalle y enlaces en `docs/revisiones/paris.tsv`. OpenStreetMap (Overpass) respondió para los 40. paris.fr no abre desde WebFetch en esta sesión, pero sí con curl desde la terminal; parisjetaime.com y parisinfo.com bloquean a los robots (403) y no se usaron.

- **Luces de Navidad de los Campos Elíseos** (destacado de `paris-hoy.js`): paris.fr/pages/les-champs-elysees-a-l-heure-des-illuminations-25395 (actualizada el 23/11/2026, leída el 28/12/2026) dice que se encendieron el 22/11 y siguen "hasta el 4 de enero". El destacado decía 3/1: pasa a 4/1.
- **Mercado de Navidad de los Campos Elíseos** (destacado): del 22/11/2026 al 4/1/2027 según paris.fr (página del 13/7/2026 y la de las luces del 23/11/2026, leídas el 28/12/2026). Sin cambios.
- **La jam de los lunes del Baiser Salé** (agenda de `paris-hoy.js`): la fuente anterior cubría hasta diciembre de 2026. La agenda de lebaisersale.com (leída el 28/12/2026) la tiene el lunes 28/12/2026 y el lunes 4/1/2027: sigue. Se cambió la fuente de la fila.
- **L'Arpège**: alain-passard.com (leída el 28/12/2026) avisa que desde el 21/7/2025 la cocina es exclusivamente vegetal, con verduras, frutas, hierbas y flores de sus huertas y miel de sus colmenas; la Guía Michelin 2026 lo pone como "cuisine végétalienne", tres estrellas. Se cambian descripción y consejo, y pasa a `dietFull` como vegetariano (no vegano, por la miel).
- **Le Baron Rouge**: lebaronrouge.net (leída el 28/12/2026) dice que las ostras son los sábados y domingos de mediados de septiembre a fin de abril. El consejo decía "los domingos a la mañana": se corrige.
- **Ubicaciones corregidas** con OpenStreetMap y Nominatim (la dirección de la guía estaba bien, el punto no): Copains (60 rue Tiquetonne, estaba a unos 130 m; el local figura en el mapa de copains-paris.com/nos-adresses), Judy (18 rue de Fleurus, a unos 130 m; judy-paris.com) y Rosa Bonheur (2 allée de la Cascade, a unos 215 m dentro del parque; rosabonheur.fr).
- **Le Syndicat**: en OpenStreetMap tiene a la vez `amenity=bar` y `disused:amenity=bar`, pero su web (domainesyndicat.com, leída el 28/12/2026) sigue con reservas y Zenchef acepta reservas para enero de 2027. Sigue en la guía.
- **Candelaria**: su dominio viejo (candelariaparis.com) ahora es otro sitio. La web nueva es candelaria-paris.com y Quixotic Projects (quixotic-projects.com, leída el 28/12/2026) la lista como abierta desde 2011, sin año de cierre (a los bares cerrados les pone el año).
- **Sin confirmar**: Little Breizh (su dominio ya es otro sitio; la reseña de Time Out es de 2019), L'As du Fallafel (su web es una tienda en línea que ya no funciona) y Chez Omar (la reseña de Time Out es de 2011). OpenStreetMap los muestra abiertos, pero no se encontró una fuente reciente.
- **Chez Alain Miam Miam** (26 rue Charlot): su puesto dentro del Marché des Enfants Rouges se quemó, pero el local de la rue Charlot es aparte. Time Out (1/7/2026) nombra su mostrador de la rue Charlot al contar que abrió otro local, "Sandwich", en la rue Pastourelle, y Le Bonbon (13/10/2026) dice que el incendio no tocó los comercios de alrededor.
- Info: el renglón "Última revisión" es del 13/11/2026 (45 días), así que no tocaba revisarla.

## Lugares sumados el 28/12/2026 (tarjeta #445)

"Al paso" había quedado con 3 lugares, todos en el Marais, después de sacar el Marché des Enfants Rouges. Se suman 2 en otros barrios:

- **Urfa Dürüm** (58 rue du Faubourg Saint-Denis, 75010): Time Out París, "Le guide ultime de Strasbourg-Saint-Denis" (timeout.fr, publicada el 25/9/2026, leída el 28/12/2026), lo pone entre los mejores restaurantes del barrio ("cache depuis plus de 30 ans une ambassade boisée de la cuisine kurde"); su ficha da el 58. Le Bonbon, "Les meilleurs kebabs de Paris" (lebonbon.fr, actualizada el 1/12/2026), lo elige el mejor kebab de París y da la misma dirección. En OpenStreetMap figura como "Urfa Dürüm" en ese punto. Le Bonbon muestra otra dirección en el 10 de la misma calle, que no se suma porque ningún texto la confirma.
- **Le Petit Vendôme** (8 rue des Capucines, 75002): su web oficial (lepetitvendome.fr, leída el 28/12/2026) lo presenta como bistró de barrio con "véritables sandwichs à prendre au comptoir ou à emporter", jamón al hueso y productos del Aveyron, y dice que cierra los domingos. Está en OpenStreetMap con esa dirección.
- Se miró también **Au P'tit Grec** (crêpes, 68 rue Mouffetard), pero solo una fuente reciente lo nombra (Bonjour Paris, 12/9/2025) y queda afuera hasta tener otra.

## Sacados

- **Marché des Enfants Rouges** (Al paso, Le Marais): sacado el 28/12/2026, un incendio la noche del 11 al 12/10/2026 destruyó los 17 puestos y el dueño habla de años para reabrir; paris.fr dice que solo quedan en la vereda algunos puestos de frutas y verduras, flores y quesos. [fuente](https://www.lebonbon.fr/paris/news/marche-enfants-rouges-rouvrira-pas-plusieurs-annees/) y [paris.fr](https://www.paris.fr/lieux/marche-couvert-des-enfants-rouges-5461)

## Revisión del 28/12/2026 (tarjeta #456)

Se miraron 40 lugares de noche, tours, ocio y comer al paso: 28 siguen y 12 quedan sin confirmar. Detalle y enlaces en `docs/revisiones/paris.tsv`. OpenStreetMap (Overpass) respondió para 39 (La Cigale y Max Linder fallaron en el lote; sus webs oficiales mostraron actividad); ninguno de los 40 figura cerrado.

- **Table (Bruno Verjus)**: no figura en la guía, así que no hay nada que sacar. Gault&Millau (fr.gaultmillau.com/fr/news/bruno-verjus-annonce-la-fermeture-de-table, 8/9/2026) y Le Bonbon (lebonbon.fr/paris/news/table-restaurant-parisien-doublement-etoile-ferme-definitivement/, 19/9/2026), leídas el 28/12/2026, anuncian el cierre de Table para el 22/12/2026; ninguna cuenta que el último servicio haya ocurrido.
- Webs oficiales leídas el 28/12/2026 (con programación o fechas de 2026/2027): Sunset-Sunside, Le Baiser Salé, New Morning, Moulin Rouge, Crazy Horse, Paradis Latin, Au Lapin Agile, La Machine du Moulin Rouge, Badaboum, L'Olympia, La Cigale, Bataclan, Philharmonie, Batobus, Vedettes du Pont Neuf, Canauxrama, Le Grand Rex, Max Linder, Studio 28, Comédie-Française, Musée des Égouts (musee-egouts.paris.fr), 4 Roues sous 1 Parapluie. Bateaux Mouches, Fat Tire, Tootbus y Paris Greeters (greeters.paris) tienen la web activa pero sin fechas del día: se dieron por abiertos con menos certeza.
- Sin confirmar: Rex Club (web sin fechas actuales), Djoon (la web no muestra contenido), Bateaux Parisiens y Big Bus (bloquean a los robots), Ducasse sur Seine (web sin fechas), Le Champo (su dominio no abre), las 4 calles y plazas de Bastille y República, y las dos entradas genéricas de visitas guiadas.
- Los destacados de Luces y Mercado de Navidad (`paris-hoy.js`) vencen el 4/1/2027, todavía vigentes: se retoman en la próxima revisión.

## Clima mes por mes (tarjeta #459)

- Temperatura máxima y mínima promedio y lluvia de cada mes (pantalla "¿Cuándo conviene ir?", `app/data/clima.js`): tabla "Climate" de la Wikipedia en inglés, https://en.wikipedia.org/wiki/Template:Paris_weatherbox (estación: Paris (Parc Montsouris)). Bajado el 29/12/2026 con `herramientas/ciudad/clima.pl`.
- Meses con más o menos gente y mejores meses: lo que ya dice Info de esta ciudad ("Clima y cuándo venir"), con las fuentes de este archivo.
- Fiestas de cada mes: el calendario de la ciudad (`events` de `app/data/paris-extra.js`).

## Revisión del 30/12/2026 (tarjeta #382)

Se miraron 40 lugares de ocio y compras: 21 siguen, 1 cambia y 18 quedan sin confirmar. Detalle y enlaces en `docs/revisiones/paris.tsv`. Overpass respondió para 39 (Marché Bastille, Saint-Ouen, Vanves y Monoprix fallaron en el lote; sus webs mostraron actividad o quedan sin confirmar). Ninguno figura cerrado en OpenStreetMap. Galeries Lafayette, Printemps, Le Bon Marché, Samaritaine, La Grande Épicerie, Carrefour e Intermarché bloquean a los robots (403); parisinfo y lemonde no se usaron.

- Webs oficiales leídas el 30/12/2026 con programación o fechas de 2026/2027: Opéra Bastille (operadeparis.fr), Théâtre du Châtelet, Théâtre de la Ville, Théâtre des Champs-Élysées, Opéra-Comique, Jardin d'Acclimatation, Cité des Sciences, Musée Grévin (grevin-paris.com, noticias de diciembre de 2026), Aquarium de Paris (avisa sus horarios de hoy), Puces de Saint-Ouen, Puces de Vanves y Shakespeare and Company.
- **Ménagerie del Jardin des Plantes**: jardindesplantesdeparis.fr (leída el 30/12/2026) dice que el 1/1/2027 la Ménagerie "reste ouverte".
- **Mercados Aligre, Bastille, Raspail y Président-Wilson**: paris.fr, "Les marchés de Paris" (actualizada el 23/9/2026, leída el 30/12/2026) los lista; las fichas de Aligre y Bastille traen horarios especiales de fin de año 2026 y de comienzos de 2027.
- **Grandes tiendas**: Printemps Haussmann, Galeries Lafayette Haussmann y Le Bon Marché figuran abiertos con sus decorados de Navidad 2026 en FashionUnited (2/12/2026, leída el 30/12/2026); Le Bon Marché y La Samaritaine también en france.fr (la de la Samaritaine, publicada el 14/12/2026).
- **Biocoop (15 Rue de Turbigo)**: la dirección es correcta, pero queda en el 2.º distrito (Bonne-Nouvelle) y no en Le Marais; el barrio pasa a "Louvre y Palais-Royal", donde ya están Intermarché Express (Rue Étienne Marcel) y G20. Dato verificado con Nominatim; el local sigue sin fuente oficial de que esté abierto.
- **Gibert Joseph (26 Bd Saint-Michel)**: el grupo está en redressement judiciaire desde abril de 2026. ActuaLitté (26/10/2026, leída el 30/12/2026) lista las librerías que cierran (Barbès, el corner del Printemps Nation, Librairie de la Place, Poitiers y Évreux) y la del Bd Saint-Michel no figura, pero ninguna fuente la muestra abierta: queda sin confirmar.
- **Sin confirmar**: La Grande Épicerie de Paris, Village Saint-Paul (la web no tiene fechas), Mercado de las Flores Reina Isabel II (ficha de paris.fr sin fechas), las calles Montorgueil, des Martyrs, des Francs-Bourgeois y Avenue Montaigne, Galignani y The Abbey Bookshop (sus webs no abren desde esta red), y los 9 almacenes y supermercados de barrio (U Express, Carrefour Express y City, Monop', le marché d'à côté, Intermarché Express, G20, Monoprix, Biocoop en cuanto a su apertura).
- Destacados de Luces y Mercado de Navidad (`paris-hoy.js`): `hasta` 4/1/2027, todavía vigentes; no se tocan.
- Info: "Última revisión" es del 13/11/2026 (47 días), al día; no tocaba revisarla.

## Revisión del 1/1/2027 (tarjeta #382)

Se miraron 40 lugares de compras, dormir, deporte y escapadas: 18 siguen y 22 quedan sin confirmar. Detalle y enlaces en `docs/revisiones/paris.tsv`. Overpass respondió para 32 de los 40; St Christopher's, MIJE Fourcy, Hôtel Le Lavoisier, Stade de France, Roland-Garros, Accor Arena, Aquaboulevard y Versalles quedaron sin respuesta de OpenStreetMap y se decidieron con las webs. Ninguno figura cerrado en OpenStreetMap. Las webs de Louis Vuitton, Accor, Dorchester Collection, Ritz, Hôtel des Grands Boulevards, St Christopher's, Les Piaules y Chantilly no abrieron (403, 503 o 522) y no se usaron.

- Webs oficiales leídas el 1/1/2027 con contenido o fechas de 2026/2027: Generator (staygenerator.com/hostels/paris, con su dirección de la place du Colonel Fabien), MIJE (mije.com), Mama Shelter Paris East (brunch del 1/1/2027), Hôtel Fabric (noticias del 27/12/2026), Four Seasons George V (temporada 2026/2027 de la Ópera), PSG (visitas al Parc des Princes), Stade de France (partidos de 2027), Roland-Garros (edición del 17/5 al 6/6/2027), Accor Arena (programación de enero y febrero de 2027), Aquaboulevard (horarios del día), Molitor (molitorparis.com), Versalles (aviso de cierre del 1/1/2027 por tormenta: el domaine abre normalmente) y Fontainebleau (fechas de diciembre de 2026 y febrero de 2027).
- paris.fr (leída el 1/1/2027): fichas de Bois de Boulogne, Bois de Vincennes y Parc Montsouris con horarios del 25/10/2026 al 30/4/2027; Espace Sportif Pontoise (cierre técnico del 21 al 23/12) y Piscine Georges-Vallerey (cierra el 1/1/2027, día feriado).
- **Sin confirmar**: Naturalia y Auchan (solo OSM; sus webs no dan el local), Hermès, Chanel, Louis Vuitton y Lanvin (webs de las marcas sin ficha de la boutique), St Christopher's Inn Canal, Les Piaules, citizenM Gare de Lyon, Novotel Tour Eiffel, ibis Cambronne, Hôtel des Grands Boulevards, Hôtel Henriette, Le Pavillon de la Reine, Le Meurice, Ritz, Plaza Athénée, Cheval Blanc, Hôtel Le Lavoisier (sus webs abren pero sin fechas, o bloquean), Piscina Joséphine Baker (cierre anunciado, ninguna fuente dice que ya cerró), Canal de l'Ourcq (sin ficha oficial que abra) y Château de Chantilly (web con 503).
- Destacados de Luces y Mercado de Navidad (`paris-hoy.js`): `hasta` 4/1/2027, todavía vigentes a la fecha de esta revisión; se sacan en la próxima.
- Info: "Última revisión" del 13/11/2026 (49 días), al día; no tocaba revisarla.

## Anuncio de cierre (1/1/2027)

- **Piscina Joséphine Baker** (Piletas, Distrito 13): NO se sacó; queda sin confirmar (las fuentes abiertas hablan de un cierre futuro, ninguna dice que ya cerró). Conviene volver a mirarla en la próxima revisión. La Ville de Paris anunció su cierre definitivo por el estado de la estructura (Time Out, 9/4/2026, y Paris ZigZag, leídas el 1/1/2027; preveían, como mucho, seguir hasta la primavera de 2027). Hoy la ficha de paris.fr de la piscina ya no existe (error 404) y la tabla "Horaires des piscines" de paris.fr (leída el 1/1/2027) no la lista, aunque sí a Pontoise y Georges-Vallerey. La Wikipedia en francés fija el cierre el 27/9/2026 con citas de actu.fr y Le Parisien, que no abren desde esta red y no se usaron como fuente. [Time Out](https://www.timeout.fr/paris/actualites/liconique-piscine-flottante-josephine-baker-va-definitivement-fermer-ses-portes-040926) · [Paris ZigZag](https://www.pariszigzag.fr/paris-au-quotidien/actualites-paris/piscine-josephine-baker-fermeture/) · [paris.fr](https://www.paris.fr/lieux/piscines/tous-les-horaires)
