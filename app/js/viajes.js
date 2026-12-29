/* Pantallas que miran todas las ciudades a la vez, no solo la elegida.

   - Viajes de varias ciudades (tarjeta #458): #/rutas y #/ruta/<id>, con los datos de data/rutas.js.
   - ¿Cuándo conviene ir? (tarjeta #459): #/cuando[/<ciudad>] y "¿Adónde ir en…?" (#/mes[/<1-12>]), con data/clima.js.

   Cómo se conectan con la app: cada pantalla se anota en window.GUIA_VISTAS[nombre] = función(api, arg) que devuelve el HTML.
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

  /* ── ¿Cuándo conviene ir? (tarjeta #459): clima, temporada y fiestas mes por mes (data/clima.js) ──
     #/cuando[/<ciudad>]: los 12 meses de una ciudad (sin ciudad, la elegida).
     #/mes[/<1-12>]: "¿Adónde ir en <mes>?", todas las ciudades ordenadas por lo lindo que está ese mes. */
  const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  const clima = id => (window.GUIA_CLIMA || {})[id] || null;
  const mesHoy = () => new Date().getMonth() + 1;
  const tiene = (a, m) => (a || []).indexOf(m) > -1;
  /* Cómo se siente el mes, por la máxima promedio. */
  const sensacion = t => t < 12 ? "Frío" : t < 18 ? "Fresco" : t < 25 ? "Templado" : t < 30 ? "Cálido" : t < 34 ? "Calor" : "Mucho calor";
  const lluviaTxt = mm => mm < 40 ? "Poca lluvia" : mm < 110 ? "Algo de lluvia" : mm < 200 ? "Bastante lluvia" : "Mucha lluvia";
  /* Puntaje de un mes en una ciudad (más alto, mejor): temperatura cómoda para caminar (máximas de 18 a 28 °C), poca lluvia,
     los meses que la guía recomienda y, un poco, las fiestas. Lo usa también el recomendador (tarjeta #460). */
  const puntaje = (c, m) => {
    const t = c.max[m - 1], mm = c.mm[m - 1];
    let p = 10 - (t < 18 ? (18 - t) * 0.7 : t > 28 ? (t - 28) * 0.9 : 0) - Math.min(mm, 400) / 45 - Math.max(0, 5 - c.min[m - 1]) * 0.3;
    if (tiene(c.mejor, m)) p += 3;
    if (tiene(c.alta, m)) p -= 0.5;
    if (tiene(c.baja, m)) p += 0.3;
    if (c.fiestas.some(f => tiene(f[0], m))) p += 0.6;
    return p;
  };
  /* El porqué, en pocas palabras (cada una se traduce sola). */
  const razones = (c, m) => {
    const t = c.max[m - 1], mm = c.mm[m - 1], out = [];
    if (tiene(c.mejor, m)) out.push("Buena época");
    out.push(t >= 18 && t <= 28 ? "Temperatura agradable" : t < 18 ? "Hace frío" : "Hace calor");
    if (mm < 60) out.push("Poca lluvia"); else if (mm >= 150) out.push("Llueve bastante");
    if (tiene(c.baja, m)) out.push("Menos gente");
    if (tiene(c.alta, m)) out.push("Más gente");
    return out;
  };
  const etiquetas = (c, m) => (tiene(c.mejor, m) ? '<span class="bdg yes">Buena época</span>' : "") +
    (tiene(c.alta, m) ? '<span class="bdg aw">Más gente</span>' : "") + (tiene(c.baja, m) ? '<span class="bdg q2">Menos gente</span>' : "");
  const datosMes = (c, m) => '<p class="mes-datos"><span class="mes-t"><b>' + esc(sensacion(c.max[m - 1])) + '</b> <span>máx ' + c.max[m - 1] + "° / mín " + c.min[m - 1] + "°</span></span>" +
    '<span class="mes-ll"><b>' + esc(lluviaTxt(c.mm[m - 1])) + "</b> <span>" + c.mm[m - 1] + " mm</span></span></p>";
  const fiestasHtml = (c, m) => {
    const fs = c.fiestas.filter(f => tiene(f[0], m));
    return fs.length ? '<ul class="mes-fiestas">' + fs.map(f => '<li><em aria-hidden="true">' + f[1] + "</em><span>" + esc(f[2]) + "</span></li>").join("") + "</ul>" : "";
  };

  V.cuando = (api, id) => {
    const cid = porId[id] ? id : actual(), c = clima(cid), ciu = porId[cid];
    const volver = '<p><a class="link" href="#/">← Inicio</a></p>';
    if (!c || !ciu) return volver + '<div class="empty"><em>☀️</em><b>Todavía no tenemos el clima de esta ciudad</b><p class="plan-actions"><a class="btn primary" href="#/mes">¿Adónde ir en cada mes?</a></p></div>';
    const hoy = mesHoy(), mejores = MESES.map((n, i) => i + 1).filter(m => tiene(c.mejor, m));
    return volver + '<h1 class="page-title">☀️ <span>¿Cuándo conviene ir?</span></h1>' +
      '<p class="mes-ciudad"><em class="bandera-c" aria-hidden="true">' + bandera(ciu) + "</em>" + fijo(ciu.name) + "</p>" +
      '<p class="page-sub">El clima de cada mes (promedios de muchos años), cuándo hay más gente y las fiestas grandes. El tiempo de un año puntual puede ser distinto.</p>' +
      (mejores.length ? '<div class="today mes-mejor"><b>Mejores meses</b><span class="bdgs">' + mejores.map(m => '<span class="bdg yes">' + MESES[m - 1] + "</span>").join("") + "</span></div>" : "") +
      '<div class="meses">' + MESES.map((n, i) => {
        const m = i + 1, e = etiquetas(c, m);
        return '<section class="mes' + (m === hoy ? " ahora" : "") + '"><h2><span>' + n + "</span>" + (m === hoy ? ' <small class="bdg q2">Este mes</small>' : "") + "</h2>" +
          datosMes(c, m) + (e ? '<p class="bdgs">' + e + "</p>" : "") + fiestasHtml(c, m) + "</section>";
      }).join("") + "</div>" +
      '<p class="plan-actions"><a class="btn" href="#/mes/' + hoy + '">¿Adónde ir en cada mes?</a>' + (cid !== actual() ? '<button type="button" class="btn" data-abrir-ciudad="' + esc(cid) + '">Abrir esta ciudad</button>' : "") + "</p>";
  };

  let mesTodas = false;   // "Ver todas las ciudades" en ¿Adónde ir en…?
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-mes-todas]");
    if (!b) return;
    mesTodas = true;
    if (window.GUIA_VISTAS_API) window.GUIA_VISTAS_API.rerender();
  });
  /* Ciudades con clima, ordenadas por el puntaje de un mes. */
  const ranking = m => CIUDADES.filter(c => clima(c.id)).map(c => ({ c, cl: clima(c.id), p: puntaje(clima(c.id), m) })).sort((a, b) => b.p - a.p);
  const destHtml = (x, m, extra) => '<article class="dest"><div class="dest-top"><em class="bandera-c" aria-hidden="true">' + bandera(x.c) + "</em><span><b>" + fijo(x.c.name) + "</b><small>" + fijo(x.c.country) + "</small></span></div>" +
    datosMes(x.cl, m) + '<p class="dest-por">' + razones(x.cl, m).map(r => "<span>" + esc(r) + "</span>").join(" · ") + "</p>" + (extra || "") + fiestasHtml(x.cl, m) +
    '<p class="dest-acc"><a class="btn" href="#/cuando/' + esc(x.c.id) + '">Mes por mes</a><button type="button" class="btn" data-abrir-ciudad="' + esc(x.c.id) + '">' + (x.c.id === actual() ? "Estás en esta ciudad" : "Abrir esta ciudad") + "</button></p></article>";

  V.mes = (api, arg) => {
    if (api) window.GUIA_VISTAS_API = api;
    const m = +arg >= 1 && +arg <= 12 ? +arg : mesHoy();
    const todas = ranking(m), muestra = mesTodas ? todas : todas.slice(0, 12);
    return '<p><a class="link" href="#/">← Inicio</a></p><h1 class="page-title">🧭 <span>¿Adónde ir en ' + MESES[m - 1].toLowerCase() + "?</span></h1>" +
      '<p class="page-sub">Las ciudades de la guía, de la que tiene el mejor clima ese mes a la que menos: temperatura para caminar, poca lluvia, temporada y fiestas.</p>' +
      '<nav class="chips wrap mes-chips" aria-label="Mes">' + MESES.map((n, i) => '<a class="chip' + (i + 1 === m ? " on" : "") + '" href="#/mes/' + (i + 1) + '"' + (i + 1 === m ? ' aria-current="true"' : "") + ">" + n + "</a>").join("") + "</nav>" +
      '<div class="dests">' + muestra.map(x => destHtml(x, m)).join("") + "</div>" +
      (muestra.length < todas.length ? '<p class="plan-actions"><button type="button" class="btn" data-mes-todas>Ver todas las ciudades</button></p>' : "");
  };

  /* Para el recorrido automático (zz-recorrido.js): todas las pantallas de este archivo. */
  window.GUIA_VISTAS_RECORRIDO = () => ["#/rutas"].concat(rutas().map(r => "#/ruta/" + r.id))
    .concat(["#/cuando"], MESES.map((n, i) => "#/mes/" + (i + 1)));
})();
