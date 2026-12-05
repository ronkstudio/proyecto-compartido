/* Agenda fija de la sección "Hoy en Miami" (tarjeta #363). Mismo formato que data/nuevayork-hoy.js.
   Miami no tiene una agenda oficial abierta que se pueda leer sola: "Hoy" junta lo que pasa todos los días o un día fijo
   en un lugar de la guía, y remite a la agenda oficial de turismo. Sin horarios exactos. Revisado el 5/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.miami;
  if (!X) return;
  X.agenda = [
    { dias: [6], franja: "noche", lugar: "galerias-del-design-district", que: "El segundo sábado del mes suele haber recorrido de galerías en el Design District", fuente: "Wikivoyage, 5/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "parque-del-domino", que: "Partidas de dominó entre vecinos en la Calle Ocho", fuente: "Wikivoyage, 5/12/2026" }
  ];
  X.destacados = [];
})();
