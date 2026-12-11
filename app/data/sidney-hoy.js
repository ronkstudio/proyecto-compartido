/* Agenda fija de la sección "Hoy en Sídney" (tarjeta #407). Mismo formato que data/orlando-hoy.js.
   Sídney no tiene una agenda oficial abierta que se pueda leer sola: "Hoy" junta lo que pasa un día fijo en un lugar
   de la guía y remite a la agenda oficial de turismo. Sin horarios exactos. Revisado el 11/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.sidney;
  if (!X) return;
  X.agenda = [
    { dias: [6], franja: "dia", lugar: "paddington-markets", que: "Los sábados suele haber mercado de diseñadores en Paddington", fuente: "guías de viaje, 11/12/2026" },
    { dias: [6, 0], franja: "dia", lugar: "the-rocks-markets", que: "El fin de semana suele haber feria de artesanías y comida en The Rocks", fuente: "guías de viaje, 11/12/2026" }
  ];
  X.destacados = [];
})();
