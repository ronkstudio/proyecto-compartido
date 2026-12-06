/* Agenda fija de la sección "Hoy en Atenas" (tarjeta #374). Mismo formato que data/seul-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de atenas-lugares.js. Revisado el 6/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.atenas;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
