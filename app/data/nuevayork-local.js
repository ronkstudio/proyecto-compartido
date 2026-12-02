/* Lo propio de Nueva York (tarjeta #272). EN ARMADO: falta el resto (aeropuertos, chips, apps, avisos). */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.nuevayork;
  if (!X) return;
  X.local = {
    mapa: "New York",
    coordCentro: [40.7580, -73.9855],
    limitesMapa: [[40.60, -74.10], [40.90, -73.80]],
    fuera: "Fuera de Nueva York",
    pasaporte: "Pasaporte de Nueva York",
    moneda: { codigo: "USD", nombre: "Dólar", plural: "dólares", aria: "Monto en dólares", formato: "en-US" },
    centro: { q: "Times Square, New York", label: "Hasta el centro (Times Square)" },
    uber: true
  };
})();
