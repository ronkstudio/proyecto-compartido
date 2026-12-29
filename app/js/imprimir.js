/* Guía imprimible / PDF (tarjeta #463).

   Arma, con los datos que ya tiene la guía, un documento limpio para imprimir o "Guardar como PDF" desde el navegador
   (window.print y css/imprimir.css). No usa librerías ni pide nada a internet: el mapa es un dibujo propio con los
   puntos de cada lugar, sin fondo de calles.

   Rutas:
   - #/imprimir           la ciudad: los planes armados y los lugares destacados (o todos) por categoría;
   - #/imprimir/<plan>    un plan armado (por ejemplo #/imprimir/1-dia);
   - #/imprimir/viaje     Mi viaje, día por día.
   La hoja se ve siempre clara, también en modo oscuro: así lo que se ve en el celular es lo que sale impreso.
   Arriba hay casillas para elegir qué secciones van (no se imprimen). */
(() => {
  "use strict";
  const V = window.GUIA_VISTAS = window.GUIA_VISTAS || {};
  let A = null;
  /* Qué secciones van. Se recuerda mientras la página esté abierta. */
  const op = { planes: true, lugares: true, todos: false, mapa: true, frases: true, sos: true };

  const fecha = () => { const d = new Date(); return d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear(); };

  /* ── Mapa simple: los lugares numerados sobre un rectángulo, con el norte arriba y una escala ── */
  const mapa = (pts, nota) => {
    const con = pts.filter(x => x.p.ll && x.p.inCity);
    if (con.length < 2) return "";
    const lats = con.map(x => x.p.ll[0]), lons = con.map(x => x.p.ll[1]);
    let s = Math.min(...lats), n = Math.max(...lats), o = Math.min(...lons), e = Math.max(...lons);
    const k = Math.cos((s + n) / 2 * Math.PI / 180);
    /* Un mínimo de ~1 km de lado, para que dos lugares vecinos no ocupen toda la hoja. */
    const minG = 0.009;
    if (n - s < minG) { const m = (n + s) / 2; s = m - minG / 2; n = m + minG / 2; }
    if ((e - o) * k < minG) { const m = (e + o) / 2; o = m - minG / k / 2; e = m + minG / k / 2; }
    /* Alto entre la mitad y 1,1 veces el ancho: una zona muy alargada no queda como una tira. */
    const W = 640, P = 30, R = 13, ancho = (e - o) * k, alto = n - s;
    const H = Math.round(Math.max(W * 0.55, Math.min(W * 1.1, alto * (W - 2 * P) / ancho + 2 * P)));
    const sc = Math.min((W - 2 * P) / ancho, (H - 2 * P) / alto);
    const x = ll => P + ((ll[1] - o) * k * sc) + ((W - 2 * P) - ancho * sc) / 2;
    const y = ll => P + ((n - ll[0]) * sc) + ((H - 2 * P) - alto * sc) / 2;
    /* Escala redonda que ocupe menos de un cuarto del ancho. Un grado de latitud son ~111 km. */
    const kmPx = sc / 111, km = [0.5, 1, 2, 5, 10, 20, 50, 100].filter(v => v * kmPx <= W / 4).pop() || 0.5, bar = km * kmPx;
    /* Los puntos que se pisan se corren un poco alrededor, para que se lean los números. */
    const puestos = [];
    const marcas = con.map(c => {
      let cx = x(c.p.ll), cy = y(c.p.ll);
      for (let i = 1; i < 40 && puestos.some(q => Math.hypot(q[0] - cx, q[1] - cy) < 2 * R); i++) {
        const a = i * 2.4, d = R * (1 + i / 6);
        cx = Math.min(W - R, Math.max(R, x(c.p.ll) + Math.cos(a) * d));
        cy = Math.min(H - R, Math.max(R, y(c.p.ll) + Math.sin(a) * d));
      }
      puestos.push([cx, cy]);
      const fx = cx.toFixed(1), fy = cy.toFixed(1);
      return '<g><circle cx="' + fx + '" cy="' + fy + '" r="' + R + '" fill="' + A.cats[c.p.cat].color + '" stroke="#fff" stroke-width="2"/>' +
        '<text x="' + fx + '" y="' + fy + '" dy="5" text-anchor="middle" font-size="' + (c.n > 99 ? 11 : 14) + '" font-weight="700" fill="#fff">' + c.n + "</text></g>";
    }).join("");
    const fuera = pts.length - con.length;
    return '<section class="imp-sec imp-mapa"><h2>Mapa</h2>' +
      '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Mapa de los lugares numerados">' +
      '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="10" fill="#f6f3ec" stroke="#cfc6b6"/>' +
      '<g stroke="#e4ddcf" stroke-width="1">' + [1, 2, 3].map(i => '<line x1="' + (W * i / 4) + '" y1="1" x2="' + (W * i / 4) + '" y2="' + (H - 1) + '"/><line x1="1" y1="' + (H * i / 4) + '" x2="' + (W - 1) + '" y2="' + (H * i / 4) + '"/>').join("") + "</g>" +
      marcas +
      '<g font-size="12" fill="#444" data-notr><text x="' + (W - 22) + '" y="26" text-anchor="middle" font-weight="700">N</text><path d="M' + (W - 22) + " 30 l-6 14 h12 z\" fill=\"#444\"/>" +
      '<line x1="18" y1="' + (H - 18) + '" x2="' + (18 + bar).toFixed(1) + '" y2="' + (H - 18) + '" stroke="#444" stroke-width="3"/>' +
      '<text x="18" y="' + (H - 24) + '" data-notr>' + (km < 1 ? km * 1000 + " m" : km + " km") + "</text></g></svg>" +
      '<p class="imp-nota">' + nota + "</p>" + (fuera > 0 ? '<p class="imp-nota">Los lugares fuera de la ciudad o sin ubicación no entran en el mapa.</p>' : "") + "</section>";
  };

  /* Una fila de lugar: número, nombre, tipo, dirección y barrio. */
  const fila = (p, n, extra) => '<li class="imp-lugar"><span class="imp-n" style="--c:' + A.cats[p.cat].color + '">' + n + "</span><div><b>" + A.esc(p.name) + "</b>" +
    (extra ? ' <span class="imp-cuando">' + A.esc(extra) + "</span>" : "") +
    '<span class="imp-sub">' + A.esc(p.sub) + "</span>" +
    '<span class="imp-dir">' + [p.address ? '<span data-notr>' + A.esc(p.address) + "</span>" : "", p.barrio ? "<span>" + A.esc(p.barrio) + "</span>" : ""].filter(Boolean).join(" · ") + "</span></div></li>";

  /* Lugares por categoría, con el número que ya tienen en el documento. */
  const porCategoria = (lista, titulo) => {
    const grupos = A.city.categories.map(c => ({ c, items: lista.filter(x => x.p.cat === c.id) })).filter(g => g.items.length);
    if (!grupos.length) return "";
    return '<section class="imp-sec imp-lugares"><h2>' + titulo + "</h2>" +
      grupos.map(g => '<h3><span aria-hidden="true">' + g.c.icon + "</span> " + A.esc(g.c.name) + '</h3><ol class="imp-lista">' + g.items.map(x => fila(x.p, x.n)).join("") + "</ol>").join("") + "</section>";
  };

  const frases = () => {
    const F = (A.LOC.frases || []);
    if (!F.length) return "";
    return '<section class="imp-sec imp-frases"><h2>Frases útiles</h2><dl>' +
      F.map(f => '<div><dt data-notr lang="' + A.esc(A.LOC.idioma || "es") + '">' + A.esc(f[0]) + "</dt><dd>" + A.esc(f[1]) + "</dd></div>").join("") + "</dl></section>";
  };
  const emergencias = () => {
    const E = A.city.emergencies || [];
    if (!E.length) return "";
    return '<section class="imp-sec imp-sos"><h2>Números de emergencia</h2><ul>' +
      E.map(e => '<li><b data-notr>' + A.esc(e.n) + "</b> <span>" + A.esc(e.t) + "</span></li>").join("") + "</ul></section>";
  };

  /* ── La pantalla ── */
  V.imprimir = (api, arg) => {
    A = api;
    const its = A.city.itineraries || [];
    const it = arg && arg !== "viaje" ? its.find(i => i.id === arg) : null;
    const modo = arg === "viaje" ? "viaje" : it ? "plan" : "ciudad";
    let n = 0;
    const lista = [];   // { p, n } en el orden del documento
    const numero = p => { let x = lista.find(l => l.p.id === p.id); if (!x) { x = { p, n: ++n }; lista.push(x); } return x.n; };
    let sub = "", cuerpo = "";

    if (modo === "viaje") {
      sub = "Mi viaje";
      const plan = A.plan.filter(x => A.byId[x.id]);
      const dias = Array.from(new Set(plan.map(x => x.day))).sort((a, b) => (a || 99) - (b || 99));
      if (!plan.length) cuerpo = '<p class="imp-nota">Todavía no guardaste nada.</p>';
      else if (op.planes) cuerpo = '<section class="imp-sec imp-plan"><h2>Día por día</h2>' + dias.map(d => {
        const dt = A.dayDate && d ? A.dayDate(d) : null;
        return "<h3>" + (d ? "Día " + d : "Sin día asignado") + (dt ? ' <span class="imp-fecha">' + dt.getDate() + "/" + (dt.getMonth() + 1) + "</span>" : "") + "</h3>" +
          '<ol class="imp-lista">' + plan.filter(x => x.day === d).map(x => { const p = A.byId[x.id]; return fila(p, numero(p)); }).join("") + "</ol>";
      }).join("") + "</section>";
      plan.forEach(x => numero(A.byId[x.id]));
    } else if (modo === "plan") {
      sub = it.name;
      if (op.planes) cuerpo = '<section class="imp-sec imp-plan"><h2>El plan</h2><p class="imp-desc">' + A.esc(it.desc) + '</p><ol class="imp-lista">' +
        it.steps.map(s => {
          const p = A.byId[A.slug(s.ref)];
          if (!p) return '<li class="imp-lugar"><span class="imp-n">·</span><div><b>' + A.esc(s.ref) + '</b> <span class="imp-cuando">' + A.esc(s.when) + "</span>" + (s.note ? '<span class="imp-sub">' + A.esc(s.note) + "</span>" : "") + "</div></li>";
          return fila(p, numero(p), s.when).replace("</div></li>", (s.note ? '<span class="imp-sub imp-nota-paso">' + A.esc(s.note) + "</span>" : "") + "</div></li>");
        }).join("") + "</ol></section>";
      it.steps.forEach(s => { const p = A.byId[A.slug(s.ref)]; if (p) numero(p); });
    } else {
      sub = "Guía de la ciudad";
      if (op.planes && its.length) cuerpo = '<section class="imp-sec imp-planes"><h2>Planes armados</h2>' + its.map(i =>
        '<div class="imp-it"><h3><span aria-hidden="true">' + i.icon + "</span> " + A.esc(i.name) + '</h3><p class="imp-desc">' + A.esc(i.desc) + "</p><ol>" +
        i.steps.map(s => { const p = A.byId[A.slug(s.ref)]; return '<li><span class="imp-cuando">' + A.esc(s.when) + "</span> <b>" + A.esc(p ? p.name : s.ref) + "</b></li>"; }).join("") + "</ol></div>").join("") + "</section>";
      A.places.filter(p => op.todos || p.q >= 3).forEach(p => numero(p));
    }
    /* En la ciudad, los lugares se numeran por categoría, en el orden de la guía. */
    if (modo === "ciudad") { lista.sort((a, b) => A.city.categories.findIndex(c => c.id === a.p.cat) - A.city.categories.findIndex(c => c.id === b.p.cat)); lista.forEach((x, i) => { x.n = i + 1; }); }

    const titulos = { viaje: "Los lugares de tu viaje", plan: "Los lugares del plan", ciudad: op.todos ? "Todos los lugares" : "Lugares destacados" };
    const doc = '<article class="imp-hoja">' +
      '<header class="imp-portada"><p class="imp-kicker">Guía de viaje</p><h1>' + A.esc(A.city.name) + "</h1>" +
      '<p class="imp-pais">' + A.esc(A.city.country || "") + "</p>" +
      '<p class="imp-que">' + A.esc(sub) + "</p>" +
      (A.city.tagline ? '<p class="imp-tag">' + A.esc(A.city.tagline) + "</p>" : "") +
      '<p class="imp-impreso"><span>Impreso el</span> <span data-notr>' + fecha() + "</span></p>" +
      '<p class="imp-aviso">Información orientativa: horarios y días de apertura cambian. Confirmá antes de ir.</p></header>' +
      cuerpo +
      (op.mapa ? mapa(lista, "Los números son los de la lista. Mapa aproximado, sin calles: para llegar usá la app de mapas.") : "") +
      (op.lugares ? porCategoria(lista, titulos[modo]) : "") +
      (op.frases ? frases() : "") +
      (op.sos ? emergencias() : "") +
      "</article>";

    const volver = modo === "viaje" ? '<a class="link" href="#/viaje">← Mi viaje</a>' : modo === "plan" ? '<a class="link" href="#/itinerario/' + A.esc(it.id) + '">← Volver al plan</a>' : '<a class="link" href="#/info">← Info</a>';
    const casilla = (k, t) => '<label><input type="checkbox" data-imp-op="' + k + '"' + (op[k] ? " checked" : "") + "><span>" + t + "</span></label>";
    const ctrl = '<div class="imp-ctrl"><p>' + volver + '</p><h1 class="page-title">🖨️ Imprimir guía</h1>' +
      '<p class="page-sub">Un documento limpio para imprimir o guardar como PDF. En la ventana de impresión elegí "Guardar como PDF".</p>' +
      '<label class="imp-que-sel"><span>Qué imprimir</span><select data-imp-ir>' +
      '<option value="#/imprimir"' + (modo === "ciudad" ? " selected" : "") + ">Toda la ciudad</option>" +
      '<option value="#/imprimir/viaje"' + (modo === "viaje" ? " selected" : "") + ">Mi viaje</option>" +
      its.map(i => '<option value="#/imprimir/' + A.esc(i.id) + '"' + (it && it.id === i.id ? " selected" : "") + ">" + A.esc(i.name) + "</option>").join("") + "</select></label>" +
      '<fieldset class="imp-ops"><legend>Qué incluir</legend>' +
      casilla("planes", modo === "ciudad" ? "Planes armados" : modo === "viaje" ? "Día por día" : "El plan") +
      casilla("lugares", "Lugares por categoría") +
      (modo === "ciudad" ? casilla("todos", "Todos los lugares, no solo los destacados") : "") +
      casilla("mapa", "Mapa") + casilla("frases", "Frases útiles") + casilla("sos", "Números de emergencia") + "</fieldset>" +
      '<p class="plan-actions"><button class="btn primary" data-imp-imprimir>🖨️ Imprimir o guardar PDF</button></p>' +
      (modo === "ciudad" && op.todos ? '<p class="hint">Con todos los lugares el documento es largo: puede tener muchas páginas.</p>' : "") + "</div>";
    return ctrl + doc;
  };

  document.addEventListener("change", e => {
    if (!A) return;
    const c = e.target.closest("[data-imp-op]");
    if (c) { op[c.getAttribute("data-imp-op")] = c.checked; A.rerender(); return; }
    const s = e.target.closest("[data-imp-ir]");
    if (s) A.go(s.value);
  });
  document.addEventListener("click", e => {
    if (!A || !e.target.closest("[data-imp-imprimir]")) return;
    window.print();
  });
})();
