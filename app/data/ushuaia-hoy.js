/* Agenda fija de la sección "Hoy en Ushuaia" (tarjeta #442). Mismo formato que data/rio-hoy.js.
   Ushuaia no tiene una agenda oficial abierta que se pueda leer de forma automática: por ahora no hay filas fijas con fuente.
   Se suman acá cuando haya una fuente leída (día fijo, lugar de la guía). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.ushuaia;
  if (!X) return;
  X.agenda = [];
  X.destacados = [];
})();
