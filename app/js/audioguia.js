/* Audioguías (tarjeta #466): el teléfono lee en voz alta un plan armado, un día de Mi viaje o la ficha de un lugar, parada por parada.

   Cómo funciona:
   - Usa la voz del propio teléfono (speechSynthesis): no hay servidor ni archivos de audio, y anda sin internet si el teléfono tiene la voz.
   - El guion se arma con lo que ya está en la guía (nombre, momento del plan, nota, descripción y consejo), traducido con el
     diccionario del idioma elegido (I18N.tr). Los nombres de lugares quedan como están, igual que en la pantalla.
   - Lee frase por frase: algunos teléfonos cortan los textos largos. "Pausa" corta y "Seguir" retoma desde la frase en la que iba
     (el pause() del navegador no anda bien en Android).
   - Al terminar una parada espera a que la persona toque ⏭. Si activa "Avanzar sola", pide la ubicación y, al llegar a menos de
     70 m de la próxima parada, sigue sola. La ubicación queda solo en memoria: no se guarda ni se envía.
   - En app.js, los botones son data-audio-it (un plan), data-audio-ids (lista de lugares, Mi viaje) y data-audio-lugar (una ficha).
     Solo se muestran si window.AUDIOGUIA existe (el navegador puede leer en voz alta). Este archivo se carga antes que app.js. */
(() => {
  "use strict";
  if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") return;
  const synth = window.speechSynthesis;
  const LLEGADA = 70;   // metros

  const lang = () => (window.I18N && window.I18N.lang) || "es";
  const T = s => (s && window.I18N && window.I18N.tr ? window.I18N.tr(s) : s || "");
  const ciudad = () => window.CITY_DATA && window.GUIA_CIUDAD && window.CITY_DATA[window.GUIA_CIUDAD.id];
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const lugar = id => { const c = ciudad(); return c && c.places.find(p => (p.id || slug(p.name)) === id); };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const metros = (a, b) => {
    const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r;
    return 6371000 * Math.sqrt(x * x + y * y);
  };
  const punto = s => /[.!?。！？…]$/.test(s) ? s : s + (/^(zh|ja)$/.test(lang()) ? "。" : ".");

  /* La voz: la del idioma elegido. En castellano se prefiere la de Latinoamérica; en portugués, la de Brasil. */
  const PREFIERE = { es: ["es-AR", "es-419", "es-US", "es-MX"], pt: ["pt-BR"], en: ["en-US", "en-GB"], zh: ["zh-CN"] };
  let voces = [];
  const cargarVoces = () => { voces = synth.getVoices() || []; };
  cargarVoces();
  if (typeof synth.addEventListener === "function") synth.addEventListener("voiceschanged", cargarVoces);
  const voz = () => {
    const l = lang(), del = voces.filter(v => (v.lang || "").toLowerCase().replace("_", "-").split("-")[0] === l);
    for (const p of PREFIERE[l] || []) { const v = del.find(x => x.lang.replace("_", "-").toLowerCase() === p.toLowerCase()); if (v) return v; }
    return del.find(v => v.localService) || del[0] || null;
  };

  /* Frases cortas: separa por punto y, si una queda muy larga, por comas. */
  const frases = texto => {
    const out = [];
    String(texto).replace(/\s+/g, " ").split(/(?<=[.!?。！？])\s*/).forEach(f => {
      f = f.trim();
      if (!f) return;
      while (f.length > 220) {
        const i = Math.max(f.lastIndexOf(", ", 200), f.lastIndexOf("、", 200), f.lastIndexOf("，", 200));
        const corte = i > 40 ? i + 1 : 200;
        out.push(f.slice(0, corte).trim()); f = f.slice(corte).trim();
      }
      if (f) out.push(f);
    });
    return out;
  };

  /* El guion de cada parada. */
  const guionLugar = (p, extra) => [extra && extra.when ? punto(T(extra.when)) : "", punto(p.name), extra && extra.note ? punto(T(extra.note)) : "",
    p.desc ? punto(T(p.desc)) : "", p.tip ? punto(T("Consejo")) + " " + punto(T(p.tip)) : ""].filter(Boolean).join(" ");

  /* Estado: paradas, en cuál va, en qué frase, y si está sonando. */
  let S = null, bar = null, turno = 0, geoId = null, aqui = null;

  const pintar = () => {
    if (!S) return;
    const st = S.paradas[S.i], varias = S.paradas.length > 1;
    $("[data-ag-n]").hidden = !varias;
    $("[data-ag-n]").textContent = (S.i + 1) + " de " + S.paradas.length;
    $("[data-ag-nombre]").textContent = st.nombre;
    $("[data-ag-titulo]").textContent = S.titulo; $("[data-ag-titulo]").hidden = $("[data-ag-sep]").hidden = !S.titulo;
    const play = $('[data-ag="play"]');
    play.textContent = S.sonando ? "⏸" : "▶";
    play.setAttribute("aria-label", S.sonando ? "Pausa" : "Seguir");
    $('[data-ag="prev"]').disabled = S.i === 0;
    $('[data-ag="next"]').disabled = S.i >= S.paradas.length - 1;
    $('[data-ag="prev"]').hidden = $('[data-ag="next"]').hidden = !varias;
    $("[data-ag-geo]").hidden = !varias || !navigator.geolocation;
  };
  const $ = s => bar.querySelector(s);
  const aviso = txt => { const m = $("[data-ag-msg]"); m.textContent = txt || ""; m.hidden = !txt; };

  const armarBarra = () => {
    if (bar) return;
    bar = document.createElement("div");
    bar.className = "ag-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Audioguía");
    bar.innerHTML =
      '<div class="ag-top"><span class="ag-ico" aria-hidden="true">🎧</span><div class="ag-info"><small><span>Audioguía</span><span data-ag-sep> · </span><span data-ag-titulo></span></small>' +
      '<b data-ag-nombre data-notr></b></div><span class="ag-n" data-ag-n></span></div>' +
      '<div class="ag-ctrl">' +
        '<button type="button" class="ag-b" data-ag="prev" aria-label="Parada anterior">⏮</button>' +
        '<button type="button" class="ag-b ag-play" data-ag="play" aria-label="Pausa">⏸</button>' +
        '<button type="button" class="ag-b" data-ag="next" aria-label="Parada siguiente">⏭</button>' +
        '<button type="button" class="ag-b ag-x" data-ag="stop" aria-label="Cerrar la audioguía">✕</button>' +
      "</div>" +
      '<label class="ag-geo" data-ag-geo><input type="checkbox" data-ag="geo"> <span>Avanzar sola al llegar a cada parada</span></label>' +
      '<p class="ag-msg" data-ag-msg role="status" aria-live="polite" hidden></p>';
    bar.addEventListener("click", e => {
      const b = e.target.closest("[data-ag]");
      if (!b) return;
      const k = b.getAttribute("data-ag");
      if (k === "play") (S && S.sonando ? pausar : seguir)();
      else if (k === "prev") ir(S.i - 1);
      else if (k === "next") ir(S.i + 1);
      else if (k === "stop") cerrar();
    });
    bar.addEventListener("change", e => { if (e.target.matches('[data-ag="geo"]')) (e.target.checked ? geoOn : geoOff)(); });
    document.body.appendChild(bar);
  };

  /* Lee desde la frase S.k de la parada S.i. Cada lectura lleva un número de turno: si se cortó, su final no hace nada. */
  const leer = () => {
    synth.cancel();
    const t = ++turno, st = S.paradas[S.i];
    if (S.k >= st.frases.length) return terminoParada();
    const u = new SpeechSynthesisUtterance(st.frases[S.k]);
    const v = voz();
    u.lang = v ? v.lang : lang();
    if (v) u.voice = v;
    u.rate = 0.95;
    u.onend = () => { if (t !== turno || !S) return; S.k++; leer(); };
    u.onerror = e => { if (t !== turno || !S || (e && /interrupted|canceled/.test(e.error))) return; S.sonando = false; pintar(); aviso("No se pudo leer en voz alta. Probá de nuevo."); };
    S.u = u;   // que no se pierda antes de terminar (algunos navegadores cortan el aviso de final)
    synth.speak(u);
  };
  const terminoParada = () => {
    S.sonando = false; S.esperando = S.i < S.paradas.length - 1;
    pintar();
    if (!S.esperando) { aviso(S.paradas.length > 1 ? "Fin del recorrido. ¡Que lo disfrutes!" : ""); return; }
    const prox = S.paradas[S.i + 1];
    if (geoId !== null && prox.ll) { aviso("Cuando llegues a la próxima parada sigo sola."); revisarLlegada(); }
    else aviso("Tocá ⏭ cuando llegues a la próxima parada.");
  };
  const ir = i => {
    if (!S || i < 0 || i >= S.paradas.length) return;
    S.i = i; S.k = 0; S.sonando = true; S.esperando = false;
    aviso(""); pintar(); leer();
  };
  const pausar = () => { if (!S) return; turno++; synth.cancel(); S.sonando = false; pintar(); };
  const seguir = () => {
    if (!S) return;
    if (S.k >= S.paradas[S.i].frases.length) { if (S.i < S.paradas.length - 1) return ir(S.i + 1); S.k = 0; }
    S.sonando = true; S.esperando = false; aviso(""); pintar(); leer();
  };
  const cerrar = () => {
    turno++; synth.cancel(); geoOff(); S = null;
    if (bar) { bar.remove(); bar = null; }
    document.body.classList.remove("ag-on");
  };

  /* Avanzar sola: mira la ubicación mientras la audioguía está abierta. */
  const revisarLlegada = () => {
    if (!S || !S.esperando || !aqui) return;
    const prox = S.paradas[S.i + 1];
    if (prox && prox.ll && metros(aqui, prox.ll) < LLEGADA) ir(S.i + 1);
  };
  const geoOn = () => {
    if (!navigator.geolocation || geoId !== null) return;
    aviso("Para avanzar sola usamos tu ubicación. No se guarda.");
    geoId = navigator.geolocation.watchPosition(pos => { aqui = [pos.coords.latitude, pos.coords.longitude]; revisarLlegada(); }, () => {
      geoOff();
      const c = bar && $('[data-ag="geo"]'); if (c) c.checked = false;
      aviso("Sin permiso de ubicación: avanzá con ⏭.");
    }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 30000 });
  };
  const geoOff = () => { if (geoId !== null && navigator.geolocation) navigator.geolocation.clearWatch(geoId); geoId = null; aqui = null; };

  /* Arranca una audioguía: paradas = [{ nombre, ll, texto }]. */
  const empezar = (titulo, paradas, intro) => {
    paradas = paradas.filter(p => p.texto);
    if (!paradas.length) return;
    if (intro) paradas[0].texto = intro + " " + paradas[0].texto;
    paradas.forEach(p => { p.frases = frases(p.texto); });
    const sigueGeo = geoId !== null;
    if (S) { turno++; synth.cancel(); }
    S = { titulo, paradas, i: 0, k: 0, sonando: true };
    armarBarra();
    document.body.classList.add("ag-on");
    const c = $('[data-ag="geo"]'); if (c) c.checked = sigueGeo;
    pintar();
    aviso(voces.length && !voz() ? "Tu teléfono no tiene una voz en este idioma: puede sonar con otra." : "");
    leer();
  };

  const deIds = ids => ids.map(lugar).filter(Boolean).map(p => ({ nombre: p.name, ll: p.ll || null, texto: guionLugar(p) }));
  const parada = n => punto(T("Parada") + " " + n);

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-audio-it], [data-audio-ids], [data-audio-lugar]");
    if (!b) return;
    const c = ciudad();
    if (!c) return;
    if (b.hasAttribute("data-audio-lugar")) {
      const p = lugar(b.getAttribute("data-audio-lugar"));
      if (p) empezar("", deIds([p.id || slug(p.name)]));
      return;
    }
    if (b.hasAttribute("data-audio-it")) {
      const it = (c.itineraries || []).find(x => x.id === b.getAttribute("data-audio-it"));
      if (!it) return;
      const paradas = it.steps.map(s => {
        const p = lugar(slug(s.ref));
        return p ? { nombre: p.name, ll: p.ll || null, texto: guionLugar(p, s) } : { nombre: s.ref, ll: null, texto: [punto(T(s.when)), punto(s.ref), s.note ? punto(T(s.note)) : ""].filter(Boolean).join(" ") };
      });
      paradas.forEach((p, i) => { p.texto = parada(i + 1) + " " + p.texto; });
      empezar(it.name, paradas, punto(T(it.name)) + " " + (it.desc ? punto(T(it.desc)) : ""));
      return;
    }
    const ids = b.getAttribute("data-audio-ids").split(",").filter(Boolean);
    const paradas = deIds(ids);
    paradas.forEach((p, i) => { if (paradas.length > 1) p.texto = parada(i + 1) + " " + p.texto; });
    empezar(b.getAttribute("data-audio-titulo") || "Mi viaje", paradas);
  });

  /* Al salir de la página, se calla. */
  window.addEventListener("pagehide", () => { turno++; synth.cancel(); geoOff(); });

  window.AUDIOGUIA = { cerrar, estado: () => S && { i: S.i, k: S.k, sonando: S.sonando, esperando: !!S.esperando, paradas: S.paradas.map(p => ({ nombre: p.nombre, frases: p.frases })) } };
})();
