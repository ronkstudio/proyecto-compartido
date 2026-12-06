/* Agenda fija de la sección "Hoy en Cancún" (tarjeta #378). Mismo formato que data/seul-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de cancun-lugares.js. Revisado el 6/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cancun;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
