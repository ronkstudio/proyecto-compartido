/* Agenda fija de la sección "Hoy en Bangkok" (tarjeta #258). Mismo formato que data/pekin-hoy.js.

   Bangkok no tiene una agenda oficial abierta y al día que se pueda leer de forma automática. Por eso, como en Pekín, "Hoy" junta
   lo que pasa todos los días o en una época fija en un lugar de la guía, y remite a la agenda de Turismo de Tailandia para lo demás.

   Cada fila de agenda: { dias: [0 = domingo … 6 = sábado], franja: "dia" o "noche", lugar: id del lugar, que: qué pasa, fuente }.
     meses: [..] → solo en esos meses. Sin horarios exactos: la ficha remite al sitio oficial. Revisado el 1/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.bangkok;
  if (!X) return;
  X.agenda = [
    { dias: [0, 6], franja: "dia", lugar: "mercado-de-chatuchak", que: "Mercado de fin de semana de Chatuchak: todos los puestos abiertos. Andá temprano, antes del calor", fuente: "chatuchakmarket.org, 1/12/2026" },
    { dias: [0, 6], franja: "dia", lugar: "mercado-flotante-de-amphawa", que: "Mercado flotante de Amphawa, que se arma los fines de semana a la tarde", fuente: "tourismthailand.org, 1/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "noche", lugar: "estadio-rajadamnern", que: "Peleas de muay thai en el estadio Rajadamnern: fijate la cartelera y sacá entrada antes", fuente: "rajadamnern.com, 1/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], meses: [11], franja: "noche", lugar: "monte-dorado", que: "Feria anual del Monte Dorado, con luces, comida y juegos alrededor del templo", fuente: "tourismthailand.org, 1/12/2026" }
  ];
  X.destacados = [];
})();
