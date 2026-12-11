/* Agenda fija de la sección "Hoy en Cartagena" (tarjeta #409). Mismo formato que data/bogota-hoy.js.
   Cartagena no tiene una agenda oficial abierta que se pueda leer sola: "Hoy" remite a la web oficial de turismo.
   Sin horarios exactos. Revisado el 11/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.cartagena;
  if (!X) return;
  X.agenda = [
    { dias: [5, 6], franja: "noche", lugar: "plaza-de-la-trinidad-de-noche", que: "El fin de semana la plaza de la Trinidad se llena de puestos de comida y música", fuente: "guías de viaje, 11/12/2026" }
  ];
  X.destacados = [];
})();
