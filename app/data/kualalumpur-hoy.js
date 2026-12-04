/* Agenda fija de la sección "Hoy en Kuala Lumpur" (tarjeta #310). Mismo formato que data/seul-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas y se completa con lugares de kualalumpur-lugares.js. Revisado el 3/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.kualalumpur;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
