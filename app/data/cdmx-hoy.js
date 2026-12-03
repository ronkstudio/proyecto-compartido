/* Agenda fija de la sección "Hoy en Ciudad de México" (tarjeta #284). Mismo formato que data/seul-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de cdmx-lugares.js. Revisado el 3/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cdmx;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
