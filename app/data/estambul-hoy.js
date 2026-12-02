/* Agenda fija de la sección "Hoy en Estambul" (tarjeta #274). Mismo formato que data/nuevayork-hoy.js.

   Estambul no tiene una agenda oficial abierta y al día que se pueda leer de forma automática. Por eso "Hoy" junta lo que pasa
   todos los días en un lugar de la guía, y remite a las agendas oficiales para lo demás.

   Cada fila de agenda: { dias: [0 = domingo … 6 = sábado], franja: "dia" o "noche", lugar: id del lugar, que: qué pasa, fuente }.
     meses: [..] → solo en esos meses. Sin horarios exactos: la ficha remite al sitio oficial. Revisado el 2/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.estambul;
  if (!X) return;
  X.agenda = [
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "ferry-eminonu-kad-koy", que: "Cruzar de Europa a Asia en el ferry de Eminönü a Kadıköy, con vistas de Sultanahmet", fuente: "Wikipedia: Public transport in Istanbul, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "paseo-en-barco-por-el-bosforo", que: "Un paseo en barco por el Bósforo con la compañía municipal", fuente: "OpenStreetMap, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "mercado-de-kad-koy", que: "El mercado de Kadıköy, en la costa asiática, para comer algo al paso", fuente: "OpenStreetMap, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "noche", lugar: "calle-nevizade", que: "Nevizade, la calle peatonal de Beyoğlu con bares y restaurantes", fuente: "OpenStreetMap, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "noche", lugar: "calle-kadife-kad-koy", que: "La calle Kadife y sus alrededores, en Kadıköy: bares y locales", fuente: "OpenStreetMap, 2/12/2026" }
  ];
  X.destacados = [];
})();
