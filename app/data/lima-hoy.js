/* Agenda fija de la sección "Hoy en Lima" (tarjeta #318). Mismo formato que data/santiago-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de lima-lugares.js. Revisado el 4/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.lima;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
