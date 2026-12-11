/* Agenda fija de la sección "Hoy en Marrakech" (tarjeta #412). Mismo formato que data/cartagena-hoy.js.
   Marrakech no tiene una agenda oficial abierta que se pueda leer sola: "Hoy" remite a la web oficial de turismo.
   Sin horarios exactos. Revisado el 11/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.marrakech;
  if (!X) return;
  X.agenda = [];
  X.destacados = [];
})();
