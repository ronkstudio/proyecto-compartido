/* Agenda fija de la sección "Hoy en Hong Kong" (tarjeta #296). Mismo formato que data/seul-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de hongkong-lugares.js. Revisado el 3/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.hongkong;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
