---
name: actualizar-guia
description: Pasos para revisar y poner al día ciudades de la guía de viaje de app/ (lugares que cerraron o cambiaron, reglas y fechas vencidas, avisos viejos, Info), con el agente actualizador, el registro de revisiones y los controles. Usala cuando pidan actualizar o revisar una ciudad, ver que la guía esté al día o borrar lo viejo, y en la revisión automática programada.
---

# Actualizar la guía (tarjeta #382)

Leé antes `CLAUDE.md` y `app/ESTADO.md`. El trabajo de cada ciudad lo hace el agente `actualizador` (`.claude/agents/actualizador.md`); vos elegís las ciudades, lo lanzás, revisás lo que hizo, juntás todo y lo publicás. La lista de lo pendiente sale de `herramientas/ciudad/pendientes.js` y el registro de cada lugar revisado queda en `docs/revisiones/<ciudad>.tsv`.

## Reglas que no se negocian

- Las de siempre: una tarjeta y una rama `tarea-N-...`, pedido de cambios con `Closes #N`, nota de traspaso con **Qué hice**, **Qué probé**, **Qué falta**, y `app/ESTADO.md` al día.
- **Nada se borra sin una fuente clara.** Revisá vos cada lugar que el agente sacó antes de publicar.
- No toques una ciudad que otro está trabajando (ver el paso 2).
- Nada de claves, contraseñas ni datos personales, ni en archivos ni en tarjetas.

## Pasos

1. **Partir de lo último.** `git fetch origin`. Si estás en la carpeta principal del repositorio, no la toques: creá un worktree aparte con `git worktree add .claude/worktrees/revision-AAAA-MM-DD origin/main` y trabajá ahí. Si ya estás en un worktree propio, poné tu rama al día con `origin/main`.
2. **Elegir las ciudades.** Si te las pidieron, esas. Si no (revisión automática): desde `app/`, `node ../herramientas/ciudad/pendientes.js . todas` las ordena de la más atrasada a la menos. Tomá las **2 primeras** que no estén ocupadas. Está ocupada una ciudad:
   - que nombra un pedido de cambios abierto o que tiene archivos en uno (`gh pr list --json number,title,files`);
   - que nombra una tarjeta abierta con dueño (`gh issue list --state open --json number,title,assignees`);
   - que todavía se está armando (sin tildar en las tarjetas de ciudades nuevas, como #271 y #362).

   Si ninguna tiene nada pendiente (todo en 0), terminá acá, sin tarjeta.
3. **Tarjeta y rama.** `gh issue create --title "Revisión de <Ciudad> y <Ciudad> (D/M)" --assignee @me`, con lo que vas a hacer, y un comentario de que empezás. Rama `tarea-N-revision-<ciudades>`.
4. **Lanzar un `actualizador` por ciudad, a la vez** (con la herramienta de agentes, tipo `actualizador`): "Revisá `<id>`. Hasta 40 lugares. Hoy es D/M/AAAA." Si tu sesión no tiene el tipo `actualizador`, usá uno general y pedile que lea y siga `.claude/agents/actualizador.md`. Esperá los informes de todos.
5. **Revisar lo que hicieron.** `git diff --stat` y el diff de cada ciudad. Para **cada lugar sacado**, abrí su fuente y confirmá que dice que cerró; si no alcanza, deshacé ese borrado y cambiá su línea del registro a `sin confirmar`. Mirá que los textos nuevos no tengan precios ni horarios exactos.
6. **Juntar y controlar.** Desde `app/`:
   - `node i18n/fuentes/armar-dict.js todos` (sin Node: `perl ../herramientas/ciudad/armar-dict.pl i18n/fuentes todos`): tiene que terminar con "problemas: 0".
   - `node ../herramientas/ciudad/pendientes.js . <id> --max 0` de cada ciudad: la parte 6 en 0.
   - `node ../herramientas/ciudad/pendientes.test.js` si tocaste el script.
   - Si tenés el navegador de la app: abrí la guía con `?ciudad=<id>` a 375 de ancho, en castellano y en alemán, y mirá la ficha de un lugar que cambió, un plan que tenía un lugar sacado y Info. Si no lo tenés (revisión automática en la nube), anotá en la nota de traspaso que no se miró en el navegador.
7. **Versión y estado.** Subí en uno la versión `guia-v…` de `app/sw.js`, tomando la que hay en `origin/main` en ese momento. En `app/ESTADO.md`, una línea arriba en "Últimos cambios": `D/M · #N · Revisión de <Ciudad> y <Ciudad>: X lugares revisados, Y cambiados, Z sacados (…)`. Si la lista pasa de 10, mové la más vieja a `docs/historial.md`. Si cambió algo de la tabla de ciudades (por ejemplo, la cantidad de lugares), corregilo.
8. **Pedido de cambios.** Commit, push y `gh pr create` con `Closes #N`, el informe de cada ciudad (cambios, sacados con su fuente, sin confirmar, "queda corto") y qué se probó.
9. **Sumar a `main`** sin preguntar (regla de `CLAUDE.md`, tarjeta #217), con `gh pr merge --merge --delete-branch`, **salvo** que en una ciudad se hayan sacado más de 5 lugares o algo te haya quedado en duda: ahí dejá el pedido abierto y comentá en la tarjeta qué hay que mirar, para que lo revise una persona. Si al juntar con `main` choca `sw.js`, `ESTADO.md` o `i18n/dict/`, traé `main`, resolvé (versión: la más alta más uno; estado: las dos líneas; diccionarios: rearmalos) y volvé a controlar. Después fijate que "Publicar la guía" termine bien (`gh run list --workflow publicar-guia.yml --limit 1`).
10. **Nota de traspaso** en la tarjeta (**Qué hice**, **Qué probé**, **Qué falta**). Por cada ciudad con algo en "Queda corto", abrí una tarjeta sin dueño: "Reponer lugares en <Ciudad>: <qué quedó corto>".

## Revisión automática

Una tarea programada corre estos pasos sola (cuándo y dónde: `README.md`, decisión "Revisión automática de la guía"). Si algo la frena (sin internet, `gh` sin sesión, un control que no da 0 y no sabés arreglar), no publiques: dejá lo hecho en la rama, comentá en la tarjeta qué pasó y terminá.

**Antes del paso 4, probá la red.** Abrí con WebFetch dos páginas que no sean de GitHub: la nota de un diario de la primera ciudad y la web oficial de uno de sus lugares (las encontrás con WebSearch). Si las dos fallan porque la sesión no deja salir a esos sitios (errores como "outside the session's allowed network domains", `ENOTFOUND` o un 403 del proxy), no revises lugares: quedarían todos "sin confirmar" y no se avanza nada. En ese caso hacé solo lo que no necesita webs de afuera (destacados vencidos, frases con año), comentá en la tarjeta que **la red del entorno de la nube está cerrada y hay que abrirla** y terminá. Lo mismo si te cortan a mitad por el límite de uso de la cuenta: lo que quede en la rama se retoma en la próxima corrida.

En el paso 5, además de los sacados, mirá también cada `sigue` y cada `cambió`: su fuente tiene que ser una página que el agente abrió, no un resultado del buscador.

## Trampas conocidas

- **`textos.pl` también lista las rutas de las fotos** de `-extra.js`: no van a traducción.
- **Si cambia el nombre de un lugar, cambia su id** (el nombre en minúsculas y con guiones): hay que moverlo en `-coords.js`, `photos` y todo lo que lo nombre. La parte 6 de `pendientes.js` avisa si quedó algo apuntando al id viejo.
- **El renglón "Última revisión" de Info** no es una fecha vencida: `pendientes.js` lo muestra en la parte 5 para saber cuándo se revisó.
- **Overpass falla seguido.** Reintentá con otro servidor: overpass-api.de, overpass.private.coffee u overpass.kumi.systems.
- **Webs que bloquean a los robots** (transporte de Londres, algunas embajadas): leelas en el navegador de la app si lo tenés; si no, dejalo "sin confirmar".
