/* Agenda fija de la sección "Hoy en Salvador de Bahía" (tarjeta #438). Mismo formato que data/montevideo-hoy.js.

   La ciudad no tiene una agenda abierta y al día que se pueda leer de forma automática. Por eso "Hoy" remite
   a las agendas oficiales y se completa con lugares de salvador-lugares.js. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.salvador;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
