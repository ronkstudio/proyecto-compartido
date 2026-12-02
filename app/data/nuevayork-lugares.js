/* Lugares de Nueva York (tarjeta #272). EN ARMADO: todavía sin filas.
   Cada fila: [categoría, tipo, nombre, barrio, dirección, precio, descripción, consejo, etiquetas, destacado (1 = imperdible, opcional)]
   precio: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica. */
(() => {
  "use strict";
  const city = window.CITY_DATA && window.CITY_DATA.nuevayork;
  if (!city) return;

  const filas = [];

  /* Barrios que se ofrecen en el filtro de Explorar. */
  city.filterBarrios = ["Manhattan", "Brooklyn", "Queens", "El Bronx", "Staten Island"];

  filas.forEach(f => {
    const p = { cat: f[0], sub: f[1], name: f[2], barrio: f[3], address: f[4], price: f[5], desc: f[6], tip: f[7], tags: f[8] };
    if (f[9]) p.top = true;
    city.places.push(p);
  });
})();
