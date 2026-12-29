# Fuentes de "Viajes de varias ciudades" (tarjeta #458)

Los recorridos están en `app/data/rutas.js`. En la app solo se ve el tipo de transporte y una duración redondeada ("unas 2,5 h"), sin precios ni horarios. La duración es la del viaje en sí, sin contar llegar a la estación o al aeropuerto.

Los días que se sugieren en cada ciudad son una propuesta de la guía (no salen de una fuente): alcanzan para lo principal de cada ciudad sin correr.

Revisado el 29/12/2026. "Confirmado" quiere decir que la duración se leyó en la página que se nombra; "estimado", que sale de la distancia y del tipo de tren o avión, y hay que confirmarlo en la web del operador antes de cambiarlo o de darlo por exacto.

## Trenes, micros y barcos

| Tramo | Cómo | En la app | Fuente | Estado |
|---|---|---|---|---|
| Londres → París | Tren (Eurostar) | unas 2,5 h | Wikipedia en inglés, "Eurostar": St Pancras–Paris Nord, 2 h 15 min | Confirmado (se redondea para arriba) |
| París → Ámsterdam | Tren (Eurostar, ex Thalys) | unas 3,5 h | eurostar.com | Estimado |
| Ámsterdam → Berlín | Tren (InterCity directo) | unas 6,5 h | Wikipedia en inglés, "List of Intercity-Express lines in Germany" (la línea existe; no dice la duración); int.bahn.de | Estimado |
| Roma → Florencia | Tren rápido | unas 1,5 h | Wikipedia en inglés, "High-speed rail in Italy": 1 h 18 min directo, 1 h 45 min con paradas | Confirmado |
| Florencia → Venecia | Tren rápido | unas 2 h | trenitalia.com / italotreno.com | Estimado |
| Venecia → Milán | Tren rápido | unas 2,5 h | trenitalia.com / italotreno.com | Estimado |
| Madrid → Barcelona | Tren de alta velocidad | unas 2,5 h | Wikipedia en inglés, "Madrid–Barcelona high-speed rail line": 2 h 30 min directo, 3 h 10 min con todas las paradas | Confirmado |
| Lisboa → Madrid | Avión | unas 1,5 h | Wikipedia en inglés, "Madrid–Extremadura high-speed rail line": la línea rápida no está terminada (se espera para 2030-2034), por eso no hay tren rápido directo | Confirmado que no hay tren rápido; la hora de vuelo es estimada |
| Berlín → Praga | Tren (EuroCity) | unas 4,5 h | Wikipedia en inglés, "Berlin–Dresden railway" (Berlín–Dresde, casi 2 h) + cd.cz / bahn.de | Estimado |
| Praga → Viena | Tren (Railjet) | unas 4 h | oebb.at / cd.cz | Estimado |
| Viena → Budapest | Tren (Railjet) | unas 2,5 h | oebb.at | Estimado |
| Tokio → Osaka | Tren bala (Nozomi) | unas 2,5 h | Wikipedia en inglés, "Tokaido Shinkansen": unas dos horas y media, la más rápida 2 h 24 min | Confirmado |
| Miami → Orlando | Tren (Brightline) | unas 3,5 h | Wikipedia en inglés, "Brightline": unas 3 h 25 min | Confirmado |
| Buenos Aires → Montevideo | Barco directo (Buquebus) | unas 3 h | Wikipedia en inglés, "HSC Francisco": unas 2 h 45 min | Confirmado (se redondea para arriba) |
| Montevideo → Punta del Este | Micro | unas 2 h | cot.com.uy / copsa.com.uy; son unos 140 km (Wikipedia en inglés, "Punta del Este") | Estimado |

## Vuelos

Las horas de vuelo son estimadas por la distancia entre las ciudades (ubicaciones de `app/js/globo.js`) y redondeadas. Que haya vuelos directos se ve en las páginas de cada aeropuerto en Wikipedia (sección "Airlines and destinations"), que cambian seguido.

| Tramo | En la app | Nota |
|---|---|---|
| Buenos Aires → Puerto Iguazú | unas 2 h | Vuelo directo desde Aeroparque |
| Puerto Iguazú → Bariloche | sin hora | Casi siempre con escala en Buenos Aires: se dice "medio día de viaje" |
| Salvador → Río de Janeiro | unas 2 h | |
| Río de Janeiro → Florianópolis | unas 1,5 h | |
| Lima → Cusco | unas 1,5 h | La altura de Cusco (más de 3.000 m) sale de Wikivoyage, "Cusco", ya citado en `docs/fuentes-cusco.md` |
| Ciudad de México → Cancún | unas 2 h | |
| Nueva York → Miami | unas 3 h | |
| Bangkok → Kuala Lumpur | unas 2 h | |
| Kuala Lumpur → Singapur | unas 1 h | No hay tren directo: el proyecto de tren rápido se canceló en 2021 (Wikipedia en inglés, "Kuala Lumpur–Singapore high-speed rail"). Los micros tardan unas 5 h (estimado) |

## Qué falta

- Confirmar en la web de cada operador las duraciones marcadas "estimado" (sobre todo París–Ámsterdam, Ámsterdam–Berlín, Berlín–Praga, Praga–Viena, Viena–Budapest, Florencia–Venecia y Venecia–Milán).
