/* Agenda fija de la sección "Hoy en Montevideo" (tarjeta #324). Mismo formato que data/lima-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de montevideo-lugares.js. Revisado el 4/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.montevideo;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
