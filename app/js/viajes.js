/* Pantallas que miran todas las ciudades a la vez, no solo la elegida.

   - Viajes de varias ciudades (tarjeta #458): #/rutas y #/ruta/<id>, con los datos de data/rutas.js.

   Cómo se conectan con la app: cada pantalla se anota en window.GUIA_VISTAS[nombre] = función(arg) que devuelve el HTML.
   El router de js/app.js la usa cuando la dirección es #/<nombre>. Los textos van en castellano y los traduce i18n/traductor.js
   (listas en i18n/fuentes/ui.txt; los que llevan números, en re.txt). Cada pedazo fijo va en su propio elemento para que se traduzca entero. */
(() => {
  "use strict";
  const V = window.GUIA_VISTAS = window.GUIA_VISTAS || {};
  const CIUDADES = window.GUIA_CIUDADES || [];
  const porId = {};
  CIUDADES.forEach(c => { porId[c.id] = c; });
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bandera = c => (window.BANDERA && window.BANDERA(c.flag)) || c.flag || "";
  const actual = () => (window.GUIA_CIUDAD && window.GUIA_CIUDAD.id) || "";
  /* Horas con coma decimal, como se escribe en castellano: 2,5. */
  const horas = h => String(h).replace(".", ",");
  /* Nombres de ciudades y países: van fijos (data-notr), traducidos si el diccionario del idioma los tiene; si no, como se escriben en el lugar. */
  const nombre = s => { const D = window.I18N_FULL; return (D && Object.prototype.hasOwnProperty.call(D, s) && D[s]) || s; };
  const fijo = s => '<span data-notr>' + esc(nombre(s)) + "</span>";

  /* Abrir una ciudad desde cualquiera de estas pantallas. Si ya es la elegida, vuelve a su inicio. */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-abrir-ciudad]");
    if (!b) return;
    const id = b.getAttribute("data-abrir-ciudad");
    if (id === actual()) { location.hash = "#/"; return; }
    if (window.GUIA_CIUDAD) window.GUIA_CIUDAD.elegir(id);
  });

  /* ── Viajes de varias ciudades (tarjeta #458) ── */
  const MODO = { avion: ["✈️", "Avión"], tren: ["🚆", "Tren"], micro: ["🚌", "Micro"], ferry: ["⛴️", "Ferry"] };
  const REGIONES = ["América del Sur", "América del Norte", "Europa", "Asia"];
  /* Solo las rutas cuyas ciudades están todas en la guía. */
  const rutas = () => (window.GUIA_RUTAS || []).filter(r => r.paradas.every(p => porId[p[0]]) && r.tramos.length === r.paradas.length - 1);
  const totalDias = r => r.paradas.reduce((s, p) => s + p[1], 0);
  const cadena = r => '<span class="ruta-cadena">' + r.paradas.map(p => fijo(porId[p[0]].name)).join('<i aria-hidden="true">→</i>') + "</span>";

  V.rutas = () => {
    const todas = rutas();
    return '<p><a class="link" href="#/">← Inicio</a></p><h1 class="page-title">🗺️ <span>Viajes de varias ciudades</span></h1>' +
      '<p class="page-sub">Recorridos armados con ciudades de la guía: cuántos días quedarte en cada una y cómo ir de una a otra.</p>' +
      REGIONES.map(reg => {
        const rs = todas.filter(r => r.region === reg);
        if (!rs.length) return "";
        return '<section class="section"><div class="section-head"><h2>' + esc(reg) + '</h2></div><div class="rutas">' + rs.map(r =>
          '<a class="ruta-card" href="#/ruta/' + esc(r.id) + '"><em aria-hidden="true">' + r.icon + '</em><span><b>' + esc(r.name) + "</b>" + cadena(r) +
          '<small><span>' + totalDias(r) + " días</span> · <span>" + r.paradas.length + " ciudades</span></small></span><i aria-hidden=\"true\">→</i></a>").join("") + "</div></section>";
      }).join("") +
      '<p class="hint ruta-nota">Los tiempos de viaje son aproximados. Confirmá horarios y precios con cada empresa antes de comprar.</p>';
  };

  V.ruta = (api, id) => {
    const r = rutas().find(x => x.id === id);
    if (!r) return '<div class="empty"><em>🗺️</em><b>No encontramos ese recorrido</b><p class="plan-actions"><a class="btn primary" href="#/rutas">Ver todos los recorridos</a></p></div>';
    const paso = (p, i) => {
      const c = porId[p[0]], aca = c.id === actual();
      return '<li class="ruta-parada"><span class="ruta-num" aria-hidden="true">' + (i + 1) + '</span><div class="ruta-box">' +
        '<div class="ruta-ciudad"><em class="bandera-c" aria-hidden="true">' + bandera(c) + '</em><span><b>' + fijo(c.name) + "</b><small>" + fijo(c.country) + "</small></span>" +
        '<strong>' + p[1] + " días</strong></div>" +
        '<button type="button" class="btn" data-abrir-ciudad="' + esc(c.id) + '">' + (aca ? "Estás en esta ciudad" : "Abrir esta ciudad") + "</button></div></li>";
    };
    const tramo = t => {
      const m = MODO[t[0]] || ["➜", ""];
      return '<li class="ruta-tramo"><span class="ruta-ico" aria-hidden="true">' + m[0] + '</span><span><b>' + esc(m[1]) + "</b>" +
        (t[1] ? ' · <span>unas ' + horas(t[1]) + " h</span>" : "") + (t[2] ? "<small>" + esc(t[2]) + "</small>" : "") + "</span></li>";
    };
    return '<p><a class="link" href="#/rutas">← Viajes de varias ciudades</a></p>' +
      '<h1 class="page-title"><span aria-hidden="true">' + r.icon + "</span> <span>" + esc(r.name) + "</span></h1>" +
      '<p class="page-sub">' + esc(r.desc) + "</p>" +
      '<p class="ruta-total"><span>' + totalDias(r) + " días</span> · <span>" + r.paradas.length + " ciudades</span></p>" +
      '<ol class="ruta-linea">' + r.paradas.map((p, i) => paso(p, i) + (i < r.tramos.length ? tramo(r.tramos[i]) : "")).join("") + "</ol>" +
      '<p class="hint ruta-nota">Los tiempos son de viaje, sin contar llegar a la estación o al aeropuerto. Confirmá horarios y precios con cada empresa antes de comprar.</p>' +
      '<p class="hint ruta-nota">Tu viaje y tus lugares guardados quedan aparte para cada ciudad.</p>';
  };

  /* Para el recorrido automático (zz-recorrido.js): todas las pantallas de este archivo. */
  window.GUIA_VISTAS_RECORRIDO = () => ["#/rutas"].concat(rutas().map(r => "#/ruta/" + r.id));
})();
