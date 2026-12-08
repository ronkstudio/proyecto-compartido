/* Agenda fija de la sección "Hoy en Osaka" (tarjeta #381). Mismo formato que data/atenas-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de osaka-lugares.js. Revisado el 8/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.osaka;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
