/* Mini curso de idioma (tarjeta #465): cinco minutos por día antes del viaje.

   - Las frases van por idioma, no por ciudad: data/curso/<idioma>.js (se baja solo el que hace falta, la primera vez que se abre el curso).
     Así Roma, Florencia, Milán y Venecia comparten el de italiano.
   - Cada idioma tiene las mismas frases (las claves de FR, con su significado en castellano): el significado se traduce una sola vez
     para los 8 idiomas de la guía y sirve para todos los cursos.
   - Seis lecciones fijas y, en las ciudades con alfabeto latino, una más con las "Frases para defenderte" que la guía ya tenía de la ciudad.
   - El audio es la voz del teléfono (speechSynthesis): no hay servidor ni grabaciones. Si el teléfono no tiene voz para ese idioma, no se muestra el botón.
   - El progreso queda en el celular, por idioma (lo que hiciste para Roma sirve para Milán).
   - No sale si el idioma de la ciudad es el mismo con el que se usa la guía.
   La pantalla la dibuja app.js con window.GUIA_VISTAS.curso; los datos de la ciudad llegan por window.GUIA_APP. */
(() => {
  "use strict";
  const V = window.GUIA_VISTAS = window.GUIA_VISTAS || {};

  /* Qué significa cada frase. Las mismas claves en todos los archivos de data/curso/. */
  const FR = {
    hola: "Hola", buendia: "Buenos días", gracias: "Gracias", porfavor: "Por favor", perdon: "Perdón, disculpe", chau: "Chau", noentiendo: "No entiendo",
    cafe: "Un café, por favor", agua: "Agua, por favor", cerveza: "Una cerveza, por favor", mesa: "Una mesa para dos, por favor", cuenta: "La cuenta, por favor", rico: "¡Está riquísimo!",
    metro: "¿Dónde está el metro?", boleto: "Un boleto, por favor", direccion: "A esta dirección, por favor", lejos: "¿Está lejos?", izquierda: "A la izquierda", derecha: "A la derecha",
    n1: "1", n2: "2", n3: "3", n4: "4", n5: "5", n10: "10",
    cuanto: "¿Cuánto cuesta?", mirando: "Solo estoy mirando, gracias", llevo: "Me llevo esto", caro: "Es muy caro", bolsa: "¿Me da una bolsa?", tarjeta: "¿Puedo pagar con tarjeta?",
    ayuda: "¡Ayuda!", medico: "Necesito un médico", policia: "¡Llamen a la policía!", perdido: "Me perdí", hospital: "¿Dónde está el hospital?", robaron: "Me robaron"
  };
  const LECCIONES = [
    { id: "saludar", icon: "👋", t: "Saludar", f: ["hola", "buendia", "gracias", "porfavor", "perdon", "chau", "noentiendo"] },
    { id: "bar", icon: "☕", t: "En un bar", f: ["cafe", "agua", "cerveza", "mesa", "cuenta", "rico"] },
    { id: "moverse", icon: "🚇", t: "Moverse", f: ["metro", "boleto", "direccion", "lejos", "izquierda", "derecha"] },
    { id: "numeros", icon: "🔢", t: "Números", f: ["n1", "n2", "n3", "n4", "n5", "n10"] },
    { id: "compras", icon: "🛍️", t: "De compras", f: ["cuanto", "mirando", "llevo", "caro", "bolsa", "tarjeta"] },
    { id: "emergencias", icon: "🆘", t: "Emergencias", f: ["ayuda", "medico", "policia", "perdido", "hospital", "robaron"] }
  ];
  const NOMBRE = {
    es: "Castellano", en: "Inglés", "pt-BR": "Portugués de Brasil", "pt-PT": "Portugués de Portugal", fr: "Francés", it: "Italiano", de: "Alemán",
    ca: "Catalán", nl: "Neerlandés", el: "Griego", tr: "Turco", hu: "Húngaro", cs: "Checo", ar: "Árabe", th: "Tailandés", ms: "Malayo",
    zh: "Chino mandarín", yue: "Cantonés", ja: "Japonés", ko: "Coreano"
  };
  /* Ciudades donde el curso no sale directo de su "idioma" (data/<ciudad>-local.js). */
  const POR_CIUDAD = { hongkong: "yue", singapur: "en", lisboa: "pt-PT" };
  /* Voz del teléfono por ciudad, cuando cambia el acento (si no, la del archivo del idioma). */
  const VOZ_CIUDAD = { madrid: "es-ES", londres: "en-GB", sidney: "en-AU", singapur: "en-SG" };
  /* Idiomas con alfabeto latino: ahí las frases de la ciudad se pueden leer en voz alta tal cual. */
  const LATINO = ["es", "en", "pt", "fr", "it", "de", "ca", "nl", "tr", "hu", "cs", "ms"];

  const A = () => window.GUIA_APP;
  const ui = () => (window.I18N && window.I18N.lang) || "es";
  const base = c => String(c || "").split("-")[0];
  const cursoDe = () => {
    const a = A(); if (!a) return null;
    let c = POR_CIUDAD[a.CITY_ID] || base(a.LOC.idioma || "es");
    if (c === "pt") c = "pt-BR";
    if (c === "ca" && ui() !== "es") c = "es";   // en Barcelona, a quien no habla castellano le sirve más el castellano
    if (!NOMBRE[c] || base(c) === ui()) return null;
    return c;
  };
  const DATOS = () => window.CURSO_IDIOMAS || {};
  const pedidos = {};
  const cargar = c => {
    if (DATOS()[c] || pedidos[c]) return;
    pedidos[c] = 1;
    const s = document.createElement("script");
    s.src = "data/curso/" + c + ".js";
    s.onload = () => { const a = A(); if (a && a.route().name === "curso") a.rerender(); };
    s.onerror = () => { pedidos[c] = 2; const a = A(); if (a && a.route().name === "curso") a.rerender(); };
    document.head.appendChild(s);
  };

  /* ── Progreso (por idioma) ── */
  const clave = c => "guia.curso." + c;
  const prog = c => Object.assign({ hechas: {}, dias: [] }, A().store.get(clave(c), {}));
  const hoy = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const practicar = (c, leccion) => {
    const p = prog(c);
    if (p.dias.indexOf(hoy()) < 0) p.dias.push(hoy());
    if (leccion) p.hechas[leccion] = 1;
    A().store.set(clave(c), p);
  };

  /* ── Lecciones de este curso ── */
  const ciudadFrases = c => {
    const L = A().LOC;
    if (!(L.frases || []).length || LATINO.indexOf(base(L.idioma)) < 0 || base(L.idioma) !== base(c)) return [];
    return L.frases.map(f => ({ txt: f[0], pron: "", sig: f[1] }));
  };
  const lecciones = c => {
    const d = DATOS()[c];
    const ls = LECCIONES.map(l => ({ id: l.id, icon: l.icon, t: l.t, items: l.f.filter(k => d.f[k]).map(k => ({ txt: d.f[k][0], pron: d.f[k][1] || "", sig: FR[k] })) }));
    const cf = ciudadFrases(c);
    if (cf.length) ls.push({ id: "ciudad", icon: "📍", t: "Frases de esta ciudad", items: cf });
    return ls;
  };

  /* ── Voz del teléfono ── */
  const synth = window.speechSynthesis;
  const n = s => String(s || "").replace("_", "-").toLowerCase();
  const vozTag = c => VOZ_CIUDAD[A().CITY_ID] && base(VOZ_CIUDAD[A().CITY_ID]) === base(c) ? VOZ_CIUDAD[A().CITY_ID] : DATOS()[c].voz;
  const voz = c => {
    if (!synth) return null;
    const vs = synth.getVoices(), t = n(vozTag(c)), d = DATOS()[c];
    return vs.find(v => n(v.lang) === t) || (d.estricto ? (d.otras || []).map(o => vs.find(v => n(v.lang) === n(o))).find(Boolean) : vs.find(v => base(n(v.lang)) === base(t))) || null;
  };
  /* Sin lista de voces (algunos teléfonos la dan tarde) se muestra el botón igual: el teléfono elige por el idioma. */
  const hayVoz = c => !!synth && (!synth.getVoices().length || !!voz(c));
  if (synth && synth.addEventListener) synth.addEventListener("voiceschanged", () => { const a = A(); if (a && a.route().name === "curso" && !juego) a.rerender(); });
  const hablar = (c, txt) => {
    if (!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = vozTag(c); u.rate = 0.85;
    const v = voz(c); if (v) u.voice = v;
    synth.speak(u);
  };

  /* ── Pantallas ── */
  const esc = s => A().esc(s);
  const volver = '<p><a class="link" href="#/info/practica">← Info práctica</a></p>';
  const titulo = c => '<h1 class="page-title"><span aria-hidden="true">🗣️ </span>Mini curso de idioma</h1><p class="curso-idioma">' + esc(NOMBRE[c]) + "</p>";
  const btnVoz = (c, i) => hayVoz(c) ? '<button class="curso-voz" data-curso-hablar="' + i + '" aria-label="Escuchar">🔊</button>' : "";
  let enPantalla = [];   // frases de la pantalla, para el botón de audio y el juego

  const portada = c => {
    const ls = lecciones(c), p = prog(c), hechas = ls.filter(l => p.hechas[l.id]).length;
    const sig = ls.find(l => !p.hechas[l.id]);
    return volver + titulo(c) +
      '<p class="page-sub">Cinco minutos por día antes del viaje: una lección, escuchala y jugá. Queda guardado en este celular.</p>' +
      '<div class="pass-top curso-top"><div><b>' + hechas + "/" + ls.length + "</b><span>Lecciones hechas</span></div><div><b>" + p.dias.length + "</b><span>Días de práctica</span></div>" +
      '<div><b aria-hidden="true">' + (p.dias.indexOf(hoy()) > -1 ? "✅" : "⏳") + "</b><span>" + (p.dias.indexOf(hoy()) > -1 ? "Hoy ya practicaste" : "Hoy todavía no") + "</span></div></div>" +
      (sig ? '<a class="cta curso-cta" href="#/curso/' + sig.id + '"><span><b>Lección de hoy</b><span><span aria-hidden="true">' + sig.icon + " </span>" + esc(sig.t) + '</span></span><i aria-hidden="true">→</i></a>'
        : '<div class="curso-fin"><b>¡Hiciste todas las lecciones!</b><span>Repasá un rato para no olvidarte.</span></div>') +
      '<div class="curso-lecciones">' + ls.map(l => '<a class="curso-leccion' + (p.hechas[l.id] ? " hecha" : "") + '" href="#/curso/' + l.id + '"><em aria-hidden="true">' + l.icon + "</em><b>" + esc(l.t) + "</b><i>" +
        (p.hechas[l.id] ? "✓" : "") + "</i></a>").join("") + "</div>" +
      (hechas ? '<p class="plan-actions"><a class="btn primary" href="#/curso/repaso">Repaso general</a></p>' : "") +
      (hayVoz(c) ? "" : '<p class="curso-nota">Tu teléfono no tiene voz para este idioma, así que no hay audio. Se puede sumar en la configuración de texto a voz del teléfono.</p>') +
      '<p class="curso-nota">La pronunciación es aproximada, para animarte a decirlo. Con una sonrisa y "gracias" ya ganaste la mitad.</p>';
  };

  const leccion = (c, l) => {
    enPantalla = l.items;
    const d = DATOS()[c];
    return '<p><a class="link" href="#/curso">← Mini curso de idioma</a></p><h1 class="page-title"><span aria-hidden="true">' + l.icon + " </span>" + esc(l.t) + '</h1><p class="curso-idioma">' + esc(NOMBRE[c]) + "</p>" +
      '<div class="curso-frases">' + l.items.map((it, i) => '<div class="curso-frase"><div><b data-notr lang="' + esc(d.lang || c) + '">' + esc(it.txt) + "</b>" +
        (it.pron ? '<span class="curso-pron" data-notr>' + esc(it.pron) + "</span>" : "") + '<span class="curso-sig">' + esc(it.sig) + "</span></div>" + btnVoz(c, i) + "</div>").join("") + "</div>" +
      '<div id="curso-juego" class="curso-juego"><p class="plan-actions"><button class="btn primary" data-curso-jugar="' + l.id + '">Practicar: elegí la traducción</button></p></div>';
  };

  /* ── Juego: aparece la frase en el idioma local y hay que elegir qué significa ── */
  let juego = null;
  const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const empezar = (c, id) => {
    const ls = lecciones(c), p = prog(c);
    let items, pool;
    if (id === "repaso") {
      const hechas = ls.filter(l => p.hechas[l.id]);
      pool = [].concat.apply([], (hechas.length ? hechas : ls).map(l => l.items));
      items = mezclar(pool).slice(0, 10);
    } else {
      const l = ls.find(x => x.id === id); if (!l) return;
      pool = l.items; items = mezclar(pool).slice(0, 8);
    }
    juego = { c, id, items, pool, i: 0, bien: 0 };
    pintar();
  };
  const pintar = () => {
    const el = document.getElementById("curso-juego"); if (!el || !juego) return;
    const { c, items, i } = juego, d = DATOS()[c];
    if (i >= items.length) {
      const ok = juego.bien >= Math.ceil(items.length / 2);
      if (ok) practicar(c, juego.id === "repaso" ? null : juego.id); else practicar(c, null);
      el.innerHTML = '<div class="curso-res"><b>' + juego.bien + "/" + items.length + "</b><span>Respuestas bien</span></div>" +
        '<p class="curso-msj">' + (ok ? "¡Muy bien! Lección hecha." : "Casi: escuchá las frases otra vez y volvé a probar.") + "</p>" +
        '<p class="plan-actions"><button class="btn" data-curso-jugar="' + juego.id + '">Jugar otra vez</button><a class="btn primary" href="#/curso">Volver al curso</a></p>';
      if (juego.id === "repaso" && ok) el.querySelector(".curso-msj").textContent = "¡Muy bien!";
      return;
    }
    const it = items[i];
    const otras = mezclar(juego.pool.filter(x => x.sig !== it.sig).map(x => x.sig).filter((s, k, a) => a.indexOf(s) === k)).slice(0, 3);
    juego.ops = mezclar(otras.concat([it.sig]));
    enPantalla = [it];
    el.innerHTML = '<div class="curso-preg"><span class="curso-paso"><b>' + (i + 1) + "/" + items.length + "</b></span>" +
      '<div class="curso-frase grande"><div><b data-notr lang="' + esc(d.lang || c) + '">' + esc(it.txt) + "</b>" + (it.pron ? '<span class="curso-pron" data-notr>' + esc(it.pron) + "</span>" : "") + "</div>" + btnVoz(c, 0) + "</div>" +
      '<p class="curso-q">¿Qué significa?</p><div class="curso-ops">' + juego.ops.map((o, k) => '<button class="curso-op" data-curso-op="' + k + '">' + esc(o) + "</button>").join("") + "</div></div>";
  };
  const responder = k => {
    const el = document.getElementById("curso-juego"); if (!el || !juego || juego.listo) return;
    const it = juego.items[juego.i], ok = juego.ops[k] === it.sig;
    if (ok) juego.bien++;
    el.querySelectorAll("[data-curso-op]").forEach(b => {
      const j = +b.getAttribute("data-curso-op");
      b.disabled = true;
      if (juego.ops[j] === it.sig) b.classList.add("bien"); else if (j === k) b.classList.add("mal");
    });
    juego.listo = true;
    const sig = document.createElement("p");
    sig.className = "plan-actions";
    sig.innerHTML = '<span class="curso-msj">' + (ok ? "¡Bien!" : "No era esa.") + '</span><button class="btn primary" data-curso-sig>Siguiente</button>';
    el.querySelector(".curso-preg").appendChild(sig);
  };

  document.addEventListener("click", e => {
    const c = cursoDe(); if (!c || !DATOS()[c]) return;
    let b;
    if ((b = e.target.closest("[data-curso-hablar]"))) { const it = enPantalla[+b.getAttribute("data-curso-hablar")]; if (it) hablar(c, it.txt); return; }
    if ((b = e.target.closest("[data-curso-jugar]"))) { empezar(c, b.getAttribute("data-curso-jugar")); const el = document.getElementById("curso-juego"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if ((b = e.target.closest("[data-curso-op]"))) { responder(+b.getAttribute("data-curso-op")); return; }
    if (juego && e.target.closest("[data-curso-sig]")) { juego.i++; juego.listo = false; pintar(); }
  });

  V.curso = (api, arg) => {
    juego = null;
    const c = cursoDe();
    if (!c) return volver + '<div class="empty"><em>🗣️</em><b>Ya hablás el idioma de esta ciudad</b><p>El mini curso aparece en las ciudades donde se habla otro idioma.</p></div>';
    if (!DATOS()[c]) {
      cargar(c);
      return volver + titulo(c) + (pedidos[c] === 2 ? '<div class="empty"><em>📶</em><b>No pudimos cargar el curso</b><p>Revisá tu conexión y volvé a intentar.</p></div>' : '<p class="page-sub">Cargando…</p>');
    }
    if (arg === "repaso") {
      enPantalla = [];
      setTimeout(() => empezar(c, "repaso"), 0);
      return '<p><a class="link" href="#/curso">← Mini curso de idioma</a></p><h1 class="page-title"><span aria-hidden="true">🔁 </span>Repaso general</h1><p class="curso-idioma">' + esc(NOMBRE[c]) + '</p><div id="curso-juego" class="curso-juego"></div>';
    }
    const l = arg && lecciones(c).find(x => x.id === arg);
    return l ? leccion(c, l) : portada(c);
  };
  /* Tarjeta de entrada, en Info → Info práctica, arriba de las frases. */
  V.cursoCta = () => !cursoDe() ? "" :
    '<a class="cta curso-cta" href="#/curso"><span><b><span aria-hidden="true">🗣️ </span>Mini curso de idioma</b><span>Cinco minutos por día para animarte a hablar: frases, audio y un juego.</span></span><i aria-hidden="true">→</i></a>';
})();
