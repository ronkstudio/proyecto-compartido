/* Escapadas cerca tuyo (tarjeta #464): para quien no viaja lejos.

   La persona elige desde dónde sale (una ciudad de la guía o su ubicación) y la pantalla #/escapadas muestra, ordenado por distancia
   y hasta 300 km (la regla de las escapadas de la guía):
   - las ciudades de la guía que quedan cerca;
   - los lugares de la categoría "escapadas" de todas las ciudades que caen en ese radio, en "Medio día", "Día completo" y "Fin de semana".
   Si no hay nada, lo dice y sugiere la ciudad de la guía más cercana.

   Los datos salen de data/escapadas.js (lo arma herramientas/ciudad/escapadas.js; se baja recién al abrir esta pantalla).
   La ubicación queda solo en memoria: no se guarda ni se envía. Lo que sí se guarda en el teléfono es la ciudad elegida como origen.
   El tiempo es aproximado: distancia en línea recta × 1,3 (las rutas no son rectas) a unos 70 km/h.
   Este archivo se carga antes que js/app.js y se anota en GUIA_VISTAS, la lista de pantallas en archivo propio que usa su router. */
(() => {
  "use strict";
  const KEY = "guia.escapadas.origen";
  const MAX = 300, GRUPOS = [[80, "Medio día", "Hasta unos 80 km"], [150, "Día completo", "De 80 a 150 km"], [MAX, "Fin de semana", "De 150 a 300 km"]];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const km = (a, b) => {
    const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(s));
  };
  const lista = () => (window.GUIA_CIUDAD && window.GUIA_CIUDAD.lista) || window.GUIA_CIUDADES || [];
  const ciudad = id => lista().find(c => c.id === id);
  const bandera = c => '<em class="esc-flag" aria-hidden="true">' + ((window.BANDERA && window.BANDERA(c.flag)) || c.flag || "") + "</em>";
  /* "~45 min", "~2 h", "~3 h 30": en un span sin traducir, porque son números. */
  const tiempo = d => {
    const min = Math.max(15, Math.round(d * 1.3 / 70 * 60 / 15) * 15);
    return min < 60 ? "~" + min + " min" : "~" + Math.floor(min / 60) + " h" + (min % 60 ? " " + (min % 60) : "");
  };
  const dist = d => (d < 1 ? "<1" : Math.round(d)) + " km";

  /* El origen: lo elegido antes (se guarda solo la ciudad, nunca la ubicación), o la ciudad que se está viendo. */
  const guardado = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const guardar = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* sin almacenamiento */ } };
  let ubicacion = null;   // [lat, lng] del GPS: solo en memoria
  let origen = null;      // { id } de una ciudad de la guía, { name, ll } de otra ciudad (viene del globo) o { gps: true }
  const llOrigen = D => origen.gps ? ubicacion : origen.ll || (D.ciudades[origen.id] || null);

  /* El índice se baja una sola vez, al abrir la pantalla. */
  let estado = window.GUIA_ESCAPADAS ? "listo" : "nada";
  const cargar = () => {
    if (estado !== "nada") return;
    estado = "cargando";
    const s = document.createElement("script");
    s.src = "data/escapadas.js";
    s.onload = () => { estado = window.GUIA_ESCAPADAS ? "listo" : "error"; pintar(); };
    s.onerror = () => { estado = "error"; s.remove(); pintar(); };
    document.head.appendChild(s);
  };

  /* Lo que queda cerca del origen. Se descartan las escapadas a más de 300 km de su propia ciudad (por ejemplo, "Cusco en avión" desde Lima),
     las que son otra ciudad de la guía y las repetidas: el mismo lugar en dos guías (Colonia está en Buenos Aires y en Montevideo) se muestra una vez. */
  const calcular = (D, ll) => {
    const ciudades = [], lugares = [];
    Object.keys(D.ciudades).forEach(id => {
      const c = ciudad(id); if (!c) return;
      const d = km(ll, D.ciudades[id]);
      if (d <= MAX && d > 15) ciudades.push({ c, d });
    });
    Object.keys(D.lugares).forEach(id => {
      const c = ciudad(id), base = D.ciudades[id]; if (!c || !base) return;
      D.lugares[id].forEach(l => {
        const p = [l[1], l[2]];
        if (km(base, p) > MAX) return;
        /* "Florencia" como escapada de Roma ya está como ciudad de la guía: no se repite. */
        if (Object.keys(D.ciudades).some(o => o !== id && km(D.ciudades[o], p) < 5)) return;
        const d = km(ll, p);
        if (d <= MAX) lugares.push({ c, name: l[0], id: slug(l[0]), ll: p, d });
      });
    });
    lugares.sort((a, b) => a.d - b.d);
    const vistos = [];
    const unicos = lugares.filter(l => {
      if (vistos.some(v => v.c !== l.c && km(v.ll, l.ll) < 1.5)) return false;
      vistos.push(l); return true;
    });
    ciudades.sort((a, b) => a.d - b.d);
    let cerca = null;
    if (!ciudades.length && !unicos.length) {
      Object.keys(D.ciudades).forEach(id => { const c = ciudad(id), d = km(ll, D.ciudades[id]); if (c && (!cerca || d < cerca.d)) cerca = { c, d }; });
    }
    return { ciudades, lugares: unicos, cerca };
  };

  /* Abrir la ficha: si es de la ciudad que se está viendo, se abre ahí; si no, se abre la guía de esa ciudad en esa ficha. */
  const actual = () => (window.GUIA_CIUDAD && window.GUIA_CIUDAD.id) || "";
  const enlaceFicha = l => l.c.id === actual() ? "#/lugar/" + encodeURIComponent(l.id) : "?ciudad=" + l.c.id + "#/lugar/" + encodeURIComponent(l.id);

  const fila = l => '<li class="esc-item"><span class="esc-txt"><b data-notr>' + esc(l.name) + "</b>" +
      '<span class="esc-meta">' + bandera(l.c) + "<span>" + esc(l.c.name) + '</span> · <span data-notr>' + dist(l.d) + "</span> · <span data-notr>" + tiempo(l.d) + "</span> <span>en auto o micro</span></span></span>" +
      '<a class="btn esc-ver" href="' + enlaceFicha(l) + '">Ver la ficha</a></li>';
  const filaCiudad = x => '<li class="esc-item"><span class="esc-txt"><b>' + bandera(x.c) + "<span>" + esc(x.c.name) + "</span></b>" +
      '<span class="esc-meta"><span>' + esc(x.c.country) + '</span> · <span data-notr>' + dist(x.d) + "</span> · <span data-notr>" + tiempo(x.d) + "</span> <span>en auto o micro</span></span></span>" +
      (x.c.id === actual() ? '<a class="btn esc-ver" href="#/">Ver la guía</a>' : '<a class="btn esc-ver" href="?ciudad=' + x.c.id + '">Ver la guía</a>') + "</li>";

  const resultados = () => {
    if (estado === "cargando" || estado === "nada") return '<p class="hint" role="status">Buscando escapadas…</p>';
    if (estado === "error") return '<div class="empty"><em>📶</em><b>No pudimos cargar las escapadas</b><p>Revisá tu conexión y volvé a intentar.</p></div>';
    const D = window.GUIA_ESCAPADAS;
    if (origen.gps && !ubicacion) return '<p class="hint" role="status">Buscando tu ubicación…</p>';
    const ll = llOrigen(D);
    if (!ll) return "";
    const r = calcular(D, ll);
    if (r.cerca) return '<div class="empty"><em>🧭</em><b>No hay escapadas de la guía a menos de 300 km</b>' +
      "<p>La ciudad de la guía más cerca es:</p><p>" + bandera(r.cerca.c) + "<b>" + esc(r.cerca.c.name) + '</b> · <span data-notr>' + dist(r.cerca.d) + "</span></p>" +
      '<p><a class="btn" href="?ciudad=' + r.cerca.c.id + '">Ver la guía</a></p></div>';
    let html = "";
    if (r.ciudades.length) html += '<section class="section"><div class="section-head"><h2>Ciudades de la guía cerca</h2></div><ul class="esc-list">' + r.ciudades.map(filaCiudad).join("") + "</ul></section>";
    let desde = 0;
    GRUPOS.forEach(g => {
      const items = r.lugares.filter(l => l.d > desde && l.d <= g[0] || (desde === 0 && l.d === 0));
      desde = g[0];
      if (!items.length) return;
      html += '<section class="section"><div class="section-head"><h2>' + g[1] + "</h2></div><p class=\"hint\">" + g[2] + '</p><ul class="esc-list">' + items.map(fila).join("") + "</ul></section>";
    });
    if (!r.lugares.length) html += '<p class="hint">No hay escapadas de la guía en ese radio, pero sí estas ciudades.</p>';
    return html + '<p class="hint esc-nota">Los tiempos son aproximados: dependen de la ruta, del tránsito y de si hay que cruzar en barco.</p>';
  };

  const selector = () => {
    const opts = lista().slice().sort((a, b) => a.name.localeCompare(b.name, "es"))
      .map(c => '<option value="' + c.id + '"' + (!origen.gps && origen.id === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>").join("");
    const otra = origen.ll && origen.name ? '<option value="_otra" selected>' + esc(origen.name) + "</option>" : "";
    const gps = origen.gps ? '<option value="_gps" selected>Mi ubicación</option>' : "";
    return '<div class="esc-origen"><label for="esc-sel">¿Desde dónde salís?</label><select id="esc-sel">' + gps + otra + opts + "</select>" +
      '<button type="button" class="btn" data-esc-gps>📍 Usar mi ubicación</button></div>' +
      '<p class="hint">Tu ubicación se usa solo en este teléfono: no se guarda ni se envía.</p>';
  };

  const html = () => '<p><a class="link" href="#/">← Inicio</a></p><h1 class="page-title">🚗 Escapadas cerca tuyo</h1>' +
    '<p class="page-sub">Lugares para ir y volver en el día o pasar un fin de semana, a no más de 300 km.</p>' +
    '<div id="esc-root">' + selector() + '<div id="esc-res" aria-live="polite">' + resultados() + "</div></div>";

  /* Lo llama js/app.js (por GUIA_VISTAS) al entrar a #/escapadas. */
  window.GUIA_ESCAPADAS_VISTA = () => {
    if (!origen) {
      const g = guardado();
      origen = g && (ciudad(g.id) || (g.name && Array.isArray(g.ll))) ? g : { id: actual() || (lista()[0] || {}).id };
    }
    cargar();
    return html();
  };
  (window.GUIA_VISTAS = window.GUIA_VISTAS || {}).escapadas = () => window.GUIA_ESCAPADAS_VISTA();
  /* El globo deja elegido el origen antes de abrir la pantalla. */
  window.GUIA_ESCAPADAS_ORIGEN = o => { origen = o; guardar(o); };

  const pintar = () => {
    const root = document.getElementById("esc-root");
    if (!root) return;
    root.innerHTML = selector() + '<div id="esc-res" aria-live="polite">' + resultados() + "</div>";
  };
  document.addEventListener("change", e => {
    if (!e.target || e.target.id !== "esc-sel") return;
    const v = e.target.value;
    if (v === "_gps" || v === "_otra") return;
    origen = { id: v }; guardar(origen); pintar();
  });
  document.addEventListener("click", e => {
    if (!(e.target.closest && e.target.closest("[data-esc-gps]"))) return;
    if (!navigator.geolocation) { pedidoFallido("Este dispositivo no permite obtener la ubicación"); return; }
    origen = { gps: true }; pintar();
    navigator.geolocation.getCurrentPosition(pos => {
      ubicacion = [pos.coords.latitude, pos.coords.longitude];
      pintar();
    }, () => pedidoFallido("No pudimos obtener tu ubicación. Revisá el permiso."), { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
  });
  const pedidoFallido = txt => {
    if (origen && origen.gps && !ubicacion) origen = guardado() || { id: actual() };
    pintar();
    const res = document.getElementById("esc-res");
    if (res) res.insertAdjacentHTML("afterbegin", '<p class="hint" role="status">' + esc(txt) + "</p>");
  };
})();
