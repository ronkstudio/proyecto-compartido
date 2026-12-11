/* Agenda fija de la sección "Hoy en Orlando" (tarjeta #405). Mismo formato que data/miami-hoy.js.
   Orlando no tiene una agenda oficial abierta que se pueda leer sola: "Hoy" junta lo que pasa un día fijo en un lugar
   de la guía y remite a la agenda oficial de turismo. Sin horarios exactos. Revisado el 11/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.orlando;
  if (!X) return;
  X.agenda = [
    { dias: [6], franja: "dia", lugar: "winter-garden-farmers-market", que: "Los sábados suele haber mercado de productores en Winter Garden", fuente: "web oficial del mercado, 11/12/2026" }
  ];
  X.destacados = [];
})();
