/* Agenda fija de la sección "Hoy en Cusco" (tarjeta #401). Mismo formato que data/lima-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de cusco-lugares.js. Revisado el 11/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cusco;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
