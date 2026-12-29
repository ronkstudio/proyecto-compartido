/* Desafíos por ciudad (tarjeta #471): retos pensados para chicos, con lugares que ya están en la guía.
   - Los retos de cada ciudad están en data/desafios.js; acá están los modelos (ícono, título y texto), que se traducen una sola vez.
   - Cada reto se cumple marcando "Ya fui" en sus lugares, como el resto del pasaporte. Al cumplirlo se gana su sello:
     app.js suma estos retos a los sellos de la ciudad (window.GUIA_VISTAS.desafiosSellos) y los cuenta con "ids".
   - Si una revisión saca un lugar, se cuenta sobre los que quedan, así ningún sello queda imposible.
   La pantalla es #/desafios y se entra desde el pasaporte. */
(() => {
  "use strict";
  const V = window.GUIA_VISTAS = window.GUIA_VISTAS || {};
  const MODELOS = {
    iconos: { icon: "📸", t: "Cazador de íconos", d: "Encontrá estos lugares famosos y sacate una foto en cada uno." },
    mirador: { icon: "🔭", t: "Subí a un mirador", d: "Mirá la ciudad desde arriba y tratá de encontrar dónde dormís." },
    museo: { icon: "🦕", t: "Detective de museos", d: "Entrá y elegí lo que más te guste de todo el museo." },
    parque: { icon: "🌳", t: "A jugar al parque", d: "Un rato al aire libre para correr, jugar y descansar." },
    comida: { icon: "🍽️", t: "Probá la comida típica", d: "Sentate a comer algo bien de esta ciudad." },
    dulce: { icon: "🍦", t: "Algo dulce", d: "Un helado, una torta o un dulce típico de la ciudad." },
    mercado: { icon: "🧺", t: "Día de mercado", d: "Recorré un mercado y mirá qué compra la gente de acá." },
    historia: { icon: "🏰", t: "Viaje al pasado", d: "Lugares con mucha historia: imaginá cómo se vivía antes." },
    agua: { icon: "⛵", t: "Cerca del agua", d: "Río, canal o mar: un paseo junto al agua." },
    animales: { icon: "🐘", t: "Animales y ciencia", d: "Animales, estrellas y experimentos para descubrir cosas nuevas." },
    cupulas: { icon: "⛪", t: "Torres y cúpulas", d: "Edificios enormes para mirar hacia arriba. Adentro se entra en silencio." },
    barrio: { icon: "🏘️", t: "Paseo por el barrio", d: "Caminá por estas calles y plazas con mucho color." }
  };
  const ciudad = window.GUIA_CIUDAD && window.GUIA_CIUDAD.id;
  const filas = ((window.DESAFIOS || {})[ciudad] || []).filter(f => MODELOS[f[0]]);
  let retos = [];

  /* Los llama app.js apenas arma la lista de lugares: devuelve los sellos de los retos. */
  V.desafiosSellos = byId => {
    retos = filas.map(f => {
      const M = MODELOS[f[0]], ids = f[2].filter(i => byId[i]);
      return ids.length ? { id: "desafio-" + f[0], icon: M.icon, name: M.t, desc: M.d, n: Math.min(f[1], ids.length), ids } : null;
    }).filter(Boolean);
    return retos;
  };

  const A = () => window.GUIA_APP;
  const hechos = r => r.ids.filter(i => A().prefs.visited[i]).length;
  const volver = '<p><a class="link" href="#/pasaporte">← Pasaporte</a></p>';

  V.desafios = () => {
    const a = A(), esc = a.esc;
    if (!retos.length) return volver + '<div class="empty"><em>🏅</em><b>Todavía no hay desafíos para esta ciudad</b><p>Mientras tanto, seguí sumando sellos en el pasaporte.</p></div>';
    const listos = retos.filter(r => hechos(r) >= r.n).length;
    return volver + '<h1 class="page-title"><span aria-hidden="true">🏅 </span>Desafíos</h1>' +
      '<p class="page-sub">Retos para hacer en familia. Tocá "Marcar que fui" en cada lugar: cuando completás un reto, ganás su sello en el pasaporte.</p>' +
      '<div class="pass-top des-top"><div><b>' + listos + "/" + retos.length + "</b><span>Desafíos cumplidos</span></div></div>" +
      '<div class="des-lista">' + retos.map(r => {
        const c = Math.min(hechos(r), r.n), ok = c >= r.n;
        return '<details class="des' + (ok ? " hecho" : "") + '"' + (ok ? "" : " open") + '><summary><em aria-hidden="true">' + r.icon + "</em><span><b>" + esc(r.name) + "</b><span>" + esc(r.desc) + "</span></span>" +
          '<i>' + (ok ? '<span aria-hidden="true">🏅</span>' : '<b class="des-num">' + c + "/" + r.n + "</b>") + "</i></summary>" +
          (ok ? '<p class="des-ok">¡Sello conseguido!</p>' : "") +
          '<ul class="des-lugares">' + r.ids.map(i => {
            const p = a.byId[i], v = !!a.prefs.visited[i];
            return '<li><a class="link" href="#/lugar/' + i + '">' + esc(p.name) + '</a><button class="btn visit" data-visit="' + i + '" aria-pressed="' + v + '">' + (v ? "✓ Ya fui" : "☐ Marcar que fui") + "</button></li>";
          }).join("") + "</ul></details>";
      }).join("") + "</div>";
  };
  /* Entrada desde el pasaporte. */
  V.desafiosCta = () => !retos.length ? "" :
    '<a class="cta des-cta" href="#/desafios"><span><b><span aria-hidden="true">🏅 </span>Desafíos</b><span>Retos para chicos y grandes: cumplilos y ganá más sellos.</span></span><i aria-hidden="true">→</i></a>';

  /* Al marcar "Ya fui" en esta pantalla, app.js guarda y avisa; después se vuelve a dibujar para que se vea el avance. */
  document.addEventListener("click", e => {
    const a = A();
    if (a && e.target.closest("[data-visit]") && a.route().name === "desafios") setTimeout(() => a.rerender(), 0);
  });
})();
