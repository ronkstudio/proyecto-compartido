/* Agenda fija de la sección "Hoy en Nueva York" (tarjeta #272). Mismo formato que data/bangkok-hoy.js.

   Nueva York no tiene una agenda oficial abierta y al día que se pueda leer de forma automática. Por eso "Hoy" junta lo que pasa
   todos los días o en una época fija en un lugar de la guía, y remite a la agenda oficial de turismo para lo demás.

   Cada fila de agenda: { dias: [0 = domingo … 6 = sábado], franja: "dia" o "noche", lugar: id del lugar, que: qué pasa, fuente }.
     meses: [..] → solo en esos meses. Sin horarios exactos: la ficha remite al sitio oficial. Revisado el 2/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.nuevayork;
  if (!X) return;
  X.agenda = [
    { dias: [0, 6], franja: "dia", lugar: "smorgasburg", que: "Smorgasburg: el mercado de comida al aire libre de los fines de semana, con decenas de puestos", meses: [4, 5, 6, 7, 8, 9, 10], fuente: "smorgasburg.com, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "noche", lugar: "tkts-entradas-con-descuento", que: "Entradas con descuento para Broadway en el TKTS de Times Square, para funciones del mismo día", fuente: "tdf.org, 2/12/2026" },
    { dias: [1], franja: "noche", lugar: "village-vanguard", que: "Los lunes, la Vanguard Jazz Orchestra en el Village Vanguard: una tradición de décadas", fuente: "villagevanguard.com, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "winter-village-en-bryant-park", que: "Winter Village en Bryant Park: pista de patinaje y mercado navideño", meses: [11, 12, 1, 2], fuente: "bryantpark.org, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "pista-del-rockefeller-center", que: "La pista de patinaje del Rockefeller Center, con el árbol de Navidad en diciembre", meses: [11, 12, 1, 2, 3], fuente: "rockefellercenter.com, 2/12/2026" }
  ];
  X.destacados = [];
})();
