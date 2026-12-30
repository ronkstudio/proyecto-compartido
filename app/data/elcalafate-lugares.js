/* Lugares de El Calafate (tarjeta #490). */
(() => {
  "use strict";
  const city = window.CITY_DATA && window.CITY_DATA.elcalafate;
  if (!city) return;
  const filas = [];
  filas.forEach(f => { city.places.push({ cat: f[0], sub: f[1], name: f[2], barrio: f[3], address: f[4], price: f[5], desc: f[6], tip: f[7], tags: f[8] }); });
})();
