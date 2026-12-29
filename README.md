# Proyecto compartido

Repositorio de trabajo de `ronkstudio` y `ezebesserr`.

Cada uno trabaja con su propio Claude. Las reglas están en [CLAUDE.md](CLAUDE.md) y las tareas, en la pestaña **Issues**.

## Qué estamos construyendo

Una app de turismo que te dice todo lo que necesitás para tu viaje: qué hacer, dónde comer, cómo moverte, qué evitar y dónde pedir ayuda. Arrancó con la Ciudad de Buenos Aires y hoy tiene 14 ciudades (la lista está en `app/data/ciudades.js`).

**Ya hay una versión que funciona**, en la carpeta [app/](app/). Para abrirla: doble clic en `app/index.html`. Más detalle en [app/LEEME.md](app/LEEME.md).

Qué está hecho, qué se probó y qué falta: [app/ESTADO.md](app/ESTADO.md).

## Decisiones tomadas

| Decisión | Qué se decidió | Dónde |
|---|---|---|
| Base de la app | El prototipo de `app/` es la base | Pedido #29 |
| Ciudad de arranque | Ciudad de Buenos Aires | El prototipo ya está armado así. Tarjeta #6 |
| De dónde sale la información | Textos propios y revisados, más datos oficiales fijos. Sin datos en vivo de la Ciudad, salvo la agenda de eventos del día: se baja una vez por día de la agenda oficial (Bautista, 12/11) | [docs/fuentes-de-informacion.md](docs/fuentes-de-informacion.md), tarjetas #7 y #65 |
| Cómo se descarga | Comparación de tiendas, costos y requisitos | [docs/publicar-en-las-tiendas.md](docs/publicar-en-las-tiendas.md), tarjeta #8 |
| Publicación | Publicada en https://ronkstudio.github.io/proyecto-compartido/, desde este repositorio. Todo lo de la guía vive acá; `menu-3d-publico` es solo del menú 3D y no se toca | Bautista, 13/11. Tarjeta #105 (antes, tarjeta #57) |
| Mapa de seguridad en colores | Se sacó. Quedan los consejos escritos | Pedido #44 |
| Qué entra en la app | De todo. Con un mínimo de locales por tipo en cada zona turística (por ejemplo, 5 de pastas y 5 o 6 parrillas) | `ezebesserr`, 11/11. Coincide con lo que pidió Bautista. Tarjeta #45 |
| Cómo se ve | Intuitiva, simple, linda, limpia y poco cargada, aunque tenga mucho contenido | `ezebesserr`, 11/11 |
| Colores | Sin amarillo en los botones ni en el diseño: terracota y coral. Los colores de los lugares no se tocan | `ezebesserr`, 13/11. Tarjeta #122 |
| Idiomas | Muchos, no dos o tres. Quedan los 8: español, inglés, portugués, francés, italiano, alemán, chino y japonés | `ezebesserr`, 11/11 y 22/11. Tarjetas #11, #39 y #240 |
| Cartel de "versión de prueba" | Por ahora no lleva: la guía no se va a difundir pronto | `ezebesserr`, 22/11. Tarjeta #240 |
| Sin TACC | Solo lo confirmado. Si un lugar no está confirmado como sin TACC, se muestra igual, pero sin la etiqueta de sin TACC | `ezebesserr`, 22/11. Tarjeta #240 |
| Opciones por precio | En cada ciudad, **3 lugares como mínimo por cada nivel de precio en cada categoría** (gratis, $, $$, $$$ y $$$$). Comer y hospedaje no tienen gratis; en imperdibles, $$$$ solo si existe de verdad. Qué mide el nivel: lo que cuesta la entrada o la actividad principal (imperdibles, excursiones sin contar el viaje, tours, deportes, entretenimiento); lo que se gasta en una comida o un trago (comer, noche); la noche de hotel (hospedaje); lo que se vende (compras), y gratis en compras y noche = mercados, ferias y calles que valen la pena aunque no gastes | Bautista, 1/12. Tarjeta #260 |
| Planes | Variedad de planes armados para vacaciones y visitas | `ezebesserr`, 11/11. Tarjeta #48 |
| Áreas de cada uno | No hay: los dos hacen de todo | Tarjeta #2 |
| Ciudades nuevas | Berlín, Madrid, Roma y París, una por tarjeta. Primero la estructura (Info, Hoy, mapa) y después los lugares. Berlín y París están en marcha; París la pidió Bautista completa, igual que Buenos Aires (13/11) | Bautista, 13/11. Tarjetas #98 a #102 |
| Agenda de Hoy en Berlín | Agenda cultural abierta de Berlín, solo los distritos céntricos y sin trámites de biblioteca. Títulos en alemán | 13/11. Tarjeta #99 |
| Avisos de paros, marchas y cortes | Dos fuentes: los que carga a mano una persona en `app/data/avisos.json` y los que arma sola la publicación cada hora (`herramientas/armar-avisos.ps1`: clima fuerte, alertas oficiales de clima en Europa y Nueva York, cortes y demoras graves del metro de Londres y Nueva York). Se apagan solos al terminar. Siempre se muestran, en Info > Ayuda, links para fijarse antes de salir | Bautista, 13/11 (tarjeta #120); automáticos, Bautista 3/12 (#299, #302) |
| Entrada a la guía | Globo azul galáctico con fronteras blancas y las ciudades en rojo. Se elige destino, se dibuja la ruta de vuelo y entra "pum" directo a la guía, sin botón. "Cambiar destino" vuelve a abrir el globo. Quien ya eligió ciudad va directo a su guía. Abajo, un panel con buscador, continentes y tarjetas que se deslizan (para que entren todas las ciudades en el celular) | `ezebesserr`, 14/11. Tarjetas #113 y #167. Panel: `ronkstudio`, 04/12, #321 |
| Cuentas de usuario | **No hay.** La guía funciona sin usuario ni mail: todo queda guardado en el dispositivo. Se probaron con Supabase y se sacaron (pocos mails por hora en el plan gratis, el enlace del mail se trababa entre dispositivos, y guardar mails obliga a cumplir con los datos personales). Tampoco va un botón para pasar el viaje a otro dispositivo | Bautista, 13/11. Tarjetas #35, #140 y #148 |
| Sumar a `main` | Claude suma a `main` sin preguntar cuando la tarea está terminada y probada. Sigue habiendo pedido de cambios con `Closes #N` y nota de traspaso | `ezebesserr`, 19/11. Tarjeta #217 |
| Panel de los socios | Los pasos para el lanzamiento, las regulaciones y la plata (gastos, inversiones y quién le debe a quién) van en un panel privado de claude.ai, compartido solo entre los dos. **La plata no va en este repositorio ni en las tarjetas**, porque el repositorio es público. El link lo tienen Besser y Bautista; un Claude lo puede leer y cargar si se lo pasan | `ezebesserr`, 29/11. Tarjeta #251 |
| Funciones para planear el viaje | Cuatro funciones nuevas, en este orden: viajes de varias ciudades, "¿Cuándo conviene ir?" (clima y temporadas por mes), "¿Adónde viajo?" (recomendador) y diario de viaje. Todo queda guardado en el teléfono, sin cuentas ni servidor | Bautista, 29/12. Tarjetas #458 a #461 |
| Revisión automática de la guía | Una tarea programada en la nube (cuenta de Besser) revisa la guía sola **los lunes, miércoles y viernes a las 10** (hora de Buenos Aires), **2 ciudades por vez**: las más atrasadas que nadie esté trabajando. Confirma que los lugares sigan abiertos, corrige lo que cambió con fuente, saca lo que cerró o venció y corre los controles. **Nada se borra sin una fuente clara**; si en una ciudad saca más de 5 lugares, el pedido de cambios queda abierto hasta que lo mire una persona. Lo que saca queda anotado en `docs/fuentes-<ciudad>.md` ("Sacados") y cada lugar revisado, en `docs/revisiones/<ciudad>.tsv`. Pasos: skill `actualizar-guia` y agente `actualizador` | `ezebesserr`, 30/11 y 7/12. Tarjeta #382 |
## Lo que falta decidir

- **Zonas turísticas y mínimos por tipo de local** (tarjeta #45), y cómo se verifica cada local antes de cargarlo.
- **El nombre de la app** (al 22/11, sin decidir).

## Otros documentos

- [docs/competencia.md](docs/competencia.md): qué ofrecen otras apps y una propuesta de distintivo.
- [docs/diseno/](docs/diseno/): el diseño de pantallas anterior al prototipo. Queda como referencia.
- [docs/boceto.html](docs/boceto.html): el primer boceto de la idea.
- [docs/historial.md](docs/historial.md): el detalle de cada tarjeta de la app hasta el 19/11/2026 (lo que antes estaba en `app/ESTADO.md`).

## Para empezar

1. Aceptá la invitación al repositorio que te llegó por mail.
2. Abrí Claude Code y pedile: "Bajá este repositorio y empezá": `https://github.com/ronkstudio/proyecto-compartido`
3. Claude lee las reglas solo, mira el tablero y te dice cómo seguir.

## Equipo

- Bautista (`ronkstudio`)
- Besser (`ezebesserr`)
