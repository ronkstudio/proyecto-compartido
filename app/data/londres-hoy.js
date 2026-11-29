/* Agenda fija de la sección "Hoy en Londres" (tarjeta #246). Mismo formato que data/lisboa-hoy.js.

   Londres no tiene una agenda oficial abierta y al día que se pueda leer de forma automática (Visit London bloquea a los robots).
   Por eso, como en Lisboa, "Hoy" junta:
     1. Los lugares que funcionan solo algunos días ("only" en data/londres-extra.js): Columbia Road y Maltby Street.
     2. Esta agenda: algo puntual que pasa un día fijo en un lugar de la guía.

   Cada fila de agenda: { dias: [0 = domingo … 6 = sábado], franja: "dia" o "noche", lugar: id del lugar, que: qué pasa, fuente }.
     meses: [..] → solo en esos meses. Sin horarios exactos: la ficha remite al sitio oficial. Revisado el 25/11/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.londres;
  if (!X) return;
  X.agenda = [
    { dias: [0], franja: "dia", lugar: "columbia-road-flower-market", que: "Columbia Road Flower Market: el mercado de flores de los domingos en el East End", fuente: "OpenStreetMap (horario del mercado), 25/11/2026" },
    { dias: [0, 6], franja: "dia", lugar: "maltby-street-market", que: "Maltby Street Market: comida callejera bajo los arcos del tren en Bermondsey", fuente: "OpenStreetMap (horario del mercado), 25/11/2026" }
  ];
  X.destacados = [];
})();
