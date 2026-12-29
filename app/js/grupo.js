/* Viaje en grupo sin cuentas (tarjeta #462).

   Cómo funciona, sin servidor:
   - El dueño del viaje toca "Compartir con amigos" en Mi viaje (#/grupo). Se arma un enlace con el viaje adentro:
     ?ciudad=<id>#/grupo/<datos>. Cada lugar va como una huella corta de su nombre interno (5 letras) más el día, así el
     enlace queda corto aunque el viaje tenga muchos lugares.
   - Quien lo abre ve el viaje, marca 👍 o 👎 en cada lugar y devuelve su propio enlace (#/votos/<datos>), por WhatsApp
     o como quiera. Su "Mi viaje" no se toca: los votos que marca se guardan aparte, solo en su celular.
   - El dueño abre ese enlace (o lo pega en #/grupo) y se suman los votos. Cada amigo lleva un número al azar,
     así abrir dos veces el mismo enlace no cuenta doble: el último reemplaza al anterior.
   - No viaja ningún dato personal: solo los lugares, los días y un apodo opcional que se escribe en el momento
     (no se guarda en el celular de quien vota). Nada de fechas, perfil, dietas ni cuántos viajan.

   La app (js/app.js) llama a GUIA_VISTAS.grupo y GUIA_VISTAS.votos con lo que necesitan (api). */
(() => {
  "use strict";
  const V = window.GUIA_VISTAS = window.GUIA_VISTAS || {};
  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const VERSION = "1";
  let A = null;   // lo que manda app.js
  let paraVotar = null;   // viaje que se está mirando como amigo: { c, tk, apodo, items: [{ id, day }] }
  let porVotos = false;   // en el panel del dueño: ordenar la lista por votos

  /* ── Codificar y leer los enlaces ── */
  /* Huella de 30 bits (FNV-1a) del nombre interno del lugar, en 5 letras que se pueden poner en una dirección. */
  const huella = s => {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    h = h & 0x3fffffff;
    let o = "";
    for (let i = 0; i < 5; i++) { o += B64[h & 63]; h = h >>> 6; }
    return o;
  };
  /* Texto libre (el apodo) en base64 apto para direcciones. */
  const aB64 = s => {
    if (!s) return "";
    const bytes = new TextEncoder().encode(s);
    let bin = "";
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const deB64 = s => {
    if (!s) return "";
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
  };
  const limpiarApodo = s => String(s || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 24);
  const azar = n => { let o = ""; const r = new Uint8Array(n); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(r) : r.forEach((_, i) => { r[i] = Math.random() * 256; }); r.forEach(b => { o += B64[b & 63]; }); return o; };
  let indice = null;
  const porHuella = () => {
    if (!indice) { indice = {}; A.places.forEach(p => { indice[huella(p.id)] = p.id; }); }
    return indice;
  };
  const base = () => location.origin + location.pathname + "?ciudad=" + encodeURIComponent(A.CITY_ID);
  /* Enlace del viaje: 1.<ciudad>.<viaje>.<apodo>.<día+huella…> */
  const enlaceViaje = apodo => {
    const items = A.plan.map(x => B64[Math.min(63, x.day || 0)] + huella(x.id)).join("");
    return base() + "#/grupo/" + [VERSION, A.CITY_ID, grupo().tk, aB64(limpiarApodo(apodo)), items].join(".");
  };
  /* Enlace de votos: 1.<ciudad>.<viaje>.<quién>.<apodo>.<huella+p|n…> */
  const enlaceVotos = (viaje, mio, apodo) => {
    const items = Object.keys(mio.v).filter(id => mio.v[id]).map(id => huella(id) + (mio.v[id] > 0 ? "p" : "n")).join("");
    return base() + "#/votos/" + [VERSION, viaje.c, viaje.tk, mio.quien, aB64(limpiarApodo(apodo)), items].join(".");
  };
  const leerViaje = s => {
    const p = String(s || "").split(".");
    if (p.length !== 5 || p[0] !== VERSION || !/^[A-Za-z0-9_-]*$/.test(p[4]) || p[4].length % 6) return null;
    const h = porHuella(), items = [], vistos = {};
    for (let i = 0; i < p[4].length; i += 6) {
      const id = h[p[4].slice(i + 1, i + 6)];
      if (id && !vistos[id]) { vistos[id] = 1; items.push({ id, day: B64.indexOf(p[4][i]) }); }
    }
    return { c: p[1], tk: p[2], apodo: limpiarApodo(deB64(p[3])), items, total: p[4].length / 6 };
  };
  const leerVotos = s => {
    const p = String(s || "").split(".");
    if (p.length !== 6 || p[0] !== VERSION || !p[3] || !/^[A-Za-z0-9_-]*$/.test(p[5]) || p[5].length % 6) return null;
    const h = porHuella(), v = {};
    for (let i = 0; i < p[5].length; i += 6) {
      const id = h[p[5].slice(i, i + 5)], c = p[5][i + 5];
      if (id && (c === "p" || c === "n")) v[id] = c === "p" ? 1 : -1;
    }
    return { c: p[1], tk: p[2], quien: p[3].slice(0, 12), apodo: limpiarApodo(deB64(p[4])), v };
  };
  /* Del texto pegado saca los enlaces de votos (o el pedazo después de #/votos/). */
  const votosDe = texto => (String(texto || "").match(/#\/votos\/[A-Za-z0-9._%-]+/g) || []).map(m => { try { return leerVotos(decodeURIComponent(m.slice(8))); } catch (e) { return null; } });

  /* ── Lo que se guarda en el celular ── */
  /* Del dueño: la marca de su viaje (para reconocer los votos que le devuelven) y los votos recibidos. */
  const KG = () => "guia.grupo." + A.CITY_ID;
  const grupo = () => {
    const g = A.store.get(KG(), null) || {};
    if (!g.tk) { g.tk = azar(6); g.votos = {}; A.store.set(KG(), g); }
    g.votos = g.votos || {};
    return g;
  };
  /* De quien vota: sus votos de ese viaje y su número al azar. El apodo no se guarda. */
  const KM = v => "guia.grupo.mio." + v.c + "." + v.tk;
  const mios = v => {
    const m = A.store.get(KM(v), null) || {};
    if (!m.quien) m.quien = azar(8);
    m.v = m.v || {};
    return m;
  };
  /* Suma votos recibidos. Devuelve "ok", "otra" (otra ciudad), "otro" (otro viaje) o "mal". */
  const sumar = r => {
    if (!r) return "mal";
    if (r.c !== A.CITY_ID) return "otra";
    const g = grupo();
    if (r.tk !== g.tk) return "otro";
    g.votos[r.quien] = { n: r.apodo, v: r.v, t: Date.now() };
    A.store.set(KG(), g);
    return "ok";
  };
  const conteo = () => {
    const g = grupo(), c = {};
    Object.keys(g.votos).forEach(q => Object.keys(g.votos[q].v || {}).forEach(id => {
      c[id] = c[id] || { si: 0, no: 0 };
      if (g.votos[q].v[id] > 0) c[id].si++; else c[id].no++;
    }));
    return c;
  };
  const puntaje = c => (c ? c.si - c.no : 0);

  /* ── Compartir ── */
  const T = s => (window.I18N && window.I18N.tr ? window.I18N.tr(s) : s);
  const compartir = (titulo, texto, url, aviso) => {
    if (navigator.share) navigator.share({ title: T(titulo), text: T(texto), url }).catch(() => {});
    else A.copyText(url, aviso);
  };

  /* ── Pantallas ── */
  const nombreCiudad = id => { const c = (window.GUIA_CIUDADES || []).find(x => x.id === id); return c ? c.name : id; };
  const fila = (p, extra) => '<div class="row gr-row" data-open="' + p.id + '" tabindex="0" role="button" aria-label="Ver ' + A.esc(p.name) + '">' +
    '<span class="num" style="--c:' + A.cats[p.cat].color + '">' + A.cats[p.cat].icon + "</span>" +
    '<span class="row-body"><b>' + A.esc(p.name) + "</b><span>" + [A.esc(p.sub), A.esc(p.barrio)].filter(Boolean).join(" · ") + "</span></span>" + extra + "</div>";

  /* Panel del dueño: compartir, pegar enlaces, ver votos y ordenar. */
  V.grupo = (api, arg) => {
    A = api;
    if (arg) return vistaAmigo(arg);
    const g = grupo(), c = conteo(), quienes = Object.keys(g.votos).map(q => g.votos[q]).sort((a, b) => b.t - a.t);
    let html = '<p><a class="link" href="#/viaje">← Mi viaje</a></p><h1 class="page-title">👥 Viaje en grupo</h1>' +
      '<p class="page-sub">Mandales tu viaje a tus amigos: cada uno marca 👍 o 👎 en los lugares y te devuelve un enlace con sus votos. Sin cuentas: no se guarda nada fuera de los celulares.</p>';
    if (!A.plan.length) return html + '<div class="empty"><em>🧳</em><b>Todavía no guardaste nada</b><p>Sumá lugares a Mi viaje y después compartilos con tus amigos.</p><p class="plan-actions"><a class="btn primary" href="#/armar">✨ Armar mi viaje automático</a></p></div>';
    html += '<section class="gr-caja"><h2>1. Compartí tu viaje</h2>' +
      '<label class="gr-apodo"><span>Tu apodo (opcional)</span><input type="text" id="gr-apodo-yo" maxlength="24" autocomplete="off" placeholder="Por ejemplo, Caro"></label>' +
      '<p class="plan-actions"><button class="btn primary" data-gr-compartir>📤 Compartir con amigos</button><button class="btn" data-gr-copiar>Copiar enlace</button></p>' +
      '<p class="hint">El enlace lleva solo tus lugares y los días. Si cambiás el viaje, mandá el enlace de nuevo.</p></section>';
    html += '<section class="gr-caja"><h2>2. Sumá los votos que te mandaron</h2>' +
      '<p class="hint">Si abriste el enlace de un amigo y no se sumó, pegalo acá (podés pegar varios juntos).</p>' +
      '<input type="text" id="gr-pegar" autocomplete="off" placeholder="Pegá acá los enlaces de tus amigos">' +
      '<p class="plan-actions"><button class="btn primary" data-gr-sumar>Sumar votos</button></p>' +
      (quienes.length ? '<p class="gr-quienes"><span>Votaron:</span> ' + quienes.map(q => (q.n ? '<b class="gr-quien" data-notr>' + A.esc(q.n) + "</b>" : '<b class="gr-quien">Sin apodo</b>')).join(" ") + "</p>" : "") +
      "</section>";
    const items = A.plan.map((x, i) => ({ p: A.byId[x.id], day: x.day, i })).filter(x => x.p);
    if (porVotos) items.sort((a, b) => puntaje(c[b.p.id]) - puntaje(c[a.p.id]) || (c[b.p.id] ? c[b.p.id].si : 0) - (c[a.p.id] ? c[a.p.id].si : 0) || a.i - b.i);
    html += '<section class="gr-caja gr-lista"><div class="day-head"><h2>3. Cómo votaron</h2>' +
      (quienes.length ? '<span class="day-tools"><button class="link" data-gr-orden>' + (porVotos ? "Ver en el orden del viaje" : "Ordenar por votos") + "</button></span>" : "") + "</div>" +
      (quienes.length ? "" : '<p class="hint">Todavía no sumaste votos.</p>') +
      items.map(x => {
        const k = c[x.p.id] || { si: 0, no: 0 };
        return fila(x.p, '<span class="gr-cuenta" aria-label="Votos"><span class="gr-si" title="A favor">👍 <b>' + k.si + '</b></span><span class="gr-no" title="En contra">👎 <b>' + k.no + "</b></span></span>");
      }).join("") +
      (quienes.length ? '<p class="plan-actions"><button class="btn" data-gr-aplicar>Ordenar Mi viaje por votos</button><button class="link danger" data-gr-borrar>Borrar votos</button></p>' +
        '<p class="hint">"Ordenar Mi viaje por votos" pone primero, dentro de cada día, los lugares más votados.</p>' : "") + "</section>";
    return html;
  };

  /* Lo que ve el amigo: el viaje, sus votos y el botón para devolverlos. */
  const vistaAmigo = arg => {
    let v = null;
    try { v = leerViaje(arg); } catch (e) { v = null; }
    const volver = '<p><a class="link" href="#/">← Inicio</a></p>';
    if (!v) return volver + '<div class="empty"><em>🔗</em><b>Este enlace no funciona</b><p>Puede que se haya cortado al copiarlo. Pedile a quien te lo mandó que te lo vuelva a mandar.</p></div>';
    if (v.c !== A.CITY_ID) {
      const url = location.origin + location.pathname + "?ciudad=" + encodeURIComponent(v.c) + "#/grupo/" + arg;
      return volver + '<div class="empty"><em>🧭</em><b>Este viaje es de otra ciudad</b><p data-notr>' + A.esc(nombreCiudad(v.c)) + '</p><p class="plan-actions"><a class="btn primary" href="' + A.esc(url) + '">Abrir el viaje</a></p></div>';
    }
    paraVotar = v;
    const m = mios(v);
    const dias = Array.from(new Set(v.items.map(x => x.day))).sort((a, b) => (a || 99) - (b || 99));
    let html = '<h1 class="page-title">👥 Te compartieron un viaje</h1>' +
      (v.apodo ? '<p class="gr-de"><span>Viaje de</span> <b data-notr>' + A.esc(v.apodo) + "</b></p>" : "") +
      '<p class="page-sub">Marcá 👍 en lo que te gustaría hacer y 👎 en lo que no. Al final, mandá tus votos con el botón de abajo.</p>';
    if (v.total > v.items.length) html += '<p class="hint">Algunos lugares del viaje ya no están en la guía y no se muestran.</p>';
    if (!v.items.length) return html + '<div class="empty"><em>🧳</em><b>Este viaje no tiene lugares</b></div>';
    dias.forEach(d => {
      html += '<section class="day"><div class="day-head"><h2>' + (d ? "Día " + d : "Sin día asignado") + "</h2></div>" +
        v.items.filter(x => x.day === d).map(x => {
          const p = A.byId[x.id], mi = m.v[p.id] || 0;
          return fila(p, '<span class="gr-voto">' +
            '<button class="gr-b' + (mi > 0 ? " on" : "") + '" data-gr-voto="' + p.id + ':1" aria-pressed="' + (mi > 0) + '" aria-label="Me gusta">👍</button>' +
            '<button class="gr-b' + (mi < 0 ? " on" : "") + '" data-gr-voto="' + p.id + ':-1" aria-pressed="' + (mi < 0) + '" aria-label="No me gusta">👎</button></span>');
        }).join("") + "</section>";
    });
    const n = Object.keys(m.v).filter(id => m.v[id]).length;
    html += '<section class="gr-caja gr-mandar"><h2>Mandá tus votos</h2>' +
      '<p class="gr-cuantos"><span>Lugares votados:</span> <b>' + n + "</b> / <b>" + v.items.length + "</b></p>" +
      '<label class="gr-apodo"><span>Tu apodo (opcional)</span><input type="text" id="gr-apodo-amigo" maxlength="24" autocomplete="off" placeholder="Para que sepan quién votó"></label>' +
      '<p class="plan-actions"><button class="btn primary" data-gr-devolver' + (n ? "" : " disabled") + '>📤 Mandar mis votos</button><button class="btn" data-gr-devolver-copiar' + (n ? "" : " disabled") + ">Copiar enlace</button></p>" +
      '<p class="hint">Se arma un enlace con tus votos: mandáselo a quien te pasó el viaje. Tu apodo no se guarda en este celular.</p></section>';
    return html;
  };

  /* Enlace de votos que abre el dueño: se suman y se pasa al panel. */
  V.votos = (api, arg) => {
    A = api;
    let r = null;
    try { r = leerVotos(arg); } catch (e) { r = null; }
    const res = sumar(r);
    if (res === "ok") {
      setTimeout(() => { A.toast("Votos sumados"); location.replace("#/grupo"); }, 0);
      return '<p class="hint">…</p>';
    }
    const volver = '<p><a class="link" href="#/viaje">← Mi viaje</a></p>';
    if (res === "otra") return volver + '<div class="empty"><em>🧭</em><b>Estos votos son de un viaje de otra ciudad</b><p data-notr>' + A.esc(nombreCiudad(r.c)) + "</p></div>";
    if (res === "otro") return volver + '<div class="empty"><em>📱</em><b>Estos votos no son de tu viaje en este celular</b><p>Abrí el enlace en el navegador donde armaste el viaje, o copialo y pegalo en Mi viaje → Viaje en grupo.</p><p class="plan-actions"><a class="btn primary" href="#/grupo">Ir a Viaje en grupo</a></p></div>';
    return volver + '<div class="empty"><em>🔗</em><b>Este enlace no funciona</b><p>Puede que se haya cortado al copiarlo. Pedile a quien te lo mandó que te lo vuelva a mandar.</p></div>';
  };

  /* ── Botones ── */
  document.addEventListener("click", e => {
    if (!A) return;
    const t = e.target;
    let el;
    if ((el = t.closest("[data-gr-voto]"))) {
      e.stopPropagation();
      if (!paraVotar) return;
      const [id, s] = el.getAttribute("data-gr-voto").split(":"), m = mios(paraVotar);
      m.v[id] = m.v[id] === +s ? 0 : +s;
      A.store.set(KM(paraVotar), m);
      A.rerender();
      return;
    }
    if (t.closest("[data-gr-devolver]") || t.closest("[data-gr-devolver-copiar]")) {
      if (!paraVotar) return;
      const m = mios(paraVotar);
      A.store.set(KM(paraVotar), m);
      const ap = document.getElementById("gr-apodo-amigo");
      const url = enlaceVotos(paraVotar, m, ap ? ap.value : "");
      if (t.closest("[data-gr-devolver]")) compartir("Mis votos", "Mis votos para tu viaje", url, "Enlace copiado");
      else A.copyText(url, "Enlace copiado");
      return;
    }
    if (t.closest("[data-gr-compartir]") || t.closest("[data-gr-copiar]")) {
      const ap = document.getElementById("gr-apodo-yo");
      const url = enlaceViaje(ap ? ap.value : "");
      if (t.closest("[data-gr-compartir]")) compartir("Mi viaje a " + A.city.name, "¿Me ayudás a elegir? Votá los lugares de mi viaje.", url, "Enlace copiado");
      else A.copyText(url, "Enlace copiado");
      return;
    }
    if (t.closest("[data-gr-sumar]")) {
      const ta = document.getElementById("gr-pegar"), lista = votosDe(ta ? ta.value : "");
      if (!lista.length) { A.toast("No encontramos enlaces de votos"); return; }
      const res = lista.map(sumar), ok = res.filter(x => x === "ok").length;
      A.toast(ok === lista.length ? "Votos sumados" : ok ? "Se sumaron algunos votos; otros eran de otro viaje" : "Esos votos son de otro viaje");
      A.rerender();
      return;
    }
    if (t.closest("[data-gr-orden]")) { porVotos = !porVotos; A.rerender(); return; }
    if (t.closest("[data-gr-aplicar]")) {
      const c = conteo(), orden = A.plan.map((x, i) => ({ x, i }));
      orden.sort((a, b) => (a.x.day - b.x.day) || puntaje(c[b.x.id]) - puntaje(c[a.x.id]) || a.i - b.i);
      A.setPlan(orden.map(o => o.x));
      A.toast("Mi viaje quedó ordenado por votos");
      return;
    }
    if (t.closest("[data-gr-borrar]")) {
      if (!window.confirm("¿Borrar los votos de tus amigos?")) return;
      const g = grupo();
      g.votos = {};
      g.tk = azar(6);   // un viaje nuevo: los enlaces viejos ya no suman
      A.store.set(KG(), g);
      porVotos = false;
      A.rerender();
    }
  }, true);
})();
