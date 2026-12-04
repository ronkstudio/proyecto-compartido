/* Agenda fija de la sección "Hoy en Santiago de Chile" (tarjeta #316). Mismo formato que data/cdmx-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de santiago-lugares.js. Revisado el 4/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.santiago;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
