/* Agenda fija de la sección "Hoy en Shanghái" (tarjeta #399). Mismo formato que data/pekin-hoy.js.

   Shanghái no tiene una agenda oficial abierta y al día que se pueda leer de forma automática. Por eso, como en Pekín, "Hoy" junta
   lo que pasa todos los días en un lugar de la guía.

   Cada fila de agenda: { dias: [0 = domingo … 6 = sábado], franja: "dia" o "noche", lugar: id del lugar, que: qué pasa, fuente }.
     Sin horarios exactos. Revisado el 11/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.shanghai;
  if (!X) return;
  X.agenda = [
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "noche", lugar: "luces-del-bund-de-noche", que: "Se iluminan los edificios del Bund y los rascacielos de Lujiazui", fuente: "Wikivoyage, 11/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "crucero-por-el-rio-huangpu", que: "Salen cruceros por el río Huangpu: sacá el boleto antes", fuente: "Wikivoyage, 11/12/2026" },
    { dias: [0, 6], franja: "dia", lugar: "parque-del-pueblo", que: "En el Parque del Pueblo se junta el mercado de casamientos", fuente: "Wikivoyage, 11/12/2026" }
  ];
  X.destacados = [];
})();
