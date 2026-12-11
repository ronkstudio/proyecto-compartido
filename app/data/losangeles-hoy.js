/* Agenda fija de la sección "Hoy en Los Ángeles" (tarjeta #397). Mismo formato que data/nuevayork-hoy.js.
   No hay una agenda oficial abierta que se pueda leer sola: "Hoy" junta lo que pasa todos los días en un lugar de la guía
   y remite a la agenda oficial de turismo. Sin horarios exactos. Revisado el 10/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.losangeles;
  if (!X) return;
  X.agenda = [
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "muscle-beach-de-venice", que: "Gente entrenando al aire libre y artistas en la rambla de Venice", fuente: "Wikivoyage, 10/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "grand-central-market", que: "Puestos de comida de todo el mundo en el mercado del centro", fuente: "Wikivoyage, 10/12/2026" }
  ];
  X.destacados = [];
})();
