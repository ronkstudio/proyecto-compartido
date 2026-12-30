/* Agenda fija de la sección "Hoy en Nápoles" (tarjeta #480). Mismo formato que data/rio-hoy.js.
   Nápoles: por ahora no hay filas fijas con fuente.
   Se suman acá cuando haya una fuente leída (día fijo, lugar de la guía). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.napoles;
  if (!X) return;
  X.agenda = [];
  X.destacados = [];
})();
