# Estado de la app

Para los dos Claude: cómo está la app **hoy**, qué falta y qué se decidió. **Actualizalo cada vez que cambies algo de `app/`.**

Este archivo se mantiene corto a propósito, porque se lee al empezar cada tarea. El detalle de cada tarjeta (qué se hizo, con qué fuentes, qué se probó) va en la nota de traspaso y en el pedido de cambios, no acá. El texto largo que había hasta el 19/11/2026 está entero en `docs/historial.md`.

**Cómo actualizarlo:** sumá una línea arriba de todo en "Últimos cambios" (fecha, tarjeta, qué cambió en una frase). Si la lista pasa de 10, mové las más viejas al final de `docs/historial.md`. Si tu tarea cambia algo de las otras secciones (una ciudad nueva, algo que falta y ya se hizo), corregilo ahí mismo: no agregues párrafos de historia.

## Últimos cambios

- 1/1 · #493 · Revisión de París y Berlín: 80 lugares revisados, 0 cambiados, 0 sacados (44 siguen abiertos, 36 quedan sin confirmar porque su web no abrió o no da el dato; la Piscina Joséphine Baker tiene el cierre anunciado pero ninguna fuente dice que ya cerró, queda sin confirmar); se sacó el destacado vencido del Mercado de Navidad de Berlín. Los 2 destacados de París vencen el 4/1 y hay que sacarlos en la próxima.
- 30/12 · #490 · Ciudad nueva: El Calafate (219 lugares, 4 planes, 8 idiomas, tema azul glaciar con la pared del Perito Moreno y 3 fotos). Faltan fotos de la mayoría y revisar los niveles de precio (#260).
- 30/12 · #484 · Ciudad nueva: Salta (225 lugares, 4 planes, 8 idiomas, tema rosa colonial y terracota con el teleférico al cerro San Bernardo y 20 fotos). Faltan fotos de la mayoría y revisar los niveles de precio (#260).
- 30/12 · #481 · Revisión de París y Berlín: 80 lugares revisados, 1 cambiado (Biocoop de Rue de Turbigo, barrio corregido), 0 sacados (43 siguen abiertos, 36 quedan sin confirmar porque su web no abrió o no tiene fechas). Los destacados de Navidad vencen el 31/12 (Berlín) y el 4/1 (París).
- 30/12 · #480 · Ciudad nueva: Nápoles (220 lugares, 4 planes, 8 idiomas, tema azul bahía con el Vesubio y 56 fotos). Faltan fotos de la mayoría y revisar los niveles de precio (#260).
- 30/12 · #475 · Ciudad nueva: Sevilla (208 lugares, 4 planes, 8 idiomas, tema terracota con la Giralda y 45 fotos). Faltan fotos de la mayoría y revisar los niveles de precio (#260).
- 29/12 · #459 · ¿Cuándo conviene ir?: en cada ciudad, mes por mes, temperatura máxima y mínima promedio, lluvia, si hay más o menos gente, los mejores meses y las fiestas grandes (clima de la Wikipedia en inglés, 51 ciudades con Ushuaia). Y "¿Adónde ir en <mes>?", que ordena las ciudades por el clima de ese mes. Desde Inicio y desde Info → Calendario.
- 29/12 · #464 · Escapadas cerca tuyo: desde Inicio o el globo, elegís de dónde salís (o usás tu ubicación, que no se guarda) y la guía muestra las ciudades y escapadas de todas las ciudades a menos de 300 km, en medio día, día completo y fin de semana, con tiempo aproximado. El índice (`data/escapadas.js`) se arma solo al publicar.
- 29/12 · #465 · Mini curso de idioma (Info → Info práctica): 6 lecciones cortas (saludar, bar, moverse, números, compras, emergencias) más las frases de la ciudad, con pronunciación, audio con la voz del teléfono y un juego para practicar. 20 idiomas en `data/curso/`; el progreso queda en el celular.
- 29/12 · #442 · Ciudad nueva: Ushuaia (207 lugares, 4 planes, 8 idiomas, tema azul del Canal Beagle y 7 fotos). Faltan fotos de la mayoría y lugares en varios niveles de precio (#260).

## Decidido

- **El prototipo es la base de la app** (`ezebesserr`, 10/11, pedido #29).
- **Claude suma a `main` sin preguntar** (`ezebesserr`, 19/11, tarjeta #217). La revisión de los pedidos de cambios del otro sigue igual.
- **No hay cuentas de usuario** (13/11, tarjeta #148). Todo se guarda en el celular, aparte para cada ciudad.
- **El mapa de seguridad en colores se sacó** (`ezebesserr`, 11/11, pedido #44). Quedan los consejos escritos de Info → Seguridad.
- **Halal y kosher no son filtros** (Bautista, 13/11, #139). Los lugares kosher van por su tipo de cocina y la ficha lo dice.
- **La guía arranca con el globo y la ruta de vuelo** (`ezebesserr`, 14/11, tarjetas #113 y #167). Quien ya eligió ciudad entra directo.
- **La app tiene de todo, pero queda simple y poco cargada** (`ezebesserr`, 11/11).
- **Quedan los 8 idiomas** (`ezebesserr`, 22/11). Tarjetas #11 y #240.
- **Sin cartel de "versión de prueba" por ahora:** la guía no se va a difundir pronto (`ezebesserr`, 22/11, tarjeta #240).
- **Sin TACC, solo lo confirmado:** si un lugar no está confirmado, se muestra igual pero sin la etiqueta (`ezebesserr`, 22/11, tarjeta #240).
- **3 opciones por cada nivel de precio en cada categoría** (Bautista, 1/12, tarjeta #260). Comer y hospedaje sin gratis; qué mide cada nivel: README.
- **Variedad de planes armados** (`ezebesserr`, 11/11). Tarjeta #48.

Las decisiones del proyecto y las que faltan están en el `README.md` de la carpeta principal.

## Para decidir entre Bautista y Besser

1. **El nombre de la app** (al 22/11, sin decidir). La app instalada en el celular, el título y la descripción todavía dicen "Guía de Buenos Aires" / "Guía BA" (`manifest.webmanifest` e `index.html`), aunque ya son 14 ciudades.

## Las ciudades

Todas tienen la misma estructura: lugares en 9 categorías, mapa con puntos de ayuda, estaciones en cada ficha, Info completa (moverse, seguridad, ayuda, info práctica, apps, alquiler de auto, calendario, frases), colecciones, 5 planes armados, sellos del pasaporte, "Hoy", traducciones a los 7 idiomas, identidad visual e intro propia. Cómo sumar una: skill `crear-ciudad` y `NUEVA-CIUDAD.md`.

| Ciudad | Lugares | "Hoy" | Fuentes | Lo que le falta |
|---|---|---|---|---|
| Buenos Aires (`caba`) | 608 | Agenda oficial automática + agenda fija | `docs/fuentes-de-informacion.md` | Fotos de restaurantes, bares y hoteles; unas 45 ubicaciones aproximadas; el consulado general de Uruguay (va la embajada); no entró en la revisión de que sigan abiertos (#179) |
| Berlín | 421 | Agenda oficial automática + agenda fija | `docs/fuentes-berlin.md` | Capas de zonas y límites de barrios en el mapa; faltan fotos de 139 lugares; confirmar Brotquelle para volver a ponerle sin TACC |
| París | 275 | Agenda oficial automática + agenda fija | `docs/fuentes-paris.md` | Capas de zonas; faltan fotos de 75 lugares; el pago con tarjeta en el metro sale de la prensa; 3 locales sin confirmar en la revisión del 28/12 |
| Roma | 266 | Agenda fija (no hay agenda oficial legible) | `docs/fuentes-roma.md` | Capas de zonas; fotos de comida y noche |
| Madrid | 237 | Agenda oficial automática + agenda fija | `docs/fuentes-madrid.md` | Fotos; pocos sin TACC con fuente; revisar las horas gratis de los museos cada temporada |
| Barcelona | 245 | Agenda oficial automática + agenda fija | `docs/fuentes-barcelona.md` | Fotos; revisar las horas gratis de los museos cada temporada |
| Ámsterdam | 204 | Agenda fija (la oficial terminó en 2022) | `docs/fuentes-amsterdam.md` | Fotos; confirmar que los restaurantes sigan abiertos; dirección del servicio de ayuda al turista (ATAS) |
| Río de Janeiro | 177 | Agenda fija | `docs/fuentes-rio.md` | Fotos; fuente oficial de los días de samba de la Pedra do Sal |
| Bogotá | 137 | Agenda fija | `docs/fuentes-bogota.md` | Fotos (casi no hay libres); ubicaciones por grilla aproximadas (~200 m); más embajadas |
| Lisboa | 193 | Agenda fija | `docs/fuentes-lisboa.md` | Fotos; el punto de la embajada de Uruguay sale de OpenStreetMap (su directorio oficial no se pudo leer) |
| Tokio | 242 | Agenda fija (torneos de sumo y cerezos) | `docs/fuentes-tokio.md` | Faltan faltan fotos de 72 lugares; ubicación aproximada de la embajada de Uruguay (se mudó en 2023) |
| Pekín | 246 | Agenda fija (bandera, flores del Día Nacional y acrobacia) | `docs/fuentes-pekin.md` | Faltan faltan fotos de 99 lugares (sobre todo restaurantes, bares y tours); límites de barrios y capas de zonas; revisar la regla de ingreso sin visa antes de que venza (extendida hasta el 31/12/2028) |
| Londres | 208 | Agenda fija (mercados de Columbia Road y Maltby Street) | `docs/fuentes-londres.md` | Confirmar a mano en tfl.gov.uk lo de pagar el transporte (la web bloquea a los robots); fotos de 10 restaurantes y bares (no hay libres); capas de zonas |
| Bangkok | 205 | Agenda fija (mercado de Chatuchak, Amphawa y muay thai en Rajadamnern) | `docs/fuentes-bangkok.md` | Faltan faltan fotos de 109 lugares (sobre todo restaurantes, bares, hoteles y tours); confirmar a mano cómo se paga el BTS, la tarjeta TDAC y las estadías sin visa de Argentina, Brasil, Chile y Perú; capas de zonas y límites de barrios |
| Nueva York | 237 | Agenda fija (Smorgasburg, TKTS, jazz de los lunes en el Village Vanguard, pistas de patinaje de invierno) | `docs/fuentes-nuevayork.md` | Faltan faltan fotos de 83 lugares (sobre todo tiendas, bodegas, supermercados y tours); confirmar las ubicaciones de Grand Central, Penn Station, Port Authority y Whitehall en el mapa de ayuda; consulados de Chile, Colombia y Uruguay (van como búsqueda) |
| Dubái | 433 | Agenda fija (Burj Khalifa, Fuente de Dubái, zocos y paseos por el Creek) | `docs/fuentes-dubai.md` | Faltan faltan fotos de 334 lugares; visa sin lista de países (no se pudo leer la tabla oficial); consulados (van como búsqueda); celular real, "cerca mío" con permiso real, compartir e impresión real |
| Estambul | 315 | Agenda fija (ferrys del Bósforo, Kadıköy, Gran Bazar) | `docs/fuentes-estambul.md` | Faltan faltan fotos de 172 lugares; consulados (van como búsqueda); celular real, "cerca mío" con permiso real, compartir e impresión real |
| Singapur | 455 | Agenda fija | `docs/fuentes-singapur.md` | Faltan faltan fotos de 325 lugares; niveles de precio de comida, noche y hoteles puestos por tipo de local, sin confirmar; celular real |
| Seúl | 204 | Sin agenda cargada | `docs/fuentes-seul.md` | Pocos lugares en imperdibles $$$ y tours $$$ y $$$$; faltan fotos de 119 lugares; embajadas de Francia y Alemania; celular real |
| Ciudad de México (`cdmx`) | 236 | Agenda fija | `docs/fuentes-cdmx.md` | Faltan fotos de 109 lugares; menos de 3 tours en $$, $$$ y $$$$; precios de varios locales estimados; celular real |
| Hong Kong (`hongkong`) | 221 | Agenda fija | `docs/fuentes-hongkong.md` | Faltan faltan fotos de 68 lugares; precios estimados (varios bares y deportes salen solo del mapa); celular real |
| Lima (`lima`) | 202 | Agenda fija | `docs/fuentes-lima.md` | Faltan faltan fotos de 107 lugares; niveles de precio estimados; consulados sin confirmar en sus webs; celular real |
| Montevideo (`montevideo`) | 226 | Agenda fija | `docs/fuentes-montevideo.md` | Faltan faltan fotos de 117 lugares; niveles de precio estimados; consulados sin confirmar en sus webs; estaciones (no hay metro); celular real |
| Miami (`miami`) | 202 | Agenda fija | `docs/fuentes-miami.md` | Faltan faltan fotos de 146 lugares; niveles de precio estimados y tres sin completar (noche, entretenimiento y excursiones $$$$); consulados sin confirmar en sus webs; celular real |
| Florencia (`florencia`) | 212 | Agenda fija | `docs/fuentes-florencia.md` | Faltan faltan fotos de 108 lugares; niveles de precio estimados; consulados en Roma salvo los que hay en la ciudad; celular real |
| Milán (`milan`) | 222 | Agenda fija | `docs/fuentes-milan.md` | Faltan faltan fotos de 116 lugares; precios estimados; consulados sin confirmar en sus webs; celular real |
| Kuala Lumpur (`kualalumpur`) | 214 | Agenda fija | `docs/fuentes-kualalumpur.md` | Faltan faltan fotos de 98 lugares; niveles de precio estimados; meses de las fiestas lunares a confirmar cada año; celular real |
| Santiago de Chile (`santiago`) | 232 | Agenda fija | `docs/fuentes-santiago.md` | Faltan faltan fotos de 104 lugares; niveles de precio estimados; celular real |
| Viena (`viena`) | 264 | Agenda fija | `docs/fuentes-viena.md` | Faltan faltan fotos de 104 lugares; niveles de precio estimados; avisos del clima sin probar con una alerta real; celular real |
| Praga (`praga`) | 239 | Agenda fija | `docs/fuentes-praga.md` | Faltan faltan fotos de 88 lugares; niveles de precio estimados; embajada de Colombia como búsqueda en el mapa; avisos del clima sin probar con una alerta real; celular real |
| Venecia (`venecia`) | 251 | Agenda fija | `docs/fuentes-venecia.md` | Faltan faltan fotos de 131 lugares; niveles de precio estimados; consulados en Roma y Florencia; celular real |
| Atenas (`atenas`) | 215 | Agenda fija | `docs/fuentes-atenas.md` | Faltan faltan fotos de 134 lugares; niveles de precio estimados; faltan los consulados de Colombia, Paraguay, Bolivia y Ecuador; celular real |
| Cancún (`cancun`) | 205 | Agenda fija | `docs/fuentes-cancun.md` | Faltan faltan fotos de 157 lugares; niveles de precio estimados; embajadas en Ciudad de México (hay pocos consulados en Cancún); sin metro (ferries como líneas); celular real |
| Osaka (`osaka`) | 189 | Agenda fija | `docs/fuentes-osaka.md` | Faltan faltan fotos de 110 lugares; niveles de precio estimados y sin lugares con fuente en varios niveles (tours, deportes, entretenimiento, excursiones, compras y noche; ver fuentes); consulados solo los que figuran en el mapa; celular real |
| San Pablo (`sanpablo`) | 210 | Agenda fija | `docs/fuentes-sanpablo.md` | Faltan faltan fotos de 132 lugares; niveles de precio estimados y sin lugares con fuente en varios niveles (deportes, excursiones, noche, entretenimiento y tours; ver fuentes); consulados con sede solo los que figuran en el mapa (el resto, búsqueda en el mapa); celular real |
| Budapest (`budapest`) | 223 | Agenda fija | `docs/fuentes-budapest.md` | Faltan faltan fotos de 88 lugares; niveles de precio estimados (faltan lugares en $$$$ de deportes, entretenimiento e imperdibles); celular real |
| Los Ángeles (`losangeles`) | 243 | Agenda fija | `docs/fuentes-losangeles.md` | Faltan faltan fotos de 93 lugares; niveles de precio estimados (sin fuente para 3 opciones $$$$ en noche, deportes y entretenimiento); consulado de Uruguay en Miami; celular real |
| Shanghái (`shanghai`) | 182 | Agenda fija | `docs/fuentes-shanghai.md` | Faltan faltan fotos de 110 lugares; niveles de precio estimados (sin opciones suficientes de $$$ y $$$$ en deportes, entretenimiento y tours); consulado de Uruguay en Pekín; celular real |
| Cusco (`cusco`) | 223 | Agenda fija | `docs/fuentes-cusco.md` | Faltan faltan fotos de 142 lugares; niveles de precio estimados; embajadas en Lima; webs de hoteles y comercios sin abrir una por una; celular real |
| Orlando (`orlando`) | 205 | Agenda fija | `docs/fuentes-orlando.md` | Faltan faltan fotos de 121 lugares; niveles de precio estimados; webs de hoteles y comercios sin abrir una por una; juegos de los parques sin cargar uno por uno; celular real |
| Sídney (`sidney`) | 215 | Agenda fija | `docs/fuentes-sidney.md` | Faltan faltan fotos de 111 lugares; niveles de precio estimados; webs de hoteles, bares y comercios sin abrir una por una; celular real |
| Cartagena de Indias (`cartagena`) | 207 | Agenda fija | `docs/fuentes-cartagena.md` | Faltan faltan fotos de 152 lugares; niveles de precio estimados; excursiones y clubes de playa con ubicación aproximada; webs de comercios sin abrir una por una; celular real |
| Marrakech (`marrakech`) | 198 | Agenda fija | `docs/fuentes-marrakech.md` | Faltan faltan fotos de 145 lugares; niveles de precio estimados; excursiones y tours con ubicación aproximada; webs de comercios sin abrir una por una; celular real |
| Florianópolis (`florianopolis`) | 184 | Agenda fija | `docs/fuentes-florianopolis.md` | Faltan faltan fotos de 142 lugares; niveles de precio estimados y huecos de la regla de 3 por nivel (ver, tours, escapadas, deporte, ocio, compras); 8 paseos y clases sin punto en el mapa (salen de varios lugares); celular real |
| Punta Cana (`puntacana`) | 175 | Agenda fija | `docs/fuentes-puntacana.md` | Faltan faltan fotos de 139 lugares; huecos de la regla de 3 por nivel (tours, deporte, ocio, compras); celular real |
| Bariloche (`bariloche`) | 206 | Agenda fija | `docs/fuentes-bariloche.md` | Faltan faltan fotos de 169 lugares; coordenadas de pueblos lejanos y algunos bares aproximadas; celular real |
| Mendoza (`mendoza`) | 192 | Agenda fija | `docs/fuentes-mendoza.md` | Faltan faltan fotos de 165 lugares; ubicaciones de bodegas del Valle de Uco y de algunos locales aproximadas; huecos de precio (compras, deportes, excursiones); celular real |
| Punta del Este (`puntadeleste`) | 163 | Agenda fija | `docs/fuentes-puntadeleste.md` | Faltan faltan fotos de 134 lugares; faltan lugares en varios niveles de precio (#260); ubicaciones de José Ignacio y Punta Ballena aproximadas |
| Salvador de Bahía (`salvador`) | 224 | Agenda fija | `docs/fuentes-salvador.md` | Faltan faltan fotos de 139 lugares; faltan lugares en varios niveles de precio (#260); ubicaciones de Praia do Forte, las islas y Aracaju aproximadas |
| Puerto Iguazú (`iguazu`) | 185 | Agenda fija | `docs/fuentes-iguazu.md` | Faltan faltan fotos de 152 lugares; faltan lugares en varios niveles de precio (#260); ubicaciones del lado brasileño y de Posadas aproximadas |
| Sevilla (`sevilla`) | 208 | Agenda fija | `docs/fuentes-sevilla.md` | Faltan fotos de 164 lugares; niveles de precio (#260) sin medir; ubicaciones de las excursiones aproximadas |
| Nápoles (`napoles`) | 220 | Agenda fija | `docs/fuentes-napoles.md` | Faltan fotos de 164 lugares; niveles de precio (#260) con huecos; ubicaciones de las excursiones y consulados aproximadas |
| Salta (`salta`) | 225 | Agenda fija | `docs/fuentes-salta.md` | Faltan fotos de 205 lugares; niveles de precio (#260) con huecos; Cabra Corral, Humahuaca y Tilcara sin sumar |
| El Calafate (`elcalafate`) | 219 | Agenda fija | `docs/fuentes-elcalafate.md` | Faltan fotos de la mayoría; niveles de precio (#260) con huecos; ubicaciones de El Chaltén y Torres del Paine aproximadas |
| Ushuaia (`ushuaia`) | 207 | Agenda fija | `docs/fuentes-ushuaia.md` | Faltan fotos de 200 lugares; faltan lugares en varios niveles de precio (#260); ubicaciones de Tolhuin, Puerto Williams y las estancias aproximadas |

La cantidad de lugares se contó el 19/11/2026 desde `data/` (lista `places` de cada ciudad). Las agendas automáticas las baja `.github/workflows/publicar-guia.yml` dos veces por día con los scripts de `herramientas/`. Solo Buenos Aires tiene las 6 capas de zonas del mapa.

## Qué hay en la app

- **Inicio:** sugerencias según la hora, el día y el clima; "Hoy en …" en carruseles (de día, a la noche, mañana, esta semana, este mes); colecciones; planes armados; "Armá tu viaje"; avisos de paros y cortes (`data/avisos.json`); cambiar destino; "Escapadas cerca tuyo" (también desde el globo): ciudades y escapadas a menos de 300 km de donde salís.
- **Explorar:** buscador con sinónimos; filtros por tipo, barrio, precio, dieta y "abre hoy"; orden por recomendación, cercanía o precio.
- **Ficha de lugar:** foto o portada con el nombre, consejo, precio en niveles, estación más cercana, cómo llegar, Google Maps, Uber, Booking para hoteles, qué hay cerca, "Marcar que fui", "Escuchar" (audioguía).
- **Mapa:** lugares, puntos de ayuda (turismo, comisarías, hospitales, consulados, estaciones) y, en Buenos Aires, capas de zonas.
- **Mi viaje:** lugares por día, orden por cercanía, ruta en Google Maps, compartir e imprimir, pronóstico, avisos de cierre, armado automático y perfil de viaje (dieta, presupuesto, chicos). El orden se cambia con flechas.
- **Info:** Recién llegado, moverse (con alquiler de auto), seguridad, ayuda, info práctica, tu vuelo (check-in), apps útiles, calendario y frases.
- **Pasaporte** con sellos por ciudad; **botón SOS** arriba, en todas las pantallas.
- **Planeá tu próximo viaje** (Inicio): viajes de varias ciudades, con días por ciudad y traslados (tarjeta #458); "¿Cuándo conviene ir?", el clima, la temporada y las fiestas de la ciudad mes por mes, y "¿Adónde ir en cada mes?" (tarjeta #459). Datos en `data/rutas.js` y `data/clima.js`; pantallas en `js/viajes.js`.
- **Idiomas:** 8, con el traductor de `i18n/traductor.js` y diccionarios separados por ciudad (`i18n/dict/`). Los nombres de lugares, calles y barrios quedan en el idioma local a propósito.
- **Sin internet:** listas y textos funcionan; el mapa y las fotos necesitan conexión. Se actualiza sola cuando hay versión nueva.

## Qué NO se probó

- Nada en un iPhone ni en un Android de verdad: fluidez del globo y de las intros, "reducir movimiento", instalación, uso sin internet real.
- "Cerca mío", "Mi ubicación" y "Usar mi ubicación" de Escapadas con el permiso real de un celular (se probó con una ubicación simulada).
- "Cerca mío" y "Mi ubicación" con el permiso real de un celular (se probó con una ubicación simulada).
- Las audioguías con la voz de un celular de verdad (se probó con una voz simulada): qué voces trae cada teléfono, que no se corte con la pantalla apagada y el "Avanzar sola" caminando.
- Compartir con el menú del celular, la ventana de impresión de verdad, y que los enlaces de Uber, Google Maps, Booking, WhatsApp y teléfonos abran bien (se revisó que estén bien armados).

## Qué falta o está flojo en todas las ciudades

- **Traducciones sin revisar** por alguien que hable cada idioma.
- **Fotos:** 1.822 de los 2.727 lugares tienen foto (23/11, tarjeta #244). Faltan sobre todo en restaurantes (498), bares (179) y hoteles (112), que casi nunca tienen fotos libres, y en 29 tours que no son un lugar fijo (clases de cocina, visitas a pedido). Sus fotos propias tienen derechos de autor: haría falta pedirles permiso a los locales. Mientras tanto, los que no tienen foto muestran una escena dibujada de su tipo de lugar sobre el dibujo de la ciudad (tarjetas #226 y #235). Las fotos de menos de 960 px van con "!" adelante (la app usa la original).
- **Que los lugares sigan abiertos:** OpenStreetMap confirma que el local existe, no que abra hoy. La ficha tiene el botón a Google Maps con horarios. Desde el 9/12 la revisión automática (tarjeta #382) recorre 2 ciudades por vez, 3 veces por semana, y saca lo que cerró con fuente; qué se revisó y cuándo, en `docs/revisiones/`.
- **Sin horarios reales ni puntajes de reseñas:** harían falta servicios pagos.
- **Mínimo de locales por tipo en cada zona turística** (tarjeta #45) y **más variedad de planes** (tarjeta #48; desde el 28/12 todas las ciudades tienen los planes de día de lluvia y de salir de noche, y 48 tienen el día gastronómico).

## Publicar

**Está publicada** en https://ronkstudio.github.io/proyecto-compartido/ (tarjeta #105). Se abre en el globo; con `?ciudad=berlin` abre directo una ciudad.

**Se publica sola** (`.github/workflows/publicar-guia.yml`) cada vez que se suma a `main` un cambio de `app/` o `herramientas/`, y dos veces por día para traer las agendas de "Hoy". Para publicar a mano: pestaña Actions > "Publicar la guía" > Run workflow.

Lo publicado es una copia de `app/` sin los `.md`, `servir.ps1`, los `zz-*` ni `i18n/fuentes/`. **Antes de sumar un cambio de la app, subí la versión `guia-v…` de `sw.js`** para que los celulares la actualicen.

## Reglas para tocar esta carpeta

- El contenido va en `data/`; el funcionamiento, en `js/`; el diseño, en `css/`. Qué hay en cada archivo: `LEEME.md`.
- En `js/app.js`, cada parte tiene arriba un comentario que dice qué hace y, si es nueva, de qué tarjeta salió.
- No escribir precios ni horarios exactos: se usan niveles ($ a $$$$) y "suele cerrar los lunes".
- Si sumás un premio o un dato oficial, anotá de dónde salió (en `docs/fuentes-<ciudad>.md`).
- Lo de salud (sin TACC, alergias) solo con una fuente, y siempre con el aviso de confirmar en el local.
- Nada de claves ni contraseñas en los archivos.
