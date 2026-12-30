/* Intro animada al entrar a una ciudad y portada que responde al toque (tarjeta #212).

   Intro:
   - Se muestra al llegar a una ciudad desde el globo o desde la lista (js/globo.js y js/ciudad.js dejan "guia.intro" en sessionStorage
     antes de recargar; si no hay recarga, llaman a GUIA_INTRO.play). No se muestra al abrir la app de nuevo ni al recargar.
   - Cada ciudad tiene su dibujo (ARTE), su forma de mostrar el nombre y su salida. Los colores y la letra salen de css/temas.css.
   - Dura unos 2 segundos y se saltea tocando o con cualquier tecla. Con "reducir movimiento" es un fundido corto con el nombre.
   Portada:
   - Al tocar la portada de Inicio salen figuras de la ciudad desde el dedo (monedas en Roma, estrellas en Madrid, etc.).
     En la compu, el dibujo de fondo de la portada se mueve un poco con el mouse. Con "reducir movimiento" no hace nada.
   Estilos: css/intro.css. Solo se anima transform y opacity (y el trazo de algunos dibujos, que es chico). */
(() => {
  "use strict";
  const KEY = "guia.intro";
  const html = document.documentElement;
  const reduced = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const ciudad = () => html.getAttribute("data-ciudad") || "caba";

  /* ── Dibujos de cada ciudad (viewBox 0 0 400 300). Clases de animación en css/intro.css; --d es el retraso. ── */
  const D = (s, n) => "--d:" + (s + (n || 0)).toFixed(2) + "s";
  const rayos = () => { let s = ""; for (let i = 0; i < 16; i++) { const a = i * 22.5, l = i % 2 ? 84 : 104;
    s += '<line x1="200" y1="' + (150 - 58) + '" x2="200" y2="' + (150 - l) + '" transform="rotate(' + a + ' 200 150)"/>'; } return s; };
  const estrella = (x, y, r) => { let p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; p.push((x + rr * Math.cos(a)).toFixed(1) + "," + (y + rr * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(" ") + '"/>'; };
  const ARTE = {
    caba: () => '<g class="a-spin" style="' + D(.05) + '" fill="none" stroke="#f0c45a" stroke-width="6" stroke-linecap="round">' + rayos() + "</g>" +
      '<g class="a-pop" style="' + D(.25) + '"><circle cx="200" cy="150" r="50" fill="#f0c45a"/>' +
      '<g fill="#3b2600"><circle cx="184" cy="142" r="5"/><circle cx="216" cy="142" r="5"/></g>' +
      '<path d="M180 164q20 16 40 0" fill="none" stroke="#3b2600" stroke-width="4" stroke-linecap="round"/></g>' +
      '<g fill="none" stroke="#f0c45a" stroke-width="3.5" stroke-linecap="round">' +
      '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M120 150c0-44-62-44-62 0 0 28 40 28 40 5 0-15-21-15-21 0"/>' +
      '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M280 150c0 44 62 44 62 0 0-28-40-28-40-5 0 15 21 15 21 0"/></g>',
    berlin: () => '<line class="a-draw" style="' + D(0) + '" pathLength="1" x1="10" y1="236" x2="390" y2="236" stroke="#ffd400" stroke-width="4"/>' +
      '<g class="a-tren" style="' + D(.1) + '"><rect x="40" y="146" width="320" height="80" rx="16" fill="#ffd400"/>' +
      '<g fill="#1a1b1d"><rect x="62" y="162" width="44" height="34" rx="5"/><rect x="118" y="162" width="44" height="34" rx="5"/><rect x="178" y="162" width="44" height="64" rx="4"/><rect x="238" y="162" width="44" height="34" rx="5"/><rect x="294" y="162" width="44" height="34" rx="5"/></g>' +
      '<rect x="40" y="208" width="320" height="6" fill="#1a1b1d" opacity=".25"/><circle cx="90" cy="232" r="9" fill="#1a1b1d"/><circle cx="310" cy="232" r="9" fill="#1a1b1d"/></g>',
    paris: () => { let s = '<g fill="none" stroke="#e9c478" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
      '<path class="a-draw" style="' + D(0) + '" pathLength="1" d="M200 22V40M200 40L186 118L166 196L136 276M200 40L214 118L234 196L264 276"/>' +
      '<path class="a-draw" style="' + D(.35) + '" pathLength="1" d="M182 118H218M172 160H228M156 214H244M144 276Q200 226 256 276"/></g><g fill="#fff">';
      const pts = [[120, 60], [282, 70], [150, 110], [252, 128], [100, 170], [300, 176], [130, 240], [276, 236], [200, 96], [210, 180], [170, 54], [240, 46], [86, 112], [318, 120]];
      pts.forEach((p, i) => { s += '<circle class="a-brillo" style="' + D(.6, (i * .11) % .9) + '" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 2.4 : 3.6) + '"/>'; });
      return s + "</g>"; },
    roma: () => { let s = '<g fill="none" stroke="#f6ead8" stroke-width="3">';
      for (let i = 0; i < 7; i++) s += '<path class="a-sube" style="' + D(.04 * i) + '" d="M' + (66 + i * 40) + ' 250V212a14 14 0 0 1 28 0V250"/>';
      for (let i = 0; i < 6; i++) s += '<path class="a-sube" style="' + D(.3 + .04 * i) + '" d="M' + (86 + i * 40) + ' 196V164a12 12 0 0 1 24 0V196"/>';
      s += '<path class="a-draw" style="' + D(.55) + '" pathLength="1" d="M52 252H348M60 200H340M74 150H326"/></g>';
      return s + '<g class="a-moneda" style="' + D(.7) + '"><ellipse cx="200" cy="92" rx="22" ry="22" fill="#e0a13a" stroke="#fff3c4" stroke-width="3"/><text x="200" y="100" text-anchor="middle" font-size="22" font-weight="700" fill="#5c1e14">€</text></g>'; },
    madrid: () => { let s = '<circle class="a-draw" style="' + D(.5) + '" pathLength="1" cx="200" cy="150" r="104" fill="none" stroke="#f2b632" stroke-width="3"/><g fill="#fff">';
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 7, x = 200 + 74 * Math.cos(a), y = 150 + 74 * Math.sin(a);
        const fx = Math.round(Math.cos(a) * 260 + (i % 2 ? 60 : -60)), fy = Math.round(Math.sin(a) * 220 - 40);
        s += '<g class="a-vuela" style="' + D(.06 * i) + ";--fx:" + fx + "px;--fy:" + fy + 'px">' + estrella(x, y, 16) + "</g>"; }
      return s + "</g>"; },
    barcelona: () => { let s = '<circle class="a-pop" style="' + D(.75) + '" cx="336" cy="52" r="28" fill="#f5c331"/><g fill="none" stroke="#fff" stroke-width="2">';
      for (let f = 0; f < 3; f++) for (let c = 0; c < 5; c++) { const x = 60 + c * 56, y = 66 + f * 56, cx = x + 28, cy = y + 28, dist = Math.abs(c - 2) + Math.abs(f - 1);
        s += '<g class="a-gira" style="' + D(.08 * dist) + '"><rect x="' + x + '" y="' + y + '" width="54" height="54" fill="rgba(255,255,255,.06)"/>' +
          '<path d="M' + cx + " " + cy + "C" + (cx - 11) + " " + (cy - 24) + " " + (cx + 11) + " " + (cy - 24) + " " + cx + " " + cy + "C" + (cx + 24) + " " + (cy - 11) + " " + (cx + 24) + " " + (cy + 11) + " " + cx + " " + cy +
          "C" + (cx + 11) + " " + (cy + 24) + " " + (cx - 11) + " " + (cy + 24) + " " + cx + " " + cy + "C" + (cx - 24) + " " + (cy + 11) + " " + (cx - 24) + " " + (cy - 11) + " " + cx + " " + cy + 'Z"/></g>'; }
      return s + "</g>"; },
    amsterdam: () => { const casas = ["M40 250V140h10v-14h10v-14h20v14h10v14h10v110", "M110 250V134q0-14 11-18v-14h18v14q11 4 11 18v116", "M160 250V130q4-26 20-26t20 26v120", "M210 250V140l22-36 22 36v110", "M264 250V134h8v-10h8v-10h16v10h8v10h8v116", "M320 250V140q0-16 20-22 20 6 20 22v110"];
      const colores = ["#ff9b5c", "#fff", "#ffcf9f", "#fff", "#ff8a1f", "#ffe1c4"];
      let s = ""; casas.forEach((d, i) => { s += '<g class="a-salta" style="' + D(.08 * i) + '"><path d="' + d + 'Z" fill="' + colores[i] + '" opacity=".92"/><g fill="#13293a" opacity=".55"><rect x="' + (52 + i * 54 - (i > 4 ? 2 : 0)) + '" y="170" width="10" height="14"/><rect x="' + (70 + i * 54 - (i > 4 ? 2 : 0)) + '" y="170" width="10" height="14"/><rect x="' + (60 + i * 54 - (i > 4 ? 2 : 0)) + '" y="210" width="12" height="40"/></g></g>'; });
      return s + '<g class="a-agua" style="' + D(.5) + '" fill="none" stroke="#8fd3df" stroke-width="4" stroke-linecap="round"><path d="M-40 268q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 284q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" opacity=".6"/></g>'; },
    rio: () => '<circle class="a-amanece" style="' + D(0) + '" cx="250" cy="150" r="46" fill="#ffc21a"/>' +
      '<path class="a-sube" style="' + D(.25) + '" d="M20 246C60 246 74 200 96 196 118 192 126 236 150 236 168 236 176 150 214 120 246 96 262 150 270 186 280 228 300 246 380 246V262H20Z" fill="#00513d"/>' +
      '<g class="a-ola" style="' + D(.45) + '" fill="#fff"><path d="M-80 262C-60 262-60 278-40 278S-20 262 0 262 20 278 40 278 60 262 80 262 100 278 120 278 140 262 160 262 180 278 200 278 220 262 240 262 260 278 280 278 300 262 320 262 340 278 360 278 380 262 400 262 420 278 440 278 460 262 480 262V272C460 272 460 288 440 288S420 272 400 272 380 288 360 288 340 272 320 272 300 288 280 288 260 272 240 272 220 288 200 288 180 272 160 272 140 288 120 288 100 272 80 272 60 288 40 288 20 272 0 272-20 288-40 288-60 272-80 272Z"/></g>',
    bogota: () => '<path class="a-sube" style="' + D(.3) + '" d="M10 272L90 214L130 234L200 172L270 226L320 204L390 272Z" fill="#5d8a6a"/>' +
      '<g class="a-sube" style="' + D(.5) + '" fill="#fcfbf8"><rect x="192" y="160" width="16" height="13"/><path d="M190 160l10-10 10 10z"/></g>' +
      '<g fill="none" stroke="#e9bd4f" stroke-width="4" stroke-linecap="round">' +
      '<path class="a-draw a-espiral" style="' + D(0) + '" pathLength="1" d="M200 106m-6 0a6 6 0 1 1 12 0a15 15 0 1 1-30 0a24 24 0 1 1 48 0a33 33 0 1 1-66 0a42 42 0 1 1 84 0"/>' +
      '<path class="a-izq" style="' + D(.2) + '" d="M0 30l14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14"/>' +
      '<path class="a-der" style="' + D(.2) + '" d="M0 286l14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14 14-14 14 14"/></g>',
    lisboa: () => { let s = "";
      for (let i = 0; i < 4; i++) s += '<g class="a-gira" style="' + D(.07 * i) + '"><rect x="' + (78 + i * 62) + '" y="18" width="56" height="56" fill="#fff" stroke="#9bb5e3" stroke-width="2"/>' +
        '<path d="M' + (106 + i * 62) + ' 24C' + (112 + i * 62) + ' 36 ' + (118 + i * 62) + ' 40 ' + (128 + i * 62) + ' 46 ' + (118 + i * 62) + ' 52 ' + (112 + i * 62) + ' 56 ' + (106 + i * 62) + ' 68 ' + (100 + i * 62) + ' 56 ' + (94 + i * 62) + ' 52 ' + (84 + i * 62) + ' 46 ' + (94 + i * 62) + ' 40 ' + (100 + i * 62) + ' 36 ' + (106 + i * 62) + ' 24Z" fill="#1d4fb0"/><circle cx="' + (106 + i * 62) + '" cy="46" r="5" fill="#f5b800"/></g>';
      return s + '<path class="a-sube" style="' + D(.15) + '" d="M0 300V256L400 156V300Z" fill="rgba(255,255,255,.14)"/>' +
        '<line class="a-draw" style="' + D(.2) + '" pathLength="1" x1="0" y1="252" x2="400" y2="152" stroke="#f5b800" stroke-width="4" stroke-linecap="round"/>' +
        '<g transform="rotate(-14 205 199)"><g class="a-trepa" style="' + D(.35) + '">' +
        '<line x1="205" y1="118" x2="190" y2="138" stroke="#fff" stroke-width="2.5"/><line x1="190" y1="118" x2="222" y2="118" stroke="#fff" stroke-width="2.5"/>' +
        '<rect x="148" y="138" width="114" height="58" rx="10" fill="#f5b800"/><rect x="148" y="176" width="114" height="10" fill="#fff3c4"/>' +
        '<g fill="#0f2a5c"><rect x="158" y="148" width="20" height="20" rx="3"/><rect x="184" y="148" width="20" height="20" rx="3"/><rect x="210" y="148" width="20" height="20" rx="3"/><rect x="236" y="148" width="18" height="20" rx="3"/></g>' +
        '<text x="205" y="193" text-anchor="middle" font-size="9" font-weight="700" fill="#0f2a5c">28</text>' +
        '<circle cx="172" cy="198" r="6" fill="#0f2a5c"/><circle cx="238" cy="198" r="6" fill="#0f2a5c"/></g></g>'; },
    /* Tokio: luna roja, edificios con ventanas que se prenden, la Tokyo Tower que se dibuja, un torii, un cartel de neón y el tren bala. */
    tokio: () => { let s = '<circle class="a-amanece" style="' + D(0) + '" cx="292" cy="92" r="38" fill="#e8402a"/>';
      const ed = [[14, 150, 40], [58, 120, 34], [246, 136, 36], [286, 104, 40], [330, 156, 44], [94, 176, 30]];
      ed.forEach((e, i) => { let v = ""; for (let y = e[1] + 10; y < 236; y += 16) for (let x = e[0] + 6; x < e[0] + e[2] - 8; x += 12) if ((x + y + i) % 3) v += '<rect x="' + x + '" y="' + y + '" width="5" height="7"/>';
        s += '<g class="a-sube" style="' + D(.1 + i * .06) + '"><rect x="' + e[0] + '" y="' + e[1] + '" width="' + e[2] + '" height="' + (252 - e[1]) + '" fill="#0c0a1c" opacity=".85"/><g fill="#ffd27a" opacity=".75">' + v + "</g></g>"; });
      return s + '<path class="a-draw" style="' + D(.25) + '" pathLength="1" d="M168 252L196 66H204L232 252M176 206H224M186 142H214M190 112H210M196 66V46" fill="none" stroke="#ff5a3c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<g class="a-pop" style="' + D(.45) + '"><rect x="36" y="160" width="108" height="8" rx="3" fill="#1b1530"/><g fill="#e8402a"><rect x="40" y="168" width="100" height="8"/><rect x="50" y="184" width="80" height="7"/><rect x="60" y="176" width="9" height="76"/><rect x="111" y="176" width="9" height="76"/></g></g>' +
        '<g class="a-neon" style="' + D(.6) + '"><rect x="336" y="104" width="28" height="64" rx="5" fill="rgba(255,61,127,.15)" stroke="#ff3d7f" stroke-width="3"/>' +
        '<text x="350" y="132" font-size="19" font-weight="700" text-anchor="middle" fill="#ffd0e0">東</text><text x="350" y="158" font-size="19" font-weight="700" text-anchor="middle" fill="#ffd0e0">京</text></g>' +
        '<line x1="0" y1="276" x2="400" y2="276" stroke="rgba(255,255,255,.35)" stroke-width="2"/>' +
        '<g class="a-tren" style="' + D(.3) + '"><path d="M10 274C18 258 52 252 96 251H392V274Z" fill="#f4f6fb"/><rect x="70" y="266" width="322" height="4" fill="#1f4fbf"/>' +
        '<g fill="#1b1530"><path d="M44 262C54 256 70 255 86 255V261H44Z"/><rect x="104" y="256" width="12" height="6" rx="2"/><rect x="124" y="256" width="12" height="6" rx="2"/><rect x="144" y="256" width="12" height="6" rx="2"/>' +
        '<rect x="164" y="256" width="12" height="6" rx="2"/><rect x="184" y="256" width="12" height="6" rx="2"/><rect x="204" y="256" width="12" height="6" rx="2"/><rect x="224" y="256" width="12" height="6" rx="2"/><rect x="244" y="256" width="12" height="6" rx="2"/></g></g>'; },
    /* Pekín (tarjeta #247): sol dorado, la puerta de Tiananmen que sube con sus techos amarillos, faroles rojos,
       la Gran Muralla que se dibuja sobre las sierras y un barrilete que entra volando. */
    pekin: () => {
      const farol = (x, y, n) => '<g class="a-pop" style="' + D(.5, n) + '"><line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (y - 18) + '" stroke="#f0b323" stroke-width="2"/>' +
        '<rect x="' + (x - 9) + '" y="' + (y - 22) + '" width="18" height="5" rx="1" fill="#f0b323"/><ellipse cx="' + x + '" cy="' + y + '" rx="15" ry="18" fill="#d8281c"/>' +
        '<path d="M' + (x - 7) + " " + (y - 16) + "Q" + (x - 12) + " " + y + " " + (x - 7) + " " + (y + 16) + "M" + (x + 7) + " " + (y - 16) + "Q" + (x + 12) + " " + y + " " + (x + 7) + " " + (y + 16) + '" fill="none" stroke="#8f1d12" stroke-width="1.5"/>' +
        '<rect x="' + (x - 9) + '" y="' + (y + 16) + '" width="18" height="5" rx="1" fill="#f0b323"/><line x1="' + x + '" y1="' + (y + 21) + '" x2="' + x + '" y2="' + (y + 36) + '" stroke="#f0b323" stroke-width="2.5"/></g>';
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="200" cy="92" r="48" fill="#f0b323" opacity=".9"/>';
      s += '<path class="a-sube" style="' + D(.05) + '" d="M0 300V232Q60 192 120 222T240 210T400 224V300Z" fill="#2e0a08" opacity=".75"/>';
      s += '<path class="a-draw" style="' + D(.2) + '" pathLength="1" d="M0 236Q60 198 120 226T240 214T400 228" fill="none" stroke="#e8cfa4" stroke-width="5" stroke-linecap="round"/>';
      [[58, 205], [176, 214], [318, 211]].forEach((t, i) => { s += '<g class="a-pop" style="' + D(.55, i * .08) + '"><rect x="' + (t[0] - 9) + '" y="' + (t[1] - 14) + '" width="18" height="16" fill="#e8cfa4"/>' +
        '<path d="M' + (t[0] - 9) + " " + (t[1] - 14) + "v-4h4v4h3v-4h4v4h3v-4h4v4" + '" fill="#e8cfa4"/></g>'; });
      let puertas = ""; [134, 164, 194, 224, 254].forEach(x => { puertas += '<path d="M' + x + " 252V238a6 6 0 0 1 12 0V252Z" + '"/>'; });
      s += '<g class="a-sube" style="' + D(.15) + '"><rect x="112" y="214" width="176" height="38" fill="#8f1d12"/><g fill="#2e0a08">' + puertas + "</g>" +
        '<rect x="132" y="176" width="136" height="38" fill="#b3261e"/><g stroke="#7a1712" stroke-width="3">' +
        [148, 168, 188, 212, 232, 252].map(x => '<line x1="' + x + '" y1="178" x2="' + x + '" y2="214"/>').join("") + "</g>" +
        '<path d="M108 182Q124 172 140 170H260Q276 172 292 182L284 184H116Z" fill="#e8a823"/>' +
        '<rect x="150" y="146" width="100" height="26" fill="#b3261e"/>' +
        '<path d="M126 152Q144 140 160 137H240Q256 140 274 152L266 154H134Z" fill="#e8a823"/><rect x="164" y="128" width="72" height="10" rx="2" fill="#e8a823"/>' +
        '<rect x="186" y="186" width="28" height="22" fill="#f6ead2"/><circle cx="200" cy="197" r="6" fill="#b3261e"/></g>';
      s += farol(58, 74, 0) + farol(342, 74, .12) + farol(96, 46, .24);
      s += '<g class="a-vuela" style="' + D(.4) + ';--fx:-160px;--fy:130px"><path d="M318 34L340 56L318 90L296 56Z" fill="#f0b323" stroke="#8f1d12" stroke-width="2"/>' +
        '<path d="M296 56H340M318 34V90" stroke="#8f1d12" stroke-width="1.5"/><path d="M318 90q-8 14 0 24t0 26" fill="none" stroke="#d8281c" stroke-width="2.5" stroke-linecap="round"/></g>';
      return s;
    },
    /* Londres (tarjeta #246): la London Eye que gira, el Big Ben que sube y marca la hora, el Támesis, un colectivo rojo de dos pisos y lluvia. */
    londres: () => { let s = '<g class="a-spin" style="' + D(0) + '"><g fill="none" stroke="#dfe6ee"><circle cx="86" cy="150" r="62" stroke-width="3"/>';
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x = (86 + 62 * Math.cos(a)).toFixed(1), y = (150 + 62 * Math.sin(a)).toFixed(1);
        s += '<line x1="86" y1="150" x2="' + x + '" y2="' + y + '" stroke-width="1.2"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="#dfe6ee" stroke="none"/>'; }
      s += '</g></g><path class="a-sube" style="' + D(.1) + '" d="M86 150L62 256M86 150L110 256" stroke="#dfe6ee" stroke-width="4" stroke-linecap="round"/>' +
        '<g class="a-sube" style="' + D(.15) + '"><rect x="296" y="80" width="40" height="176" fill="#c9a66b"/><path d="M292 80H340L316 22Z" fill="#8a6d3f"/>' +
        '<circle cx="316" cy="106" r="14" fill="#fff8e6" stroke="#5b4422" stroke-width="2"/><g fill="#5b4422" opacity=".45"><rect x="303" y="140" width="8" height="26"/><rect x="321" y="140" width="8" height="26"/><rect x="303" y="182" width="8" height="26"/><rect x="321" y="182" width="8" height="26"/></g></g>' +
        '<path class="a-draw" style="' + D(.7) + '" pathLength="1" d="M316 96V106L323 110" fill="none" stroke="#1a2029" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fb1c9" stroke-width="4" stroke-linecap="round"><path d="M-40 276q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 290q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" opacity=".6"/></g>' +
        '<g class="a-tren" style="' + D(.3) + '"><rect x="132" y="180" width="144" height="76" rx="10" fill="#c8102e"/><rect x="132" y="216" width="144" height="5" fill="#f2efe6"/>' +
        '<g fill="#1a2029" opacity=".85"><rect x="142" y="188" width="22" height="20" rx="3"/><rect x="170" y="188" width="22" height="20" rx="3"/><rect x="198" y="188" width="22" height="20" rx="3"/><rect x="226" y="188" width="22" height="20" rx="3"/><rect x="254" y="188" width="14" height="20" rx="3"/>' +
        '<rect x="142" y="228" width="22" height="18" rx="3"/><rect x="170" y="228" width="22" height="18" rx="3"/><rect x="198" y="228" width="22" height="18" rx="3"/><rect x="236" y="226" width="20" height="30" rx="2"/></g>' +
        '<circle cx="160" cy="258" r="9" fill="#1a2029"/><circle cx="252" cy="258" r="9" fill="#1a2029"/></g><g class="a-lluvia" style="' + D(.2) + '" stroke="#bcd3e6" stroke-width="2" stroke-linecap="round">';
      for (let i = 0; i < 26; i++) { const x = (i * 67) % 400 + 6, y = (i * 41) % 170 + 4; s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x - 4) + '" y2="' + (y + 12) + '"/>'; }
      return s + "</g>"; },
    /* Bangkok (tarjeta #258): el sol que se pone sobre el río, Wat Arun que sube con sus torres de porcelana,
       el contorno que se dibuja, el agua del Chao Phraya y un tuk-tuk rosa que cruza. */
    bangkok: () => {
      const prang = (x, b, w, h, n) => { const t = b - h; let p = '<g class="a-sube" style="' + D(.12 + n) + '"><path d="M' + (x - w) + " " + b + "L" + (x - w * .62) + " " + (b - h * .45) + "L" + (x - w * .3) + " " + (b - h * .8) + "L" + x + " " + t +
        "L" + (x + w * .3) + " " + (b - h * .8) + "L" + (x + w * .62) + " " + (b - h * .45) + "L" + (x + w) + " " + b + 'Z" fill="#f3e6d8"/><g fill="#5fbfb4">';
        for (let i = 1; i < 5; i++) { const y = b - h * i * .18, ww = w * (1 - i * .19); p += '<rect x="' + (x - ww) + '" y="' + (y - 3) + '" width="' + (ww * 2) + '" height="4" rx="2"/>'; }
        return p + '</g><g fill="#ff7ab6">' + [.3, .55].map(k => '<circle cx="' + x + '" cy="' + (b - h * k) + '" r="' + (w * .14) + '"/>').join("") + "</g></g>"; };
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="200" cy="150" r="64" fill="#ff8a4c" opacity=".85"/>';
      s += prang(110, 238, 22, 92, .14) + prang(290, 238, 22, 92, .2) + prang(200, 238, 40, 186, 0);
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M40 238H360" fill="none" stroke="#f3e6d8" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#7fd1c6" stroke-width="4" stroke-linecap="round"><path d="M-40 258q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 276q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" opacity=".6"/></g>';
      s += '<g class="a-tren" style="' + D(.3) + '"><g transform="translate(0 -20) scale(.9)" transform-origin="290 238"><path d="M236 252V214Q236 204 246 204H318Q332 204 336 216L344 252Z" fill="#e0157a"/><rect x="240" y="200" width="98" height="8" rx="4" fill="#0e2f33"/>' +
        '<path d="M300 212H326L332 236H300Z" fill="#0e2f33" opacity=".75"/><rect x="246" y="220" width="40" height="6" rx="3" fill="#fff" opacity=".85"/>' +
        '<circle cx="252" cy="256" r="11" fill="#0e2f33"/><circle cx="252" cy="256" r="4" fill="#f3e6d8"/><circle cx="330" cy="256" r="11" fill="#0e2f33"/><circle cx="330" cy="256" r="4" fill="#f3e6d8"/></g></g>';
      return s;
    },
    /* Nueva York (tarjeta #272): la luna, los rascacielos que suben uno tras otro (el Empire State en el medio, con su antena),
       el Puente de Brooklyn que se dibuja, el East River y un taxi amarillo que cruza. */
    nuevayork: () => {
      const edif = (x, w, h, n, c) => { let p = '<g class="a-sube" style="' + D(.1 + n) + '"><rect x="' + x + '" y="' + (230 - h) + '" width="' + w + '" height="' + h + '" fill="' + c + '"/><g fill="#ffd98a" opacity=".7">';
        for (let y = 236 - h; y < 222; y += 14) for (let xx = x + 5; xx < x + w - 6; xx += 10) if ((xx * 7 + y * 3) % 5 > 1) p += '<rect x="' + xx + '" y="' + y + '" width="4" height="6"/>';
        return p + "</g></g>"; };
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="64" r="26" fill="#e8eef5" opacity=".9"/>';
      s += edif(24, 42, 110, .1, "#2a3a52") + edif(70, 36, 150, .2, "#33465f") + edif(276, 40, 128, .18, "#2a3a52") + edif(320, 52, 96, .08, "#33465f");
      s += '<g class="a-sube" style="' + D(.12) + '"><path d="M164 230V112H174V92H184V70H196V40H200V18H202V40H206V70H218V92H228V112H238V230Z" fill="#3e5674"/><g fill="#ffd98a" opacity=".75">';
      for (let y = 120; y < 222; y += 14) for (let x = 170; x < 232; x += 10) if ((x + y) % 3) s += '<rect x="' + x + '" y="' + y + '" width="4" height="6"/>';
      s += '</g></g><g class="a-sube" style="' + D(.25) + '"><path d="M114 230V100Q132 70 150 100V230Z" fill="#46617f"/><path d="M118 100Q132 78 146 100M122 88Q132 72 142 88" fill="none" stroke="#dfe6ee" stroke-width="2"/><path d="M132 74V52" stroke="#dfe6ee" stroke-width="2.4"/></g>';
      s += '<g fill="none" stroke="#dfe6ee" stroke-width="3" stroke-linecap="round"><path class="a-draw" style="' + D(.5) + '" pathLength="1" d="M0 250H400"/>' +
        '<path class="a-draw" style="' + D(.6) + '" pathLength="1" d="M90 250V206M86 206H94M310 250V206M306 206H314"/>' +
        '<path class="a-draw" style="' + D(.7) + '" pathLength="1" stroke-width="1.6" d="M0 236Q45 246 90 208Q200 252 310 208Q355 246 400 236"/></g>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#7ec9b8" stroke-width="4" stroke-linecap="round"><path d="M-40 270q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 288q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" opacity=".6"/></g>';
      s += '<g class="a-tren" style="' + D(.3) + '"><path d="M150 248V236Q150 230 156 230H170L178 220H214L224 230H244Q250 230 250 236V248Z" fill="#f2b705"/><rect x="190" y="214" width="16" height="6" rx="1" fill="#1a2029"/>' +
        '<path d="M182 223H196V230H176ZM200 223H213L220 230H200Z" fill="#1a2029" opacity=".8"/><rect x="150" y="238" width="100" height="3" fill="#1a2029" opacity=".5"/>' +
        '<circle cx="170" cy="249" r="8" fill="#1a2029"/><circle cx="230" cy="249" r="8" fill="#1a2029"/></g>';
      return s;
    },
    /* Estambul (tarjeta #274): la luna creciente sobre el Bósforo, la cúpula de Santa Sofía con sus minaretes que suben,
       la Torre de Gálata, el contorno que se dibuja, el agua y un ferry que cruza. */
    estambul: () => {
      const minarete = (x, h, n) => '<g class="a-sube" style="' + D(.1 + n) + '"><rect x="' + (x - 4) + '" y="' + (240 - h) + '" width="8" height="' + h + '" fill="#e9dccb"/><rect x="' + (x - 7) + '" y="' + (240 - h * .68) + '" width="14" height="4" fill="#cbb89f"/><path d="M' + (x - 4) + " " + (240 - h) + "L" + x + " " + (240 - h - 24) + "L" + (x + 4) + " " + (240 - h) + 'Z" fill="#5fc4d2"/></g>';
      let s = '<path class="a-amanece" style="' + D(0) + '" d="M318 40A30 30 0 1 0 340 92A24 24 0 1 1 318 40Z" fill="#f4e9da" opacity=".92"/>';
      s += minarete(92, 110, .16) + minarete(308, 110, .2) + minarete(130, 86, .24) + minarete(270, 86, .28);
      s += '<g class="a-sube" style="' + D(.12) + '"><path d="M140 240V176Q140 120 200 120Q260 120 260 176V240Z" fill="#e9dccb"/><path d="M150 176Q150 134 200 134Q250 134 250 176Z" fill="#cbb89f" opacity=".55"/><path d="M200 120V104" stroke="#e9dccb" stroke-width="3"/><circle cx="200" cy="100" r="4" fill="#ff8f6b"/>' +
        '<g fill="#0a2a3a" opacity=".6"><rect x="158" y="190" width="10" height="22" rx="5"/><rect x="178" y="190" width="10" height="22" rx="5"/><rect x="212" y="190" width="10" height="22" rx="5"/><rect x="232" y="190" width="10" height="22" rx="5"/></g></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M52 240V150H66V240ZM48 150H70L59 128Z" fill="#cbb89f"/></g>';
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 240H380" fill="none" stroke="#f4e9da" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#5fc4d2" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 280q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" opacity=".6"/></g>';
      s += '<g class="a-tren" style="' + D(.3) + '"><path d="M150 258L160 242H252L262 258Z" fill="#f4e9da"/><rect x="168" y="232" width="70" height="10" rx="2" fill="#d8322a"/><rect x="196" y="222" width="14" height="10" fill="#d8322a"/><rect x="199" y="212" width="8" height="10" fill="#0a2a3a"/>' +
        '<g fill="#0a2a3a" opacity=".8"><circle cx="178" cy="250" r="3"/><circle cx="196" cy="250" r="3"/><circle cx="214" cy="250" r="3"/><circle cx="232" cy="250" r="3"/></g></g>';
      return s;
    },
    /* Dubái (tarjeta #278): el sol sobre el Golfo, el Burj Khalifa que sube con su aguja, otras torres, la vela del Burj Al Arab,
       el contorno que se dibuja, el agua y un dhow (barco de madera) que cruza. */
    dubai: () => {
      const torre = (x, w, h, n, c) => '<g class="a-sube" style="' + D(.1 + n) + '"><rect x="' + x + '" y="' + (240 - h) + '" width="' + w + '" height="' + h + '" fill="' + c + '"/></g>';
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="96" r="40" fill="#ff9a5c" opacity=".85"/>';
      s += torre(40, 30, 70, .2, "#2f4a63") + torre(76, 26, 100, .16, "#3a5873") + torre(262, 28, 90, .22, "#2f4a63") + torre(300, 34, 60, .26, "#3a5873");
      s += '<g class="a-sube" style="' + D(.1) + '"><path d="M178 240L184 150L190 122L194 90L198 50L200 14L202 50L206 90L210 122L216 150L222 240Z" fill="#e9eef2"/>' +
        '<path d="M200 14V50M192 110H208M188 150H212" stroke="#9fb4c4" stroke-width="2" fill="none"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M126 240Q112 170 140 110Q150 170 160 240Z" fill="#f4f7f9"/><path d="M126 240H160" stroke="#9fb4c4" stroke-width="3"/></g>';
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 240H380" fill="none" stroke="#f1e6d4" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#5fd0c8" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 280q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-tren" style="' + D(.3) + '"><path d="M150 258Q158 244 176 244H240L262 230L254 258Z" fill="#c4642f"/><rect x="174" y="236" width="60" height="8" rx="2" fill="#f1e6d4"/>' +
        '<path d="M205 236V196L232 236Z" fill="#f1e6d4" opacity=".9"/></g>';
      return s;
    },
    /* Singapur (tarjeta #280): la luna, las tres torres con el barco arriba de Marina Bay Sands, los superárboles,
       la línea de la bahía, el agua y un bumboat (barquito) que cruza. */
    singapur: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="78" cy="80" r="30" fill="#f6e9f4" opacity=".9"/>';
      [166, 226, 286].forEach((x, i) => { s += '<g class="a-sube" style="' + D(.1 + i * .07) + '"><path d="M' + x + ' 240L' + (x + 6) + ' 100H' + (x + 28) + 'L' + (x + 34) + ' 240Z" fill="#dfeee8"/><path d="M' + (x + 17) + ' 104V240" stroke="#8fb8aa" stroke-width="2"/></g>'; });
      s += '<g class="a-sube" style="' + D(.34) + '"><path d="M150 96H340Q336 82 312 82H170Q154 84 150 96Z" fill="#f4faf7"/></g>';
      const arbol = (x, h, n) => '<g class="a-sube" style="' + D(n) + '"><path d="M' + (x - 4) + ' 240L' + (x - 2) + ' ' + (240 - h) + 'H' + (x + 2) + 'L' + (x + 4) + ' 240Z" fill="#c25aa8"/>' +
        '<path d="M' + x + ' ' + (244 - h) + 'L' + (x - 22) + ' ' + (222 - h) + 'M' + x + ' ' + (244 - h) + 'L' + (x - 8) + ' ' + (216 - h) + 'M' + x + ' ' + (244 - h) + 'L' + (x + 8) + ' ' + (216 - h) + 'M' + x + ' ' + (244 - h) + 'L' + (x + 22) + ' ' + (222 - h) + '" stroke="#ef8fd0" stroke-width="3" fill="none"/>' +
        '<path d="M' + (x - 24) + ' ' + (222 - h) + 'Q' + x + ' ' + (204 - h) + ' ' + (x + 24) + ' ' + (222 - h) + '" stroke="#ef8fd0" stroke-width="3" fill="none"/></g>';
      s += arbol(46, 80, .2) + arbol(98, 108, .26) + arbol(142, 66, .32);
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 240H380" fill="none" stroke="#f4faf7" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#6fd3c4" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 280q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-tren" style="' + D(.3) + '"><path d="M156 246H246L236 262H168Z" fill="#c4462f"/><rect x="174" y="232" width="52" height="14" rx="6" fill="#f4faf7"/><circle cx="238" cy="251" r="3" fill="#f4faf7"/></g>';
      return s;
    },
    /* Seúl (tarjeta #282): la luna, el monte Namsan con su torre, la puerta de un palacio con techo curvo y faroles. */
    seul: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="78" cy="76" r="28" fill="#f2efe6" opacity=".92"/>';
      s += '<g class="a-sube" style="' + D(.1) + '"><path d="M170 240Q250 130 300 130T400 240Z" fill="#2f6b66"/></g>';
      s += '<g class="a-sube" style="' + D(.22) + '"><path d="M297 134L299 70H305L307 134Z" fill="#e8eef0"/><rect x="290" y="82" width="24" height="16" rx="6" fill="#c4505a"/><path d="M302 70V40" stroke="#e8eef0" stroke-width="3"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><rect x="62" y="196" width="156" height="44" fill="#b8404a"/>' +
        [74, 106, 164, 196].map(x => '<rect x="' + x + '" y="200" width="10" height="40" fill="#7d252e"/>').join("") +
        '<path d="M124 240V220Q140 202 156 220V240Z" fill="#2b1d1f"/><rect x="56" y="188" width="168" height="10" fill="#1d7a6e"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M30 188Q58 184 84 160H196Q222 184 250 188Q230 194 214 190H66Q50 194 30 188Z" fill="#232d3b"/><path d="M84 160H196" stroke="#e8eef0" stroke-width="5" stroke-linecap="round"/></g>';
      const farol = (x, n) => '<g class="a-amanece" style="' + D(n) + '"><path d="M' + x + ' 120V138" stroke="#e8eef0" stroke-width="1.5"/><rect x="' + (x - 9) + '" y="138" width="18" height="12" fill="#c4505a"/><rect x="' + (x - 9) + '" y="150" width="18" height="12" fill="#2f5fa8"/></g>';
      s += farol(130, .5) + farol(168, .58) + farol(206, .66);
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 240H380" fill="none" stroke="#e8eef0" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#6fb7c4" stroke-width="4" stroke-linecap="round"><path d="M-40 264q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Ciudad de México (tarjeta #284): el sol, un volcán nevado, la pirámide escalonada, la columna del Ángel,
       una tira de papel picado y una trajinera que cruza el canal. */
    cdmx: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="76" cy="92" r="30" fill="#ffb38a" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.1) + '"><path d="M150 240L270 118L292 130L306 120L400 240Z" fill="#5a4a7e"/><path d="M248 140L270 118L292 130L306 120L326 146L308 140L292 152L276 138Z" fill="#f4eef8"/></g>';
      s += '<g class="a-sube" style="' + D(.24) + '" fill="#c8693f"><path d="M30 240V220H44V200H58V180H72V164H128V180H142V200H156V220H170V240Z"/><path d="M88 240V164H112V240Z" fill="#e08a5c"/><rect x="86" y="150" width="28" height="14"/></g>';
      s += '<g class="a-sube" style="' + D(.34) + '"><rect x="328" y="120" width="10" height="120" fill="#f4eef8"/><rect x="320" y="226" width="26" height="14" fill="#d9cfe4"/><path d="M333 120L318 96Q330 102 331 108L333 88L335 108Q336 102 348 96Z" fill="#ffd9c2"/></g>';
      s += '<g class="a-amanece" style="' + D(.45) + '"><path d="M10 40Q200 66 390 40" fill="none" stroke="#f4eef8" stroke-width="1.5"/>' +
        [[30, 43, "#e5398a"], [86, 49, "#2fb3a3"], [142, 52, "#ff7a3d"], [198, 53, "#8e5bd0"], [254, 52, "#e5398a"], [310, 49, "#2fb3a3"]].map(p => '<path d="M' + p[0] + ' ' + p[1] + 'h30v24l-5 6-5-6-5 6-5-6-5 6-5-6Z" fill="' + p[2] + '"/>').join("") + '</g>';
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 240H380" fill="none" stroke="#f4eef8" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#6fd3c4" stroke-width="4" stroke-linecap="round"><path d="M-40 266q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 284q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-tren" style="' + D(.3) + '"><path d="M150 250H252L240 264H162Z" fill="#2fb3a3"/><path d="M172 250V232M230 250V232" stroke="#f4eef8" stroke-width="3"/><path d="M164 234Q201 212 238 234Z" fill="#e5398a"/></g>';
      return s;
    },
    /* Hong Kong (tarjeta #296): el Pico, las torres encendidas, un junco de velas rojas y las olas del puerto. */
    hongkong: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="322" cy="62" r="22" fill="#ffd9d2" opacity=".95"/>';
      s += '<path class="a-sube" style="' + D(.08) + '" d="M0 200Q80 74 150 108T262 132Q330 92 400 128V220H0Z" fill="#12645a"/>';
      const torre = (x, y, w, c, n) => '<g class="a-sube" style="' + D(n) + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (222 - y) + '" fill="' + c + '"/><path d="M' + (x + 5) + ' ' + (y + 12) + 'V214M' + (x + w - 5) + ' ' + (y + 12) + 'V214" stroke="#ffe9e4" stroke-width="2" stroke-dasharray="4 7"/></g>';
      s += torre(40, 140, 26, "#2c7f8c", .16) + torre(72, 112, 24, "#1f5b78", .22) + torre(104, 150, 30, "#3a93a0", .28) + torre(262, 88, 26, "#1f5b78", .34) + torre(296, 146, 28, "#2c7f8c", .4) + torre(332, 124, 22, "#3a93a0", .46);
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 224H380" fill="none" stroke="#e9f4f1" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-tren" style="' + D(.3) + '"><path d="M150 248H256L240 266H168Z" fill="#6b3a24"/><path d="M178 246V158M222 246V180" stroke="#f4e6da" stroke-width="3"/><path d="M178 160Q222 178 224 232H178Z" fill="#d12f3a"/><path d="M222 182Q250 196 250 236H222Z" fill="#d12f3a"/><path d="M178 182H212M178 202H220M178 220H223M222 204H243M222 220H249" stroke="#7d141d" stroke-width="1.5"/></g>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#6fd3c4" stroke-width="4" stroke-linecap="round"><path d="M-40 272q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 290q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Milán (tarjeta #301): las agujas del Duomo, un tranvía antiguo y el canal. */
    milan: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="66" cy="66" r="24" fill="#ffb27a" opacity=".95"/>';
      const aguja = (x, y, n) => '<g class="a-sube" style="' + D(n) + '" fill="#f1ece8"><path d="M' + (x - 6) + ' 218V' + (y + 22) + 'L' + x + ' ' + y + 'L' + (x + 6) + ' ' + (y + 22) + 'V218Z"/><circle cx="' + x + '" cy="' + (y - 4) + '" r="2.4" fill="#ff9d66"/></g>';
      s += '<path class="a-sube" style="' + D(.08) + '" d="M96 218V152L200 96L304 152V218Z" fill="#d9d0cc"/>';
      s += aguja(108, 118, .14) + aguja(138, 100, .2) + aguja(170, 80, .26) + aguja(200, 44, .32) + aguja(230, 80, .38) + aguja(262, 100, .44) + aguja(292, 118, .5);
      s += '<g class="a-sube" style="' + D(.4) + '" fill="#7a4152"><path d="M184 218V176Q184 158 200 150Q216 158 216 176V218Z"/><path d="M132 218V182Q132 172 141 168Q150 172 150 182V218ZM250 218V182Q250 172 259 168Q268 172 268 182V218Z"/></g>';
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 224H380" fill="none" stroke="#f1ece8" stroke-width="4" stroke-linecap="round"/>';
      s += '<g class="a-tren" style="' + D(.3) + '"><path d="M142 232Q142 226 150 226H250Q258 226 258 232V262H142Z" fill="#d8581c"/><path d="M142 248H258" stroke="#f1ece8" stroke-width="3"/><path d="M152 232h18v12h-18zM178 232h18v12h-18zM204 232h18v12h-18zM230 232h18v12h-18z" fill="#fff3e6"/><circle cx="164" cy="263" r="7" fill="#1d2233"/><circle cx="236" cy="263" r="7" fill="#1d2233"/></g>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#8fc3d6" stroke-width="4" stroke-linecap="round"><path d="M-40 278q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 294q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Kuala Lumpur (tarjeta #310): las torres gemelas con su puente, palmeras y un hibisco. */
    kualalumpur: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="322" cy="62" r="22" fill="#e8f6f6" opacity=".9"/>';
      const torre = (x, n) => '<g class="a-sube" style="' + D(n) + '"><path d="M' + (x - 26) + ' 250V128H' + (x - 20) + 'V100H' + (x - 14) + 'V78H' + (x - 8) + 'V60L' + x + ' 46L' + (x + 8) + ' 60V78H' + (x + 14) + 'V100H' + (x + 20) + 'V128H' + (x + 26) + 'V250Z" fill="#cfe0e3"/><path d="M' + x + ' 46V22" stroke="#cfe0e3" stroke-width="3"/><path d="M' + (x - 22) + ' 150h44M' + (x - 22) + ' 172h44M' + (x - 22) + ' 194h44M' + (x - 22) + ' 216h44" stroke="#4d7d88" stroke-width="3"/></g>';
      s += torre(160, .12) + torre(240, .2);
      s += '<path class="a-draw" style="' + D(.55) + '" pathLength="1" d="M186 150H214M186 160H214M188 160L200 182L212 160" fill="none" stroke="#f2768f" stroke-width="4"/>';
      const palma = (x, n) => '<g class="a-sube" style="' + D(n) + '" fill="none" stroke="#3fae8c" stroke-width="5" stroke-linecap="round"><path d="M' + x + ' 262Q' + (x + 4) + ' 232 ' + x + ' 204"/><path d="M' + x + ' 204q-18-14-34 0M' + x + ' 204q18-14 34 0M' + x + ' 204q-14-24-30-18M' + x + ' 204q14-24 30-18"/></g>';
      s += palma(70, .34) + palma(330, .4);
      s += '<g class="a-sube" style="' + D(.5) + '" fill="#e8486a">' + [0, 72, 144, 216, 288].map(g => '<ellipse cx="200" cy="258" rx="11" ry="17" transform="rotate(' + g + ' 200 274)"/>').join('') + '<circle cx="200" cy="274" r="7" fill="#ffd1da"/></g>';
      return s;
    },
    /* Praga (tarjeta #312): las torres de Týn, el reloj astronómico, los arcos del Puente de Carlos y el Moldava. */
    praga: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="60" r="22" fill="#f4d489" opacity=".95"/>';
      const torre = (x, y, n) => '<g class="a-sube" style="' + D(n) + '"><path d="M' + (x - 16) + ' 214V' + (y + 48) + 'H' + (x + 16) + 'V214Z" fill="#d9c9b4"/><path d="M' + (x - 18) + ' ' + (y + 50) + 'L' + x + ' ' + y + 'L' + (x + 18) + ' ' + (y + 50) + 'Z" fill="#9a3b22"/><path d="M' + (x - 18) + ' ' + (y + 50) + 'l4-22 4 18M' + (x + 18) + ' ' + (y + 50) + 'l-4-22-4 18" fill="#9a3b22"/><circle cx="' + x + '" cy="' + (y - 4) + '" r="3" fill="#e8b854"/></g>';
      s += torre(96, 72, .14) + torre(144, 72, .22);
      s += '<g class="a-sube" style="' + D(.32) + '"><path d="M262 214V108H318V214Z" fill="#d9c9b4"/><path d="M258 110L290 66L322 110Z" fill="#2b3560"/><circle cx="290" cy="140" r="20" fill="#1f2a44" stroke="#e8b854" stroke-width="4"/><circle cx="290" cy="140" r="9" fill="none" stroke="#e8b854" stroke-width="2"/><path d="M290 140V126M290 140L300 146" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><circle cx="290" cy="182" r="12" fill="#6a3448" stroke="#e8b854" stroke-width="3"/></g>';
      s += '<path class="a-sube" style="' + D(.4) + '" d="M20 262V222H380V262H350Q350 236 320 236Q290 236 290 262H260Q260 236 230 236Q200 236 200 262H170Q170 236 140 236Q110 236 110 262H80Q80 236 50 236Q26 236 26 262Z" fill="#b99f82"/>';
      s += '<g class="a-sube" style="' + D(.5) + '" fill="#1f2a44">' + [50, 110, 170, 230, 290, 350].map(x => '<path d="M' + (x - 3) + ' 222v-14h6v14Z"/><circle cx="' + x + '" cy="204" r="4"/>').join("") + '</g>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#8fb4d6" stroke-width="4" stroke-linecap="round"><path d="M-40 278q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 294q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Santiago (tarjeta #316): la cordillera nevada, la Gran Torre, el funicular del San Cristóbal y el Mapocho. */
    santiago: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="84" cy="68" r="22" fill="#f6b59c" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.08) + '"><path d="M-10 214L60 108L104 158L170 70L236 150L296 92L410 214Z" fill="#6d7fa6"/><path d="M60 108l18 20-10-3-8 8-7-9-9 6ZM170 70l24 29-12-4-11 12-10-13-14 8ZM296 92l22 23-12-3-10 10-8-9-11 5Z" fill="#fff"/></g>';
      s += '<g class="a-sube" style="' + D(.2) + '"><path d="M236 230L242 70H266L272 230Z" fill="#bfe0ee"/><path d="M242 70V56M266 70V56" stroke="#bfe0ee" stroke-width="3"/><path d="M241 96h26M240 120h28M239 144h30M238 168h32M237 192h34" stroke="#3c5a82" stroke-width="2"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M-10 236Q70 130 190 236Z" fill="#2f6b55"/><path d="M88 150v-14M82 140h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>';
      s += '<path class="a-draw" style="' + D(.45) + '" pathLength="1" d="M20 230L88 162" fill="none" stroke="#f4d489" stroke-width="3"/>';
      s += '<g class="a-pop" style="' + D(.7) + '"><rect x="44" y="190" width="20" height="16" rx="3" fill="#c23b4e" stroke="#fff" stroke-width="1.5"/></g>';
      s += '<g class="a-sube" style="' + D(.38) + '" fill="#d9c9b4">' + [150, 176, 202, 318, 346].map((x, i) => '<path d="M' + x + ' 240v-' + (34 + (i % 3) * 14) + 'h20v' + (34 + (i % 3) * 14) + 'Z"/>').join("") + '</g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fb4d6" stroke-width="4" stroke-linecap="round"><path d="M-40 264q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Lima (tarjeta #318): el sol sobre el Pacífico, los acantilados de Miraflores, un parapente, una huaca y un balcón colonial. */
    lima: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="86" cy="86" r="26" fill="#f3a99a" opacity=".95"/>';
      s += '<g class="a-agua" style="' + D(.12) + '" fill="none" stroke="#9fc6cf" stroke-width="4" stroke-linecap="round"><path d="M-40 130q20-10 40 0t40 0 40 0 40 0 40 0 40 0"/><path d="M-20 148q20-10 40 0t40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-sube" style="' + D(.2) + '"><path d="M150 262L176 160L214 150L260 126L410 120V262Z" fill="#a9825f"/><path d="M176 160l38-10 46-24 150-6v10l-148 7-46 23-40 9Z" fill="#4d8a62"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '" fill="#e9e2d6">' + [268, 296, 330, 360].map((x, i) => '<path d="M' + x + ' 124v-' + (30 + (i % 3) * 18) + 'h20v' + (30 + (i % 3) * 18) + 'Z"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.38) + '" fill="#d6a878" stroke="#8d5f3c" stroke-width="2"><path d="M24 262V236H48V214H72V192H128V214H152V236H176V262Z"/></g>';
      s += '<g class="a-sube" style="' + D(.48) + '"><rect x="236" y="188" width="104" height="48" fill="#6e3f2a"/><path d="M230 188h116M232 236h112" stroke="#4a2718" stroke-width="6"/>' + [244, 268, 292, 316].map(x => '<rect x="' + x + '" y="196" width="16" height="30" fill="#f3dcc4"/>').join("") + '</g>';
      s += '<g class="a-pop" style="' + D(.7) + '"><path d="M172 62Q214 30 256 62Q214 48 172 62Z" fill="#c8334f" stroke="#fff" stroke-width="1.5"/><path d="M180 60L214 98L248 60M214 52V98" fill="none" stroke="#fff" stroke-width="1"/><circle cx="214" cy="101" r="5" fill="#fff"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fb4d6" stroke-width="4" stroke-linecap="round"><path d="M-40 278q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Cusco (tarjeta #401): el sol inca, las montañas, los andenes de Machu Picchu, un muro de piedras encajadas y una llama. */
    cusco: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="96" cy="84" r="26" fill="#f2a488" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.12) + '"><path d="M-40 250L60 130L130 200L214 70L262 150L300 112L410 220V262H-40Z" fill="#4b3a5e"/></g>';
      s += '<g class="a-sube" style="' + D(.24) + '"><path d="M150 262Q214 118 292 262Z" fill="#3f7a55"/>' + [196, 214, 232].map((y, i) => '<path d="M' + (180 - i * 8) + ' ' + y + 'h' + (68 + i * 18) + '" stroke="#d8cbb8" stroke-width="5"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.36) + '" fill="#b7a493" stroke="#5c4a3f" stroke-width="2"><path d="M-40 262V222l38-3 5 24-4 19Z"/><path d="M-2 219l44 4 3 16-38 4Z"/><path d="M3 243l42-4 6 23H-1Z"/><path d="M45 223l36-6 6 28-42-6Z"/><path d="M45 239l42 6-2 17H51Z"/><path d="M81 217l34 5-4 22-24 1Z"/></g>';
      s += '<g class="a-sube" style="' + D(.44) + '" fill="#b4533c">' + [300, 330, 360].map((x, i) => '<path d="M' + x + ' 262v-' + (30 + (i % 2) * 14) + 'l15-12 15 12v' + (30 + (i % 2) * 14) + 'Z"/>').join("") + '</g>';
      s += '<g class="a-pop" style="' + D(.65) + '"><path d="M118 196h34v-30q0-7 8-7l3 6 7 3-1 8h-8v52h-6v-22h-26v22h-6v-26q-8-3-5-9Z" fill="#f1e6d8" stroke="#5c4a3f" stroke-width="2"/><path d="M128 197h16v10h-16Z" fill="#c8334f"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#d9d3e6" stroke-width="3" stroke-linecap="round"><path d="M240 96q10-8 20 0t20 0"/><path d="M330 74q10-8 20 0t20 0"/></g>';
      return s;
    },
    /* Orlando (tarjeta #405): fuegos artificiales, la rueda gigante, un cohete que despega, palmeras y el lago. */
    orlando: () => {
      let s = '';
      s += [[70, 70, 34, "#ff9d6e", .1], [322, 56, 28, "#8fd8ff", .3], [236, 36, 20, "#f3a6e0", .5]].map(f => '<g class="a-pop" style="' + D(f[4]) + '" stroke="' + f[3] + '" stroke-width="4" stroke-linecap="round" fill="none">' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return '<path d="M' + (f[0] + Math.cos(r) * f[2] * .4).toFixed(1) + ' ' + (f[1] + Math.sin(r) * f[2] * .4).toFixed(1) + 'L' + (f[0] + Math.cos(r) * f[2]).toFixed(1) + ' ' + (f[1] + Math.sin(r) * f[2]).toFixed(1) + '"/>'; }).join("") + '</g>').join("");
      s += '<g class="a-sube" style="' + D(.2) + '" fill="none" stroke="#cdd4ff" stroke-width="4"><circle cx="104" cy="172" r="56"/>' + [0, 45, 90, 135].map(a => { const r = a * Math.PI / 180; return '<path d="M' + (104 - Math.cos(r) * 56).toFixed(1) + ' ' + (172 - Math.sin(r) * 56).toFixed(1) + 'L' + (104 + Math.cos(r) * 56).toFixed(1) + ' ' + (172 + Math.sin(r) * 56).toFixed(1) + '"/>'; }).join("") + '<path d="M104 172L72 246M104 172L136 246" stroke-width="6"/></g>';
      s += '<g class="a-amanece" style="' + D(.4) + '"><path d="M262 190V118Q278 78 294 118V190Z" fill="#f5f2ea"/><path d="M262 160L244 196H262ZM294 160L312 196H294Z" fill="#ff7a45"/><circle cx="278" cy="124" r="9" fill="#3a2a78"/><path d="M266 192q12 52 24 0Z" fill="#ffb36b"/></g>';
      s += '<g class="a-sube" style="' + D(.55) + '" fill="none" stroke-linecap="round">' + [[190, 1], [360, -1]].map(p => '<path d="M' + p[0] + ' 250q' + (12 * p[1]) + ' -40 ' + (4 * p[1]) + ' -78" stroke="#c9a37c" stroke-width="7"/><path d="M' + (p[0] + 4 * p[1]) + ' 172q-26 -18 -40 4M' + (p[0] + 4 * p[1]) + ' 172q26 -18 40 4M' + (p[0] + 4 * p[1]) + ' 172q-10 -28 -30 -26M' + (p[0] + 4 * p[1]) + ' 172q10 -28 30 -26" stroke="#5ccf9d" stroke-width="7"/>').join("") + '</g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fd8ff" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 280q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Sídney (tarjeta #407): las velas de la Opera, el arco del puente, el ferry verde y una tabla de surf. */
    sidney: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="74" r="30" fill="#ffd9a0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '" fill="none" stroke="#a9c6d6" stroke-linecap="round"><path d="M-20 212Q100 70 220 212" stroke-width="9"/><path d="M-20 212h260" stroke-width="7"/><path d="M20 212V170M55 212V138M100 212V129M145 212V138M180 212V170" stroke-width="3"/><path d="M-20 238V164M220 238V164" stroke-width="16"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '" fill="#f7f3e8" stroke="#c9bfa8" stroke-width="2" stroke-linejoin="round"><path d="M196 238Q204 178 246 148Q244 200 236 238Z"/><path d="M232 238Q246 156 300 122Q292 192 280 238Z"/><path d="M276 238Q294 180 342 164Q334 204 322 238Z"/><path d="M318 238Q336 208 372 202Q362 224 354 238Z"/><path d="M180 238H384V252H180Z" fill="#c58f6f"/></g>';
      s += '<g class="a-pop" style="' + D(.6) + '"><path d="M52 240H168L152 262H70Z" fill="#1f6f4a"/><path d="M72 222H148V240H72Z" fill="#f2d675"/><path d="M82 227h12v8h-12ZM102 227h12v8h-12ZM122 227h12v8h-12Z" fill="#1f4a5c"/><path d="M100 206h20v16h-20Z" fill="#1f6f4a"/></g>';
      s += '<g class="a-pop" style="' + D(.75) + '"><path d="M34 150Q52 178 46 238Q30 212 34 150Z" fill="#ff8f66" stroke="#fff" stroke-width="2"/><path d="M38 162l7 70" stroke="#fff" stroke-width="2"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fd8ff" stroke-width="4" stroke-linecap="round"><path d="M-40 268q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 284q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Marrakech (tarjeta #412): el sol sobre la medina, el minarete de la Kutubía, la muralla roja, palmeras y un tajín humeante. */
    marrakech: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="84" r="30" fill="#ffd9a0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.2) + '"><path d="M176 238V108h48v130Z" fill="#c9683b"/><path d="M184 108V92h32v16Z" fill="#d97b4a"/><path d="M192 92V78h16v14Z" fill="#c9683b"/><path d="M200 78V58" stroke="#7a2e1a" stroke-width="3"/><circle cx="200" cy="54" r="5" fill="#ffd9a0"/><path d="M188 132h24M188 160h24M188 188h24" stroke="#f6c9a4" stroke-width="5" stroke-dasharray="7 5"/><path d="M194 238v-20q6-10 12 0v20Z" fill="#7a2e1a"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '" fill="#b5532f" stroke="#8a3a1e" stroke-width="2"><path d="M-40 238V196h20v-10h20v10h20v-10h20v10h20v-10h20v10h20v-10h20v10h14v42Z"/><path d="M236 238V196h18v-10h20v10h20v-10h20v10h20v-10h20v10h20v-10h20v10h40v42Z"/></g>';
      s += '<g class="a-pop" style="' + D(.6) + '"><path d="M52 238V150" stroke="#6b3a1f" stroke-width="5"/><path d="M52 150q-20-4-30 10M52 150q-14-16-34-10M52 150q4-20-6-34M52 150q14-16 34-12M52 150q20-2 28 12" stroke="#1f7a4d" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
      s += '<g class="a-pop" style="' + D(.75) + '"><path d="M268 262h78l-8 14h-62Z" fill="#1f4fa8"/><path d="M276 262q24-34 62 0Z" fill="#e8b84a"/><circle cx="307" cy="226" r="5" fill="#e8b84a"/><path d="M300 214q-6-10 2-18M312 214q8-10 0-20" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#f1c27a" stroke-width="4" stroke-linecap="round"><path d="M-40 272q20-8 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Cartagena de Indias (tarjeta #409): el sol sobre el mar, la Torre del Reloj, la muralla, un balcón con buganvillas y una barca. */
    cartagena: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="312" cy="80" r="30" fill="#ffc2a1" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.2) + '"><path d="M166 238V150h68v88Z" fill="#f2c14e"/><path d="M176 150v-34h48v34Z" fill="#f7dc8a"/><path d="M186 116v-24h28v24Z" fill="#f2c14e"/><path d="M182 92l18-30 18 30Z" fill="#b8472f"/><circle cx="200" cy="133" r="11" fill="#fff" stroke="#5a1f2b" stroke-width="2"/><path d="M200 133v-7M200 133h5" stroke="#5a1f2b" stroke-width="2"/><path d="M184 238v-34q16-26 32 0v34Z" fill="#5a1f2b"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '" fill="#d9a77c" stroke="#a97650" stroke-width="2"><path d="M-40 238V190h26v-14h22v14h22v-14h22v14h22v-14h22v14h30v48Z"/><path d="M234 238V190h30v-14h22v14h22v-14h22v14h22v-14h22v14h66v48Z"/></g>';
      s += '<g class="a-pop" style="' + D(.6) + '"><path d="M40 150h76v6H40Z" fill="#7c4a2d"/><path d="M44 126h68M48 126v24M60 126v24M72 126v24M84 126v24M96 126v24M108 126v24" stroke="#7c4a2d" stroke-width="4"/>' + [[40, 118], [56, 108], [72, 116], [34, 134], [88, 106], [102, 118]].map(p => '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#e0387f"/>').join("") + '</g>';
      s += '<g class="a-pop" style="' + D(.75) + '"><path d="M278 250h86l-14 18h-58Z" fill="#12606b"/><path d="M318 250v-52l30 44Z" fill="#fff"/><path d="M314 250v-40l-24 34Z" fill="#ffd9a0"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fe3e0" stroke-width="4" stroke-linecap="round"><path d="M-40 272q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 288q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Montevideo (tarjeta #324): el sol sobre el río, el Palacio Salvo, la rambla, un tambor de candombe y un mate. */
    montevideo: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="300" cy="88" r="28" fill="#f4b9a8" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '" fill="#d9c7b6"><path d="M70 238V130H84V104H92V78H98L104 50L110 78H116V104H124V130H138V238Z"/>' + [140, 160, 180, 200].map(y => '<path d="M76 ' + y + 'h56" stroke="#8d7563" stroke-width="4" stroke-dasharray="6 6"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.28) + '" fill="#a9bccb">' + [154, 186, 330, 362].map((x, i) => '<path d="M' + x + ' 238v-' + (40 + (i % 3) * 20) + 'h24v' + (40 + (i % 3) * 20) + 'Z"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M-40 238H440V252H-40Z" fill="#c58f90"/><path d="M-40 234h480" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/></g>';
      s += '<g class="a-pop" style="' + D(.55) + '"><path d="M214 176h44l-6 62h-32Z" fill="#8a4b2d"/><ellipse cx="236" cy="176" rx="22" ry="7" fill="#f1e2cc" stroke="#4a2718" stroke-width="2"/><path d="M216 190l18 40 20-40M220 226l16-36 14 36" fill="none" stroke="#f1e2cc" stroke-width="2"/></g>';
      s += '<g class="a-pop" style="' + D(.75) + '"><path d="M272 204q-4 34 20 34t20-34Z" fill="#6e4a30"/><rect x="270" y="198" width="44" height="9" rx="4" fill="#cdd4da"/><path d="M296 202l18-34h12" fill="none" stroke="#cdd4da" stroke-width="5" stroke-linecap="round"/></g>';
      s += '<g class="a-agua" style="' + D(.35) + '" fill="none" stroke="#9fc4dc" stroke-width="4" stroke-linecap="round"><path d="M-40 268q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 284q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Florencia (tarjeta #368): el atardecer, la cúpula y el campanario, cipreses, el Ponte Vecchio y el Arno. */
    florencia: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="308" cy="92" r="34" fill="#f6a88c" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M126 204V162H234V204Z" fill="#efe4d6"/><path d="M130 162Q132 94 180 78Q228 94 230 162Z" fill="#b4553a"/><path d="M180 78V162M152 162Q154 104 180 78Q206 104 208 162" fill="none" stroke="#f3dccd" stroke-width="3"/><path d="M170 80V60H190V80ZM180 60V44" fill="#efe4d6" stroke="#efe4d6" stroke-width="3"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M246 204V74H278V204Z" fill="#e9ddd0"/><path d="M246 102h32M246 134h32M246 166h32" stroke="#7d9a82" stroke-width="5"/></g>';
      s += [48, 76, 336, 364].map((x, i) => '<path class="a-sube" style="' + D(.35 + i * .07) + '" d="M' + x + ' 214q-14 -30 0 -' + (80 + (i % 2) * 22) + 'q14 ' + (50 + (i % 2) * 22) + ' 0 ' + (80 + (i % 2) * 22) + 'Z" fill="#4f7a5a"/>').join("");
      let p = '<path d="M-40 214H440V262H350Q320 226 290 262H236Q200 220 164 262H110Q80 226 50 262H-40Z" fill="#c9a183"/>';
      p += [100, 132, 164, 196, 228, 260].map((x, i) => '<rect x="' + x + '" y="' + (192 - (i % 2) * 8) + '" width="30" height="' + (24 + (i % 2) * 8) + '" fill="' + (i % 2 ? "#e8a38a" : "#f1d5c0") + '" stroke="#6e4434" stroke-width="2"/><rect x="' + (x + 10) + '" y="200" width="9" height="10" fill="#4a3a4c"/>').join("");
      s += '<g class="a-pop" style="' + D(.65) + '">' + p + '</g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#a9c3d8" stroke-width="4" stroke-linecap="round"><path d="M-40 270q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 286q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Venecia (tarjeta #370): la luna sobre la laguna, el campanario, las cúpulas, los postes a rayas y una góndola. */
    venecia: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="312" cy="86" r="30" fill="#f4d9d0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M80 214V82H112V214Z" fill="#b4553a"/><path d="M80 82H112V66H80Z" fill="#efe9dd"/><path d="M82 66L96 32L110 66Z" fill="#4f8f86"/><path d="M86 82v-10M96 82v-10M106 82v-10" stroke="#7a5a50" stroke-width="4"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M130 214V166H266V214Z" fill="#efe9dd"/>' + [[158, 26], [198, 34], [238, 26]].map(c => '<path d="M' + (c[0] - c[1] / 1.4) + ' 166q0 -' + c[1] * 1.3 + ' ' + c[1] / 1.4 + ' -' + c[1] * 1.3 + 't' + c[1] / 1.4 + ' ' + c[1] * 1.3 + 'Z" fill="#8fb3ae"/><path d="M' + c[0] + ' ' + (166 - c[1] * 1.3) + 'v-12" stroke="#efe9dd" stroke-width="3"/>').join("") + [146, 176, 206, 236].map(x => '<path d="M' + x + ' 214v-22q7 -14 14 0v22Z" fill="#6a4a58"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.45) + '">' + [36, 52, 346].map((x, i) => '<path d="M' + x + ' 252V' + (170 + i * 8) + '" stroke="#f3eee4" stroke-width="7"/><path d="M' + x + ' 252V' + (170 + i * 8) + '" stroke="#c0394b" stroke-width="7" stroke-dasharray="9 9"/>').join("") + '</g>';
      s += '<g class="a-pop" style="' + D(.7) + '"><path d="M104 232Q190 270 292 234L304 214L290 226Q200 246 112 224L94 210Z" fill="#14161c"/><path d="M238 232V190" stroke="#14161c" stroke-width="6" stroke-linecap="round"/><circle cx="238" cy="182" r="9" fill="#f1d5c0"/><path d="M229 180h18" stroke="#c9a15a" stroke-width="5"/><path d="M230 196h16" stroke="#fff" stroke-width="4"/><path d="M224 192L286 260" stroke="#a9744a" stroke-width="4"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fd0cf" stroke-width="4" stroke-linecap="round"><path d="M-40 264q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 282q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Atenas (tarjeta #374): el sol, la roca con el Partenón, olivos, casas bajas y el mar. */
    atenas: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="70" r="28" fill="#fbe6d2" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M20 232L74 160L112 150H292L330 170L384 232Z" fill="#a9896a"/><path d="M96 158l14 40M200 150l-8 52M290 152l22 52" stroke="#8a6d52" stroke-width="4" fill="none"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M118 150V140H282V150Z" fill="#d8cfbd"/>' + [130, 150, 170, 190, 210, 230, 250, 270].map(x => '<path d="M' + (x - 5) + ' 140L' + (x - 4) + ' 90H' + (x + 4) + 'L' + (x + 5) + ' 140Z" fill="#f3eee2"/>').join("") + '<path d="M120 90V78H280V90Z" fill="#f3eee2"/><path d="M120 78L200 52L252 68L246 70L260 78Z" fill="#e4dccb"/></g>';
      s += '<g class="a-pop" style="' + D(.65) + '">' + [[52, 222], [84, 236], [322, 226], [354, 236]].map(c => '<path d="M' + c[0] + ' ' + (c[1] + 18) + 'v-18" stroke="#6b5138" stroke-width="5"/><ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="19" ry="14" fill="#7d8f5a"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.55) + '">' + [[116, 218, 30], [150, 206, 28], [182, 222, 34], [220, 210, 30], [254, 222, 32]].map(h => '<path d="M' + h[0] + ' 252V' + h[1] + 'h' + h[2] + 'V252Z" fill="#fbf8f1"/><path d="M' + (h[0] - 2) + ' ' + h[1] + 'h' + (h[2] + 4) + '" stroke="#b4553a" stroke-width="5"/><path d="M' + (h[0] + 10) + ' ' + (h[1] + 12) + 'h8v10h-8Z" fill="#14649c"/>').join("") + '</g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#9fd0f5" stroke-width="4" stroke-linecap="round"><path d="M-40 266q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 284q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Osaka (tarjeta #381): el sol rojo, el castillo con techos verdes y el canal con neones. */
    osaka: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="72" r="30" fill="#f2a49b" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M84 252L102 196H298L316 252Z" fill="#8c929c"/><path d="M110 224H290M104 208H296" stroke="#6f7580" stroke-width="3" fill="none"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M122 196V164H278V196Z" fill="#f7f3ea"/><path d="M108 168H292L270 148H130Z" fill="#2f7d6a"/><path d="M144 148V120H256V148Z" fill="#f7f3ea"/><path d="M130 124H270L250 106H150Z" fill="#2f7d6a"/><path d="M166 106V82H234V106Z" fill="#f7f3ea"/><path d="M154 86H246L226 66H174Z" fill="#2f7d6a"/><path d="M200 66V52" stroke="#d8a93a" stroke-width="4"/><path d="M190 52h20l-10-12Z" fill="#d8a93a"/></g>';
      s += '<g class="a-pop" style="' + D(.65) + '">' + [[160, 180], [200, 180], [240, 180], [180, 136], [220, 136]].map(w => '<path d="M' + (w[0] - 7) + ' ' + w[1] + 'h14v12h-14Z" fill="#c0392b"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.55) + '">' + [[28, 228, 34, "#e8453c"], [334, 224, 40, "#e8453c"], [66, 238, 24, "#f08a5d"]].map(b => '<path d="M' + b[0] + ' 252V' + b[1] + 'h' + b[2] + 'V252Z" fill="#1c2a44"/><path d="M' + (b[0] + 5) + ' ' + (b[1] + 8) + 'h' + (b[2] - 10) + 'v6h-' + (b[2] - 10) + 'Z" fill="' + b[3] + '"/>').join("") + '</g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#f08a5d" stroke-width="4" stroke-linecap="round"><path d="M-40 266q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 284q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* San Pablo (tarjeta #388): el sol, el MASP sobre sus columnas rojas, torres y la avenida. */
    sanpablo: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="72" r="30" fill="#f0b49a" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '">' + [[22, 160, 34], [60, 128, 30], [300, 140, 32], [338, 112, 36], [366, 170, 26]].map(b => '<path d="M' + b[0] + ' 252V' + b[1] + 'h' + b[2] + 'V252Z" fill="#2b2d4a"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M138 252V150M262 252V150" stroke="#c0392b" stroke-width="10"/><path d="M104 150V122H296V150Z" fill="#efe9e2"/><path d="M112 140V130H288V140Z" fill="#7aa7c7" opacity=".8"/><path d="M96 122H304" stroke="#c0392b" stroke-width="6"/></g>';
      s += '<g class="a-pop" style="' + D(.65) + '">' + [[44, 188], [72, 164], [316, 176], [346, 150]].map(w => '<path d="M' + w[0] + ' ' + w[1] + 'h8v8h-8Z" fill="#f0b49a"/>').join("") + '</g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#f0b49a" stroke-width="4" stroke-linecap="round"><path d="M-40 266q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Florianópolis (tarjeta #415): el sol, la isla, la Ponte Hercílio Luz con sus torres y cables, el mar y un velero. */
    florianopolis: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="300" cy="78" r="32" fill="#ffd2a6" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 252Q60 190 130 214Q190 170 250 222Q320 186 400 232V252Z" fill="#14566a"/></g>';
      s += '<g class="a-sube" style="' + D(.35) + '" fill="none" stroke="#e8f3f4" stroke-width="5" stroke-linecap="round"><path d="M70 252V136M330 252V136"/><path d="M40 150Q200 250 360 150" stroke-width="4"/><path d="M70 136Q200 170 330 136" stroke-width="3"/><path d="M0 238H400" stroke-width="7"/></g>';
      s += '<g class="a-pop" style="' + D(.6) + '" stroke="#e8f3f4" stroke-width="2">' + [100, 130, 160, 200, 240, 270, 300].map(x => '<path d="M' + x + ' ' + Math.round(150 + Math.pow((x - 200) / 160, 2) * 70 + 5) + 'V238"/>').join("") + '</g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#7fe3dc" stroke-width="4" stroke-linecap="round"><path d="M-40 266q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 288q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-pop" style="' + D(.8) + '"><path d="M196 262V228L222 262Z" fill="#fff"/><path d="M190 264H226L218 272H198Z" fill="#f4a77f"/></g>';
      return s;
    },
    /* Punta Cana (tarjeta #426): el sol, el mar, una palmera inclinada sobre la playa y una estrella de mar. */
    puntacana: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="92" cy="80" r="32" fill="#ffd9a0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 238Q100 214 200 232T400 224V300H0Z" fill="#e9d6a8"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '" fill="none" stroke-linecap="round"><path d="M270 244Q250 170 292 112" stroke="#8a5a34" stroke-width="9"/></g>';
      s += '<g class="a-pop" style="' + D(.55) + '" fill="none" stroke="#2f9a63" stroke-width="6" stroke-linecap="round"><path d="M292 112Q250 90 218 112M292 112Q270 70 238 66M292 112Q312 70 346 70M292 112Q336 94 368 122M292 112Q312 126 330 156"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#7fe3dc" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 290q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-pop" style="' + D(.8) + '"><path d="M96 262l6 14h15l-12 9 5 15-14-9-14 9 5-15-12-9h15Z" fill="#f08a6a" stroke="#ffe3d6" stroke-width="2"/></g>';
      return s;
    },
    /* Bariloche (tarjeta #428): la luna, los cerros con nieve, pinos, el lago y una barra de chocolate. */
    bariloche: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="310" cy="72" r="26" fill="#f4f1e6" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 236L90 118L130 170L210 70L300 190L350 140L400 236Z" fill="#4a7a9e"/><path d="M210 70L186 108L204 102L214 118L226 100L240 108Z" fill="#f4f8fb"/><path d="M90 118L74 142L88 138L96 150L108 136Z" fill="#f4f8fb"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M0 240L70 190L130 232L190 196L260 238L330 200L400 240V252H0Z" fill="#2c5878"/></g>';
      s += [[40, 1], [66, .8], [346, 1], [372, .8]].map((p, i) => '<g class="a-sube" style="' + D(.4 + i * .05) + '"><path d="M' + p[0] + ' 244L' + (p[0] - 16 * p[1]) + ' 244L' + p[0] + ' ' + (190 - 20 * p[1]) + 'L' + (p[0] + 16 * p[1]) + ' 244Z" fill="#1f6b49"/></g>').join("");
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#9fd4f0" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 290q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-pop" style="' + D(.8) + '"><rect x="170" y="258" width="60" height="36" rx="5" fill="#6b4630" stroke="#e7d2bd" stroke-width="2"/><path d="M190 258V294M210 258V294M170 276H230" stroke="#4a2e1c" stroke-width="2"/></g>';
      return s;
    },
    /* Mendoza (tarjeta #433): el sol del atardecer, la cordillera con nieve, hileras de viñedos y un racimo de uvas. */
    mendoza: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="96" cy="84" r="30" fill="#f6c9a8" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 200L70 130L110 164L190 74L262 160L310 118L400 200V236H0Z" fill="#7a4f78"/><path d="M190 74L168 112L186 106L196 122L210 104L226 112Z" fill="#f7eff4"/><path d="M70 130L54 152L68 148L76 160L88 146Z" fill="#f7eff4"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M0 236Q100 214 200 228T400 220V262H0Z" fill="#a8554b"/></g>';
      s += [[20, 262], [60, 262], [100, 262], [300, 262], [340, 262], [380, 262]].map((p, i) => '<g class="a-sube" style="' + D(.4 + i * .04) + '" fill="none" stroke="#3f7a4a" stroke-width="5" stroke-linecap="round"><path d="M' + p[0] + ' 262L' + (p[0] + 14) + ' 232M' + (p[0] + 6) + ' 248L' + (p[0] - 6) + ' 238"/></g>').join("");
      s += '<g class="a-pop" style="' + D(.8) + '" fill="#6b1d52" stroke="#e8c6da" stroke-width="2"><circle cx="186" cy="262" r="12"/><circle cx="212" cy="262" r="12"/><circle cx="199" cy="278" r="12"/><circle cx="173" cy="278" r="12"/><circle cx="225" cy="278" r="12"/><circle cx="199" cy="294" r="12"/><path d="M199 250q2 -14 14 -20" fill="none" stroke="#3f7a4a" stroke-width="4"/></g>';
      return s;
    },
    /* Córdoba (tarjeta #492): el sol sobre las sierras, la Catedral con su cúpula y sus torres, y la calle empedrada. */
    cordoba: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="84" r="24" fill="#ffe0b0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 214L60 150L120 190L190 130L260 184L330 138L400 190V250H0Z" fill="#6b4a5e"/><path d="M0 240L80 196L170 228L260 200L340 226L400 206V256H0Z" fill="#8f5f5a" opacity=".9"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M120 252V190H160V252Z" fill="#e9c9a8"/><path d="M240 252V190H280V252Z" fill="#e9c9a8"/><path d="M120 190L140 160L160 190Z" fill="#a8431f"/><path d="M240 190L260 160L280 190Z" fill="#a8431f"/><path d="M160 252V210H240V252Z" fill="#f2dcc2"/></g>';
      s += '<g class="a-pop" style="' + D(.5) + '"><path d="M164 210Q200 142 236 210Z" fill="#c9573a"/><path d="M196 160V140H204V160Z" fill="#f2dcc2"/><path d="M200 128V142M194 134H206" stroke="#f2dcc2" stroke-width="2"/><path d="M190 252V226Q200 214 210 226V252Z" fill="#5a2a1c"/><path d="M130 212V232M146 212V232M250 212V232M266 212V232" stroke="#5a2a1c" stroke-width="3"/></g>';
      s += '<g class="a-agua" style="' + D(.8) + '"><path d="M0 252H400V300H0Z" fill="#b9805a"/><path d="M0 274Q100 264 200 274T400 272V300H0Z" fill="#9c6445" opacity=".85"/><path d="M40 266H70M120 284H160M230 268H270M320 284H360" stroke="#e9c9a8" stroke-width="3" stroke-linecap="round" opacity=".6"/></g>';
      return s;
    },
    /* El Calafate (tarjeta #490): la pared de hielo del Perito Moreno sobre el lago, un tempano y un barco. */
    elcalafate: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="90" cy="84" r="22" fill="#fff6d6" opacity=".9"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 200L60 150L110 176L170 120L230 160L300 110L360 150L400 130V240H0Z" fill="#3d6f93"/><path d="M0 232L80 196L150 216L250 186L330 210L400 190V250H0Z" fill="#6e9db8" opacity=".9"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M120 250L140 160L158 188L176 140L196 182L214 150L238 250Z" fill="#e8f6fc"/><path d="M176 140L186 168L170 166Z" fill="#9fd4ea"/><path d="M140 160L150 190L134 206Z" fill="#b9e2f2"/></g>';
      s += '<g class="a-pop" style="' + D(.5) + '"><path d="M290 246L304 218L318 230L332 208L346 246Z" fill="#f6fcff"/><path d="M304 218L310 238L298 240Z" fill="#a5d8ee"/></g>';
      s += '<g class="a-agua" style="' + D(.8) + '"><path d="M0 250H400V300H0Z" fill="#1d7ba3"/><path d="M0 270Q100 260 200 270T400 268V300H0Z" fill="#3d9bc4" opacity=".85"/><path d="M60 276H100L94 288H66Z" fill="#fff"/><path d="M80 276V258L96 276Z" fill="#ffe08a"/></g>';
      return s;
    },
    /* Salta (tarjeta #484): el sol sobre los cerros, el teleférico al San Bernardo y la torre de la Catedral. */
    salta: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="300" cy="86" r="26" fill="#ffe2b8" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 230L70 130L120 170L190 96L260 168L320 120L400 230Z" fill="#5a2f45"/><path d="M0 250L90 180L160 220L250 160L330 210L400 176V250Z" fill="#7d3d4a" opacity=".9"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M190 96L202 120L184 118Z" fill="#f6e6dc" opacity=".8"/><path d="M70 130L80 146L62 144Z" fill="#f6e6dc" opacity=".7"/></g>';
      s += '<g class="a-pop" style="' + D(.5) + '"><path d="M80 252V200H116V252Z" fill="#f2c3b0"/><path d="M88 200V176H108V200Z" fill="#f7d6c6"/><path d="M86 176L98 160L110 176Z" fill="#a83a2e"/><rect x="95" y="212" width="6" height="14" fill="#6b2a2f"/></g>';
      s += '<g class="a-agua" style="' + D(.8) + '"><path d="M130 250H400V300H0V250Z" fill="#a85a3c"/><path d="M0 272Q100 262 200 272T400 270V300H0Z" fill="#c4624a" opacity=".85"/><path d="M150 130L330 196" stroke="#f6e6dc" stroke-width="1.600" opacity=".7"/><rect x="226" y="154" width="16" height="12" rx="2" fill="#f6e6dc"/></g>';
      return s;
    },
    /* Nápoles (tarjeta #480): el sol sobre la bahía, el Vesubio con su penacho de humo y las olas. */
    napoles: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="82" cy="84" r="26" fill="#ffd9b0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M120 222L214 82L248 118L278 92L372 222Z" fill="#3e4f60"/><path d="M214 82L228 100L240 96L248 118L232 126L216 112Z" fill="#566a7e"/><path d="M0 222H400V250H0Z" fill="#2c3b49"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M220 78Q210 52 230 38Q240 24 256 34Q272 36 262 58Q252 70 236 70Z" fill="#cfd8e0" opacity=".8"/><path d="M262 40Q282 30 296 46Q304 60 288 66Z" fill="#e4eaef" opacity=".75"/></g>';
      s += '<g class="a-agua" style="' + D(.5) + '"><path d="M0 242Q100 230 200 242T400 238V300H0Z" fill="#136a9c"/><path d="M0 266Q100 254 200 266T400 262V300H0Z" fill="#3b9ac4" opacity=".85"/></g>';
      s += '<g class="a-pop" style="' + D(.8) + '"><path d="M70 262q22-20 54 0z" fill="#ffffff"/><path d="M96 262V228L122 260Z" fill="#fde3d6" opacity=".9"/><rect x="95" y="226" width="2" height="36" fill="#14202b" opacity=".6"/></g>';
      return s;
    },
    /* Sevilla (tarjeta #475): el sol, la Giralda, los arcos y el río Guadalquivir. */
    sevilla: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="78" r="26" fill="#ffe3b8" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 214H400V252H0Z" fill="#b5532a"/><path d="M20 214V186Q40 166 60 186V214Z" fill="#8f3114"/><path d="M80 214V186Q100 166 120 186V214Z" fill="#8f3114"/><path d="M280 214V186Q300 166 320 186V214Z" fill="#8f3114"/><path d="M340 214V186Q360 166 380 186V214Z" fill="#8f3114"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><rect x="170" y="70" width="48" height="144" fill="#d98a4a"/><rect x="164" y="64" width="60" height="8" fill="#b5532a"/><path d="M178 50H210V64H178Z" fill="#c26a35"/><path d="M184 28H204V50H184Z" fill="#d98a4a"/><path d="M186 28Q194 10 202 28Z" fill="#8f3114"/><circle cx="194" cy="8" r="4" fill="#f6d19a"/><rect x="186" y="90" width="16" height="22" rx="8" fill="#8f3114"/><rect x="186" y="130" width="16" height="22" rx="8" fill="#8f3114"/></g>';
      s += '<g class="a-agua" style="' + D(.5) + '"><path d="M0 250Q100 238 200 250T400 246V300H0Z" fill="#1f5f8b"/><path d="M0 268Q100 258 200 268T400 264V300H0Z" fill="#3b82b3" opacity=".8"/></g>';
      s += '<g class="a-pop" style="' + D(.8) + '"><path d="M60 258q10-18 24 0z" fill="#fff4e6"/><path d="M72 258V232L90 256Z" fill="#fff4e6" opacity=".85"/></g>';
      return s;
    },
    /* Ushuaia (tarjeta #442): el sol bajo, las cumbres con nieve, el faro Les Éclaireurs y el Canal Beagle. */
    ushuaia: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="74" r="26" fill="#ffd9c2" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 190L60 110L96 150L170 62L246 150L300 108L400 190V250H0Z" fill="#4a6f93"/><path d="M170 62L148 104L166 98L176 116L192 96L208 106Z" fill="#f4f8fc"/><path d="M60 110L44 134L58 130L66 144L80 128Z" fill="#f4f8fc"/><path d="M300 108L286 130L298 126L306 138L318 124Z" fill="#f4f8fc"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M0 214Q80 190 160 210T320 200T400 214V262H0Z" fill="#2e5f4f"/></g>';
      s += '<g class="a-agua" style="' + D(.5) + '"><path d="M0 246Q100 234 200 246T400 242V300H0Z" fill="#1d6aa5"/><path d="M0 262Q100 252 200 262T400 258V300H0Z" fill="#3c8cc4" opacity=".8"/></g>';
      s += '<g class="a-pop" style="' + D(.8) + '"><path d="M92 214L100 160H116L124 214Z" fill="#f6f1ea"/><path d="M96 190H120L118 200H98Z" fill="#c0392b"/><path d="M99 172H117L116 180H100Z" fill="#c0392b"/><rect x="98" y="150" width="20" height="10" fill="#2b3a49"/><path d="M96 150L108 138L120 150Z" fill="#c0392b"/><ellipse cx="108" cy="216" rx="30" ry="6" fill="#6b7f92"/></g>';
      s += '<g class="a-pop" style="' + D(1) + '"><path d="M300 252q10-22 22-4l-4 8h-14Z" fill="#14202b"/><circle cx="322" cy="240" r="6" fill="#14202b"/><path d="M326 240l8 3l-8 2Z" fill="#d9531e"/><path d="M304 252q8-12 14-4v8h-14Z" fill="#f4f8fc"/></g>';
      return s;
    },
    /* Puerto Iguazú (tarjeta #440): el sol, la selva y los saltos de las Cataratas con su espuma. */
    iguazu: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="70" cy="76" r="28" fill="#ffd0b0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 150L60 118L120 140L190 106L260 138L330 112L400 140V300H0Z" fill="#14604a"/></g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M30 160H370V236H30Z" fill="#6b4a36"/><path d="M0 190H60V250H0ZM340 184H400V250H340Z" fill="#7d5a42"/></g>';
      s += '<g class="a-agua" style="' + D(.5) + '" fill="none" stroke="#f2fbff" stroke-width="9" stroke-linecap="round"><path d="M70 164V232M110 164V226M150 164V234M190 164V228M230 164V234M270 164V226M310 164V232"/></g>';
      s += '<g class="a-pop" style="' + D(.8) + '" fill="#e6f7fb" opacity=".9"><circle cx="90" cy="244" r="16"/><circle cx="140" cy="248" r="18"/><circle cx="196" cy="246" r="19"/><circle cx="252" cy="248" r="17"/><circle cx="300" cy="244" r="15"/></g>';
      s += '<g class="a-sube" style="' + D(.7) + '"><path d="M0 250Q100 240 200 250T400 246V300H0Z" fill="#2a9fb0"/></g>';
      s += '<g class="a-pop" style="' + D(1) + '"><path d="M330 70q22-6 36 8l-8 4q-8-6-18-4Z" fill="#14201a"/><circle cx="346" cy="84" r="9" fill="#14201a"/><path d="M354 84q20 2 26 10q-12 4-26-2Z" fill="#e0762a"/></g>';
      return s;
    },
    /* Salvador de Bahía (tarjeta #438): el sol sobre la bahía, las casas de colores de la ciudad alta y el Elevador Lacerda. */
    salvador: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="318" cy="82" r="30" fill="#ffb8a0" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 236Q100 222 200 232T400 228V300H0Z" fill="#1f8aa6"/></g>';
      s += '<g class="a-agua" style="' + D(.3) + '" fill="none" stroke="#bfeaf3" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M0 150H168V250H0Z" fill="#7a3a22"/></g>';
      s += '<g class="a-pop" style="' + D(.6) + '" stroke="#4a1a0a" stroke-width="2" stroke-linejoin="round"><rect x="8" y="112" width="34" height="38" fill="#e8637a"/><rect x="44" y="102" width="34" height="48" fill="#2aa7a1"/><rect x="80" y="116" width="34" height="34" fill="#f2a072"/><rect x="116" y="106" width="34" height="44" fill="#8a6ad6"/></g>';
      s += '<g class="a-sube" style="' + D(.8) + '"><rect x="206" y="78" width="30" height="172" fill="#c24a24" stroke="#4a1a0a" stroke-width="2.500"/><rect x="198" y="66" width="46" height="16" rx="3" fill="#f8e9e0" stroke="#4a1a0a" stroke-width="2.500"/><rect x="168" y="146" width="38" height="8" fill="#4a1a0a"/></g>';
      s += '<g class="a-pop" style="' + D(1) + '" fill="#f8e9e0"><rect x="215" y="104" width="12" height="18" rx="6"/><rect x="215" y="140" width="12" height="18" rx="6"/><rect x="215" y="176" width="12" height="18" rx="6"/></g>';
      return s;
    },
    /* Punta del Este (tarjeta #436): el sol del atardecer, la bahía, la arena y la mano que sale de la playa. */
    puntadeleste: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="92" cy="86" r="30" fill="#ffd2b8" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M0 214Q100 198 200 210T400 204V250H0Z" fill="#3f98ad"/></g>';
      s += '<g class="a-agua" style="' + D(.3) + '" fill="none" stroke="#bfeaf3" stroke-width="4" stroke-linecap="round"><path d="M-40 232q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M0 262Q90 244 200 258T400 250V300H0Z" fill="#ecd6ac"/></g>';
      s += '<g class="a-pop" style="' + D(.7) + '" fill="#e9c9a0" stroke="#7a5a38" stroke-width="2.500" stroke-linejoin="round"><rect x="150" y="214" width="18" height="52" rx="9"/><rect x="172" y="198" width="18" height="68" rx="9"/><rect x="194" y="190" width="18" height="76" rx="9"/><rect x="216" y="200" width="18" height="66" rx="9"/><rect x="236" y="236" width="16" height="32" rx="8" transform="rotate(35 244 262)"/></g>';
      return s;
    },
    /* Cancún (tarjeta #378): el sol, la pirámide de Kukulcán, palmeras, el mar y una tortuga. */
    cancun: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="306" cy="74" r="32" fill="#ffd9a0"/>';
      s += '<g class="a-sube" style="' + D(.2) + '">' + [[96, 232, 208], [112, 210, 176], [128, 188, 144], [144, 166, 112], [160, 144, 80]].map(p => '<path d="M' + p[0] + ' ' + p[1] + 'h' + p[2] + 'l-8 -22h-' + (p[2] - 16) + 'Z" fill="#e8d3a8" stroke="#a98a58" stroke-width="2"/>').join("") + '<path d="M176 122V98H224V122Z" fill="#e8d3a8" stroke="#a98a58" stroke-width="2"/><path d="M192 122V108H208V122Z" fill="#6b5334"/><path d="M188 232L192 122H208L212 232Z" fill="#d4ba8a"/></g>';
      s += [[44, .45, 1], [356, .55, -1]].map(p => '<g class="a-sube" style="' + D(p[1]) + '" fill="none" stroke-linecap="round"><path d="M' + p[0] + ' 236q' + (14 * p[2]) + ' -50 ' + (4 * p[2]) + ' -96" stroke="#c9a37c" stroke-width="8"/><path d="M' + (p[0] + 4 * p[2]) + ' 140q-28 -20 -40 4m40 -4q28 -20 40 4m-40 -4q-8 -30 -34 -26m34 26q8 -30 34 -26" stroke="#4fb58a" stroke-width="9"/></g>').join("");
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#7fe3dc" stroke-width="4" stroke-linecap="round"><path d="M-40 248q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 290q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-pop" style="' + D(.75) + '"><ellipse cx="200" cy="270" rx="30" ry="20" fill="#3f8f5f" stroke="#e9f5f4" stroke-width="2"/><circle cx="238" cy="266" r="10" fill="#6fbf86"/><path d="M180 255l-24 -12M216 255l22 -16M180 285l-22 10M216 285l20 12" stroke="#6fbf86" stroke-width="9" stroke-linecap="round"/><path d="M188 262l12 -6 12 6v14l-12 6 -12 -6Z" fill="none" stroke="#cdeed8" stroke-width="2"/></g>';
      return s;
    },
    /* Shanghái (tarjeta #399): la luna, los rascacielos de Lujiazui con la Perla Oriental, el río y un barco con luces. */
    shanghai: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="86" cy="70" r="28" fill="#f7e9ef" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '">' + [[34, 168, 34], [74, 140, 28], [150, 186, 32], [316, 150, 30], [352, 178, 36]].map(b => '<path d="M' + b[0] + ' 246V' + b[1] + 'h' + b[2] + 'V246Z" fill="#12333d"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.3) + '"><path d="M204 246C196 180 200 100 216 44C226 38 236 42 238 48C228 104 232 180 244 246Z" fill="#7fb8b4"/><path d="M214 70q16 -8 20 -2M208 120q16 -8 24 -2M205 170q18 -8 30 -2" stroke="#e9f5f3" stroke-width="3" fill="none"/></g>';
      s += '<g class="a-sube" style="' + D(.4) + '"><path d="M262 246L268 96L282 78L296 96L302 246Z" fill="#4e8f93"/><path d="M274 98h16v22q-8 8 -16 0Z" fill="#081416"/></g>';
      s += '<g class="a-sube" style="' + D(.5) + '" stroke="#e9f5f3" stroke-width="4" fill="none"><path d="M124 40V246M108 246L124 196L140 246"/></g>';
      s += '<g class="a-pop" style="' + D(.7) + '" fill="#e0558c" stroke="#fbd9e8" stroke-width="2"><circle cx="124" cy="190" r="22"/><circle cx="124" cy="112" r="16"/><circle cx="124" cy="62" r="7"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#6fd8cc" stroke-width="4" stroke-linecap="round"><path d="M-40 260q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 296q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += '<g class="a-pop" style="' + D(.85) + '"><path d="M150 272H268L252 290H168Z" fill="#8c2c5c"/><path d="M174 272V260H244V272Z" fill="#f7e9ef"/>' + [186, 204, 222].map(x => '<rect x="' + x + '" y="263" width="8" height="6" fill="#0b6660"/>').join("") + '</g>';
      return s;
    },
    /* Los Ángeles (tarjeta #397): el sol del atardecer, reflectores, las colinas con el cartel, palmeras altas y una estrella de la fama. */
    losangeles: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="200" cy="128" r="66" fill="#ff8f6b" opacity=".95"/>';
      s += '<g class="a-amanece" style="' + D(.1) + '" stroke="#3b1c55" stroke-width="5">' + [140, 158, 174].map(y => '<path d="M130 ' + y + 'H270"/>').join("") + '</g>';
      s += [[70, -1, .35], [330, 1, .5]].map(r => '<path class="a-pop" style="' + D(r[2]) + '" d="M' + r[0] + ' 210L' + (r[0] + 70 * r[1]) + ' 20L' + (r[0] + 112 * r[1]) + ' 34Z" fill="#fff" opacity=".16"/>').join("");
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M-10 224Q60 150 140 184Q210 120 290 176Q350 150 410 196V260H-10Z" fill="#5a2f6e"/></g>';
      s += '<g class="a-pop" style="' + D(.55) + '" fill="#fdf6ff">' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => '<rect x="' + (148 + i * 12) + '" y="' + (176 + (i % 2) * 3) + '" width="8" height="14"/>').join("") + '</g>';
      s += [[40, 118, .3, 1], [86, 150, .45, -1], [352, 108, .4, -1]].map(p => '<g class="a-sube" style="' + D(p[2]) + '" fill="none" stroke-linecap="round"><path d="M' + p[0] + ' 262Q' + (p[0] + 10 * p[3]) + ' 190 ' + (p[0] + 4 * p[3]) + ' ' + p[1] + '" stroke="#1d0f2e" stroke-width="6"/><path d="M' + (p[0] + 4 * p[3]) + ' ' + p[1] + 'q-22 -16 -34 8m34 -8q22 -16 34 8m-34 -8q-6 -26 -28 -18m28 18q6 -26 28 -18" stroke="#1d0f2e" stroke-width="7"/></g>').join("");
      s += '<g class="a-pop" style="' + D(.75) + '"><path d="M200 214l9 27h28l-23 17 9 27 -23 -17 -23 17 9 -27 -23 -17h28Z" fill="#ff8aa0" stroke="#ffe3ea" stroke-width="3"/></g>';
      return s;
    },
    /* Miami (tarjeta #363): el sol sobre el mar, hoteles art déco, palmeras, un flamenco y olas. */
    miami: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="200" cy="96" r="52" fill="#ff9db8" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '">' + [[46, 150, "#9fe0de"], [112, 126, "#ffd1df"], [250, 140, "#bfe9d6"], [316, 160, "#d9d2f4"]].map(h => '<path d="M' + h[0] + ' 238V' + h[1] + 'h14v-14h26v14h14v' + (238 - h[1]) + 'Z" fill="' + h[2] + '"/><path d="M' + (h[0] + 8) + ' ' + (h[1] + 18) + 'h38M' + (h[0] + 8) + ' ' + (h[1] + 40) + 'h38M' + (h[0] + 8) + ' ' + (h[1] + 62) + 'h38" stroke="#2f5d6b" stroke-width="6"/>').join("") + '</g>';
      s += [[24, .35, 1], [376, .45, -1]].map(p => '<g class="a-sube" style="' + D(p[1]) + '" fill="none" stroke-linecap="round"><path d="M' + p[0] + ' 250q' + (14 * p[2]) + ' -60 ' + (4 * p[2]) + ' -120" stroke="#c9a37c" stroke-width="8"/><path d="M' + (p[0] + 4 * p[2]) + ' 130q-30 -22 -46 4M' + (p[0] + 4 * p[2]) + ' 130q30 -22 46 4M' + (p[0] + 4 * p[2]) + ' 130q-12 -34 -36 -30M' + (p[0] + 4 * p[2]) + ' 130q12 -34 36 -30" stroke="#4fc79a" stroke-width="8"/></g>').join("");
      s += '<g class="a-pop" style="' + D(.65) + '" fill="none" stroke="#ff6f9c" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="196" cy="206" rx="26" ry="16" fill="#ff6f9c"/><path d="M214 200q22 -8 8 -26t6 -30" stroke-width="7"/><circle cx="230" cy="142" r="8" fill="#ff6f9c"/><path d="M236 144l10 8" stroke="#3a2a30" stroke-width="5"/><path d="M190 220v38M204 220l8 18-10 20" stroke-width="3"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fe3e6" stroke-width="4" stroke-linecap="round"><path d="M-40 262q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 280q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    },
    /* Budapest (tarjeta #393): la luna, el Parlamento con su cúpula, el Puente de las Cadenas, el Danubio y el vapor de las termas. */
    budapest: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="312" cy="68" r="24" fill="#e4f1ee" opacity=".95"/>';
      s += '<g class="a-sube" style="' + D(.15) + '"><path d="M86 206V156H314V206Z" fill="#efe6da"/>' + [96, 120, 144, 256, 280, 304].map(x => '<path d="M' + (x - 7) + ' 156L' + x + ' 128L' + (x + 7) + ' 156Z" fill="#a5452b"/><path d="M' + x + ' 128v-10" stroke="#efe6da" stroke-width="2"/>').join("") + '</g>';
      s += '<g class="a-sube" style="' + D(.35) + '"><path d="M168 156V122H232V156Z" fill="#f7f1e8"/><path d="M168 122Q168 84 200 78Q232 84 232 122Z" fill="#a5452b"/><path d="M200 78V56" stroke="#f7f1e8" stroke-width="4"/>' + [108, 132, 156, 180, 204, 228, 252, 276].map(x => '<path d="M' + x + ' 196v-18a6 6 0 0 1 12 0v18Z" fill="#7d5a4a"/>').join("") + '</g>';
      s += '<g class="a-pop" style="' + D(.65) + '" fill="none" stroke="#cfe6e2"><path d="M-10 236H410" stroke-width="7"/><path d="M-10 196Q50 232 110 190Q200 268 290 190Q350 232 410 196" stroke-width="4"/><path d="M104 244V178h14v66M282 244V178h14v66" stroke-width="7"/></g>';
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#6fc4bd" stroke-width="4" stroke-linecap="round"><path d="M-40 266q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/><path d="M-20 284q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      s += [[40, 150, .75], [358, 136, .85]].map(v => '<path class="a-pop" style="' + D(v[2]) + '" d="M' + v[0] + ' ' + v[1] + 'q-12-14 0-28t0-28" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>').join("");
      return s;
    },
    viena: () => {
      let s = '<circle class="a-amanece" style="' + D(0) + '" cx="80" cy="66" r="20" fill="#f6dcd2" opacity=".9"/>';
      s += '<g class="a-sube" style="' + D(.1) + '" stroke="#e8d3cb" stroke-width="5" stroke-linecap="round"><path d="M200 150L160 262M200 150L240 262"/></g>';
      let r = '<circle cx="200" cy="150" r="92" fill="none" stroke="#f4ebe8" stroke-width="3"/><circle cx="200" cy="150" r="10" fill="#7fd1bb"/>';
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6, x = (200 + 92 * Math.cos(a)).toFixed(1), y = (150 + 92 * Math.sin(a)).toFixed(1);
        r += '<path d="M200 150L' + x + ' ' + y + '" stroke="#f4ebe8" stroke-width="1.5"/><rect x="' + (x - 9) + '" y="' + (y - 6) + '" width="18" height="13" rx="3" fill="#c23b4e" stroke="#fff" stroke-width="1.5"/>';
      }
      s += '<g class="a-gira" style="' + D(.25) + '">' + r + '</g>';
      s += [[54, 150, .5], [336, 100, .62], [320, 200, .74], [70, 224, .86]].map(n => '<g class="a-pop" style="' + D(n[2]) + '" fill="#7fd1bb"><ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="8" ry="6"/><path d="M' + (n[0] + 8) + ' ' + n[1] + 'v-30q10 4 12 14" fill="none" stroke="#7fd1bb" stroke-width="3"/></g>').join("");
      s += '<g class="a-agua" style="' + D(.4) + '" fill="none" stroke="#8fb4d6" stroke-width="4" stroke-linecap="round"><path d="M-40 278q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0"/></g>';
      return s;
    }

  };

  /* Figuras que salen al tocar la portada. */
  const FIG = {
    marrakech: '<path d="M7 20V9h10v11Z" fill="#c9683b" stroke="#6e2412" stroke-width=".8"/><path d="M10 9V6h4v3Z" fill="#d97b4a"/><path d="M12 6V3" stroke="#6e2412" stroke-width=".9"/><path d="M10.500 20v-4q1.500-2.500 3 0v4Z" fill="#6e2412"/><circle cx="12" cy="2.600" r="1" fill="#1f4fa8"/>',
    cartagena: '<path d="M4 19V8h3V4h6v4h3v11Z" fill="#f2c14e" stroke="#5a1f2b" stroke-width=".8"/><path d="M8 19v-5q2-3 4 0v5Z" fill="#5a1f2b"/><circle cx="10" cy="8.500" r="1.800" fill="#fff"/>',
    sidney: '<path d="M2 17Q4 8 10 4Q10 11 8 17Z" fill="#fff" stroke="#07374d" stroke-width=".7"/><path d="M7 17Q10 7 17 3Q16 11 13 17Z" fill="#fff" stroke="#07374d" stroke-width=".7"/><path d="M13 17Q15 11 19 10Q18 14 17 17Z" fill="#fff" stroke="#07374d" stroke-width=".7"/><path d="M1 18h18" stroke="#0a6387" stroke-width="1.5" stroke-linecap="round"/>',
    orlando: '<circle cx="10" cy="11.500" r="8" fill="#ff8a2b" stroke="#fff" stroke-width=".7"/><path d="M10 4q0 -3 2 -4" stroke="#5a3b22" stroke-width="1.200" fill="none"/><path d="M11 2.500q5 -3 7 1q-4 3 -7 -1Z" fill="#3f9b5f"/>',
    cusco: '<path d="M7 1H13V4H16V7H19V13H16V16H13V19H7V16H4V13H1V7H4V4H7Z" fill="#a8432f" stroke="#fff" stroke-width=".7"/><circle cx="10" cy="10" r="3" fill="#fff"/>',
    shanghai: '<path d="M10 0V19" stroke="#e9f5f3" stroke-width="1.6"/><circle cx="10" cy="14" r="4.6" fill="#e0558c" stroke="#fff" stroke-width=".6"/><circle cx="10" cy="6.5" r="3" fill="#e0558c" stroke="#fff" stroke-width=".6"/><path d="M5 20l5-4 5 4" fill="none" stroke="#e9f5f3" stroke-width="1.4"/>',
    losangeles: '<path d="M10 0l2.4 7h7.4l-6 4.4 2.3 7.1L10 14l-6.1 4.5 2.3-7.1-6-4.4h7.4z" fill="#ff8aa0" stroke="#fff" stroke-width=".6"/>',
    miami: '<path d="M7 19v-6M7 19l2-4" stroke="#ff6f9c" stroke-width="1.4" fill="none"/><ellipse cx="8" cy="11" rx="5.5" ry="3.8" fill="#ff6f9c"/><path d="M11 10q6-1 2-5t3-3" stroke="#ff6f9c" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="16" cy="3" r="2" fill="#ff6f9c" stroke="#fff" stroke-width=".5"/>',
    caba: '<circle cx="10" cy="10" r="6" fill="#f0c45a"/><g stroke="#f0c45a" stroke-width="2"><path d="M10 0v3M10 17v3M0 10h3M17 10h3"/></g>',
    berlin: '<rect x="3" y="2" width="14" height="16" fill="#ffd400"/>',
    paris: '<path d="M10 0l2.6 7.4L20 10l-7.4 2.6L10 20l-2.6-7.4L0 10l7.4-2.6z" fill="#f3d99a"/>',
    roma: '<circle cx="10" cy="10" r="8" fill="#e0a13a" stroke="#fff3c4" stroke-width="2"/>',
    madrid: estrella(10, 10, 9).replace("<polygon", '<polygon fill="#fff"'),
    barcelona: '<path d="M10 10C6 1 14 1 10 10C19 6 19 14 10 10C14 19 6 19 10 10C1 14 1 6 10 10Z" fill="#fff" stroke="#f5c331" stroke-width="1.5"/>',
    amsterdam: '<path d="M10 20V11M4 4q6 2 6 7 0-5 6-7-1 9-6 9-5 0-6-9z" fill="#ff8a1f" stroke="#2f8f4e" stroke-width="1.6"/>',
    rio: '<circle cx="10" cy="10" r="7" fill="none" stroke="#fff" stroke-width="2.4"/>',
    bogota: '<path d="M10 10m-1.5 0a1.5 1.5 0 1 1 3 0a4 4 0 1 1-8 0a6.5 6.5 0 1 1 13 0" fill="none" stroke="#e9bd4f" stroke-width="2.2" stroke-linecap="round"/>',
    /* Lisboa: sardinas, por las Fiestas de Lisboa */
    lisboa: '<path d="M1 10Q8 3 15 9L19 5V15L15 11Q8 17 1 10Z" fill="#c9d6e8" stroke="#3b5c8f" stroke-width="1.2"/><circle cx="5" cy="9.3" r="1.1" fill="#0f2a5c"/>',
    /* Tokio: pétalos de cerezo */
    tokio: '<path d="M10 19C4 15 2 9 5 4.5 7 2 9 3 10 5.5 11 3 13 2 15 4.5 18 9 16 15 10 19Z" fill="#ffc6d9" stroke="#ff7fa8" stroke-width="1"/>',
    /* Pekín: farolitos rojos que suben, como en la Fiesta de los Faroles */
    pekin: '<rect x="6" y="1" width="8" height="2.5" rx="1" fill="#f0b323"/><ellipse cx="10" cy="10" rx="7" ry="7.5" fill="#d8281c"/><path d="M7 4Q4.5 10 7 16M13 4Q15.5 10 13 16" fill="none" stroke="#8f1d12" stroke-width="1"/><rect x="6" y="16.5" width="8" height="2.5" rx="1" fill="#f0b323"/>',
    /* Londres: paraguas rojos que se van volando, como el de Mary Poppins */
    londres: '<path d="M1 10A9 9 0 0 1 19 10Q16.8 8.4 14.5 10 12.2 8.4 10 10 7.8 8.4 5.5 10 3.2 8.4 1 10Z" fill="#c8102e" stroke="#fff" stroke-width=".8"/><path d="M10 10V17Q10 19.2 7.8 19.2" fill="none" stroke="#f2efe6" stroke-width="1.6" stroke-linecap="round"/>',
    /* Bangkok: flores de frangipani, las de las guirnaldas de los templos, que salen para todos lados */
    bangkok: '<g fill="#fff" stroke="#ff9bc6" stroke-width=".8"><ellipse cx="10" cy="5" rx="3.2" ry="5"/><ellipse cx="10" cy="5" rx="3.2" ry="5" transform="rotate(72 10 10)"/><ellipse cx="10" cy="5" rx="3.2" ry="5" transform="rotate(144 10 10)"/><ellipse cx="10" cy="5" rx="3.2" ry="5" transform="rotate(216 10 10)"/><ellipse cx="10" cy="5" rx="3.2" ry="5" transform="rotate(288 10 10)"/></g><circle cx="10" cy="10" r="2.6" fill="#ffb88a"/>',
    /* Nueva York: manzanas rojas que caen, por "la Gran Manzana" */
    nuevayork: '<path d="M10 5.5C6.5 3 1.5 4.5 1.5 10.5 1.5 16 5.5 19.5 8 19 9 18.8 9.5 18.4 10 18.4 10.5 18.4 11 18.8 12 19 14.5 19.5 18.5 16 18.5 10.5 18.5 4.5 13.5 3 10 5.5Z" fill="#d8322a" stroke="#fff" stroke-width=".7"/><path d="M10 5.5Q10 2.5 11.5 1" fill="none" stroke="#5a3a1e" stroke-width="1.4" stroke-linecap="round"/><path d="M11 3.2Q14.5 1 16 3.4 13 5 11 3.2Z" fill="#3f9b4a"/>',
    /* Estambul: tulipanes, la flor de la ciudad, que caen como pétalos */
    estambul: '<path d="M10 19V11" stroke="#3f9b4a" stroke-width="1.6" stroke-linecap="round"/><path d="M4 4C4 10 6 13 10 13 14 13 16 10 16 4 14 6 12 5 10 2 8 5 6 6 4 4Z" fill="#d8322a" stroke="#fff" stroke-width=".7"/>',
    /* Dubái: estrellas de ocho puntas, las de los patrones geométricos árabes */
    dubai: '<path d="M10 0L12.2 5.2 17.6 2.4 14.8 7.8 20 10 14.8 12.2 17.6 17.6 12.2 14.8 10 20 7.8 14.8 2.4 17.6 5.2 12.2 0 10 5.2 7.8 2.4 2.4 7.8 5.2Z" fill="#fff3e3" stroke="#ff9a5c" stroke-width="1"/>',
    /* Singapur: orquídeas, la flor nacional, que salen para todos lados */
    singapur: '<g fill="#e58bd0" stroke="#fff" stroke-width=".7"><ellipse cx="10" cy="5" rx="3" ry="4.6"/><ellipse cx="5" cy="9" rx="4.6" ry="3" transform="rotate(15 5 9)"/><ellipse cx="15" cy="9" rx="4.6" ry="3" transform="rotate(-15 15 9)"/><ellipse cx="7" cy="14.5" rx="2.8" ry="4" transform="rotate(30 7 14.5)"/><ellipse cx="13" cy="14.5" rx="2.8" ry="4" transform="rotate(-30 13 14.5)"/></g><circle cx="10" cy="10.5" r="2.4" fill="#7b1f6a"/>',
    /* Seúl: faroles de seda rojos y azules */
    seul: '<path d="M10 1V4" stroke="#fff" stroke-width="1"/><rect x="5" y="4" width="10" height="6" fill="#c4505a" stroke="#fff" stroke-width=".6"/><rect x="5" y="10" width="10" height="6" fill="#2f5fa8" stroke="#fff" stroke-width=".6"/><path d="M7 16V19M10 16V19M13 16V19" stroke="#fff" stroke-width=".8"/>',
    /* Ciudad de México: flores de cempasúchil, las de las ofrendas */
    cdmx: '<g fill="#ff7a1f" stroke="#fff" stroke-width=".6"><circle cx="10" cy="4.5" r="3.4"/><circle cx="15.2" cy="8.3" r="3.4"/><circle cx="13.2" cy="14.4" r="3.4"/><circle cx="6.8" cy="14.4" r="3.4"/><circle cx="4.8" cy="8.3" r="3.4"/></g><circle cx="10" cy="10" r="4.2" fill="#e2561a"/>',
    /* Hong Kong: flores de bauhinia, el símbolo de la ciudad */
    hongkong: '<g fill="#e0559a" stroke="#fff" stroke-width=".7">' + [0, 72, 144, 216, 288].map(a => '<ellipse cx="10" cy="5" rx="2.8" ry="5" transform="rotate(' + a + ' 10 10)"/>').join("") + '</g><circle cx="10" cy="10" r="1.8" fill="#fff"/>',
    /* Milán: rodajas de naranja, las del aperitivo */
    milan: '<circle cx="10" cy="10" r="9" fill="#f08a24" stroke="#fff" stroke-width=".8"/><circle cx="10" cy="10" r="6.8" fill="#ffc07a"/><path d="M10 3.5V16.5M3.5 10H16.5M5.4 5.4L14.6 14.6M14.6 5.4L5.4 14.6" stroke="#fff" stroke-width="1.1"/><circle cx="10" cy="10" r="1.6" fill="#fff"/>',
    /* Kuala Lumpur: flores de hibisco */
    kualalumpur: '<g fill="#e8486a" stroke="#fff" stroke-width=".6"><ellipse cx="10" cy="5.2" rx="3.4" ry="4.6"/><ellipse cx="14.6" cy="8.5" rx="3.4" ry="4.6" transform="rotate(72 14.6 8.5)"/><ellipse cx="12.8" cy="13.9" rx="3.4" ry="4.6" transform="rotate(144 12.8 13.9)"/><ellipse cx="7.2" cy="13.9" rx="3.4" ry="4.6" transform="rotate(216 7.2 13.9)"/><ellipse cx="5.4" cy="8.5" rx="3.4" ry="4.6" transform="rotate(288 5.4 8.5)"/></g><circle cx="10" cy="10" r="2.4" fill="#ffd1da"/>',
    /* Praga: jarras de cerveza con espuma */
    praga: '<path d="M4 6H14V18Q14 19.5 12.5 19.5H5.5Q4 19.5 4 18Z" fill="#e8a92c" stroke="#fff" stroke-width=".8"/><path d="M14 9Q18.5 9 18.5 12.5Q18.5 16 14 16" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M3 6Q2 3 5 3Q6 .8 8.5 2.4Q11 .6 12.5 2.8Q16 2.4 15 6Q13 7.5 11 6.4Q9 8 7 6.6Q5 7.8 3 6Z" fill="#fff"/><path d="M7 10v6M11 10v6" stroke="#fff3c4" stroke-width="1"/>',
    /* Budapest: burbujas de las termas */
    budapest: '<circle cx="10" cy="10" r="8" fill="#9fded7" fill-opacity=".75" stroke="#fff" stroke-width="1.2"/><path d="M6 8Q7 5 10 5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    viena: '<ellipse cx="7" cy="18" rx="4.2" ry="3.2" fill="#fff"/><path d="M11 18V3Q17 5 18 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
    /* Santiago: copihues, la flor de Chile */
    santiago: '<path d="M10 2Q16 7 15 17Q12.5 14.5 10 18Q7.5 14.5 5 17Q4 7 10 2Z" fill="#d6234a" stroke="#fff" stroke-width=".8"/><path d="M10 2V0M10 7v8" stroke="#fff" stroke-width="1"/>',
    /* Lima: cantutas, la flor del Perú */
    lima: '<path d="M10 0V4" stroke="#3f9b4a" stroke-width="1.6"/><path d="M7 4H13L14 12L18 17L13 16L10 19L7 16L2 17L6 12Z" fill="#d8335c" stroke="#fff" stroke-width=".7"/>',
    /* Montevideo: mates */
    montevideo: '<path d="M4 9q-1 10 6 10t6-10Z" fill="#7a4a2c" stroke="#fff" stroke-width=".7"/><rect x="3" y="7" width="14" height="3" rx="1.5" fill="#cdd4da"/><path d="M11 8l4-7h3" fill="none" stroke="#cdd4da" stroke-width="1.6"/>',
    florencia: '<path d="M3 20q0-11 8-13q8 2 8 13Z" fill="#b4553a" stroke="#fff" stroke-width=".8"/><path d="M11 20V7M7 20q0-9 4-13q4 4 4 13" fill="none" stroke="#fff" stroke-width=".6"/><path d="M9.5 7V4h3v3M11 4V1" fill="none" stroke="#efe4d6" stroke-width="1.2"/>',
    /* Venecia: máscaras de carnaval */
    venecia: '<path d="M2 7Q6 4 10 7Q14 4 18 7Q18 14 13.5 14Q11.5 14 10 11.5Q8.500 14 6.500 14Q2 14 2 7Z" fill="#f3eee4" stroke="#8e2432" stroke-width="1"/><path d="M5 8.5q2-1.5 3.5.5-1.8 1.5-3.500-.5ZM15 8.500q-2-1.500-3.500.500 1.800 1.500 3.500-.500Z" fill="#14161c"/><path d="M3 6Q4 1 8 2M17 6Q16 1 12 2" fill="none" stroke="#c0394b" stroke-width="1.4"/>',
    /* Osaka: castillo */
    osaka: '<path d="M3 19h16l-1.500-4H4.500Z" fill="#8c929c"/><path d="M5 15V11h12v4Z" fill="#f7f3ea" stroke="#c0392b" stroke-width=".8"/><path d="M3.500 11L5.500 8h11l2 3Z" fill="#2f7d6a"/><path d="M7 8V5.500h8V8Z" fill="#f7f3ea" stroke="#c0392b" stroke-width=".8"/><path d="M6 5.500L8 3h6l2 2.500Z" fill="#2f7d6a"/>',
    /* Florianópolis: Ponte Hercílio Luz */
    florianopolis: '<path d="M3 18V7M19 18V7" stroke="#e8f3f4" stroke-width="2"/><path d="M1 9Q11 20 21 9" fill="none" stroke="#6fcde6" stroke-width="1.500"/><path d="M0 18H22" stroke="#f4a77f" stroke-width="2"/>',
    /* San Pablo: MASP */
    sanpablo: '<path d="M5 20V10M17 20V10" stroke="#c0392b" stroke-width="2"/><path d="M2 10V5h18v5Z" fill="#efe9e2" stroke="#8c929c" stroke-width=".8"/><path d="M4 8V6.500h14V8Z" fill="#7aa7c7"/>',
    /* Atenas: columnas de mármol */
    atenas: '<path d="M3 4h16v3H3Z" fill="#f3eee2" stroke="#0f5390" stroke-width=".9"/><path d="M5 7h12l-1 2H6Z" fill="#d8cfbd"/><path d="M7 9h8v9H7Z" fill="#f3eee2" stroke="#0f5390" stroke-width=".9"/><path d="M9.500 9v9M12.500 9v9" stroke="#0f5390" stroke-width=".8"/><path d="M5 18h12v2.500H5Z" fill="#d8cfbd"/>',
    bariloche: '<path d="M1 19L8 7L12 13L15 9L21 19Z" fill="#4a7a9e" stroke="#fff" stroke-width=".7"/><path d="M8 7L6.500 9.500L8 9L9 10Z" fill="#fff"/><path d="M0 20q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#9fd4f0" stroke-width="1.400"/>',
    mendoza: '<circle cx="8" cy="9" r="3" fill="#7b2d5e" stroke="#fff" stroke-width=".7"/><circle cx="14" cy="9" r="3" fill="#7b2d5e" stroke="#fff" stroke-width=".7"/><circle cx="11" cy="14" r="3" fill="#7b2d5e" stroke="#fff" stroke-width=".7"/><circle cx="6" cy="14" r="3" fill="#7b2d5e" stroke="#fff" stroke-width=".7"/><circle cx="16" cy="14" r="3" fill="#7b2d5e" stroke="#fff" stroke-width=".7"/><path d="M11 6q1-4 6-5" fill="none" stroke="#3f7a4a" stroke-width="1.400"/>',
    cordoba: '<path d="M4 21V12H8V21ZM16 21V12H20V21Z" fill="#e9c9a8" stroke="#fff" stroke-width=".7"/><path d="M7 21V14Q12 4 17 14V21Z" fill="#a8431f" stroke="#fff" stroke-width=".7"/><path d="M12 5V2M10.500 3.500H13.500" stroke="#fff" stroke-width="1"/>',
    elcalafate: '<path d="M2 21L7 8L11 15L15 5L22 21Z" fill="#0f6a8c" stroke="#fff" stroke-width=".7"/><path d="M7 8L9 17M15 5L13 17" stroke="#fff" stroke-width="1"/>',
    salta: '<path d="M1 21L8 8L12 14L16 6L23 21Z" fill="#a83a2e" stroke="#fff" stroke-width=".7"/><path d="M5 5L19 11" stroke="#f09a88" stroke-width="1.200"/><rect x="11" y="6" width="3" height="3" fill="#fff"/>',
    napoles: '<path d="M2 20L9 7L11 9L13 6L21 20Z" fill="#b8321f" stroke="#fff" stroke-width=".7"/><path d="M9 7Q8 3 11 2Q14 2 13 5" fill="none" stroke="#9db4c6" stroke-width="1.200"/><path d="M1 22q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#ff9c86" stroke-width="1.400"/>',
    sevilla: '<rect x="9" y="3" width="6" height="16" fill="#b03d1c" stroke="#fff" stroke-width=".7"/><path d="M10 3Q12 0 14 3Z" fill="#b03d1c"/><path d="M2 21q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#f0a27a" stroke-width="1.400"/>',
    ushuaia: '<path d="M1 19L8 7L12 13L16 5L23 19Z" fill="#1d5f99" stroke="#fff" stroke-width=".7"/><path d="M16 5L13.500 9.500L16 9L17.500 10.500Z" fill="#fff"/><path d="M0 21q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#7cc0f0" stroke-width="1.400"/>',
    iguazu: '<path d="M2 20V9h20v11Z" fill="#0b6b4c" stroke="#fff" stroke-width=".7"/><path d="M6 9v10M11 9v8M16 9v10" stroke="#e6f7fb" stroke-width="2.200" stroke-linecap="round"/><path d="M2 21q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#2a9fb0" stroke-width="1.400"/>',
    salvador: '<rect x="3" y="12" width="3.600" height="8" fill="#e8637a" stroke="#fff" stroke-width=".7"/><rect x="7" y="9" width="3.600" height="11" fill="#2aa7a1" stroke="#fff" stroke-width=".7"/><rect x="14" y="3" width="5" height="17" fill="#c24a24" stroke="#fff" stroke-width=".7"/><path d="M2 22q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#1f8aa6" stroke-width="1.400"/>',
    puntadeleste: '<rect x="4" y="9" width="3.200" height="11" rx="1.600" fill="#e9c9a0" stroke="#fff" stroke-width=".7"/><rect x="8" y="5" width="3.200" height="15" rx="1.600" fill="#e9c9a0" stroke="#fff" stroke-width=".7"/><rect x="12" y="3" width="3.200" height="17" rx="1.600" fill="#e9c9a0" stroke="#fff" stroke-width=".7"/><rect x="16" y="6" width="3.200" height="14" rx="1.600" fill="#e9c9a0" stroke="#fff" stroke-width=".7"/><path d="M2 21q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#0b6e8a" stroke-width="1.400"/>',
    puntacana: '<path d="M11 21Q9 12 12 7" fill="none" stroke="#8a5a34" stroke-width="1.800" stroke-linecap="round"/><path d="M12 7Q8 4 4 6M12 7Q10 2 6 2M12 7Q15 2 19 3M12 7Q17 6 20 10" fill="none" stroke="#2f9a63" stroke-width="1.600" stroke-linecap="round"/><path d="M2 21q3-2 5 0t5 0 5 0 5 0" fill="none" stroke="#5fdcd2" stroke-width="1.400"/>',
    cancun: '<ellipse cx="11" cy="12" rx="7" ry="6" fill="#3f8f5f" stroke="#0b3b2a" stroke-width=".9"/><circle cx="19" cy="11" r="2.600" fill="#6fbf86" stroke="#0b3b2a" stroke-width=".8"/><path d="M6 8L2 5M15 7l3-3M6 16l-4 3M15 17l3 3" stroke="#3f8f5f" stroke-width="2.400" stroke-linecap="round"/><path d="M8 10l3-2 3 2v4l-3 2-3-2Z" fill="none" stroke="#cdeed8" stroke-width=".8"/>'
  };
  /* Cómo se mueven: "cae" (con gravedad, como monedas tiradas), "sube" (como burbujas) o "explota" (para todos lados). */
  const MOV = { cordoba: "sube", elcalafate: "sube", salta: "sube", napoles: "sube", sevilla: "sube", ushuaia: "sube", iguazu: "sube", salvador: "sube", puntadeleste: "sube", mendoza: "sube", bariloche: "sube", puntacana: "sube", marrakech: "sube", cartagena: "sube", sidney: "sube", orlando: "explota", cusco: "sube", shanghai: "sube", losangeles: "explota", budapest: "sube", cancun: "sube", roma: "cae", rio: "sube", amsterdam: "cae", paris: "explota", madrid: "explota", berlin: "explota", caba: "explota", barcelona: "explota", bogota: "explota", lisboa: "cae", tokio: "cae", pekin: "sube", londres: "sube", bangkok: "explota", nuevayork: "cae", estambul: "cae", dubai: "explota", singapur: "explota", seul: "sube", cdmx: "cae", hongkong: "cae", milan: "sube", kualalumpur: "cae", praga: "sube", viena: "sube", santiago: "cae", lima: "cae", montevideo: "sube", miami: "sube", florencia: "sube", venecia: "sube", atenas: "cae", osaka: "cae", sanpablo: "sube", florianopolis: "sube" };

  const nombreCiudad = id => {
    const c = (window.GUIA_CIUDADES || []).find(x => x.id === id);
    const n = c ? c.name : "";
    try { return (window.I18N && window.I18N.tr && window.I18N.tr(n)) || n; } catch (e) { return n; }
  };
  const letras = s => Array.from(s).map((ch, i) => '<span style="--i:' + i + '">' + (ch === " " ? "&nbsp;" : ch.replace(/[<&>]/g, "")) + "</span>").join("");

  let vivo = null;
  function play(id) {
    id = id || ciudad();
    if (vivo || !document.body) return;
    const arte = ARTE[id] || ARTE.caba;
    const el = document.createElement("div");
    el.className = "intro" + (reduced() ? " quieta" : "");
    el.setAttribute("data-c", id);
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<div class="intro-fondo"></div><svg class="intro-arte" viewBox="0 0 400 300" aria-hidden="true" focusable="false">' + arte() + "</svg>" +
      '<div class="intro-nombre">' + letras(nombreCiudad(id)) + "</div>";
    document.body.appendChild(el);
    try { performance.mark("guia-intro"); } catch (e) { /* nada */ }
    html.classList.remove("intro-tapa", "globo-llega");
    vivo = el;
    const dura = reduced() ? 700 : 2300;
    let t = setTimeout(salir, dura);
    /* No sale hasta que la guía terminó de armarse: así nunca se ve la página a medio cargar. */
    function salir() {
      if (!vivo) return;
      if (document.readyState === "loading") { clearTimeout(t); document.addEventListener("DOMContentLoaded", () => { t = setTimeout(salir, 120); }, { once: true }); return; }
      clearTimeout(t); vivo = null;
      el.classList.add("fuera");
      removeEventListener("pointerdown", salir, true); removeEventListener("keydown", salir, true);
      setTimeout(() => { el.remove(); pista(); }, reduced() ? 150 : 520);
    }
    /* Se saltea tocando o con una tecla (después de un instante, para que el toque que eligió la ciudad no la cierre). */
    setTimeout(() => { addEventListener("pointerdown", salir, true); addEventListener("keydown", salir, true); }, 350);
  }

  /* Al terminar la intro, la portada tira unas figuras sola, como pista de que se puede tocar. */
  function pista() {
    const h = document.querySelector(".hero");
    if (!h || reduced()) return;
    const r = h.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    rafaga(h, r.left + r.width * .78, r.top + r.height * .28, 7);
  }

  /* ── Portada que responde al toque ── */
  function rafaga(hero, x, y, n) {
    const id = ciudad(), fig = FIG[id] || FIG.caba, mov = MOV[id] || "explota";
    const r = hero.getBoundingClientRect();
    const capa = hero.querySelector(".hero-figuras") || (() => { const c = document.createElement("div"); c.className = "hero-figuras"; c.setAttribute("aria-hidden", "true"); hero.appendChild(c); return c; })();
    for (let i = 0; i < n; i++) {
      const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("viewBox", "0 0 20 20"); s.setAttribute("class", "hero-fig");
      s.innerHTML = fig;
      const tam = 14 + Math.random() * 14;
      s.style.width = s.style.height = tam + "px";
      s.style.left = (x - r.left - tam / 2) + "px"; s.style.top = (y - r.top - tam / 2) + "px";
      capa.appendChild(s);
      const a = Math.random() * Math.PI * 2, v = 50 + Math.random() * 90, giro = (Math.random() - .5) * 540;
      let pasos;
      if (mov === "cae") {
        const dx = (Math.random() - .5) * 180, alto = 70 + Math.random() * 80;
        pasos = [{ transform: "translate(0,0) rotate(0) scale(.4)", opacity: 0 }, { transform: "translate(" + dx * .5 + "px," + (-alto) + "px) rotate(" + giro * .5 + "deg) scale(1)", opacity: 1, offset: .4 },
          { transform: "translate(" + dx + "px," + (alto * .6) + "px) rotate(" + giro + "deg) scale(.9)", opacity: 0 }];
      } else if (mov === "sube") {
        const dx = (Math.random() - .5) * 70;
        pasos = [{ transform: "translate(0,0) scale(.3)", opacity: 0 }, { transform: "translate(" + dx * .4 + "px,-30px) scale(1)", opacity: .95, offset: .25 },
          { transform: "translate(" + dx + "px," + (-120 - Math.random() * 80) + "px) scale(1.3)", opacity: 0 }];
      } else {
        pasos = [{ transform: "translate(0,0) rotate(0) scale(.3)", opacity: 0 }, { transform: "translate(" + Math.cos(a) * v * .5 + "px," + Math.sin(a) * v * .5 + "px) rotate(" + giro * .4 + "deg) scale(1.1)", opacity: 1, offset: .3 },
          { transform: "translate(" + Math.cos(a) * v + "px," + Math.sin(a) * v + "px) rotate(" + giro + "deg) scale(.6)", opacity: 0 }];
      }
      const an = s.animate(pasos, { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
      an.onfinish = () => s.remove();
    }
  }
  document.addEventListener("pointerdown", e => {
    if (reduced() || vivo) return;
    const hero = e.target.closest && e.target.closest(".hero");
    if (!hero || e.target.closest("a, button, input, select, label, textarea")) return;
    rafaga(hero, e.clientX, e.clientY, 9);
  });
  /* En la compu, el dibujo de la portada se corre un poco siguiendo el mouse. */
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || reduced()) return;
    const hero = e.target.closest && e.target.closest(".hero");
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5) * -18 + "px");
    hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5) * -12 + "px");
  }, { passive: true });

  /* ── ¿Hay que mostrar la intro al cargar? ── */
  let pendiente = null;
  try { pendiente = sessionStorage.getItem(KEY); if (pendiente) sessionStorage.removeItem(KEY); } catch (e) { /* sin almacenamiento: sin intro */ }
  if (pendiente) {
    /* Hasta que se arma la intro, la página queda tapada con el fondo de la ciudad, para que no se vea un instante. */
    html.classList.add("intro-tapa");
    /* Arranca apenas existe <body>, mientras la guía todavía carga sus datos por detrás. */
    const ir = () => { if (document.body) play(pendiente === "1" ? null : pendiente); else setTimeout(ir, 16); };
    ir();
    setTimeout(() => html.classList.remove("intro-tapa"), 4000);
  }

  window.GUIA_INTRO = {
    play: play,
    /* Para antes de recargar: la próxima carga muestra la intro de esa ciudad. */
    pedir: id => { try { sessionStorage.setItem(KEY, id || "1"); } catch (e) { /* sin intro */ } }
  };
})();
