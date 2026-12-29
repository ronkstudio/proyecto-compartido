/* Guía de ciudad — lógica de la app.
   Contenido: /data/<ciudad>.js (lugares y textos), <ciudad>-coords.js (ubicaciones), <ciudad>-extra.js (calidad, fotos, subte, eventos).
   La ciudad la elige la persona (js/ciudad.js, tarjeta #98) y solo se cargan sus archivos. Para sumar otra: NUEVA-CIUDAD.md. */
(() => {
  "use strict";

  const CITY_ID = (window.GUIA_CIUDAD && window.GUIA_CIUDAD.id) || "caba";
  const city = window.CITY_DATA && window.CITY_DATA[CITY_ID];
  if (!city) {   // los datos de la ciudad no cargaron (sin conexión la primera vez, o un archivo roto)
    document.getElementById("view").innerHTML = '<div class="empty"><em>🧭</em><b>No pudimos cargar esta ciudad</b><p>Revisá tu conexión y volvé a intentar.</p>' +
      '<p class="plan-actions"><button class="btn primary" onclick="location.reload()">Reintentar</button><button class="btn" id="city-btn">Elegir otra ciudad</button></p></div>';
    return;
  }
  /* Lo que antes se guardaba una sola vez (pasos de Recién llegado, aviso de bienvenida) ahora es por ciudad.
     Buenos Aires conserva los nombres de antes para no perder lo que la gente ya tenía guardado. */
  const porCiudad = k => (CITY_ID === "caba" ? k : k + "." + CITY_ID);
  const X = (window.CITY_EXTRA && window.CITY_EXTRA[CITY_ID]) || {};
  const LOC = X.local || {};   // lo propio de la ciudad: aeropuertos, transporte, chips, aerolíneas, frases (data/<ciudad>-local.js)
  const MAPA = LOC.mapa || city.name;   // se suma a las búsquedas de Google Maps
  const METRO = LOC.metro || "Subte";   // cómo se llama el metro en la ciudad: título del bloque de Moverse y dato de la ficha
  const coords = (window.CITY_COORDS && window.CITY_COORDS[CITY_ID]) || {};
  const Z = (window.CITY_ZONES && window.CITY_ZONES[CITY_ID]) || null;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const view = $("#view"), sheetWrap = $("#sheet-wrap"), sheet = $("#sheet"), toastEl = $("#toast");
  const hasMap = !!window.L;
  const WM = "https://upload.wikimedia.org/wikipedia/commons/";
  const DOW = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const DOWS = ["domingos", "lunes", "martes", "miércoles", "jueves", "viernes", "sábados"];
  const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const QL = { 3: "Destacado", 2: "Muy recomendado", 1: "Buena opción" };
  const PRICE_WORD = ["Gratis", "Económico", "Precio medio", "Caro", "Alta gama"];

  /* ── Utilidades ── */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const attr = o => esc(JSON.stringify(o));
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };
  const km = (a, b) => {
    const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    const s = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(s));
  };
  const fmtKm = d => d < 1 ? Math.max(50, Math.round(d * 20) * 50) + " m" : d.toFixed(1).replace(".", ",") + " km";
  const cityNow = () => { try { return new Date(new Date().toLocaleString("en-US", { timeZone: X.tz || city.tz || "UTC" })); } catch (e) { return new Date(); } };
  const listDays = a => a.map(d => DOWS[d]).join(a.length === 2 ? " y " : ", ");
  /* Avisos de paros, marchas, cortes, clima y transporte. Vienen de dos archivos:
     - data/avisos.json: los carga una persona a mano (tarjeta #120);
     - data/avisos-auto.json: lo arma solo herramientas/armar-avisos.ps1 cada hora al publicar (tarjeta #302): clima fuerte,
       alertas oficiales y problemas graves del metro. Trae claves, no textos: las frases están en AV_AUTO, así se traducen a los 8 idiomas.
     Cada aviso se ve solo entre "desde" y "hasta" (día de la ciudad) y después desaparece. */
  let avisos = [];
  const AV_AUTO = {
    t: {
      "calor-hoy": "Calor extremo hoy", "calor-manana": "Calor extremo mañana",
      "frio-hoy": "Frío extremo hoy", "frio-manana": "Frío extremo mañana",
      "lluvia-hoy": "Lluvias fuertes hoy", "lluvia-manana": "Lluvias fuertes mañana",
      "nieve-hoy": "Nieve hoy", "nieve-manana": "Nieve mañana",
      "viento-hoy": "Viento fuerte hoy", "viento-manana": "Viento fuerte mañana",
      "tormenta-hoy": "Tormentas fuertes hoy", "tormenta-manana": "Tormentas fuertes mañana",
      "oficial-naranja": "Alerta oficial naranja", "oficial-roja": "Alerta oficial roja",
      "oficial-eeuu": "Alerta oficial del servicio meteorológico",
      "metro-londres": "Metro de Londres: problemas en algunas líneas", "metro-nuevayork": "Metro de Nueva York: problemas en algunas líneas",
      "desfiles-nuevayork": "Desfiles y carreras con calles cortadas hoy"
    },
    x: {
      calor: "Calor fuerte: tomá mucha agua y evitá el sol del mediodía.",
      frio: "Mucho frío: abrigate bien y planeá más actividades bajo techo.",
      lluvia: "Lluvias fuertes: puede haber calles inundadas y demoras en el transporte.",
      nieve: "Nieve o hielo: cuidado al caminar, puede haber demoras en el transporte.",
      viento: "Viento fuerte: evitá parques y zonas con árboles.",
      tormenta: "Tormentas fuertes: buscá planes bajo techo.",
      niebla: "Niebla densa: puede haber demoras en vuelos y rutas.",
      costa: "Mar peligroso: no te metas al agua y alejate de la orilla.",
      incendio: "Riesgo de incendios forestales: no hagas fuego y seguí las indicaciones oficiales.",
      inundacion: "Riesgo de inundaciones: evitá las zonas bajas y cerca de ríos.",
      aire: "Aire de mala calidad: limitá las actividades al aire libre."
    },
    f: { cortada: "Sin servicio", "cortada-tramo": "Sin servicio en un tramo", demoras: "Demoras importantes", cerrada: "Cerrada",
      "cerrada-tramo": "Cerrada en un tramo", "cerrada-obras": "Cerrada por obras", "calles-cortadas": "Calles cortadas" }
  };
  const avisoAuto = a => {
    const titulo = AV_AUTO.t[a.t];
    if (!titulo) return null;
    const items = (a.items || []).filter(i => i && AV_AUTO.f[i[1]]).map(i => [i[0], AV_AUTO.f[i[1]]]);
    return { tipo: a.tipo, titulo, texto: AV_AUTO.x[a.x] || "", items, desde: a.desde, hasta: a.hasta, fuente: a.fuente, link: a.link };
  };
  const hoyISO = () => { const t = cityNow(); return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); };
  const AV_TIPO = { paro: "🪧 Paro", marcha: "📣 Marcha", corte: "🚧 Cortes de calles", clima: "🌦️ Clima", transporte: "🚇 Transporte", otro: "⚠️ Aviso" };
  const avisoHtml = a => {
    const h = new Date(a.hasta + "T12:00:00");
    return '<div class="av-banner" role="status"><small>' + (AV_TIPO[a.tipo] || AV_TIPO.otro) + "</small><b>" + esc(a.titulo) + "</b>" +
      (a.texto ? "<p>" + esc(a.texto) + "</p>" : "") +
      (a.items && a.items.length ? '<ul class="av-items">' + [...new Set(a.items.map(i => i[1]))].map(f => "<li><span>" + esc(f) + "</span>: <b data-notr>" +
        esc(a.items.filter(i => i[1] === f).map(i => i[0]).join(", ")) + "</b></li>").join("") + "</ul>" : "") +
      '<p class="av-meta"><span>Hasta el</span> <span>' + DOW[h.getDay()] + " " + h.getDate() + "/" + (h.getMonth() + 1) + "</span> · " +
      '<a href="' + esc(a.link) + '" target="_blank" rel="noopener"><span>Fuente:</span> <span data-notr>' + esc(a.fuente || "") + "</span> ↗</a></p></div>";
  };
  const photo = (ph, w) => {
    if (!ph) return "";
    if (ph.charAt(0) === "!") return WM + encodeURI(ph.slice(1));
    return WM + "thumb/" + encodeURI(ph) + "/" + w + "px-" + encodeURI(ph.split("/").pop());
  };
  let toastTimer = null;
  const toast = msg => {
    toastEl.textContent = msg; toastEl.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("on"), 2600);
  };

  /* ── Índices ── */
  const cats = {};
  city.categories.forEach(c => { cats[c.id] = c; });
  const byId = {};
  const qual = {};
  Object.keys(X.quality || {}).forEach(level => X.quality[level].forEach(id => { qual[id] = +level; }));
  city.places.forEach(p => {
    p.id = slug(p.name);
    p.ll = coords[p.id] || null;
    p.q = qual[p.id] || (p.top ? 3 : 2);
    p.awards = (X.awards && X.awards[p.id]) || [];
    p.photo = (X.photos && X.photos[p.id]) || "";
    p.inCity = p.barrio !== (LOC.fuera || "Fuera de CABA");
    p.diet = (X.diet && X.diet[p.id]) || [];                       // dietas para las que sirve (tarjeta #32)
    p.dietFull = (X.dietFull || []).indexOf(p.id) > -1;             // true = todo el local es apto
    p._search = norm([p.name, p.sub, p.barrio, p.address, p.desc, p.tip, (p.tags || []).join(" "), cats[p.cat].name, p.awards.join(" "), p.diet.join(" "), p.price === 0 ? "gratis gratuito" : ""].join(" "));
    byId[p.id] = p;
  });
  const places = city.places;
  const stations = [];
  Object.keys(X.stations || {}).forEach(line => X.stations[line].forEach(s => stations.push({ line, name: s[0], ll: [s[1], s[2]] })));
  const lineColor = {};
  (city.subte || []).forEach(l => { lineColor[l.line] = l.color; });

  /* ── Hoy: qué abre ── */
  const dayStatus = (p, dow) => {
    const only = X.only && X.only[p.id], closed = X.closed && X.closed[p.id];
    if (only) return only.indexOf(dow) > -1 ? { ok: true, text: "Funciona solo los " + listDays(only) } : { ok: false, text: "Solo los " + listDays(only) };
    if (closed && closed.indexOf(dow) > -1) return { ok: false, text: "Suele cerrar los " + listDays(closed) };
    if (closed) return { ok: true, text: "Suele cerrar los " + listDays(closed) };
    return null;
  };
  const todayStatus = p => dayStatus(p, cityNow().getDay());
  const openToday = p => { const s = todayStatus(p); return !s || s.ok; };

  /* ── Mi viaje (se guarda en este dispositivo) ── */
  const K = { plan: "guia.plan." + CITY_ID, prefs: "guia.prefs." + CITY_ID, wx: "guia.wx." + CITY_ID, fx: "guia.fx" };
  let plan = store.get(K.plan, null);
  if (!plan) plan = store.get("guia.favs." + CITY_ID, []).map(id => ({ id, day: 0 }));
  plan = plan.filter(x => x && byId[x.id]);
  const prefs = Object.assign({ days: 1, names: {}, cur: "USD", start: "", checks: {}, updated: 0 }, store.get(K.prefs, {}));
  prefs.profile = Object.assign({ diets: [], budget: 0, kids: false }, prefs.profile || {});
  prefs.profile.diets = prefs.profile.diets.filter(d => d !== "kosher" && d !== "halal");   // filtros que ya no existen (tarjeta #139)
  const savePrefs = () => { prefs.updated = Date.now(); store.set(K.prefs, prefs); };
  /* Fecha de cada día del viaje (si el usuario cargó cuándo llega). */
  const dayDate = d => { if (!prefs.start) return null; const dt = new Date(prefs.start + "T12:00:00"); if (isNaN(dt)) return null; dt.setDate(dt.getDate() + d - 1); return dt; };
  const dayDow = d => { const dt = dayDate(d); return dt ? dt.getDay() : null; };
  const planOf = id => plan.find(x => x.id === id);
  const nDays = () => Math.max(1, prefs.days || 1, ...plan.map(x => x.day));
  const paintBadge = () => {
    const badge = $("#fav-count");
    badge.hidden = plan.length === 0;
    badge.textContent = plan.length;
  };
  const savePlan = () => {
    store.set(K.plan, plan);
    prefs.updated = Date.now(); store.set(K.prefs, prefs);
    paintBadge();
  };

  /* ── Pasaporte porteño (tarjeta #37): lugares visitados y sellos. Las reglas de cada sello están en caba-extra.js. ── */
  prefs.visited = prefs.visited || {};
  const visitedPlaces = () => places.filter(p => prefs.visited[p.id]);
  const stampCount = s => {
    const v = visitedPlaces();
    if (s.barrios) return new Set(v.filter(p => p.inCity && p.barrio !== "Varios").map(p => p.barrio)).size;
    return v.filter(p => (!s.cat || p.cat === s.cat) && (!s.sub || p.sub === s.sub) && (!s.q || p.q >= s.q) && (!s.tag || (p.tags || []).some(t => s.tag.indexOf(t) > -1))).length;
  };
  const earnedStamps = () => (X.stamps || []).filter(s => stampCount(s) >= s.n);
  const visitLabel = id => prefs.visited[id] ? "✓ Ya fui" : "☐ Marcar que fui";
  const toggleVisit = id => {
    const before = earnedStamps().map(s => s.id);
    if (prefs.visited[id]) delete prefs.visited[id]; else prefs.visited[id] = Date.now();
    savePrefs();
    const fresh = earnedStamps().filter(s => before.indexOf(s.id) === -1);
    toast(fresh.length ? "🎉 Nuevo sello: " + fresh[0].icon + " " + fresh[0].name : prefs.visited[id] ? "Sumado a tu pasaporte" : "Quitado de tu pasaporte");
    $$('[data-visit="' + id + '"]').forEach(b => { b.setAttribute("aria-pressed", String(!!prefs.visited[id])); b.textContent = visitLabel(id); });
    if (route().name === "pasaporte" || route().name === "viaje") rerender();
  };
  const viewPassport = () => {
    const v = visitedPlaces(), stamps = X.stamps || [], got = earnedStamps();
    const barrios = new Set(v.filter(p => p.inCity && p.barrio !== "Varios").map(p => p.barrio)).size;
    return '<p><a class="link" href="#/viaje">← Mi viaje</a></p><h1 class="page-title">🛂 ' + esc(LOC.pasaporte || "Pasaporte") + '</h1>' +
      '<p class="page-sub">Marcá "Ya fui" en cada lugar que conozcas y ganá sellos. Queda guardado en este dispositivo.</p>' +
      '<div class="pass-top"><div><b>' + v.length + "</b><span>" + (v.length === 1 ? "lugar visitado" : "lugares visitados") + "</span></div><div><b>" + barrios + "</b><span>" + (barrios === 1 ? "barrio" : "barrios") + "</span></div><div><b>" + got.length + "/" + stamps.length + "</b><span>sellos</span></div></div>" +
      '<div class="stamps">' + stamps.map(s => {
        const c = Math.min(stampCount(s), s.n), done = c >= s.n;
        return '<div class="stamp' + (done ? " done" : "") + '"><em aria-hidden="true">' + s.icon + "</em><b>" + esc(s.name) + "</b><span>" + esc(s.desc) + '</span><i>' + (done ? "¡Conseguido!" : c + " de " + s.n) + "</i></div>";
      }).join("") + "</div>" +
      (v.length ? '<section class="section">' + head("Dónde estuviste") + listHtml(v.sort((a, b) => prefs.visited[b.id] - prefs.visited[a.id])) + "</section>"
        : '<div class="empty" style="margin-top:20px"><em>🛂</em><b>Tu pasaporte está en blanco</b><p>Abrí cualquier lugar y tocá "Marcar que fui" cuando lo visites.</p><p class="plan-actions"><button class="btn primary" data-go="' + attr({}) + '">Explorar lugares</button></p></div>');
  };

  /* ── Pronóstico por día del viaje (tarjeta #37). Open-Meteo da hasta 16 días. ── */
  let fc = store.get("guia.fc." + CITY_ID, null);
  const loadForecast = () => {
    if (fc && Date.now() - fc.t < 3 * 3600e3) return;
    const c = city.center || LOC.coordCentro || [0, 0];
    fetch("https://api.open-meteo.com/v1/forecast?latitude=" + c[0] + "&longitude=" + c[1] + "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=16&timezone=" + encodeURIComponent(X.tz || city.tz || "UTC"))
      .then(r => r.json()).then(j => {
        const days = {};
        j.daily.time.forEach((d, i) => { days[d] = [j.daily.weather_code[i], Math.round(j.daily.temperature_2m_max[i]), Math.round(j.daily.temperature_2m_min[i]), j.daily.precipitation_probability_max[i] || 0]; });
        fc = { t: Date.now(), days };
        store.set("guia.fc." + CITY_ID, fc);
        if (route().name === "viaje" && sheetId === null) rerender();
      }).catch(() => { /* sin conexión: se usa la última copia */ });
  };
  const isoDay = dt => dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
  const forecastFor = dt => (fc && dt && fc.days[isoDay(dt)]) || null;
  const outdoors = p => /Naturaleza|Paseo|Barrio|Feria|Correr y pedalear|Plaza de barrio/.test(p.sub);
  /* Qué día del viaje es hoy: número de día, o cuántos días faltan (negativo), o null si no hay fecha. */
  const tripToday = () => {
    if (!prefs.start) return null;
    const start = new Date(prefs.start + "T12:00:00"), now = cityNow();
    if (isNaN(start)) return null;
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
    return Math.round((today - start) / 864e5) + 1;
  };


  /* ── Perfil de viaje (tarjeta #35): la guía se acomoda a cómo viaja cada persona. Funciona sin cuenta. ── */
  const profile = prefs.profile;
  const fitsMe = p => p.cat !== "comer" || profile.diets.every(d => p.diet.indexOf(d) > -1);
  const mine = p => (profile.diets.length && p.cat === "comer" && fitsMe(p)) ? 1 : 0;

  /* "Mi perfil de viaje" va dentro de Mi viaje, plegado (antes estaba en "Mi cuenta"; las cuentas se sacaron en la tarjeta #148). */
  const profileHtml = () => {
    const chip = (data, on, label) => '<button class="chip' + (on ? " on" : "") + '" ' + data + ' aria-pressed="' + on + '">' + label + "</button>";
    const n = profile.diets.length + (profile.budget ? 1 : 0) + (profile.kids ? 1 : 0);
    return '<details class="perfil-viaje"' + (store.get("guia.perfilAbierto", 0) ? " open" : "") + '><summary><span aria-hidden="true">🙋</span> <b>Mi perfil de viaje</b>' + (n ? ' <i class="perfil-n">' + n + "</i>" : "") + "</summary>" +
      '<p class="hint">Contanos cómo viajás y la guía se acomoda: marca lo que es apto para vos y arma el viaje con eso.</p><div class="wiz">' +
      '<h2>¿Comés con alguna condición?</h2><div class="chips wrap">' + DIETS.map(d => chip('data-pdiet="' + d[0] + '"', profile.diets.indexOf(d[0]) > -1, d[1])).join("") + "</div>" +
      '<h2>¿Hasta cuánto querés gastar en cada comida?</h2><div class="chips wrap">' + [[0, "Me da igual"], [1, "$ Económico"], [2, "$$ Medio"], [3, "$$$ Caro"]].map(o => chip('data-pbudget="' + o[0] + '"', profile.budget === o[0], o[1])).join("") + "</div>" +
      '<h2>¿Viajás con chicos?</h2><div class="chips wrap">' + chip('data-pkids="1"', profile.kids, "Sí") + chip('data-pkids="0"', !profile.kids, "No") + "</div></div></details>";
  };
  const favLabel = id => planOf(id) ? "♥ En mi viaje" : "♡ Guardar";
  const toggleSave = id => {
    const i = plan.findIndex(x => x.id === id);
    if (i > -1) { plan.splice(i, 1); toast("Quitado de Mi viaje"); }
    else { plan.push({ id, day: 0 }); toast("Guardado en Mi viaje"); }
    savePlan();
    $$('[data-fav="' + id + '"]').forEach(b => {
      b.setAttribute("aria-pressed", String(!!planOf(id)));
      if (b.classList.contains("btn")) b.textContent = favLabel(id);
      else if (b.classList.contains("fav")) b.textContent = planOf(id) ? "♥" : "♡";
    });
    if (sheetId === id) paintSheetPlan(id);
    if (route().name === "viaje") rerender();
  };

  /* ── Ubicación del usuario (solo en memoria, nunca se guarda ni se envía) ── */
  let userLL = null;
  const locate = (ok, fail) => {
    if (userLL) { ok(userLL); return; }
    if (!navigator.geolocation) { toast("Este dispositivo no permite obtener la ubicación"); if (fail) fail(); return; }
    toast("Buscando tu ubicación…");
    navigator.geolocation.getCurrentPosition(pos => {
      userLL = [pos.coords.latitude, pos.coords.longitude];
      ok(userLL);
    }, () => { toast("No pudimos obtener tu ubicación. Revisá el permiso."); if (fail) fail(); }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  };
  const distTxt = p => (userLL && p.ll && p.inCity) ? fmtKm(km(userLL, p.ll)) : "";

  /* ── Clima (Open-Meteo) y cotización (open.er-api.com): datos en vivo con copia local ── */
  let wx = store.get(K.wx, null);
  let fx = store.get(K.fx, null);
  const WX = c => c === 0 ? ["☀️", "Despejado"] : c <= 2 ? ["⛅", "Algo nublado"] : c === 3 ? ["☁️", "Nublado"] : c <= 48 ? ["🌫️", "Niebla"] : c <= 67 ? ["🌧️", "Lluvia"] : c <= 77 ? ["❄️", "Nieve"] : c <= 82 ? ["🌦️", "Chaparrones"] : ["⛈️", "Tormenta"];
  const wxFresh = () => wx && Date.now() - wx.t < 3 * 3600e3;
  const isRain = () => wxFresh() && (wx.code >= 51 || wx.rain >= 70);
  /* Llueve ahora (código del tiempo) o solo se espera en el día (probabilidad alta): cambia el texto, no los planes (tarjeta #422). */
  const lloviendo = () => wxFresh() && wx.code >= 51;
  const loadWeather = () => {
    if (wx && Date.now() - wx.t < 30 * 60e3) return;
    const c = city.center || LOC.coordCentro || [0, 0];
    fetch("https://api.open-meteo.com/v1/forecast?latitude=" + c[0] + "&longitude=" + c[1] + "&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=1&timezone=" + encodeURIComponent(X.tz || city.tz || "UTC"))
      .then(r => r.json()).then(j => {
        const wasRain = isRain();
        wx = { t: Date.now(), temp: Math.round(j.current.temperature_2m), code: j.current.weather_code, max: Math.round(j.daily.temperature_2m_max[0]), min: Math.round(j.daily.temperature_2m_min[0]), rain: j.daily.precipitation_probability_max[0] || 0 };
        store.set(K.wx, wx);
        if (route().name === "inicio" && sheetId === null) { if (wasRain !== isRain() && window.scrollY < 300) rerender(); else paintWeather(); }
      }).catch(() => { /* sin conexión: se usa la última copia */ });
  };
  const weatherHtml = () => {
    if (!wxFresh()) return "";
    const w = WX(wx.code);
    const advice = isRain() ? ((city.itineraries || []).some(i => i.id === "lluvia") ? '<a href="#/itinerario/lluvia">' + (lloviendo() ? "Hay lluvia: mirá el plan bajo techo →" : "Se espera lluvia: mirá el plan bajo techo →") + "</a>" : (lloviendo() ? "Hay lluvia: buscá planes bajo techo." : "Se espera lluvia: buscá planes bajo techo."))
      : wx.max >= 30 ? "Mucho calor: museos al mediodía, parques al atardecer."
      : wx.max <= 12 ? "Día fresco: llevá abrigo."
      : "Lindo día para caminar la ciudad.";
    return '<span class="wx-now"><span aria-hidden="true">' + w[0] + "</span> <b>" + wx.temp + "°</b> " + w[1] + " · máx " + wx.max + "° / mín " + wx.min + "°" + (wx.rain >= 40 && !lloviendo() ? " · lluvia " + wx.rain + " %" : "") + '</span><span class="wx-tip">' + advice + "</span>";
  };
  const paintWeather = () => { const el = $("#wx"); if (el) { el.innerHTML = weatherHtml(); el.hidden = !el.innerHTML; } };
  const loadFx = () => {
    if (fx && Date.now() - fx.t < 12 * 3600e3) return;
    fetch("https://open.er-api.com/v6/latest/USD").then(r => r.json()).then(j => {
      if (!j.rates || !j.rates[local]) return;
      fx = { t: Date.now(), rates: j.rates };
      store.set(K.fx, fx);
      paintConv();
    }).catch(() => { /* sin conexión */ });
  };
  const MON = LOC.moneda || { codigo: city.currency || "ARS", nombre: "", plural: "", aria: "Monto en moneda local", formato: "es-AR" };
  const local = MON.codigo;
  /* Monedas para convertir. Fuera de la Argentina se suma el peso argentino y se saca la moneda de la ciudad (no tiene sentido convertir euros a euros). */
  const CURS = [["USD", "US$", "Dólar"], ["EUR", "€", "Euro"], ["BRL", "R$", "Real"], ["UYU", "$U", "Peso uruguayo"], ["CLP", "CLP$", "Peso chileno"], ["MXN", "MX$", "Peso mexicano"], ["COP", "COL$", "Peso colombiano"], ["GBP", "£", "Libra"]]
    .concat(local === "ARS" ? [] : [["ARS", "AR$", "Peso argentino"]]).filter(c => c[0] !== local);
  if (!CURS.some(c => c[0] === prefs.cur)) prefs.cur = CURS.some(c => c[0] === "USD") ? "USD" : CURS[0][0]; /* En una ciudad en dólares, la primera de la lista. */
  const rate = () => fx && fx.rates[local] && fx.rates[prefs.cur] ? fx.rates[local] / fx.rates[prefs.cur] : 0;
  const money = (n, dec) => n.toLocaleString(MON.formato || "es-AR", { maximumFractionDigits: dec, minimumFractionDigits: 0 });
  const convHtml = () => '<div class="conv" id="conv">' +
    '<div class="conv-row"><label><span>Tengo</span><input id="cv-a" inputmode="decimal" value="100" aria-label="Monto en tu moneda"></label>' +
    '<select id="cv-cur" aria-label="Tu moneda">' + CURS.map(c => '<option value="' + c[0] + '"' + (prefs.cur === c[0] ? " selected" : "") + ">" + c[0] + " · " + c[2] + "</option>").join("") + "</select></div>" +
    '<div class="conv-eq" aria-hidden="true">⇅</div>' +
    '<div class="conv-row"><label><span>Son</span><input id="cv-b" inputmode="decimal" aria-label="' + esc(MON.aria) + '"></label><span class="conv-cur">' + esc(MON.codigo) + (MON.nombre ? " · " + esc(MON.nombre) : "") + '</span></div>' +
    '<p class="conv-note" id="cv-note"></p></div>';
  /* Acepta "1.500,50" (como en la Argentina) y también "10.50" (como escribe un turista): un solo punto
     seguido de 1, 2 o más de 3 cifras es decimal; si no, los puntos separan miles (tarjeta #52). */
  const parseNum = s => {
    let v = String(s).trim().replace(/\s/g, "");
    if (v.indexOf(",") > -1) v = v.replace(/\./g, "").replace(",", ".");
    else if (!/^\d+\.\d{3}$/.test(v) && (v.match(/\./g) || []).length === 1) { /* "10.50": queda como está */ }
    else v = v.replace(/\./g, "");
    return parseFloat(v) || 0;
  };
  const paintConv = from => {
    const a = $("#cv-a"), b = $("#cv-b"), note = $("#cv-note");
    if (!a) return;
    const r = rate();
    if (!r) { note.textContent = "Sin conexión: no pudimos traer la cotización."; return; }
    if (from === "b") a.value = money(parseNum(b.value) / r, 2); else b.value = money(parseNum(a.value) * r, 0);
    const cur = CURS.find(c => c[0] === prefs.cur);
    note.textContent = "1 " + cur[0] + " ≈ " + money(r, r < 10 ? 2 : 0) + " " + (MON.plural || MON.codigo) + " · cotización oficial de referencia del " + new Date(fx.t).toLocaleDateString(MON.formato || "es-AR") + ". Lo que te cobren puede variar según cómo pagues.";
  };

  /* ── Filtros de Explorar ── */
  let f, zoneId = "", showHelp = false, focusHelp = null;
  /* Halal y kosher se sacaron de los filtros a pedido de Bautista (tarjeta #139); los lugares siguen en la guía. */
  const DIETS = [["vegetariano", "🥬 Vegetariano"], ["vegano", "🌱 Vegano"], ["sin TACC", "🌾 Sin TACC"]];
  const resetFilters = next => { f = Object.assign({ cat: "todos", sub: "", barrio: "", prices: [], diets: [], today: false, q: "", sort: "rec", planDay: null }, next || {}); };
  resetFilters();
  const SYN = X.synonyms || {};
  const matchQ = (p, tokens) => tokens.every(t => {
    if (p._search.indexOf(t) > -1) return true;
    if (SYN[t] && p._search.indexOf(SYN[t]) > -1) return true;
    return t.length > 4 && /s$/.test(t) && p._search.indexOf(t.replace(/e?s$/, "")) > -1;
  });
  const filtered = () => {
    if (f.planDay !== null) return plan.filter(x => x.day === f.planDay).map(x => byId[x.id]);
    if (f.cat === "ninguno") return [];
    const tokens = norm(f.q).split(/\s+/).filter(Boolean);
    const out = places.filter(p =>
      (f.cat === "todos" || p.cat === f.cat) &&
      (!f.sub || p.sub === f.sub) &&
      (!f.barrio || p.barrio === f.barrio) &&
      (!f.prices.length || f.prices.indexOf(p.price) > -1) &&
      (!f.today || openToday(p)) &&
      f.diets.every(d => p.diet.indexOf(d) > -1) &&
      matchQ(p, tokens));
    const byName = (a, b) => a.name.localeCompare(b.name, "es");
    const pr = p => p.price == null ? 99 : p.price;
    if (f.sort === "cerca" && userLL) out.sort((a, b) => (a.ll ? km(userLL, a.ll) : 1e9) - (b.ll ? km(userLL, b.ll) : 1e9));
    else if (f.sort === "barato") out.sort((a, b) => pr(a) - pr(b) || b.q - a.q);
    else if (f.sort === "caro") out.sort((a, b) => (b.price || -1) - (a.price || -1) || b.q - a.q);
    else if (f.sort === "az") out.sort(byName);
    else out.sort((a, b) => mine(b) - mine(a) || b.q - a.q || b.awards.length - a.awards.length || byName(a, b));
    return out;
  };
  const activeFilters = () => (f.cat !== "todos" && f.cat !== "ninguno") + !!f.sub + !!f.barrio + f.prices.length + f.diets.length + f.today + !!f.q + (f.planDay !== null);

  /* ── Piezas de interfaz ── */
  const priceHtml = p => p.price === 0 ? '<span class="free">Gratis</span>' : p.price ? '<span class="price" title="' + PRICE_WORD[p.price] + '">' + "$$$$".slice(0, p.price) + "</span>" : "";
  const media = (p, w, cls) => {
    const c = cats[p.cat];
    /* Sin foto (tarjetas #226 y #235): el dibujo de la ciudad de fondo, una escena del tipo de lugar y, en las tarjetas grandes, el tipo.
       El nombre no va: ya está escrito al lado o debajo. */
    /* Tarjeta #235: en vez del emoji, una escena dibujada del tipo de lugar (js/ilustraciones.js). También queda detrás de la foto
       mientras carga, y si la foto no carga. */
    const ilus = window.ILUS ? window.ILUS.svg(window.ILUS.escena(p), cls === "thumb" ? "mini" : "slice") : "";
    if (!p.photo) return '<span class="media noph ' + cls + '" style="--c:' + c.color + '">' + ilus +
      (cls === "thumb" ? "" : '<span class="ph-sub" aria-hidden="true">' + esc(p.sub) + "</span>") + "</span>";
    return '<span class="media ' + cls + '" style="--c:' + c.color + '">' + ilus +
      '<img src="' + esc(photo(p.photo, w)) + '" alt="" loading="lazy" decoding="async"></span>';
  };
  const badges = (p, full) => {
    const s = todayStatus(p);
    return (p.q === 3 ? '<span class="bdg q">★ Destacado</span>' : "") +
      p.awards.slice(0, full ? 9 : 1).map(a => '<span class="bdg aw">🏅 ' + esc(a) + "</span>").join("") +
      (s && !s.ok ? '<span class="bdg no">' + (X.only && X.only[p.id] ? esc(s.text) : "Cerrado hoy") + "</span>" : "") +
      (s && s.ok && X.only && X.only[p.id] ? '<span class="bdg yes">Hoy funciona</span>' : "");
  };
  const card = p => {
    const c = cats[p.cat], d = distTxt(p), b = badges(p) + (mine(p) ? '<span class="bdg yes">✓ Apto para vos</span>' : "") + (prefs.visited[p.id] ? '<span class="bdg q2">✓ Ya fuiste</span>' : "");
    return '<article class="card" style="--c:' + c.color + '" data-open="' + p.id + '" tabindex="0" role="button" aria-label="Ver ' + esc(p.name) + '">' +
      media(p, 250, "thumb") +
      '<div class="card-body"><div class="card-top"><h3>' + esc(p.name) + "</h3>" +
      '<button class="fav" data-fav="' + p.id + '" aria-pressed="' + !!planOf(p.id) + '" aria-label="Guardar ' + esc(p.name) + ' en Mi viaje">' + (planOf(p.id) ? "♥" : "♡") + "</button></div>" +
      '<p class="meta">' + [esc(p.sub), esc(p.barrio), priceHtml(p), d ? '<span class="dist">a ' + d + "</span>" : ""].filter(Boolean).join(" · ") + "</p>" +
      (b ? '<p class="bdgs">' + b + "</p>" : "") +
      '<p class="desc">' + esc(p.desc) + "</p></div></article>";
  };
  const tile = p => {
    const c = cats[p.cat];
    return '<button class="tile" style="--c:' + c.color + '" data-open="' + p.id + '">' + media(p, 500, "tile-media") +
      '<span class="tile-body"><b>' + esc(p.name) + "</b><span>" + [esc(p.sub), esc(p.barrio), priceHtml(p), distTxt(p)].filter(Boolean).join(" · ") + "</span></span></button>";
  };
  const listHtml = items => '<div class="list">' + items.map(card).join("") + "</div>";
  const blockHtml = (b, open) => {
    const body = typeof b.items[0] === "string"
      ? "<ul>" + b.items.map(i => "<li>" + esc(i) + "</li>").join("") + "</ul>"
      : "<dl>" + b.items.map(i => "<div><dt>" + esc(i.t) + "</dt><dd>" + esc(i.d) + "</dd></div>").join("") + "</dl>";
    return '<details class="block ' + (b.tone || "") + '"' + (open ? " open" : "") + "><summary><em>" + b.icon + "</em>" + esc(b.title) + '</summary><div class="block-body">' + body + (b.extra || "") + "</div></details>";
  };
  const sosHtml = () => '<div class="sos">' + city.emergencies.map(e => '<a href="tel:' + e.n.replace(/[^0-9+]/g, "") + '"><b>' + esc(e.n) + "</b><span>" + esc(e.t) + "</span></a>").join("") + "</div>";
  const head = (title, right) => '<div class="section-head"><h2>' + title + "</h2>" + (right || "") + "</div>";
  const linkCard = (href, color, icon, title, sub) => '<a class="cat" style="--c:' + color + '" href="' + href + '"><span class="ico" aria-hidden="true">' + icon + "</span><span><b>" + title + "</b><span>" + sub + "</span></span></a>";

  /* ── Sugerencias según la hora, el día y el clima ── */
  const seeded = (id, seed) => { let h = seed; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973; return h; };
  const nowPicks = () => {
    const t = cityNow(), h = t.getHours(), rain = isRain();
    /* Panaderías y dulces van a la mañana o a la tarde, no al almuerzo ni a la cena (tarjeta #126). */
    const meal = p => p.cat === "comer" && !/Café|Helad|Panader|Dulce/.test(p.sub);
    let title, test;
    if (h >= 6 && h < 11) { title = "Para arrancar la mañana"; test = p => (p.cat === "comer" && /^Café|Panader/.test(p.sub)) || (p.cat === "ver" && p.q === 3); }
    else if (h >= 11 && h < 15) { title = "Para almorzar ahora"; test = meal; }
    else if (h >= 15 && h < 19) { title = "Para esta tarde"; test = p => p.cat === "ver" || /Café|Helad|Panader|Dulce/.test(p.sub); }
    else if (h >= 19) { title = "Para esta noche"; test = p => (meal(p) && p.sub !== "Al paso") || p.cat === "noche"; }
    else { title = (LOC.trasnoche || "Trasnoche"); test = p => p.cat === "noche" || p.sub === "Pizzería"; }
    let items = places.filter(p => p.inCity && test(p) && openToday(p) && (!rain || p.cat !== "ver" || (p.tags || []).indexOf("lluvia") > -1) &&
      fitsMe(p) && (!profile.budget || p.cat !== "comer" || p.price == null || p.price <= profile.budget));
    const seed = t.getDate() + t.getMonth() * 31;
    if (userLL) items.sort((a, b) => (a.ll ? km(userLL, a.ll) : 1e9) - (b.ll ? km(userLL, b.ll) : 1e9));
    else items.sort((a, b) => b.q - a.q || seeded(a.id, seed) - seeded(b.id, seed));
    return { title: title + (userLL ? " cerca tuyo" : ""), sub: rain ? (lloviendo() ? "Hay lluvia: priorizamos planes bajo techo." : "Se espera lluvia: priorizamos planes bajo techo.") : "", items: items.slice(0, 10) };
  };

  /* ── Hoy en Buenos Aires (tarjetas #64 y #65): solo lo que pasa hoy. Lo que ya pasó desaparece solo y al otro día aparece lo nuevo. ── */
  let liveHoy = null;   // eventos de la agenda oficial de la Ciudad (data/hoy.json), si se pudieron cargar
  const ymd = d => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  const isoD = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  /* "sábado 21/11": el traductor lo arma solo en cada idioma. */
  const DIAS_ES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const diaCorto = d => DIAS_ES[d.getDay()] + " " + d.getDate() + "/" + (d.getMonth() + 1);
  const dm = iso => +iso.slice(8, 10) + "/" + +iso.slice(5, 7);
  /* El día "de la guía": de madrugada sigue siendo la noche de ayer. */
  const hoyBase = () => { const now = cityNow(), b = new Date(now); if (now.getHours() < 6) b.setDate(b.getDate() - 1); b.setHours(12, 0, 0, 0); return b; };
  /* ¿Una fila de agenda toca ese día? dias: días de la semana; n: solo esa semana del mes (1 = el primer domingo, jueves…); meses: solo en esos meses. */
  const agendaToca = (a, d) => a.dias.indexOf(d.getDay()) > -1 && (!a.n || Math.ceil(d.getDate() / 7) === a.n) && (!a.meses || a.meses.indexOf(d.getMonth() + 1) > -1);
  /* Lo que pasa un día: off = 0 es hoy (sin lo que ya pasó), 1 es mañana. */
  const hoyItems = off => {
    off = off || 0;
    const now = cityNow(), h = now.getHours();
    const base = hoyBase();
    base.setDate(base.getDate() + off);
    const dow = base.getDay(), showDia = off > 0 || (h >= 6 && h < 20);
    const out = [], seen = {};
    const add = it => { if (it.franja === "dia" && !showDia) return; out.push(it); };
    (X.agenda || []).forEach(a => {
      const p = byId[a.lugar];
      if (!p || !agendaToca(a, base)) return;
      seen[p.id] = 1;
      add({ franja: a.franja, p, que: a.que });
    });
    places.forEach(p => {
      const o = X.only && X.only[p.id];
      if (!o || seen[p.id] || o.indexOf(dow) < 0) return;
      add({ franja: p.cat === "noche" ? "noche" : "dia", p });
    });
    const hoyIso = isoD(base);
    (X.destacados || []).forEach(d => {   // elegidos a mano de agendas y redes (data/caba-hoy.js)
      if (!d.url || hoyIso < d.desde || hoyIso > (d.hasta || d.desde)) return;
      add({ franja: d.franja || "noche", dest: d, rango: 0 });
    });
    const evs = [];
    (liveHoy || []).forEach(e => {
      const ini = new Date(e.ini);
      if (isNaN(ini)) return;
      const fin = e.fin ? new Date(e.fin).getTime() : ini.getTime() + (e.serie ? 3 : 1) * 3600e3;
      if (!off && Date.now() > fin) return;   // ya empezó hace rato o ya terminó: no se muestra
      let local;
      try { local = new Date(ini.toLocaleString("en-US", { timeZone: X.tz || city.tz || "UTC" })); } catch (err) { local = ini; }
      const lb = new Date(local);
      if (local.getHours() < 6) lb.setDate(lb.getDate() - 1);
      if (ymd(lb) !== ymd(base)) return;
      const lh = local.getHours();
      evs.push({ franja: lh >= 19 || lh < 6 ? "noche" : "dia", ev: e, hora: lh + ":" + String(local.getMinutes()).padStart(2, "0"), orden: local.getTime(), rango: e.serie ? 3 : 2 });
    });
    /* Un mismo evento repartido en muchos lugares ("MALBA | La Noche de los Museos"): una sola fila. */
    const grupos = {};
    evs.forEach(it => { const m = /^(.+?)\s*\|\s*(.+)$/.exec(it.ev.t); const k = (m ? m[2] : it.ev.t).trim().toLowerCase(); (grupos[k] = grupos[k] || []).push(it); });
    Object.keys(grupos).forEach(k => {
      const g = grupos[k];
      const nLug = new Set(g.map(it => it.ev.lugar)).size;
      if (nLug < 3) { g.forEach(add); return; }
      const madre = g.find(it => it.ev.t.trim().toLowerCase() === k) || g[0];
      const nombre = (/^(.+?)\s*\|\s*(.+)$/.exec(madre.ev.t) || [0, 0, madre.ev.t])[2];
      add(Object.assign({}, madre, { rango: 0.5, lugares: nLug, ev: Object.assign({}, madre.ev, { t: nombre, lugar: "", barrio: "" }) }));
    });
    return out;
  };
  /* Tarjeta de carrusel para Hoy (tarjeta #138). Un lugar de la guía usa su foto; un evento usa la foto del lugar donde se hace
     si ese lugar está en la guía, y si no, una portada con el ícono y la hora. */
  const hoyTile = it => {
    /* Fecha del calendario del mes (data/<ciudad>-extra.js, events): lleva a Info → Calendario. */
    if (it.cal) {
      const e = it.cal;
      return '<a class="tile" style="--c:#7c5cbf" href="#/info/calendario"><span class="media noph tile-media hoy-cal" style="--c:#7c5cbf">' + (window.ILUS ? window.ILUS.svg(window.ILUS.escenaEvento(e.icon)) : "") + '<i class="hoy-tag">' + esc(e.when) + "</i></span>" +
        '<span class="tile-body"><b>' + esc(e.name) + "</b><span>" + esc(e.desc) + "</span></span></a>";
    }
    if (it.p) {
      const p = it.p;
      let m = media(p, 500, "tile-media");
      if (it.tag) m = m.replace(/<span class="ph-sub"[^>]*>[^<]*<\/span>/, "").replace(/<\/span>$/, '<i class="hoy-tag">' + esc(it.tag) + "</i></span>");   // la etiqueta ocupa el lugar del tipo (#226)
      return '<button class="tile" style="--c:' + cats[p.cat].color + '" data-open="' + p.id + '">' + m +
        '<span class="tile-body"><b>' + esc(it.que || p.name) + "</b><span>" + (it.que ? '<i data-notr>' + esc(p.name) + "</i> · " + esc(p.barrio) : esc(p.sub) + " · " + esc(p.barrio)) + "</span></span></button>";
    }
    const d = it.dest, e = it.ev;
    const t = d ? d.t : e.t, href = d ? d.url : e.url, lugar = d ? d.lugar : e.lugar, barrio = d ? d.barrio : e.barrio;
    const lp = lugar && byId[slug(lugar)];
    const c = (cats[it.franja === "noche" ? "noche" : "ver"] || {}).color || "#5b6b7c";
    const tag = d ? "⭐ " + esc(it.tag || "Destacado") : it.lugares ? "🎉" : (e.serie ? "🖼️ " : "📅 ") + esc(it.hora);
    const cover = lp && lp.photo ? '<span class="media tile-media"><img src="' + esc(photo(lp.photo, 500)) + '" alt="" loading="lazy" decoding="async"><i class="hoy-tag">' + tag + "</i></span>"
      : '<span class="media noph tile-media" style="--c:' + c + '">' + (window.ILUS ? window.ILUS.svg(lp ? window.ILUS.escena(lp) : e && e.serie ? "museo" : "fiesta") : "") +
        '<i class="hoy-tag">' + tag + "</i></span>";   // sin foto: la escena del lugar o una de fiesta (#235)
    const sub = it.lugares ? "<span>En muchos lugares</span> <span>(" + it.lugares + ")</span>" : [lugar ? '<i data-notr>' + esc(lugar) + "</i>" : "", barrio ? esc(barrio) : ""].filter(Boolean).join(" · ");
    return '<a class="tile' + (d ? " hoy-dest" : "") + '" style="--c:' + c + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + cover +
      '<span class="tile-body"><b' + (d ? "" : " data-notr") + '>' + esc(t) + "</b><span>" + sub + ((d ? d.gratis : e.gratis) ? " · Gratis" : "") + "</span></span></a>";
  };
  /* Otras agendas para buscar planes: están en data/<ciudad>-local.js (agendas). Instagram no se puede leer automáticamente; lo que se vea ahí se suma a mano en data/<ciudad>-hoy.js. */
  const MAS_AGENDAS = LOC.agendas || [];
  /* Esta semana (tarjeta #172): de pasado mañana en adelante, lo fijo de la agenda, los lugares que abren algunos días
     y los destacados que empiezan ese día. Cada cosa aparece una vez, con el primer día en que pasa. */
  const semanaItems = skip => {
    const out = [], seen = Object.assign({}, skip), base = hoyBase();
    for (let off = 2; off <= 6; off++) {
      const d = new Date(base);
      d.setDate(d.getDate() + off);
      const tag = diaCorto(d), iso = isoD(d);
      (X.agenda || []).forEach(a => {
        const p = byId[a.lugar], k = p && p.id + "|" + a.que;
        if (!p || seen[k] || !agendaToca(a, d)) return;
        seen[k] = seen[p.id] = 1;
        out.push({ franja: a.franja, p, que: a.que, tag, orden: off });
      });
      places.forEach(p => {
        const o = X.only && X.only[p.id];
        if (!o || seen[p.id] || o.indexOf(d.getDay()) < 0) return;
        seen[p.id] = 1;
        out.push({ franja: p.cat === "noche" ? "noche" : "dia", p, tag, orden: off });
      });
      (X.destacados || []).forEach(x => {
        if (!x.url || x.desde !== iso || seen[x.url]) return;
        seen[x.url] = 1;
        out.push({ franja: x.franja || "noche", dest: x, tag, orden: off });
      });
    }
    return out;
  };
  /* Este mes (tarjeta #172): lo que pasa una vez por mes (primer domingo gratis, nocturnas), los destacados que siguen
     en lo que queda del mes y las fechas del calendario de la ciudad. */
  const mesItems = () => {
    /* Hasta fin de mes, y como mínimo las próximas tres semanas (a fin de mes ya se ve el primer domingo del que viene). */
    const base = hoyBase(), mes = base.getMonth(), out = [], seen = {};
    const tope = new Date(Math.max(new Date(base.getFullYear(), mes + 1, 0, 12).getTime(), base.getTime() + 21 * 864e5));
    const d0 = new Date(base);
    d0.setDate(d0.getDate() + 7);   // lo de esta semana ya está en su carrusel
    for (const d = new Date(d0); d <= tope; d.setDate(d.getDate() + 1)) {
      (X.agenda || []).forEach(a => {
        const p = byId[a.lugar], k = p && p.id + "|" + a.que;
        if (!a.n || !p || seen[k] || !agendaToca(a, d)) return;
        seen[k] = 1;
        out.push({ franja: a.franja, p, que: a.que, tag: diaCorto(d), orden: d.getTime() });
      });
    }
    const desde = isoD(d0), fin = isoD(tope);
    (X.destacados || []).forEach(x => {
      if (!x.url || x.desde < desde || x.desde > fin) return;   // lo que ya empezó está en Hoy, y lo de esta semana en su carrusel
      out.push({ franja: x.franja || "noche", dest: x, tag: "Desde el " + dm(x.desde), orden: new Date(x.desde + "T12:00").getTime() });
    });
    /* Fechas del calendario de este mes; las de un día fijo que ya pasó ("9 de noviembre") no se muestran. */
    const pasada = e => { const m = /^(\d{1,2}) de /.exec(e.when); return !!m && e.m.length === 1 && +m[1] < base.getDate(); };
    (X.events || []).filter(e => e.m.indexOf(mes + 1) > -1 && !pasada(e)).forEach(e => out.push({ cal: e, orden: 9e15 }));
    return out;
  };
  const hoyHtml = () => {
    const items = hoyItems(0);
    /* Mañana: lo de la agenda y los destacados primero; de la agenda oficial, los primeros. */
    const man = hoyItems(1).map(it => it.p ? Object.assign({ tag: it.franja === "noche" ? "De noche" : "De día" }, it) : it);
    /* Lo que ya está en Mañana no se repite en Esta semana. */
    const ya = {};
    man.forEach(it => { if (it.p) ya[it.p.id] = ya[it.p.id + "|" + it.que] = 1; if (it.dest) ya[it.dest.url] = 1; });
    const sem = semanaItems(ya), mes = mesItems();
    const grp = (title, arr, max) => {
      if (!arr.length) return "";
      arr.sort((a, b) => (a.rango === undefined ? 1 : a.rango) - (b.rango === undefined ? 1 : b.rango) || (a.orden || 0) - (b.orden || 0));
      /* En carrusel, una al lado de la otra con foto y nombre, como "No te lo podés perder" (tarjeta #138). */
      return '<h3 class="hoy-h">' + title + '</h3><div class="rail">' + arr.slice(0, max || 40).map(hoyTile).join("") + "</div>";
    };
    const todo = items.concat(man, sem, mes);
    return '<section class="section" id="hoy">' + head("Hoy en " + esc(city.name)) +
      (items.length ? grp("De día", items.filter(i => i.franja === "dia")) + grp("A la noche", items.filter(i => i.franja === "noche"))
        : '<p class="hint">' + (todo.length ? "Por hoy ya no queda nada cargado. Mirá lo que viene." : "Por ahora no hay nada cargado para hoy. Mirá estas agendas.") + "</p>") +
      grp("Para mañana", man, 16) + grp("Esta semana", sem) + grp("Este mes y lo que viene", mes) +
      (todo.some(i => i.ev || i.dest) ? '<p class="hint hoy-nota">' + (LOC.hoyNota || "⭐ Destacados de la semana. 📅 Agenda oficial de la Ciudad. 🖼️ Muestras y ciclos. Confirmá en su página antes de ir.") + "</p>" : "") +
      (MAS_AGENDAS.length ? '<details class="hoy-mas hoy-agendas"><summary>Buscar más planes</summary><div class="acts">' +
      MAS_AGENDAS.map(a => '<a class="act" href="' + a[2] + '" target="_blank" rel="noopener"><em aria-hidden="true">' + a[0] + "</em><span><b>" + a[1] + "</b></span></a>").join("") +
      "</div></details>" : "") + "</section>";
  };

  /* ── Vistas ── */
  const viewHome = () => {
    const t = cityNow(), dow = t.getDay(), month = t.getMonth() + 1;
    const now = nowPicks();
    const tops = places.filter(p => p.cat === "ver" && p.q === 3);
    const hay = places.length > 0;   // una ciudad recién sumada puede no tener lugares todavía: se esconde lo que quedaría vacío
    /* Atajos del inicio propios de la ciudad (data/<ciudad>-local.js, "atajos"): [texto, filtro]. */
    const atajos = LOC.atajos || [["Tango", { q: "tango" }], ["Boliches", { cat: "noche", sub: "Para bailar" }]];
    return '<section class="hero"><small>' + esc(city.country) + " · " + DOW[dow] + " " + t.getDate() + " de " + MONTHS[t.getMonth()] + "</small><h1>" + esc(city.name) + "</h1>" +
        /* Cambiar destino: abre el globo y vuela desde esta ciudad a la nueva (js/globo.js, tarjeta #167). */
        (window.GUIA_GLOBO ? '<button type="button" class="cambiar-destino" data-globo data-notr><span aria-hidden="true">✈️</span>' + esc(window.GUIA_GLOBO.t("Cambiar destino")) + "</button>" : "") +
        '<p class="wx" id="wx"' + (wxFresh() ? "" : " hidden") + ">" + weatherHtml() + "</p>" +
        (!hay ? "" :
        '<form class="search" id="home-search" role="search"><input type="search" name="q" placeholder="' + esc(LOC.buscarEj || "¿Qué buscás? Parrilla, tango, museo, Palermo…") + '" aria-label="Buscar en la guía" autocomplete="off"><button>Buscar</button></form>' +
        '<div class="quick">' +
          '<button data-near>📍 Cerca mío</button>' +
          '<button data-surprise>🎲 Sorprendeme</button>' +
          '<button data-go="' + attr({ today: true }) + '">Abre hoy</button>' +
          '<button data-go="' + attr({ prices: [0] }) + '">Gratis</button>' +
          '<button data-go="' + attr({ q: "lluvia" }) + '">Bajo techo</button>' +
          '<button data-go="' + attr({ q: "chicos" }) + '">Con chicos</button>' +
          atajos.map(a => '<button data-go="' + attr(a[1]) + '">' + esc(a[0]) + "</button>").join("") +
        "</div>") + "</section>" +
      (hay ? "" : '<section class="section"><div class="today"><b>Estamos cargando los lugares de esta ciudad.</b> Mientras tanto ya podés usar Info: cómo llegar desde el aeropuerto, moverte, pagar y pedir ayuda. <a class="link" href="#/info/llegada">Ir a Info</a></div></section>') +
      (avisos.length ? '<section class="section av-home">' + avisos.map(avisoHtml).join("") + '<a class="link" href="#/info/ayuda">Más sobre paros y cortes →</a></section>' : "") +
      /* "Armá tu viaje" es lo más útil de la guía: si todavía no armaste nada, va arriba de todo (pedido de Bautista, 12/11/2026). */
      (plan.length || !hay ? "" : '<section class="section armar-top"><a class="cta" href="#/armar"><span><b>✨ Armá tu viaje en 10 segundos</b><span>Decinos cuántos días venís y qué te gusta: te dejamos el recorrido listo, día por día.</span></span><i aria-hidden="true">→</i></a></section>') +

      (() => {   // hoy en tu viaje: lo agendado para hoy, o cuántos días faltan (tarjeta #37)
        const td = tripToday();
        if (td === null) return "";
        if (td < 1) return '<div class="today"><b>' + (1 - td === 1 ? "Falta 1 día" : "Faltan " + (1 - td) + " días") + ' para tu viaje.</b> <a class="link" href="#/info/practica">Repasá la lista para no olvidarte de nada</a></div>';
        const mineToday = plan.filter(x => x.day === td).map(x => byId[x.id]);
        if (!mineToday.length) return "";
        return '<section class="section" style="margin-top:18px">' + head("Hoy en tu viaje · Día " + td, '<a class="link" href="#/viaje">Ver todo</a>') + '<div class="rail">' + mineToday.map(tile).join("") + "</div></section>";
      })() +
      hoyHtml() +

      (now.items.length ? '<section class="section">' + head(now.title, '<button class="link" data-near>📍 Más cerca</button>') + (now.sub ? '<p class="hint">' + now.sub + "</p>" : "") + '<div class="rail">' + now.items.map(tile).join("") + "</div></section>" : "") +

      '<section class="section">' + head("¿Qué estás buscando?") + '<div class="cats">' +
        city.categories.map(c => '<button class="cat" style="--c:' + c.color + '" data-go="' + attr({ cat: c.id }) + '"><span class="ico" aria-hidden="true">' + c.icon + "</span><span><b>" + esc(c.name) + "</b><span>" + esc(c.desc) + "</span></span></button>").join("") +
        (hasMap ? '<button class="cat" style="--c:#0c8599" data-go="' + attr({ mode: "mapa" }) + '"><span class="ico" aria-hidden="true">🗺️</span><span><b>Mapa</b><span>Todo sobre el plano</span></span></button>' : "") +
        linkCard("#/barrios", "#5b6b7c", "🏘️", "Barrios", "Qué tiene cada zona") +
        linkCard("#/escapadas", "#2b8a3e", "🚗", "Escapadas cerca tuyo", "Hasta 300 km, por distancia") +   // tarjeta #464
      "</div></section>" +

      (!hay ? "" : '<section class="section">' + (plan.length ? '<a class="cta" href="#/armar"><span><b>✨ Armá tu viaje en 10 segundos</b><span>Decinos cuántos días venís y qué te gusta: te dejamos el recorrido listo, día por día.</span></span><i aria-hidden="true">→</i></a>' : "") +
      '<a class="cta pass" href="#/pasaporte"><span><b>🛂 ' + esc(LOC.pasaporte || "Pasaporte") + '</b><span>' + (earnedStamps().length ? "Tenés " + earnedStamps().length + " de " + (X.stamps || []).length + " sellos. ¡Seguí sumando!" : esc(LOC.pasaporteSub || "Marcá los lugares que conocés y ganá sellos: parrillero, tanguero, explorador de barrios…")) + '</span></span><i aria-hidden="true">→</i></a></section>') +

      (!tops.length ? "" : '<section class="section">' + head("No te lo podés perder", '<button class="link" data-go="' + attr({ cat: "ver" }) + '">Ver todo</button>') + '<div class="rail">' + tops.map(tile).join("") + "</div></section>") +

      (X.collections && hay ?'<section class="section">' + head("Colecciones para inspirarte") + '<div class="rail">' + X.collections.map(c => {
        const saved = f; resetFilters(c.filter); const n = filtered().length; f = saved;
        const cover = byId[c.cover];
        return !n ? "" : '<button class="tile coll" style="--c:#5b6b7c" data-go="' + attr(c.filter) + '"><span class="media tile-media"><i aria-hidden="true">' + c.icon + "</i>" +
          (cover && cover.photo ? '<img src="' + esc(photo(cover.photo, 500)) + '" alt="" loading="lazy" decoding="async">' : "") +
          '</span><span class="tile-body"><b>' + c.icon + " " + esc(c.name) + "</b><span>" + n + " lugares</span></span></button>";
      }).join("") + "</div></section>" : "") +

      (!(city.itineraries || []).length ? "" : '<section class="section">' + head("Itinerarios listos") + '<div class="rail">' +
        city.itineraries.map(i => '<a class="itin" href="#/itinerario/' + i.id + '"><em aria-hidden="true">' + i.icon + "</em><b>" + esc(i.name) + "</b><span>" + esc(i.desc) + "</span></a>").join("") +
      "</div></section>") +


      /* Planear otro viaje: pantallas que miran todas las ciudades (js/viajes.js). Viajes de varias ciudades: tarjeta #458. */
      '<section class="section">' + head("Planeá tu próximo viaje") + '<div class="cats">' +
        linkCard("#/rutas", "#2f6f8f", "🗺️", "Viajes de varias ciudades", "Rutas armadas, días y traslados") +
        /* ¿Cuándo conviene ir? y ¿Adónde ir en cada mes? (tarjeta #459) */
        linkCard("#/cuando", "#c2410c", "☀️", "¿Cuándo conviene ir?", "Clima, temporada y fiestas, mes por mes") +
        linkCard("#/mes", "#0f766e", "🧭", "¿Adónde ir en cada mes?", "Las ciudades con mejor clima ese mes") +
      "</div></section>" +

      '<section class="section">' + head("¿Cuánto es en mi moneda?") + convHtml() + "</section>" +

      '<section class="section">' + head("Antes de salir") + '<div class="cats">' +
        linkCard("#/info/llegada", "#2f5d4f", "🛬", "Recién llegado", "Tus primeras horas, paso a paso") +
        linkCard("#/info/ayuda", "#e03131", "🆘", "Dónde pedir ayuda", "Policía, consulados, hospitales") +
        linkCard("#/info/moverse", "#1c7ed6", "🚇", "Cómo moverte", LOC.moverseSub || "Transporte y aeropuertos") +
        (LOC.apps ? linkCard("#/info/apps", "#7048e8", "📱", "Apps útiles", "Viajes, comida, pagos") : "") +
        linkCard("#/info/seguridad", "#e8590c", "⚠️", "Qué evitar", "Estafas y cuidados") +
        linkCard("#/info/practica", "#0c8599", "💵", "Info práctica", "Dinero, horarios, checklist") +
        linkCard("#/info/vuelo", "#5f3dc4", "✈️", "Hacé tu check-in", "Elegí tu aerolínea y listo") +
        linkCard("#/viaje", "#d6336c", "♥", "Mi viaje", "Tus lugares, día por día") +
      "</div></section>" +

      '<section class="section">' + head("Teléfonos de emergencia") + sosHtml() + "</section>";
  };

  const catChips = onMapPage => (onMapPage ? '<span class="chips-label">Lugares</span><button class="chip sm' + (f.cat === "ninguno" ? " on" : "") + '" data-cat="ninguno">Ocultar</button>' : "") +
    '<button class="chip' + (onMapPage ? " sm" : "") + (f.cat === "todos" ? " on" : "") + '" data-cat="todos">Todo</button>' +
    city.categories.map(c => '<button class="chip' + (onMapPage ? " sm" : "") + (f.cat === c.id ? " on" : "") + '" data-cat="' + c.id + '">' + c.icon + " " + esc(c.name) + "</button>").join("");
  const subChips = () => {
    if (f.cat === "todos") return "";
    const subs = [];
    places.forEach(p => { if (p.cat === f.cat && subs.indexOf(p.sub) === -1) subs.push(p.sub); });
    return '<div class="chips">' + subs.map(s => '<button class="chip sm' + (f.sub === s ? " on" : "") + '" data-sub="' + esc(s) + '">' + esc(s) + "</button>").join("") + "</div>";
  };
  const toolChips = () => {
    /* Solo los barrios más visitados (data/caba-mas.js, tarjeta #56). Si no hay lista, van todos menos "Fuera de CABA". */
    const visitados = city.filterBarrios;
    const barrios = [];
    places.forEach(p => { if (p.inCity && p.barrio !== "Varios" && (!visitados || visitados.indexOf(p.barrio) > -1) && barrios.indexOf(p.barrio) === -1) barrios.push(p.barrio); });
    if (f.barrio && barrios.indexOf(f.barrio) === -1) barrios.push(f.barrio);   // si llegó filtrado desde otra pantalla, no se pierde
    barrios.sort((a, b) => a.localeCompare(b, "es"));
    const sorts = [["rec", "Recomendados primero"], ["cerca", "Más cerca mío"], ["barato", "Más económicos"], ["caro", "Más exclusivos"], ["az", "A–Z"]];
    return '<select class="chip sel" id="f-sort" aria-label="Ordenar">' + sorts.map(o => '<option value="' + o[0] + '"' + (f.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select>" +
      '<select class="chip sel' + (f.barrio ? " on" : "") + '" id="f-barrio" aria-label="Barrio"><option value="">Todos los barrios</option>' + barrios.map(b => "<option" + (f.barrio === b ? " selected" : "") + ">" + esc(b) + "</option>").join("") + "</select>" +
      [0, 1, 2, 3, 4].map(n => '<button class="chip sm' + (f.prices.indexOf(n) > -1 ? " on" : "") + '" data-price="' + n + '" aria-pressed="' + (f.prices.indexOf(n) > -1) + '" title="' + PRICE_WORD[n] + '">' + (n ? "$$$$".slice(0, n) : "Gratis") + "</button>").join("") +
      '<button class="chip sm' + (f.today ? " on" : "") + '" data-today aria-pressed="' + f.today + '">Abre hoy</button>' +
      (f.cat === "todos" || f.cat === "comer" ? DIETS.map(d => '<button class="chip sm' + (f.diets.indexOf(d[0]) > -1 ? " on" : "") + '" data-diet="' + d[0] + '" aria-pressed="' + (f.diets.indexOf(d[0]) > -1) + '">' + d[1] + "</button>").join("") : "");
  };
  /* Lista y Mapa comparten los mismos filtros: el selector solo cambia de vista. */
  const seg = on => '<div class="mode" role="group" aria-label="Vista"><a href="#/explorar" class="' + (on === "lista" ? "on" : "") + '">☰ Lista</a><a href="#/mapa" class="' + (on === "mapa" ? "on" : "") + '">🗺️ Mapa</a></div>';
  const zoneChips = () => !Z ? "" : '<span class="chips-label">Zonas</span>' +
    Z.layers.map(l => '<button class="chip sm' + (zoneId === l.id ? " on" : "") + '" data-zone="' + l.id + '" aria-pressed="' + (zoneId === l.id) + '">' + l.icon + " " + esc(l.name) + "</button>").join("") +
    '<button class="chip sm' + (showHelp ? " on" : "") + '" data-help aria-pressed="' + showHelp + '">🆘 Puntos de ayuda</button>';
  const legendHtml = () => {
    if (!Z) return "";
    const l = Z.layers.find(x => x.id === zoneId);
    if (!l) return "";
    const keys = Object.keys(l.legend);
    keys.reverse();
    return "<b>" + l.icon + " " + esc(l.name) + "</b>" + keys.map(k => '<span><i style="background:' + l.legend[k][0] + '"></i>' + esc(l.legend[k][1].split(":")[0]) + "</span>").join("");
  };
  const zoneNoteHtml = () => {
    if (!Z) return "";
    const l = Z.layers.find(x => x.id === zoneId);
    return (l ? '<p class="hint map-note">Tocá un barrio para ver el detalle.' + (l.note ? " " + esc(l.note) : "") + "</p>" : "") +
      (showHelp ? '<p class="hint map-note">Puntos de ayuda: ' + Object.keys(Z.helpTypes).map(k => Z.helpTypes[k].icon + " " + esc(Z.helpTypes[k].name.toLowerCase())).join(" · ") + ". Tocá uno para ver la dirección y cómo llegar.</p>" : "");
  };
  const viewMap = () => '<div class="filters"><div class="filters-top"><h1 class="page-title" style="margin:0;flex:1">Mapa</h1>' + seg("mapa") + "</div>" +
    '<div class="chips" id="m-zones">' + zoneChips() + "</div>" +
    '<div class="chips" id="f-cats">' + catChips(true) + "</div></div>" +
    '<div id="results"></div>';
  const viewExplore = () => {
    const toggle = hasMap ? seg("lista") : "";
    return '<div class="filters">' +
        '<div class="filters-top"><label class="field"><span aria-hidden="true">🔎</span><input type="search" id="q" value="' + esc(f.q) + '" placeholder="Buscar por nombre, barrio o tema" aria-label="Buscar" autocomplete="off"></label>' + toggle + "</div>" +
        '<div class="chips" id="f-cats">' + catChips() + "</div>" +
      "</div>" +
      '<div id="f-subs">' + subChips() + "</div>" +
      '<div class="chips tools" id="f-tools">' + toolChips() + "</div>" +
      '<p class="legend">$ económico · $$ precio medio · $$$ caro · $$$$ alta gama</p>' +
      '<div id="results"></div>';
  };
  const countLine = (n, extra) => '<p class="count" id="count" aria-live="polite"><span>' +
    (f.planDay !== null ? "Mi viaje · " + (f.planDay ? "Día " + f.planDay : "Sin día") + " · " : "") + n + (n === 1 ? " lugar" : " lugares") + (extra || "") + "</span>" +
    (activeFilters() ? ' <button class="link" data-clear>Borrar filtros</button>' : "") + "</p>";

  const viewBarrios = () => '<h1 class="page-title">Barrios</h1><p class="page-sub">Qué tiene cada zona y dónde conviene alojarse.</p><div class="barrios">' +
    city.barrios.map(b => {
      const n = places.filter(p => p.barrio === b.name).length;
      const ph = X.photos && X.photos["b:" + b.name];
      return '<div class="barrio">' + (ph ? '<span class="media barrio-media"><img src="' + esc(photo(ph, 500)) + '" alt="" loading="lazy" decoding="async"></span>' : "") +
        '<div class="barrio-body"><b>' + esc(b.name) + "</b><i>" + esc(b.vibe) + "</i><p>" + esc(b.desc) + '</p><p class="stay">🛏️ ' + esc(b.stay) + "</p>" +
        (n ? '<p class="barrio-links"><button class="link" data-go="' + attr({ barrio: b.name }) + '">Ver ' + n + " lugares →</button>" +
          (hasMap ? '<button class="link" data-go="' + attr({ barrio: b.name, mode: "mapa" }) + '">En el mapa</button>' : "") + "</p>" : "") + "</div></div>";
    }).join("") + "</div>";

  const checklistHtml = () => !X.checklist ? "" : '<div class="checklist">' + X.checklist.map((g, gi) => '<div class="check-group"><b>' + esc(g.title) + "</b>" +
    g.items.map((it, i) => { const k = gi + "-" + i; return '<label><input type="checkbox" data-check="' + k + '"' + (prefs.checks[k] ? " checked" : "") + "><span>" + esc(it) + "</span></label>"; }).join("") + "</div>").join("") + "</div>";
  const helpDir = h => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(h.name.split(" · ")[0] + ", " + h.address + (h.far ? "" : ", " + MAPA)) + "&travelmode=transit";
  const helpHtml = () => {
    if (!Z) return "";
    const near = '<div class="nearby">' + Z.nearby.map(n => '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(n[2]) + '" target="_blank" rel="noopener"><em aria-hidden="true">' + n[0] + "</em>" + esc(n[1]) + "</a>").join("") + "</div>";
    const channels = '<div class="events">' + Z.channels.map(c => '<a class="event" href="' + esc(c.href) + '" target="_blank" rel="noopener"><em aria-hidden="true">' + c.icon + "</em><span><b>" + esc(c.name) + " ↗</b><span>" + esc(c.desc) + "</span></span></a>").join("") + "</div>";
    const groups = Object.keys(Z.helpTypes).map(k => {
      const t = Z.helpTypes[k];
      return '<div class="near"><b>' + t.icon + " " + esc(t.name) + "</b>" + Z.help.filter(h => h.type === k).map(h =>
        '<button class="near-row" data-helpfocus="' + h.id + '"><span aria-hidden="true">' + t.icon + "</span><span><b>" + esc(h.name) + "</b><span>" + esc(h.address) + " · " + esc(h.note) + "</span></span><i>Ver ›</i></button>").join("") + "</div>";
    }).join("");
    /* Paros, marchas y cortes (tarjeta #120): los avisos cargados y, siempre, dónde fijarse antes de salir (LOC.avisosLinks). */
    const fuentesAv = (LOC.avisosLinks || []).map(c => '<a class="event" href="' + esc(c[3]) + '" target="_blank" rel="noopener"><em aria-hidden="true">' + c[0] + "</em><span><b>" + esc(c[1]) + " ↗</b><span>" + esc(c[2]) + "</span></span></a>").join("");
    const paros = avisos.length || fuentesAv ? '<section class="section" style="margin-top:0" id="paros">' + head("Paros, marchas y cortes") +
      avisos.map(avisoHtml).join("") +
      (fuentesAv ? '<p class="hint">' + (avisos.length ? "Puede haber más: antes de salir, fijate acá." : "Hoy no tenemos avisos cargados. Antes de salir, fijate acá si hay algo.") + '</p><div class="events">' + fuentesAv + "</div>" : "") + "</section>" : "";
    return paros + '<section class="section"' + (paros ? "" : ' style="margin-top:0"') + ">" + head("Teléfonos de emergencia") + sosHtml() + "</section>" +
      '<section class="section">' + head("Buscar cerca mío") + '<p class="hint">Abre Google Maps con lo más cercano a donde estás.</p>' + near + "</section>" +
      '<section class="section">' + head("Ayuda a distancia") + channels + "</section>" +
      '<section class="section">' + head("Dónde pedir ayuda en persona", hasMap ? '<button class="link" data-go="' + attr({ cat: "ninguno", help: true, mode: "mapa" }) + '">Ver en el mapa</button>' : "") + '<div class="help-groups">' + groups + "</div></section>";
  };
  /* Check-in del vuelo (tarjetas #73 y #75). La guía no puede hacer el check-in: cada aerolínea lo hace solo en su web o app.
     Un botón grande abre un buscador de aerolíneas; al elegir una, se abre directo la pantalla de check-in de esa aerolínea
     (donde se pone el código de reserva y el apellido). Cada dirección se abrió y se revisó el 12/11/2026.
     Si la aerolínea no está en la lista, se busca su check-in en Google. */
  const AEROLINEAS = LOC.aerolineas || [];   // en data/<ciudad>-local.js
  const sinTilde = s => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const ciLista = q => {
    const n = sinTilde(q.trim());
    const hay = AEROLINEAS.filter(a => !n || sinTilde(a[0]).indexOf(n) > -1);
    return hay.map(a => '<a class="ci-item" data-notr href="' + a[1] + '" target="_blank" rel="noopener"><span>✈️ ' + esc(a[0]) + "</span><b>Check-in →</b></a>").join("") +
      (n ? '<a class="ci-item ci-otra" href="https://www.google.com/search?q=' + encodeURIComponent(q.trim() + " web check-in") + '" target="_blank" rel="noopener"><span>🔎 Buscar en internet: </span><b data-notr>' + esc(q.trim()) + "</b></a>" : "");
  };
  const vueloHtml = () =>
    '<button class="ci-big" id="ci-abrir" type="button" aria-expanded="false" aria-controls="ci-panel">✈️ Hacé tu check-in</button>' +
    '<div class="ci-panel" id="ci-panel" hidden><label for="ci-q">Elegí o buscá tu aerolínea</label>' +
    '<input id="ci-q" type="search" placeholder="' + esc(LOC.aerolineasEj || "Ej.: Aerolíneas, LATAM, Iberia…") + '" autocomplete="off">' +
    '<div class="ci-list" id="ci-list">' + ciLista("") + "</div>" +
    '<p class="hint">Se abre la pantalla de check-in de tu aerolínea. Tené a mano el código de reserva y tu apellido.</p></div>' +
    '<div class="blocks" style="margin-top:20px">' + blockHtml({ icon: "🧳", title: "Consejos para el vuelo", items: [
      { t: "Cuándo hacerlo", d: "Suele abrir uno o dos días antes del vuelo. Hacelo apenas abra: elegís mejor asiento." },
      { t: "Tarjeta de embarque", d: "Guardala en el celular o sacale una captura, por si no tenés internet en el aeropuerto." },
      LOC.vueloAeropuertos ? { t: "Aeropuertos", d: LOC.vueloAeropuertos } : null
    ].filter(Boolean) }, true) + "</div>";

  /* Recién llegado (tarjetas #77 y #79): las primeras horas en la ciudad, paso a paso.
     Cada paso se abre y se cierra, se puede marcar como hecho (queda guardado en el celular) y trae botones que resuelven
     esa necesidad: cómo llegar desde el aeropuerto a tu alojamiento, comprar chip, cajeros cerca, dónde cargar la SUBE, llamar a emergencias.
     Las direcciones de las webs están en data/<ciudad>-local.js. */
  const LLEG_KEY = porCiudad("guia.llegada");
  const llegEstado = () => store.get(LLEG_KEY, { hecho: [], aloja: "" });
  const gmDir = (from, to, mode) => "https://www.google.com/maps/dir/?api=1" + (from ? "&origin=" + encodeURIComponent(from) : "") + "&destination=" + encodeURIComponent(to) + "&travelmode=" + (mode || "driving");
  const gmBuscar = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const act = (icon, label, href, sub) => {
    const ext = /^https?:/.test(href);
    return '<a class="act" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + '><em aria-hidden="true">' + icon + "</em><span><b>" + label + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + "</span></a>";
  };
  const tips = arr => '<ul class="lleg-tips">' + arr.map(t => "<li>" + t + "</li>").join("") + "</ul>";
  const llegPasos = st => {
    const destino = st.aloja ? st.aloja + ", " + MAPA : (LOC.centro ? LOC.centro.q : MAPA);
    const aDonde = st.aloja ? "Hasta tu alojamiento" : (LOC.centro ? LOC.centro.label : "");
    const uber = "https://m.uber.com/ul/?action=setPickup&pickup=my_location" + (st.aloja ? "&dropoff[formatted_address]=" + encodeURIComponent(destino) : "");
    const alojaForm = '<label class="lleg-aloja"><span>¿Dónde te alojás?</span><input id="lleg-aloja" type="text" autocomplete="street-address" placeholder="Dirección o nombre del hotel" value="' + esc(st.aloja) + '"></label>';
    const acts = arr => (arr || []).map(a => act(a[0], a[1], a[2], a[3])).join("");
    const T = LOC.transporte || {};
    const uno = (city.itineraries || []).find(i => i.id === "1-dia");
    return [
      { id: "aeropuerto", icon: "🛬", t: "Salí del aeropuerto", s: "Llegá a tu alojamiento sin vueltas",
        body: alojaForm +
          '<div class="acts">' +
          (LOC.aeropuertos || []).map(a => act("🗺️", a.label, gmDir(a.q, destino), aDonde)).join("") +
          (LOC.uber ? act("🚗", "Pedir un Uber", uber, st.aloja ? "Con tu alojamiento ya cargado" : "") : "") +
          acts(LOC.traslados) +
          "</div>" + tips(LOC.aeropuertoTips || []) },
      { id: "internet", icon: "📶", t: "Conseguí internet", s: "Chip prepago o eSIM",
        body: '<div class="acts">' + acts(LOC.chips) +
          (LOC.chipsBuscar ? act("📍", "Tiendas cerca", gmBuscar(LOC.chipsBuscar), "En el mapa") : "") +
          "</div>" + tips(LOC.internetTips || []) },
      { id: "plata", icon: "💳", t: "Resolvé la plata", s: "Cambio, cajeros y cómo pagar",
        body: convHtml() +
          '<div class="acts">' +
          act("🏧", "Cajeros cerca", gmBuscar("cajero automático"), "En el mapa") +
          act("💱", "Casas de cambio", gmBuscar("casa de cambio"), "Oficiales, en el mapa") +
          act("💵", "Más sobre pagos", "#/info/practica", "Tarjetas, propina y cubierto") +
          "</div>" + tips(LOC.plataTips || []) },
      { id: "sube", icon: "🚇", t: T.t || "Prepará el transporte", s: T.s || "",
        body: '<div class="acts">' + acts(T.acts) + "</div>" +
          '<form class="route" id="route-form"><label for="route-to">¿A dónde querés ir?</label><div class="search"><input id="route-to" name="to" required placeholder="' + esc(LOC.rutaEj || "Ej.: Teatro Colón, Caminito…") + '" autocomplete="off"><button>Cómo llegar</button></div></form>' +
          tips(T.tips || []) },
      { id: "ayuda", icon: "🆘", t: "Guardá los teléfonos útiles", s: "Tocá un número para llamar",
        body: sosHtml() +
          '<div class="acts">' +
          (st.aloja ? act("🏠", "Volver a mi alojamiento", gmDir("", destino, "transit"), st.aloja) : "") +
          act("🏥", "Farmacias cerca", gmBuscar("farmacia"), "En el mapa") +
          act("🛟", "Más ayuda", "#/info/ayuda", "Turismo, hospitales, consulados") +
          "</div>" +
          tips(["Sacale una captura a esta pantalla por si te quedás sin batería o sin internet."]) },
      { id: "dia", icon: "🧭", t: "Armá tu primer día", s: "Ideas para arrancar",
        body: '<div class="acts">' +
          (places.length ? act("✨", "Armar mi viaje", "#/armar", "Elegí qué te gusta") : "") +
          (uno ? act("⚡", uno.name, "#/itinerario/1-dia", "Lo imperdible") : "") +
          act("📅", "Qué hay hoy", "#/", "Eventos y ferias del día") +
          act("🗺️", "Ver el mapa", "#/mapa", "Lugares cerca tuyo") +
          "</div>" }
    ];
  };
  const llegadaHtml = () => {
    const st = llegEstado(), pasos = llegPasos(st);
    const n = pasos.filter(p => st.hecho.indexOf(p.id) > -1).length;
    const abierto = (pasos.find(p => st.hecho.indexOf(p.id) < 0) || {}).id;
    return '<div class="lleg-head"><div><b>Tus primeras horas en ' + esc(city.name) + '</b><span>Abrí cada paso y marcalo cuando lo tengas listo.</span></div>' +
      '<div class="lleg-prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + pasos.length + '" aria-valuenow="' + n + '"><i style="width:' + Math.round(n / pasos.length * 100) + '%"></i></div>' +
      '<small class="lleg-cuenta">' + (n === pasos.length ? "¡Todo listo! Disfrutá " + esc(city.name) + "." : "<span>Pasos listos</span> <b>" + n + "/" + pasos.length + "</b>") + "</small></div>" +
      '<div class="lleg">' + pasos.map((p, i) => {
        const ok = st.hecho.indexOf(p.id) > -1;
        return '<details class="lleg-paso' + (ok ? " ok" : "") + '" name="lleg"' + (p.id === abierto ? " open" : "") + ">" +
          '<summary><span class="lleg-ico" aria-hidden="true">' + (ok ? "✓" : p.icon) + "</span><span class=\"lleg-tit\"><b>" + p.t + "</b><small>" + p.s + "</small></span><i aria-hidden=\"true\">⌄</i></summary>" +
          '<div class="lleg-body">' + p.body +
          '<button type="button" class="lleg-done" data-lleg-done="' + p.id + '">' + (ok ? "↺ Marcar como pendiente" : "✓ Listo, siguiente paso") + "</button></div></details>";
      }).join("") + "</div>";
  };

  /* Frases para decir (tarjeta #77). La frase queda en castellano (data-notr) y abajo se explica para qué sirve, en el idioma elegido. */
  const FRASES = LOC.frases || [];   // en data/<ciudad>-local.js
  const frasesHtml = () => '<div class="phrases">' + FRASES.map(f => '<div class="phrase"><b data-notr lang="' + (LOC.idioma || "es") + '">' + esc(f[0]) + "</b><span>" + esc(f[1]) + "</span></div>").join("") + "</div>";

  /* Apps útiles (tarjeta #137): cada app con un botón a su tienda. En el celular se muestra solo la tienda de ese celular
     (si la app ya está instalada, la tienda ofrece "Abrir"); en la compu, las dos. Las apps están en data/<ciudad>-local.js. */
  const PLAT = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "ios" : /Android/.test(navigator.userAgent) ? "android" : "";
  const appBtn = (href, txt, primary) => '<a class="btn' + (primary ? " primary" : "") + '" href="' + href + '" target="_blank" rel="noopener">' + txt + "</a>";
  const appsHtml = () => '<p class="hint" style="margin-top:0">Tocá el botón para bajar la app. Si ya la tenés, la tienda te muestra «Abrir».</p>' +
    (LOC.apps || []).map(g => '<section class="section">' + head(g[0] + " " + g[1]) + '<div class="apps">' + g[2].map(a => {
      const ios = "https://apps.apple.com/app/id" + a[2], and = "https://play.google.com/store/apps/details?id=" + a[3];
      return '<div class="app-row"><span class="app-ico" aria-hidden="true">' + esc(a[0].charAt(0)) + '</span><span class="app-txt"><b' + (a[0] === "Google Traductor" ? "" : " data-notr") + '>' + esc(a[0]) + "</b><span>" + esc(a[1]) + '</span></span><span class="app-btns">' +
        (PLAT === "ios" ? appBtn(ios, "Abrir o descargar", true) : PLAT === "android" ? appBtn(and, "Abrir o descargar", true) : appBtn(ios, "App Store") + appBtn(and, "▶ Google Play")) + "</span></div>";
    }).join("") + "</div></section>").join("");
  const INFO_TABS = [["llegada", "🛬 Recién llegado"], ["moverse", "🚇 Moverse"], ["apps", "📱 Apps útiles"], ["seguridad", "⚠️ Seguridad"], ["ayuda", "🆘 Ayuda"], ["practica", "💵 Práctica"], ["calendario", "📅 Calendario"], ["vuelo", "✈️ Tu vuelo"]];
  const viewInfo = tab => {
    if (!INFO_TABS.some(t => t[0] === tab)) tab = "moverse";
    const month = cityNow().getMonth() + 1;
    let body;
    if (tab === "apps") {
      body = appsHtml();
    } else if (tab === "moverse") {
      const subte = city.subte || [];
      /* Si algún nombre de línea es largo ("Línea 1", "Bakerloo"), el nombre va en una etiqueta arriba del recorrido y no en el círculo (tarjeta #285). */
      const largos = subte.some(l => String(l.line).length > 3);
      const lines = '<div class="lines' + (largos ? " largos" : "") + '">' + subte.map(l => '<div class="line"><span class="line-dot" style="--c:' + l.color + '">' + l.line + "</span><span><b>" + esc(l.route) + "</b><span>" + esc(l.useful) + "</span></span></div>").join("") + "</div>";
      /* Las líneas van en el bloque que se llama como el metro de la ciudad; si ninguno se llama así, en el primero con 🚇 (tarjeta #285). */
      const bloqueLineas = city.transport.find(b => b.title === METRO) || city.transport.find(b => b.icon === "🚇");
      body = '<form class="route" id="route-form"><label for="route-to">¿A dónde querés ir?</label><div class="search"><input id="route-to" name="to" required placeholder="' + esc(LOC.rutaEj2 || LOC.rutaEj || "Ej.: Teatro Colón, Caminito, Aeroparque…") + '" autocomplete="off"><button>Cómo llegar</button></div><p class="hint">Abre Google Maps con el recorrido en transporte público desde donde estás.</p></form>' +
        /* Las líneas (city.subte) se dibujan dentro del bloque de transporte que lleva el nombre del metro de la ciudad (LOC.metro; en Buenos Aires, "Subte"). */
        '<div class="blocks">' + city.transport.map((b, i) => blockHtml({ icon: b.icon, title: b.title, items: b.items, extra: b === bloqueLineas ? lines : "" }, i < 2)).join("") + "</div>" +
        /* Alquiler de auto (tarjeta #185): un botón por agencia que abre su web oficial, y consejos de la ciudad. Datos en data/<ciudad>-local.js (LOC.autos). */
        (LOC.autos ? '<section class="section autos">' + head("🚙 Alquiler de auto") + '<p class="hint">' + esc(LOC.autos.intro || "") + "</p>" +
          '<div class="acts">' + LOC.autos.acts.map(a => act(a[0], a[1], a[2], a[3])).join("") + "</div>" + tips(LOC.autos.tips || []) + "</section>" : "");
    } else if (tab === "llegada") {
      body = llegadaHtml();
    } else if (tab === "vuelo") {
      body = vueloHtml();
    } else if (tab === "ayuda") {
      body = helpHtml();
    } else if (tab === "practica") {
      body = '<section class="section" style="margin-top:0">' + head("¿Cuánto es en mi moneda?") + convHtml() + "</section>" +
        '<section class="section">' + head("Frases para defenderte") + (VISTAS.cursoCta ? VISTAS.cursoCta() : "") + frasesHtml() + "</section>" +
        '<section class="section">' + head("Lista para no olvidarte de nada") + checklistHtml() + "</section>" +
        '<div class="blocks" style="margin-top:24px">' + city.practical.concat(X.practicalMore || []).map((b, i) => blockHtml(b, i === 0)).join("") + "</div>";
    } else if (tab === "calendario") {
      /* El clima mes por mes de la ciudad (tarjeta #459). */
      body = '<p><a class="link" href="#/cuando">☀️ ¿Cuándo conviene ir? Clima y temporada mes por mes →</a></p>' +
        '<p class="hint">Fechas habituales: confirmá cada año antes de planificar.</p><div class="events">' + (X.events || []).map(e =>
        '<div class="event' + (e.m.indexOf(month) > -1 ? " now" : "") + '"><em aria-hidden="true">' + e.icon + "</em><span><small>" + esc(e.when) + (e.m.indexOf(month) > -1 ? " · este mes" : "") + "</small><b>" + esc(e.name) + "</b><span>" + esc(e.desc) + "</span></span></div>").join("") + "</div>";
    } else {
      body =
        '<div class="blocks" style="margin-top:14px">' + city.safety.map((b, i) => blockHtml(b, i < 2)).join("") + "</div>" +
        '<section class="section">' + head("Teléfonos de emergencia", '<a class="link" href="#/info/ayuda">Más ayuda</a>') + sosHtml() + "</section>";
    }
    return '<h1 class="page-title">Info útil</h1><p class="page-sub">Cómo moverte, qué evitar, dónde pedir ayuda y todo lo práctico.</p>' +
      '<div class="chips tabs">' + INFO_TABS.map(t => '<a class="chip' + (tab === t[0] ? " on" : "") + '" href="#/info/' + t[0] + '">' + t[1] + "</a>").join("") + "</div>" + body;
  };

  const viewItinerary = id => {
    const it = city.itineraries.find(i => i.id === id);
    if (!it) return viewHome();
    const ids = it.steps.map(s => slug(s.ref)).filter(x => byId[x]);
    return '<p><a class="link" href="#/">← Inicio</a></p><h1 class="page-title">' + it.icon + " " + esc(it.name) + '</h1><p class="page-sub">' + esc(it.desc) + " Tocá cada parada para ver el detalle.</p>" +
      '<p class="plan-actions"><button class="btn primary" data-additin="' + esc(it.id) + '">♥ Guardar todo en Mi viaje</button>' +
      (window.AUDIOGUIA ? '<button class="btn" data-audio-it="' + esc(it.id) + '">🔊 Escuchar</button>' : "") + '</p><ol class="steps">' +  // audioguía: js/audioguia.js (tarjeta #466)
      it.steps.map(s => {
        const p = byId[slug(s.ref)];
        const inner = "<small>" + esc(s.when) + "</small><b>" + esc(p ? p.name : s.ref) + "</b><span>" + esc(s.note || (p ? p.sub + " · " + p.barrio : "")) + "</span>";
        return '<li class="step"><span class="step-rail"></span>' + (p ? '<button class="step-card" data-open="' + p.id + '">' + inner + "</button>" : '<div class="step-card">' + inner + "</div>") + "</li>";
      }).join("") + "</ol>" + (ids.length ? "" : "");
  };

  /* ── Mi viaje ── */
  const routeUrl = items => {
    /* Se manda nombre y dirección, no coordenadas: con coordenadas Google pone el nombre del lugar más cercano que conoce
       y aparecían paradas que no eran (por ejemplo, una obra social en vez del lugar elegido). */
    const pt = p => encodeURIComponent(p.mapq || [p.name, p.address, p.inCity ? MAPA : ""].filter(Boolean).join(", "));
    if (items.length === 1) return "https://www.google.com/maps/dir/?api=1&destination=" + pt(items[0]);
    const mid = items.slice(1, -1).slice(0, 9).map(pt).join("%7C");
    return "https://www.google.com/maps/dir/?api=1&origin=" + pt(items[0]) + "&destination=" + pt(items[items.length - 1]) + (mid ? "&waypoints=" + mid : "");
  };
  const planRow = (p, i, days, dow, n) => {
    const item = planOf(p.id), s = dow == null ? null : dayStatus(p, dow);
    return '<div class="row" data-open="' + p.id + '" tabindex="0" role="button" aria-label="Ver ' + esc(p.name) + '">' +
      '<span class="num' + (prefs.visited[p.id] ? " done" : "") + '" style="--c:' + cats[p.cat].color + '"' + (prefs.visited[p.id] ? ' title="Ya fuiste"' : "") + ">" + (prefs.visited[p.id] ? "✓" : i + 1) + "</span>" +
      '<span class="row-body"><b>' + esc(p.name) + "</b><span>" + [cats[p.cat].icon + " " + esc(p.sub), esc(p.barrio), priceHtml(p)].filter(Boolean).join(" · ") + (s && !s.ok ? ' · <span class="no-t">' + esc(s.text) + "</span>" : "") + "</span></span>" +
      '<span class="mv"><button data-move="' + p.id + ':-1" aria-label="Subir"' + (i === 0 ? " disabled" : "") + '>▲</button><button data-move="' + p.id + ':1" aria-label="Bajar"' + (i >= n - 1 ? " disabled" : "") + '>▼</button></span>' +
      '<select data-day="' + p.id + '" aria-label="Día para ' + esc(p.name) + '"><option value="0"' + (item.day === 0 ? " selected" : "") + ">Sin día</option>" +
      Array.from({ length: days }, (_, d) => '<option value="' + (d + 1) + '"' + (item.day === d + 1 ? " selected" : "") + ">Día " + (d + 1) + "</option>").join("") + "</select>" +
      '<button class="rm" data-fav="' + p.id + '" aria-label="Quitar ' + esc(p.name) + '">✕</button></div>';
  };
  const viewTrip = () => {
    let html = '<h1 class="page-title">Mi viaje</h1><p class="page-sub">Tus lugares guardados, organizados por día. Queda en este dispositivo.</p>';
    if (!plan.length) {
      return html + '<div class="empty"><em>🧳</em><b>Todavía no guardaste nada</b><p>Tocá el corazón de cualquier lugar para sumarlo, o dejá que armemos el recorrido por vos.</p>' +
        '<p class="plan-actions"><a class="btn primary" href="#/armar">✨ Armar mi viaje automático</a><button class="btn" data-go="' + attr({}) + '">Explorar lugares</button></p></div>' + profileHtml();
    }
    const days = nDays();
    html += '<p class="trip-main"><a class="btn primary" href="#/armar">✨ Armar automático</a><button class="btn" data-shareplan>Compartir</button><a class="btn gr-ir" href="#/grupo">👥 Compartir con amigos</a></p>' +
      '<p class="trip-more"><button class="link" data-addday>＋ Agregar un día</button><button class="link" data-print>Imprimir / PDF</button><a class="link" href="#/pasaporte">🛂 Pasaporte</a><button class="link danger" data-clearplan>Vaciar</button></p>' +
      '<label class="trip-date"><span>¿Qué día llegás?</span><input type="date" id="trip-start" value="' + esc(prefs.start) + '"></label>' +
      '<p class="hint" style="margin-top:6px">' + (prefs.start ? "Te avisamos en rojo si un lugar suele cerrar el día que lo agendaste." : "Con la fecha te avisamos si algún lugar cierra el día que lo agendaste.") + "</p>" +
      (prefs.people ? '<p class="trip-people"><b>' + prefs.people + "</b> <span>" + (prefs.people === 1 ? "persona" : "personas") + "</span>" + groupTips(prefs.people).map(s => '<span class="tg">💡 ' + s + "</span>").join("") + "</p>" : "");
    for (let d = 1; d <= days; d++) {
      const items = plan.filter(x => x.day === d).map(x => byId[x.id]);
      const dt = dayDate(d), dow = dt ? dt.getDay() : null;
      const sub = [dt ? DOW[dow] + " " + dt.getDate() + "/" + (dt.getMonth() + 1) : "", prefs.names[d] || ""].filter(Boolean).join(" · ");
      html += '<section class="day"><div class="day-head"><h2>Día ' + d + (sub ? " <span>" + esc(sub) + "</span>" : "") + "</h2>" +
        (items.length ? '<p class="day-count"><b>' + items.length + '</b> <span>' + (items.length === 1 ? "parada" : "paradas") + '</span></p>' : "") +
        (items.length ? '<span class="day-tools">' +
          (items.length > 2 ? '<button class="link" data-optimize="' + d + '">Ordenar recorrido</button>' : "") +
          (hasMap ? '<button class="link" data-planmap="' + d + '">Ver en mapa</button>' : "") +
          (window.AUDIOGUIA ? '<button class="link" data-audio-ids="' + items.map(p => p.id).join(",") + '" data-audio-titulo="Día ' + d + '">🔊 Escuchar</button>' : "") +   // audioguía (tarjeta #466)
          '<a class="link" href="' + routeUrl(items) + '" target="_blank" rel="noopener">Ruta en Google Maps ↗</a></span>' : "") + "</div>" +
        (() => {   // pronóstico de ese día, si la fecha entra en los próximos 16 días
          const w = forecastFor(dt);
          if (!w) return "";
          const rainy = w[3] >= 60 && items.filter(outdoors).length >= 2;
          return '<p class="day-fc">' + WX(w[0])[0] + " " + WX(w[0])[1] + " · máx " + w[1] + "° / mín " + w[2] + "°" + (w[3] >= 30 ? " · lluvia " + w[3] + " %" : "") + "</p>" +
            (rainy ? '<p class="status no" style="margin-bottom:8px">Ese día puede llover y tenés varios planes al aire libre. <button class="link" data-go="' + attr({ q: "lluvia" }) + '">Ver planes bajo techo</button></p>' : "");
        })() +
        (items.length ? items.map((p, i) => planRow(p, i, days, dow, items.length)).join("") : '<p class="hint">Sin lugares todavía. Asignales este día desde la lista de abajo.</p>') + "</section>";
    }
    const loose = plan.filter(x => x.day === 0).map(x => byId[x.id]);
    if (loose.length) html += '<section class="day"><div class="day-head"><h2>Sin día asignado</h2></div>' + loose.map((p, i) => planRow(p, i, days, null, loose.length)).join("") + "</section>";
    return html + profileHtml();
  };
  const nearestOrder = items => {
    const rest = items.slice(), out = [];
    let cur = rest.shift();
    while (cur) {
      out.push(cur);
      if (!rest.length) break;
      let best = 0;
      if (cur.ll) rest.forEach((p, i) => { if (p.ll && (!rest[best].ll || km(cur.ll, p.ll) < km(cur.ll, rest[best].ll))) best = i; });
      cur = rest.splice(best, 1)[0];
    }
    return out;
  };
  const planText = () => {
    let t = "Mi viaje a " + city.name + "\n";
    for (let d = 0; d <= nDays(); d++) {
      const day = d === 0 ? 0 : d, items = plan.filter(x => x.day === (d === 0 ? 0 : day)).map(x => byId[x.id]);
      if (d === 0) continue;
      if (items.length) t += "\nDía " + d + (prefs.names[d] ? " · " + prefs.names[d] : "") + "\n" + items.map((p, i) => (i + 1) + ". " + p.name + " (" + p.barrio + ")").join("\n") + "\n";
    }
    const loose = plan.filter(x => x.day === 0).map(x => byId[x.id]);
    if (loose.length) t += "\nTambién quiero ir a\n" + loose.map(p => "• " + p.name + " (" + p.barrio + ")").join("\n") + "\n";
    return t;
  };

  /* ── Armado automático del viaje ── */
  const wiz = { days: 3, people: prefs.people || 2, interests: ["historia", "gastro"], budget: profile.budget || 2, pace: 4 };
  /* Consejos según cuántos viajan (tarjeta #119). No cambia qué lugares se eligen: no tenemos datos de qué lugar recibe grupos. */
  const groupTips = n => [n >= 5 ? "Con grupo grande, reservá las cenas con tiempo: las mesas grandes se llenan rápido." : "",
    n >= 5 ? "Más de 4: en taxi o Uber van a necesitar dos autos." : ""].filter(Boolean);
  if (profile.kids) wiz.interests.push("chicos");
  const INTERESTS = [["historia", "🏛️ Historia y arquitectura"], ["arte", "🎨 Arte y museos"], ["naturaleza", "🌳 Parques y aire libre"], ["gastro", "🥩 Gastronomía"], ["noche", LOC.interesNoche || "🍸 Tango y noche"], ["compras", "🛍️ Compras y ferias"], ["futbol", "⚽ Fútbol"], ["deporte", "🏇 Deportes"], ["chicos", "🧒 Viajo con chicos"]];
  const likes = {
    historia: p => /Histórico|Ícono|Paseo|Barrio|Mirador|Mercado/.test(p.sub) || /historia|arquitectura/.test((p.tags || []).join(" ")),
    arte: p => /Museo|Cultura/.test(p.sub) || (p.tags || []).indexOf("arte") > -1,
    naturaleza: p => p.sub === "Naturaleza",
    futbol: p => p.sub === "Fútbol" || (p.tags || []).indexOf("fútbol") > -1,
    chicos: p => (p.tags || []).indexOf("chicos") > -1
  };
  /* Armá tu viaje, rediseñado: pasos numerados, botones grandes y un botón fijo abajo con el resumen. */
  const viewWizard = () => {
    const d = wiz.days, ni = wiz.interests.length, pp = wiz.people;
    const tile = (key, val, icon, label, on, extra) => '<button class="wz-tile' + (on ? " on" : "") + '" data-wiz="' + key + ":" + val + '" aria-pressed="' + on + '"><span class="wz-ico" aria-hidden="true">' + icon + "</span><b>" + label + "</b>" + (extra ? "<small>" + extra + "</small>" : "") + "</button>";
    const step = (n, title, hint, body) => '<section class="wz-step"><h2><i aria-hidden="true">' + n + "</i><span>" + title + "</span></h2>" + (hint ? '<p class="wz-hint">' + hint + "</p>" : "") + body + "</section>";
    const BUD = [[1, "$", "Económico"], [2, "$$", "Medio"], [3, "$$$", "Sin mirar mucho"], [4, "$$$$", "Lo mejor"]];
    const PACE = [[3, "🚶", "Tranquilo", "3 visitas por día"], [4, "🙂", "Normal", "4 visitas por día"], [5, "⚡", "Quiero ver todo", "5 visitas por día"]];
    return '<p><a class="link" href="#/viaje">← Mi viaje</a></p><h1 class="page-title">✨ Armá tu viaje</h1><p class="page-sub">Respondé seis preguntas y te dejamos un recorrido por zonas, con dónde comer en cada una. Después lo ajustás como quieras.</p>' +
      '<div class="wz">' +
      step(1, "¿Cuántos días te quedás?", "", '<div class="wz-stepper"><button class="wz-pm" data-wiz="days:' + Math.max(1, d - 1) + '" aria-label="Un día menos"' + (d <= 1 ? " disabled" : "") + '>−</button><div class="wz-count"><b>' + d + "</b><span>" + (d === 1 ? "día" : "días") + '</span></div><button class="wz-pm" data-wiz="days:' + Math.min(7, d + 1) + '" aria-label="Un día más"' + (d >= 7 ? " disabled" : "") + ">+</button></div>") +
      step(2, "¿Cuántos viajan?", "", '<div class="wz-stepper"><button class="wz-pm" data-wiz="people:' + Math.max(1, pp - 1) + '" aria-label="Una persona menos"' + (pp <= 1 ? " disabled" : "") + '>−</button><div class="wz-count"><b>' + pp + "</b><span>" + (pp === 1 ? "persona" : "personas") + '</span></div><button class="wz-pm" data-wiz="people:' + Math.min(20, pp + 1) + '" aria-label="Una persona más"' + (pp >= 20 ? " disabled" : "") + ">+</button></div>" +
        groupTips(pp).map(s => '<p class="wz-hint wz-tipg">💡 ' + s + "</p>").join("")) +
      step(3, "¿Qué te interesa?", "Elegí todo lo que quieras.", '<div class="wz-grid">' + INTERESTS.map(i => { const sp = i[1].indexOf(" "); return tile("interests", i[0], i[1].slice(0, sp), i[1].slice(sp + 1), wiz.interests.indexOf(i[0]) > -1); }).join("") + "</div>") +
      step(4, "¿Cuánto querés gastar en comer?", "", '<div class="wz-grid four">' + BUD.map(o => tile("budget", o[0], o[1], o[2], wiz.budget === o[0])).join("") + "</div>") +
      step(5, "¿A qué ritmo?", "", '<div class="wz-grid three">' + PACE.map(o => tile("pace", o[0], o[1], o[2], wiz.pace === o[0], o[3])).join("") + "</div>") +
      step(6, "¿Qué día llegás?", "Opcional. Con la fecha no te agendamos museos el día que cierran.", '<label class="trip-date"><input type="date" id="trip-start" value="' + esc(prefs.start) + '" aria-label="Fecha de llegada"></label>') +
      "</div>" +
      (plan.length ? '<p class="wz-warn">Vas a reemplazar tu viaje actual.</p>' : "") +
      '<div class="wz-bar"><p class="wz-sum"><b>' + d + "</b> <span>" + (d === 1 ? "día" : "días") + "</span> · <b>" + pp + "</b> <span>👤</span> · <b>" + ni + "</b> <span>" + (ni === 1 ? "interés" : "intereses") + "</span> · <b>" + "$$$$".slice(0, wiz.budget) + '</b></p><button class="btn primary big" data-build>✨ Armar mi viaje</button></div>';
  };
  const buildPlan = () => {
    const Z = X.zones || [];
    const merge = (name, idx) => ({ name, barrios: idx.filter(i => Z[i]).reduce((a, i) => a.concat(Z[i].barrios), []) });
    if (!Z.length || !places.length) { plan = []; savePlan(); return; }   // ciudad sin zonas o sin lugares cargados: no hay con qué armar
    /* Cómo se juntan las zonas en un viaje de 2 días y cuál conviene con chicos: lo puede cambiar cada ciudad en data/<ciudad>-extra.js. */
    const DOS = X.zonasDosDias || [["Centro, San Telmo y La Boca", [0, 3]], ["Recoleta y Palermo", [1, 2]]];
    const ZCH = Z[X.zonaChicos == null ? 2 : X.zonaChicos];
    let zones = wiz.days === 1 ? [merge("Lo esencial", [0, 1])] : wiz.days === 2 ? DOS.map(z => merge(z[0], z[1])) : Z.slice();
    if (wiz.days >= 3 && ZCH && wiz.interests.indexOf("chicos") > -1) zones = [ZCH].concat(zones.filter(z => z !== ZCH));
    const used = {}, out = [], names = {};
    const interest = p => wiz.interests.filter(k => likes[k] && likes[k](p)).length;
    const pick = (list, n) => { const r = list.filter(p => !used[p.id]).slice(0, n); r.forEach(p => { used[p.id] = true; }); return r; };
    for (let d = 1; d <= wiz.days; d++) {
      const z = zones[(d - 1) % zones.length];
      names[d] = z.name;
      const inZ = p => z.barrios.indexOf(p.barrio) > -1 && p.ll;
      const dow = dayDow(d);   // null si no se cargó fecha de llegada
      const openOn = p => { const c = X.closed && X.closed[p.id]; return !(dow !== null && c && c.indexOf(dow) > -1); };
      const sights = nearestOrder(pick(places.filter(p => p.cat === "ver" && inZ(p) && openOn(p)).sort((a, b) => (b.q * 10 + interest(b) * 7) - (a.q * 10 + interest(a) * 7)), wiz.pace));
      const anchor = sights[Math.floor(sights.length / 2)] || sights[0];
      const near = (a, b) => anchor && a.ll && b.ll ? km(anchor.ll, a.ll) - km(anchor.ll, b.ll) : 0;
      const food = places.filter(p => p.cat === "comer" && p.ll && p.inCity && fitsMe(p));   // respeta la dieta del perfil
      const meals = food.filter(p => !/Café|Helad/.test(p.sub));
      const fit = (list, max) => { const ok = list.filter(p => p.price <= max); return (ok.length ? ok : list.slice().sort((a, b) => a.price - b.price)); };
      // Lo que funciona solo ciertos días (ferias, shows) entra únicamente si coincide con la fecha.
      const anyDay = p => { const o = X.only && X.only[p.id]; return (!o || (dow !== null && o.indexOf(dow) > -1)) && openOn(p); };
      // Primero lo que está en la zona; si no hay nada, solo lo más cercano (para no cruzar la ciudad).
      // Las comidas siempre se completan (must); las paradas opcionales se saltean si quedan a más de 1,5 km.
      const zoneFirst = (list, must) => {
        const free = list.filter(p => !used[p.id]), zz = free.filter(inZ);
        if (zz.length) return zz;
        const close = free.sort(near).slice(0, 3);
        return must ? close : close.filter(p => anchor && km(anchor.ll, p.ll) <= 1.5);
      };
      const lunch = pick(zoneFirst(fit(meals, Math.min(wiz.budget, 2)), true).sort((a, b) => b.q - a.q || near(a, b)), 1);
      const dinner = pick(zoneFirst(fit(meals.filter(p => p.sub !== "Al paso"), wiz.budget), true).sort((a, b) => (b.q * 3 + b.price) - (a.q * 3 + a.price) || near(a, b)), 1);
      const treat = wiz.interests.indexOf("gastro") > -1 || wiz.pace >= 4 ? pick(zoneFirst(food.filter(p => /Café|Helad/.test(p.sub))).sort((a, b) => b.q - a.q || near(a, b)), 1) : [];
      const shop = wiz.interests.indexOf("compras") > -1 ? pick(places.filter(p => p.cat === "compras" && inZ(p) && anyDay(p)).sort((a, b) => b.q - a.q), 1) : [];
      const night = wiz.interests.indexOf("noche") > -1 ? pick(zoneFirst(places.filter(p => p.cat === "noche" && p.ll && anyDay(p) && p.sub !== "Teatro" && p.price <= wiz.budget + 1)).sort((a, b) => b.q - a.q || near(a, b)), 1) : [];
      const sport = wiz.interests.indexOf("deporte") > -1 ? pick(places.filter(p => p.cat === "deporte" && inZ(p) && anyDay(p)).sort((a, b) => b.q - a.q), 1) : [];
      const half = Math.ceil(sights.length / 2);
      sights.slice(0, half).concat(lunch, sights.slice(half), sport, shop, treat, dinner, night).forEach(p => out.push({ id: p.id, day: d }));
    }
    plan = out;
    prefs.days = wiz.days; prefs.names = names; prefs.people = wiz.people;
    savePrefs(); savePlan();
  };

  /* ── Mapa (Leaflet + OpenStreetMap) ── */
  let map = null, markerLayer = null, zoneLayer = null, helpLayer = null, meMarker = null, focusId = null, barrioLL = null;
  const NOANIM = { animate: false };   // los movimientos automáticos van sin animación: más rápido y sin estados a medio dibujar
  const CITY_BOUNDS = LOC.limitesMapa || null;   // en data/<ciudad>-local.js
  const destroyMap = () => { if (map) { map.remove(); map = null; markerLayer = null; zoneLayer = null; helpLayer = null; meMarker = null; } };
  const createMap = () => {
    map = L.map("map").setView(city.center || LOC.coordCentro || [0, 0], 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
    zoneLayer = L.layerGroup().addTo(map);
    markerLayer = L.layerGroup().addTo(map);
    helpLayer = L.layerGroup().addTo(map);
    if (userLL) showMe();
  };
  /* Capa de zonas: pinta cada barrio según el nivel que tiene en la capa elegida. */
  const ZB = LOC.zonasBase || [-34, -58];   // grados enteros de la ciudad: cada punto de data/<ciudad>-zones.js suma 4 decimales
  const zc = (b, d) => Math.sign(b) * (Math.abs(b) + d / 1e4);
  const decode = s => s.split(" ").filter(g => g.length === 8).map(g => [zc(ZB[0], +g.slice(0, 4)), zc(ZB[1], +g.slice(4))]);
  const drawZones = () => {
    if (!map || !Z) return;
    zoneLayer.clearLayers();
    const l = Z.layers.find(x => x.id === zoneId);
    if (!l) return;
    if (!barrioLL) { barrioLL = {}; Object.keys(Z.barrios).forEach(n => { barrioLL[n] = decode(Z.barrios[n]); }); }
    const lv = {};
    Object.keys(l.levels).forEach(k => l.levels[k].forEach(n => { lv[n] = +k; }));
    Object.keys(barrioLL).forEach(n => {
      const level = lv[n], leg = level && l.legend[level];
      const guide = (Z.guide && Z.guide[n]) || n;
      const count = places.filter(p => p.barrio === guide).length;
      const note = (l.notes && l.notes[n]) || (leg && l.defaults && l.defaults[level]) || "";
      L.polygon(barrioLL[n], leg ? { color: "#ffffff", weight: 1.5, fillColor: leg[0], fillOpacity: .45 } : { color: "#7b8794", weight: 1, fillOpacity: 0, dashArray: "3 5" })
        .bindPopup('<div class="pop"><b>' + esc(n) + "</b>" + (leg ? '<span class="pop-level"><i style="background:' + leg[0] + '"></i>' + esc(leg[1]) + "</span>" : "<span>Sin nada destacado en esta capa</span>") +
          (note ? "<p>" + esc(note) + "</p>" : "") + (count ? '<button data-go="' + attr({ barrio: guide }) + '">Ver ' + count + (count === 1 ? " lugar" : " lugares") + "</button>" : "") + "</div>")
        .addTo(zoneLayer);
    });
    (l.spots || []).forEach(s => {
      const leg = l.legend[s.level];
      L.circle(s.ll, { radius: s.r, color: leg[0], weight: 2.5, fillColor: leg[0], fillOpacity: .55 })
        .bindPopup('<div class="pop"><b>' + esc(s.name) + '</b><span class="pop-level"><i style="background:' + leg[0] + '"></i>' + esc(leg[1]) + "</span><p>" + esc(s.note) + "</p></div>").addTo(zoneLayer);
    });
  };
  const drawHelp = () => {
    if (!map || !Z) return;
    helpLayer.clearLayers();
    if (!showHelp) return;
    let focus = null;
    Z.help.forEach(h => {
      const t = Z.helpTypes[h.type];
      const m = L.marker(h.ll, { title: h.name, zIndexOffset: 500, icon: L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14], html: '<div class="hpin" style="--c:' + t.color + '">' + t.icon + "</div>" }) })
        .bindPopup('<div class="pop"><b>' + esc(h.name) + "</b><span>" + esc(t.name) + " · " + esc(h.address) + "</span><p>" + esc(h.note) + '</p><div class="pop-actions"><a href="' + helpDir(h) + '" target="_blank" rel="noopener">Cómo llegar</a>' +
          (h.tel ? '<a href="tel:' + h.tel + '">Llamar</a>' : "") + (h.wa ? '<a href="https://wa.me/' + h.wa + '" target="_blank" rel="noopener">WhatsApp</a>' : "") + "</div></div>");
      m.addTo(helpLayer);
      if (h.id === focusHelp) focus = m;
    });
    if (focus) { map.setView(focus.getLatLng(), 16, NOANIM); focus.openPopup(); }
    focusHelp = null;
  };
  const paintOverlays = () => {
    if ($("#m-zones")) $("#m-zones").innerHTML = zoneChips();
    if ($("#zone-legend")) $("#zone-legend").innerHTML = legendHtml();
    if ($("#zone-note")) $("#zone-note").innerHTML = zoneNoteHtml();
    drawZones(); drawHelp();
  };
  const showMe = () => {
    if (!map || !userLL) return;
    if (meMarker) meMarker.remove();
    meMarker = L.marker(userLL, { icon: L.divIcon({ className: "", iconSize: [16, 16], iconAnchor: [8, 8], html: '<div class="me"></div>' }), title: "Estás acá", zIndexOffset: 1000 }).addTo(map);
  };
  const drawMarkers = items => {
    markerLayer.clearLayers();
    const withLl = items.filter(p => p.ll), fit = [];
    const far = f.cat === "escapadas" || withLl.every(p => !p.inCity);
    let focus = null;
    withLl.forEach((p, i) => {
      const c = cats[p.cat];
      const m = L.marker(p.ll, { title: p.name, icon: L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28],
        html: '<div class="pin" style="--c:' + c.color + '"><span>' + (f.planDay !== null ? i + 1 : c.icon) + "</span></div>" }) })
        .bindPopup('<div class="pop"><b>' + esc(p.name) + "</b><span>" + esc(p.sub) + " · " + esc(p.barrio) + (p.price ? " · " + "$$$$".slice(0, p.price) : p.price === 0 ? " · Gratis" : "") + '</span><button data-open="' + p.id + '">Ver ficha</button></div>');
      m.addTo(markerLayer);
      if (far || p.inCity) fit.push(p.ll);
      if (p.id === focusId) focus = m;
    });
    if (f.planDay !== null && withLl.length > 1) L.polyline(withLl.map(p => p.ll), { color: "#1c7ed6", weight: 3, opacity: .7, dashArray: "6 8" }).addTo(markerLayer);
    if (focus) { map.setView(focus.getLatLng(), 16, NOANIM); focus.openPopup(); }
    else if (f.sort === "cerca" && userLL) map.setView(userLL, 15, NOANIM);
    else if (focusHelp) { /* drawHelp centra el mapa en el punto de ayuda */ }
    else if (fit.length === 1) map.setView(fit[0], 15, NOANIM);
    else if (fit.length) map.fitBounds(fit, { padding: [30, 30], maxZoom: 16, animate: false });
    else if (CITY_BOUNDS) map.fitBounds(CITY_BOUNDS, NOANIM);
    focusId = null;
    const missing = items.length - withLl.length;
    $("#count").outerHTML = f.cat === "ninguno" && f.planDay === null
      ? '<p class="count" id="count"><span>Lugares ocultos. Elegí una categoría para verlos sobre las zonas.</span></p>'
      : countLine(withLl.length, " en el mapa" + (missing ? " · " + missing + " sin ubicación fija" : ""));
    paintOverlays();
  };
  const onMap = () => parse(rendered).name === "mapa";
  const paintResults = () => {
    const results = $("#results");
    if (!results) return;
    const items = filtered();
    if (onMap()) {
      if (!hasMap) { results.innerHTML = '<div class="empty"><em>🗺️</em><b>El mapa necesita conexión</b><p>Cuando tengas internet vas a poder verlo. Mientras tanto, la lista funciona sin conexión.</p></div>'; return; }
      if (!$("#map")) {
        destroyMap();
        results.innerHTML = '<p class="count" id="count"></p><div class="map-box"><div id="map" class="map"></div><div class="map-legend" id="zone-legend"></div><button class="locate" data-locate>◎ Mi ubicación</button></div><div id="zone-note"></div>';
        createMap();
      }
      drawMarkers(items);
    } else {
      destroyMap();
      results.innerHTML = countLine(items.length) + (items.length ? listHtml(items)
        : '<div class="empty"><em>🔎</em><b>No encontramos nada con esos filtros</b><p>Probá con otra palabra o quitá algún filtro.</p><p class="plan-actions"><button class="btn" data-clear>Borrar filtros</button></p></div>');
    }
  };
  const paintFilters = () => {
    if (!$("#f-cats")) return;
    $("#f-cats").innerHTML = catChips(onMap());
    if ($("#f-subs")) $("#f-subs").innerHTML = subChips();
    if ($("#f-tools")) $("#f-tools").innerHTML = toolChips();
    paintResults();
  };

  /* ── Ficha de lugar ── */
  let sheetId = null, sheetPushed = false, lastFocus = null;
  const nearestStation = p => {
    if (!p.ll || !p.inCity || !stations.length) return null;
    let best = null, bd = 1e9;
    stations.forEach(s => { const d = km(p.ll, s.ll); if (d < bd) { bd = d; best = s; } });
    return { s: best, d: bd };
  };
  const sheetPlanHtml = id => {
    const item = planOf(id);
    if (!item) return "";
    const days = nDays();
    return '<div class="sheet-plan"><b>En tu viaje:</b><div class="chips wrap">' +
      [0].concat(Array.from({ length: days }, (_, d) => d + 1)).map(d => '<button class="chip sm' + (item.day === d ? " on" : "") + '" data-setday="' + id + ":" + d + '">' + (d ? "Día " + d : "Sin día") + "</button>").join("") +
      '<button class="chip sm" data-setday="' + id + ":" + (days + 1) + '">＋ Día ' + (days + 1) + "</button></div></div>";
  };
  const paintSheetPlan = id => { const el = $("#sheet-plan"); if (el) el.innerHTML = sheetPlanHtml(id); };
  const showSheet = id => {
    const p = byId[id], c = cats[p.cat];
    const q = p.mapq || (p.name + ", " + p.address + ", " + MAPA);
    const fixed = p.ll || !p.inCity;
    const dirUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q) + (p.inCity ? "&travelmode=transit" : "");
    const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(fixed ? q : p.name + ", " + MAPA);
    const st = todayStatus(p), ns = nearestStation(p), d = distTxt(p);
    const near = p.ll && p.inCity ? places.filter(o => o.id !== p.id && o.ll && o.inCity && (o.cat === "comer" || o.cat === "ver") && km(p.ll, o.ll) < 1.2)
      .sort((a, b) => km(p.ll, a.ll) - km(p.ll, b.ll)) : [];
    const nearPick = near.filter(o => o.cat === (p.cat === "comer" ? "ver" : "comer")).slice(0, 3).concat(near.filter(o => o.cat === (p.cat === "comer" ? "comer" : "ver")).slice(0, 2));
    const file = p.photo ? p.photo.replace(/^!/, "").split("/").pop() : "";
    sheet.style.setProperty("--c", c.color);
    sheet.innerHTML =
      '<div class="sheet-head' + (p.photo ? " has-photo" : "") + '">' +
        (window.ILUS ? window.ILUS.svg(window.ILUS.escena(p)) : "") +   /* la escena queda detrás de la foto; sin foto se ve (#235) */
        (p.photo ? '<img src="' + esc(photo(p.photo, 960)) + '" data-fb="' + esc(photo(p.photo, 500)) + '" alt="">' : "") +
        '<button class="x" data-close aria-label="Cerrar">✕</button>' +
        '<div class="sheet-title">' + '<h2 id="sheet-title">' + esc(p.name) + "</h2><p>" + esc(c.name) + " · " + esc(p.sub) + " · " + esc(p.barrio) + "</p></div></div>" +
      '<div class="sheet-body">' +
        '<p class="bdgs"><span class="bdg ' + (p.q === 3 ? "q" : "q2") + '">' + (p.q === 3 ? "★ " : "") + QL[p.q] + "</span>" + p.awards.map(a => '<span class="bdg aw">🏅 ' + esc(a) + "</span>").join("") + "</p>" +
        "<p>" + esc(p.desc) + "</p>" +
        (p.diet.length ? '<div class="diet"><b><span>' + (p.dietFull ? "Local 100 %" : "Con opciones para:") + "</span> " + p.diet.map(d => "<span>" + esc(d) + "</span>").join(", ") + "</b>Confirmá siempre en el local antes de pedir, sobre todo si tenés celiaquía o alergias: las cocinas y las cartas cambian.</div>" : "") +
        (p.tip ? '<div class="tip"><b>Consejo</b>' + esc(p.tip) + "</div>" : "") +
        (st ? '<p class="status ' + (st.ok ? "ok" : "no") + '">' + (st.ok ? "🟢 " + esc(st.text) : "🔴 Hoy (" + DOW[cityNow().getDay()] + ") no: " + esc(st.text.toLowerCase())) + ".</p>" : "") +
        '<div class="actions">' +
          '<a class="btn primary" href="' + (fixed ? dirUrl : mapsUrl) + '" target="_blank" rel="noopener">📍 ' + (fixed ? "Cómo llegar" : "Buscar en Maps") + "</a>" +
          '<button class="btn" data-fav="' + p.id + '" aria-pressed="' + !!planOf(p.id) + '">' + favLabel(p.id) + "</button>" +
          '<button class="btn visit" data-visit="' + p.id + '" aria-pressed="' + !!prefs.visited[p.id] + '">' + visitLabel(p.id) + "</button>" +
          '<a class="btn" href="' + mapsUrl + '" target="_blank" rel="noopener">⭐ Opiniones, horarios y fotos</a>' +
          (p.ll && hasMap ? '<button class="btn" data-showmap="' + p.id + '">🗺️ Ver en el mapa</button>' : "") +
          (LOC.uber && p.ll && p.inCity ? '<a class="btn" href="https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff%5Blatitude%5D=' + p.ll[0] + "&dropoff%5Blongitude%5D=" + p.ll[1] + "&dropoff%5Bnickname%5D=" + encodeURIComponent(p.name) + '" target="_blank" rel="noopener">🚕 Ir en Uber</a>' : "") +
          (p.cat === "dormir" && p.sub !== "Departamento" ? '<a class="btn" href="https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(p.name + " " + MAPA) + '" target="_blank" rel="noopener">🛏️ Ver disponibilidad</a>' : "") +
          '<button class="btn" data-share="' + p.id + '">↗ Compartir</button>' +
          (window.AUDIOGUIA ? '<button class="btn" data-audio-lugar="' + p.id + '">🔊 Escuchar</button>' : "") +   // audioguía (tarjeta #466)
        "</div>" +
        '<div id="sheet-plan">' + sheetPlanHtml(p.id) + "</div>" +
        '<dl class="facts">' +
          "<div><dt>" + (p.inCity ? "Dirección" : "Distancia") + "</dt><dd>" + esc(p.address) + "</dd></div>" +
          (p.price != null ? "<div><dt>Precio</dt><dd>" + (p.price ? "$$$$".slice(0, p.price) + " · " : "") + PRICE_WORD[p.price] + (p.cat === "dormir" ? " (por noche)" : "") + "</dd></div>" : "") +
          (ns ? "<div><dt>" + esc(METRO) + "</dt><dd>" + (ns.d <= 1.2 ? '<span class="line-dot sm' + (String(ns.s.line).length > 3 ? " largo" : "") + '" style="--c:' + (lineColor[ns.s.line] || "#888") + '">' + ns.s.line + "</span> " + esc(ns.s.name) + " · a " + fmtKm(ns.d) : esc(LOC.sinEstacion || "Sin estación cerca: mejor colectivo, taxi o app")) + "</dd></div>" : "") +
          (d ? "<div><dt>Desde vos</dt><dd>a " + d + " en línea recta</dd></div>" : "") +
        "</dl>" +
        (p.tags && p.tags.length ? '<div class="tags">' + p.tags.map(t => '<button data-go="' + attr({ q: t }) + '">' + esc(t) + "</button>").join("") + "</div>" : "") +
        (nearPick.length ? '<div class="near"><b>Cerca de acá</b>' + nearPick.map(o => '<button class="near-row" data-open="' + o.id + '"><span aria-hidden="true">' + cats[o.cat].icon + "</span><span><b>" + esc(o.name) + "</b><span>" + esc(o.sub) + (o.price ? " · " + "$$$$".slice(0, o.price) : o.price === 0 ? " · Gratis" : "") + "</span></span><i>" + fmtKm(km(p.ll, o.ll)) + "</i></button>").join("") + "</div>" : "") +
        (file ? '<p class="credit">Foto: <a href="https://commons.wikimedia.org/wiki/File:' + encodeURI(file) + '" target="_blank" rel="noopener">Wikimedia Commons</a></p>' : "") +
      "</div>";
    if (sheetId === null) lastFocus = document.activeElement;
    sheetId = id;
    sheetWrap.hidden = false;
    document.body.classList.add("locked");
    sheet.scrollTop = 0;
    $(".x", sheet).focus({ preventScroll: true });
  };
  const hideSheet = () => {
    if (sheetId === null) return;
    sheetId = null; sheetPushed = false;
    sheetWrap.hidden = true;
    document.body.classList.remove("locked");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  };
  const openPlace = id => {
    if (!byId[id]) return;
    if (sheetId !== null) location.replace("#/lugar/" + id);
    else { sheetPushed = true; location.hash = "#/lugar/" + id; }
  };
  const closeSheet = () => {
    if (sheetId === null) return;
    if (sheetPushed) history.back(); else location.replace(rendered || "#/");
  };

  /* Lo que usan las pantallas de su propio archivo fuera de su dibujo (js/curso.js, tarjeta #465: botones de audio y juego).
     Las pantallas se anotan en window.GUIA_VISTAS (ver VISTAS, más abajo). */
  window.GUIA_APP = { CITY_ID, city, LOC, X, esc, attr, store, head, toast, places, byId, prefs, savePrefs, rerender: () => rerender(), route: () => route() };

  /* ── Router ── */
  let rendered = null, isNewNav = false;
  const scrolls = {};
  const parse = h => { const p = (h || "").replace(/^#\/?/, "").split("/").map(decodeURIComponent); return { name: p[0] || "inicio", arg: p[1] }; };
  const route = () => parse(rendered);
  const NAV = { barrios: "explorar", itinerario: "inicio", armar: "viaje", guardados: "viaje", pasaporte: "viaje", moverse: "info", consejos: "info", grupo: "viaje", votos: "viaje", rutas: "inicio", ruta: "inicio", curso: "info", cuando: "inicio", mes: "inicio" };
  const renderView = h => {
    const r = parse(h);
    destroyMap();
    view.innerHTML = r.name === "explorar" ? viewExplore() : r.name === "mapa" ? viewMap() : r.name === "barrios" ? viewBarrios()
      : r.name === "info" ? viewInfo(r.arg) : r.name === "moverse" ? viewInfo("moverse")
      : r.name === "consejos" ? viewInfo(r.arg === "practica" || r.arg === "calendario" ? r.arg : "seguridad")
      : r.name === "viaje" || r.name === "guardados" || r.name === "cuenta" ? viewTrip() : r.name === "itinerario" ? viewItinerary(r.arg)
      : r.name === "armar" ? viewWizard() : r.name === "pasaporte" ? viewPassport()
      : VISTAS[r.name] ? VISTAS[r.name](API, r.arg) : viewHome();
    paintResults();
    paintConv();
    const key = NAV[r.name] || r.name;
    $$("[data-nav]").forEach(a => {
      const on = a.getAttribute("data-nav") === key;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  };
  const rerender = () => { const y = window.scrollY; renderView(rendered); window.scrollTo(0, y); };
  const sync = () => {
    const h = location.hash || "#/", r = parse(h);
    if (r.name === "lugar" && byId[r.arg]) {
      if (rendered === null) { rendered = "#/"; renderView(rendered); }
      showSheet(r.arg);
      return;
    }
    hideSheet();
    if (h !== rendered) {
      if (rendered) scrolls[rendered] = window.scrollY;
      rendered = h;
      renderView(h);
      window.scrollTo(0, isNewNav ? 0 : (scrolls[h] || 0));
    }
    isNewNav = false;
  };
  const go = (hash, force) => {
    isNewNav = true;
    if (force && rendered === hash) rendered = "";
    if (sheetId !== null) { sheetPushed = false; location.replace(hash); }
    else if (location.hash === hash) sync();
    else location.hash = hash;
  };
  const goExplore = filters => {
    const next = Object.assign({}, filters || {});
    const toMap = next.mode === "mapa" && hasMap; delete next.mode;
    if ("zone" in next) { zoneId = next.zone; delete next.zone; }
    if ("help" in next) { showHelp = !!next.help; delete next.help; }
    resetFilters(next);
    go(toMap ? "#/mapa" : "#/explorar", true);
  };
  window.addEventListener("hashchange", sync);
  /* Pantallas que viven en su propio archivo (js/grupo.js, tarjeta #462): app.js les pasa lo que necesitan. */
  const VISTAS = window.GUIA_VISTAS || {};
  const API = {
    city, CITY_ID, byId, places, cats, esc, attr, store, toast, priceHtml,
    get plan() { return plan; },
    setPlan: p => { plan = p; savePlan(); rerender(); },
    copyText: (t, m) => copyText(t, m), rerender: () => rerender(), go: (h, f) => go(h, f)
  };

  /* Eventos del día de la agenda oficial de la Ciudad (tarjeta #65). Un paso automático los baja una vez por día a data/hoy.json.
     Si el archivo no está, no carga o es viejo (más de 3 días), la sección "Hoy" sigue solo con la agenda fija. */
  const loadHoy = () => {
    if (location.protocol === "file:" || !window.fetch || !LOC.hoy) return;
    fetch(LOC.hoy, { cache: "no-cache" }).then(r => (r.ok ? r.json() : null)).then(d => {
      if (!d || !Array.isArray(d.eventos)) return;
      const edad = Date.now() - new Date(d.actualizado).getTime();
      if (!(edad < 3 * 86400e3)) return;
      liveHoy = d.eventos.filter(e => e && e.t && e.ini && /^https:\/\//.test(e.url || ""));
      if (route().name === "inicio" && sheetId === null) rerender();
    }).catch(() => { /* sin conexión: queda la agenda fija */ });
  };
  loadHoy();
  const loadAvisos = () => {
    if (location.protocol === "file:" || !window.fetch) return;
    const bajar = f => fetch(f, { cache: "no-cache" }).then(r => (r.ok ? r.json() : null)).catch(() => null);
    Promise.all([bajar("data/avisos.json"), bajar("data/avisos-auto.json")]).then(([d, auto]) => {
      const hoy = hoyISO();
      const todos = ((d && d[CITY_ID]) || []).concat(((auto && auto[CITY_ID]) || []).map(avisoAuto));
      avisos = todos.filter(a => a && a.titulo && a.desde <= hoy && hoy <= a.hasta && /^https:\/\//.test(a.link || ""));
      const r = route().name;
      if (avisos.length && sheetId === null && (r === "inicio" || r === "info")) rerender();
    }).catch(() => { /* sin conexión: sin avisos */ });
  };
  loadAvisos();

  /* Aviso de bienvenida (pedido de Bautista, 12/11/2026): la primera vez que alguien abre la guía le sugerimos pasar por "Info",
     donde está lo importante para no tener problemas. Sale una sola vez por celular; se cierra con el botón, la X, tocando afuera o con Escape. */
  const AVISO_KEY = porCiudad("guia.avisoInfo");
  const mostrarAviso = () => {
    if (store.get(AVISO_KEY, 0) || /^#\/(info|grupo|votos)/.test(location.hash)) return;
    const w = document.createElement("div");
    w.className = "aviso-fondo";
    w.innerHTML = '<div class="aviso" role="dialog" aria-modal="true" aria-labelledby="aviso-t">' +
      '<button type="button" class="aviso-x" data-aviso="no" aria-label="Cerrar">✕</button>' +
      '<div class="aviso-ico" aria-hidden="true">🧭</div>' +
      '<h2 id="aviso-t">¡Bienvenido a ' + esc(city.name) + '!</h2>' +
      "<p>Antes de salir a recorrer, tomate 5 minutos para leer Info. Ahí está lo que te ahorra problemas.</p>" +
      '<ul>' + (LOC.aviso || []).map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>" +
      '<div class="aviso-bot"><a class="btn aviso-si" href="#/info/llegada" data-aviso="si">Ir a Info</a><button type="button" class="aviso-no" data-aviso="no">Ahora no</button></div>' +
      '<small>Lo encontrás siempre en el botón Info de abajo.</small></div>';
    const cerrar = () => { store.set(AVISO_KEY, 1); w.remove(); document.removeEventListener("keydown", esc_); };
    const esc_ = ev => { if (ev.key === "Escape") cerrar(); };
    w.addEventListener("click", ev => { if (ev.target === w || ev.target.closest("[data-aviso]")) cerrar(); });
    document.addEventListener("keydown", esc_);
    document.body.appendChild(w);
    const si = w.querySelector(".aviso-si"); if (si) si.focus();
  };

  setTimeout(mostrarAviso, 600);

  /* Copiar al portapapeles con aviso. Si el navegador no deja (sin permiso, o abierto como archivo), lo dice (tarjeta #52). */
  const copyText = (text, okMsg) => {
    const fail = () => toast("No se pudo copiar: este navegador no lo permite");
    if (!navigator.clipboard || !navigator.clipboard.writeText) { fail(); return; }
    navigator.clipboard.writeText(text).then(() => toast(okMsg), fail);
  };

  /* ── Eventos ── */
  document.addEventListener("click", e => {
    const ld = e.target.closest("[data-lleg-done]");
    if (ld) {
      const st = llegEstado(), id = ld.getAttribute("data-lleg-done"), i = st.hecho.indexOf(id);
      if (i > -1) st.hecho.splice(i, 1); else st.hecho.push(id);
      store.set(LLEG_KEY, st);
      rerender();
      const abierto = document.querySelector(".lleg-paso[open]");
      if (abierto) abierto.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    if (e.target.closest("#ci-abrir")) {
      const p = document.getElementById("ci-panel"), b = document.getElementById("ci-abrir");
      p.hidden = !p.hidden;
      b.setAttribute("aria-expanded", String(!p.hidden));
      if (!p.hidden) document.getElementById("ci-q").focus();
    }
    const t = e.target;
    let el;
    if (t.closest("select")) return;
    if ((el = t.closest('a[href^="#/"]'))) { isNewNav = true; return; }
    if (t.closest("[data-close]")) { closeSheet(); return; }
    if ((el = t.closest("[data-fav]"))) { toggleSave(el.getAttribute("data-fav")); return; }
    if ((el = t.closest("[data-setday]"))) {
      const v = el.getAttribute("data-setday").split(":"), item = planOf(v[0]);
      if (item) { item.day = +v[1]; prefs.days = Math.max(prefs.days, item.day); savePrefs(); savePlan(); paintSheetPlan(v[0]); toast(item.day ? "Agendado para el día " + item.day : "Sin día asignado"); }
      return;
    }
    if ((el = t.closest("[data-share]"))) {
      const p = byId[el.getAttribute("data-share")];
      const url = location.href.split("#")[0] + "#/lugar/" + p.id;
      if (navigator.share) navigator.share({ title: p.name, text: p.name + " — " + p.desc, url }).catch(() => {});
      else copyText(p.name + " — " + url, "Enlace copiado");
      return;
    }
    if (t.closest("[data-shareplan]")) {
      const text = planText();
      if (navigator.share) navigator.share({ title: "Mi viaje a " + city.name, text }).catch(() => {});
      else copyText(text, "Viaje copiado: pegalo donde quieras");
      return;
    }
    if ((el = t.closest("[data-move]"))) {   // sube o baja un lugar dentro de su día
      const mv = el.getAttribute("data-move").split(":"), it = planOf(mv[0]);
      const same = plan.filter(x => x.day === it.day), k = same.indexOf(it), other = same[k + (+mv[1])];
      if (other) { const a = plan.indexOf(it), b = plan.indexOf(other); plan[a] = other; plan[b] = it; savePlan(); rerender(); }
      return;
    }
    if (t.closest("[data-addday]")) { prefs.days = nDays() + 1; savePrefs(); rerender(); return; }
    if (t.closest("[data-clearplan]")) {
      if (window.confirm("¿Vaciar Mi viaje? Se quitan los " + plan.length + " lugares guardados.")) { plan = []; prefs.days = 1; prefs.names = {}; savePrefs(); savePlan(); rerender(); }
      return;
    }
    if ((el = t.closest("[data-optimize]"))) {
      const d = +el.getAttribute("data-optimize");
      const ordered = nearestOrder(plan.filter(x => x.day === d).map(x => byId[x.id])).map(p => ({ id: p.id, day: d }));
      plan = plan.filter(x => x.day !== d).concat(ordered);
      savePlan(); rerender(); toast("Recorrido ordenado por cercanía");
      return;
    }
    if ((el = t.closest("[data-planmap]"))) { goExplore({ planDay: +el.getAttribute("data-planmap"), mode: "mapa" }); return; }
    if ((el = t.closest("[data-additin]"))) {
      const it = city.itineraries.find(i => i.id === el.getAttribute("data-additin"));
      let n = 0;
      it.steps.forEach(s => { const id = slug(s.ref); if (byId[id] && !planOf(id)) { const m = /Día (\d)/.exec(s.when); plan.push({ id, day: m ? +m[1] : 1 }); n++; } });
      prefs.days = nDays(); savePrefs(); savePlan();
      toast(n ? n + " lugares guardados en Mi viaje" : "Ya los tenías guardados");
      return;
    }
    if ((el = t.closest("[data-wiz]"))) {
      const v = el.getAttribute("data-wiz").split(":");
      if (v[0] === "interests") { const i = wiz.interests.indexOf(v[1]); if (i > -1) wiz.interests.splice(i, 1); else wiz.interests.push(v[1]); }
      else wiz[v[0]] = +v[1];
      rerender();
      return;
    }
    if (t.closest("[data-build]")) {
      if (plan.length && !window.confirm("Esto reemplaza tu viaje actual. ¿Seguimos?")) return;
      buildPlan(); toast("Listo: " + plan.length + " lugares en " + wiz.days + (wiz.days === 1 ? " día" : " días")); go("#/viaje", true);
      return;
    }
    if (t.closest("[data-locate]")) { locate(() => { showMe(); if (map) map.setView(userLL, 15, NOANIM); }); return; }
    if (t.closest("[data-near]")) { locate(() => goExplore({ sort: "cerca" })); return; }
    if ((el = t.closest("[data-zone]"))) { const z = el.getAttribute("data-zone"); zoneId = zoneId === z ? "" : z; paintOverlays(); return; }
    if (t.closest("[data-help]")) { showHelp = !showHelp; paintOverlays(); return; }
    if ((el = t.closest("[data-helpfocus]"))) { focusHelp = el.getAttribute("data-helpfocus"); goExplore({ cat: "ninguno", help: true, mode: "mapa" }); return; }
    if (t.closest("[data-surprise]")) {
      const pool = places.filter(p => p.inCity && p.cat !== "dormir" && p.q >= 2 && openToday(p));
      if (pool.length) openPlace(pool[Math.floor(Math.random() * pool.length)].id);
      return;
    }
    if (t.closest("[data-print]")) { window.print(); return; }
    if ((el = t.closest("[data-visit]"))) { toggleVisit(el.getAttribute("data-visit")); return; }
    if ((el = t.closest("[data-pdiet]"))) { const d = el.getAttribute("data-pdiet"), i = profile.diets.indexOf(d); if (i > -1) profile.diets.splice(i, 1); else profile.diets.push(d); savePrefs(); rerender(); return; }
    if ((el = t.closest("[data-pbudget]"))) { profile.budget = +el.getAttribute("data-pbudget"); wiz.budget = profile.budget || 2; savePrefs(); rerender(); return; }
    if ((el = t.closest("[data-pkids]"))) {
      profile.kids = el.getAttribute("data-pkids") === "1";
      const i = wiz.interests.indexOf("chicos");
      if (profile.kids && i < 0) wiz.interests.push("chicos"); else if (!profile.kids && i > -1) wiz.interests.splice(i, 1);
      savePrefs(); rerender(); return;
    }
    if ((el = t.closest("[data-showmap]"))) { focusId = el.getAttribute("data-showmap"); goExplore({ mode: "mapa" }); return; }
    if (t.closest("[data-clear]")) { resetFilters({ sort: f.sort }); if ($("#q")) $("#q").value = ""; paintFilters(); return; }
    if ((el = t.closest("[data-go]"))) { goExplore(JSON.parse(el.getAttribute("data-go"))); return; }
    if ((el = t.closest("[data-cat]"))) { f.cat = el.getAttribute("data-cat"); f.sub = ""; f.planDay = null; paintFilters(); return; }
    if ((el = t.closest("[data-sub]"))) { const s = el.getAttribute("data-sub"); f.sub = f.sub === s ? "" : s; paintFilters(); return; }
    if ((el = t.closest("[data-price]"))) { const n = +el.getAttribute("data-price"), i = f.prices.indexOf(n); if (i > -1) f.prices.splice(i, 1); else f.prices.push(n); paintFilters(); return; }
    if (t.closest("[data-today]")) { f.today = !f.today; paintFilters(); return; }
    if ((el = t.closest("[data-diet]"))) { const d = el.getAttribute("data-diet"), i = f.diets.indexOf(d); if (i > -1) f.diets.splice(i, 1); else f.diets.push(d); paintFilters(); return; }
    if ((el = t.closest("[data-open]"))) { openPlace(el.getAttribute("data-open")); return; }
  });
  /* Que "Mi perfil de viaje" quede abierto o cerrado como lo dejó la persona, aunque la pantalla se vuelva a dibujar. */
  document.addEventListener("toggle", e => { if (e.target.classList && e.target.classList.contains("perfil-viaje")) store.set("guia.perfilAbierto", e.target.open ? 1 : 0); }, true);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeSheet();
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("article[data-open], div.row[data-open]")) { e.preventDefault(); openPlace(e.target.getAttribute("data-open")); }
  });
  document.addEventListener("submit", e => {
    if (e.target.id === "home-search") { e.preventDefault(); goExplore({ q: e.target.q.value.trim() }); }
    if (e.target.id === "route-form") {
      e.preventDefault();
      const to = e.target.to.value.trim();
      if (to) window.open("https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(to + ", " + MAPA) + "&travelmode=transit", "_blank", "noopener");
    }
  });
  document.addEventListener("input", e => {
    if (e.target.id === "q") { f.q = e.target.value; f.planDay = null; paintResults(); }
    if (e.target.id === "ci-q") document.getElementById("ci-list").innerHTML = ciLista(e.target.value);
    if (e.target.id === "cv-a") paintConv("a");
    if (e.target.id === "cv-b") paintConv("b");
  });
  document.addEventListener("change", e => {
    if (e.target.id === "lleg-aloja") {
      const st = llegEstado();
      st.aloja = e.target.value.trim();
      store.set(LLEG_KEY, st);
      rerender();
      return;
    }
    const t = e.target;
    if (t.id === "f-barrio") { f.barrio = t.value; t.classList.toggle("on", !!t.value); paintResults(); }
    if (t.id === "f-sort") {
      if (t.value === "cerca" && !userLL) locate(() => { f.sort = "cerca"; paintResults(); }, () => { t.value = f.sort; });
      else { f.sort = t.value; paintResults(); }
    }
    if (t.id === "cv-cur") { prefs.cur = t.value; savePrefs(); paintConv("a"); }
    if (t.id === "trip-start") { prefs.start = t.value; savePrefs(); rerender(); }
    if (t.matches("[data-check]")) { prefs.checks[t.getAttribute("data-check")] = t.checked; savePrefs(); }
    if (t.matches("select[data-day]")) {
      const item = planOf(t.getAttribute("data-day"));
      if (item) { item.day = +t.value; savePlan(); rerender(); }
    }
  });
  /* Si una foto no carga, se prueba la versión más chica y, si tampoco, queda el ícono de la categoría. */
  document.addEventListener("error", e => {
    const t = e.target;
    if (!t || t.tagName !== "IMG") return;
    if (t.dataset.fb) { const fb = t.dataset.fb; delete t.dataset.fb; t.src = fb; }
    else {
      const head = t.closest(".sheet-head"); if (head) head.classList.remove("has-photo");
      /* Tarjeta #226: la tarjeta queda con la misma portada que los lugares sin foto. */
      const m = t.closest(".media"); if (m) m.classList.add("noph");   // queda la ilustración que estaba detrás de la foto (#235)
      t.remove();
    }
  }, true);

  /* ── Inicio ── */
  $("#brand-city").textContent = city.name;
  document.title = "Guía de " + city.name;
  paintBadge();
  sync();
  loadWeather();
  loadFx();
  loadForecast();
  /* La guía se actualiza sola: cada vez que se abre o se vuelve a ella, busca si hay una versión nueva;
     si la hay, recarga la página una vez para mostrarla. */
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    const habia = !!navigator.serviceWorker.controller;
    let recargo = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!habia || recargo) return;
      recargo = true;
      location.reload();
    });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
      const buscar = () => reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") buscar(); });
      setInterval(buscar, 30 * 60 * 1000);
    }).catch(() => {});
  }
})();
