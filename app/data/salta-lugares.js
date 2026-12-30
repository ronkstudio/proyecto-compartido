/* Lugares de Salta (tarjeta #442): datos de OpenStreetMap y Wikivoyage (ver docs/fuentes-salta.md).
   Cada fila: [categoría, tipo, nombre, barrio, dirección, precio, descripción, consejo, etiquetas, destacado (1 = imperdible, opcional)]
   precio: 0 = gratis, 1 = $, 2 = $$, 3 = $$$, 4 = $$$$, null = no aplica.
   Sin precios ni horarios exactos. */
(() => {
  "use strict";
  const city = window.CITY_DATA && window.CITY_DATA.salta;
  if (!city) return;

  const filas = [
  ];

  city.filterBarrios = ["Centro histórico", "Calle Balcarce y zona de peñas", "Parque San Martín y teleférico", "Zona sur y Tres Cerritos", "Cerro San Bernardo y alrededores", "Valles Calchaquíes y Quebrada"];

  filas.forEach(f => {
    const p = { cat: f[0], sub: f[1], name: f[2], barrio: f[3], address: f[4], price: f[5], desc: f[6], tip: f[7], tags: f[8] };
    if (f[9]) p.top = true;
    city.places.push(p);
  });
})();
