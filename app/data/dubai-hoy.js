/* Agenda fija de la sección "Hoy en Dubái" (tarjeta #278). Mismo formato que data/estambul-hoy.js.

   Dubái no tiene una agenda oficial abierta y al día que se pueda leer de forma automática. Por eso "Hoy" junta lo que pasa
   todos los días en un lugar de la guía, y remite a las agendas oficiales para lo demás.

   Cada fila de agenda: { dias: [0 = domingo … 6 = sábado], franja: "dia" o "noche", lugar: id del lugar, que: qué pasa, fuente }.
     Sin horarios exactos: la ficha remite al sitio oficial. Revisado el 2/12/2026. */
(() => {
  "use strict";
  const X = window.CITY_EXTRA && window.CITY_EXTRA.dubai;
  if (!X) return;
  X.agenda = [
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "zoco-de-las-especias", que: "Recorrer el Zoco de las Especias, junto al Zoco del Oro, en Deira", fuente: "Wikipedia: Dubai Spice Souk, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "dia", lugar: "barrio-historico-de-al-fahidi", que: "Caminar por el barrio histórico de Al Fahidi, en Bur Dubai", fuente: "Wikipedia: Al Fahidi Historical Neighbourhood, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "noche", lugar: "fuente-de-dubai", que: "La fuente coreografiada del lago Burj Khalifa, en Downtown Dubai", fuente: "Wikipedia: Dubai Fountain, 2/12/2026" },
    { dias: [0, 1, 2, 3, 4, 5, 6], franja: "noche", lugar: "paseo-de-dubai-marina", que: "Caminar por la peatonal junto al canal de Dubai Marina", fuente: "OpenStreetMap, 2/12/2026" }
  ];
  X.destacados = [];
})();
