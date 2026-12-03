/* Agenda fija de la sección "Hoy en Singapur" (tarjeta #280). Mismo formato que data/dubai-hoy.js.

   Singapur no tiene una agenda oficial abierta y al día que se pueda leer de forma automática. Por eso "Hoy" junta lo que pasa
   todos los días en un lugar de la guía, y remite a las agendas oficiales para lo demás.
   Se completa con lugares de singapur-lugares.js cuando estén cargados. Revisado el 3/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.singapur;
  if (!X) return;
  X.agenda = [
  ];
  X.destacados = [];
})();
