/* Banderas propias, dibujadas en SVG (tarjeta #394). Reemplazan a los emojis de bandera, que en Windows
   salen como dos letras y en cada celular se ven distinto.
   Uso: window.BANDERA("🇦🇷") o window.BANDERA("AR") devuelve el <svg> (o "" si no hay dibujo para ese país).
   Cada bandera se dibuja en un cuadrado de 60 × 60 y se muestra recortada en círculo (por CSS: .bandera-c).
   Los detalles chicos (escudos, textos) se simplifican a propósito: a 30 px no se ven y ensucian el dibujo.
   Para sumar un país: una línea en D con su código ISO de dos letras, usando las ayudas de abajo. */
(() => {
  "use strict";
  const r = (x, y, w, h, c) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>';
  const H = (...cs) => cs.map((c, i) => r(0, 60 / cs.length * i, 60, 60 / cs.length + .2, c)).join("");   // franjas horizontales iguales
  const V = (...cs) => cs.map((c, i) => r(60 / cs.length * i, 0, 60 / cs.length + .2, 60, c)).join("");   // franjas verticales iguales
  const rayas = (n, a, b) => Array.from({ length: n }, (_, i) => r(0, 60 / n * i, 60, 60 / n + .2, i % 2 ? b : a)).join("");
  /* Estrella de n puntas centrada en (cx, cy), radio R; rot en grados (-90 = una punta arriba). */
  const estrella = (cx, cy, R, c, rot = -90, n = 5, k = .382) => {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (rot + i * 180 / n) * Math.PI / 180, q = i % 2 ? R * k : R;
      p.push((cx + q * Math.cos(a)).toFixed(2) + "," + (cy + q * Math.sin(a)).toFixed(2));
    }
    return '<polygon points="' + p.join(" ") + '" fill="' + c + '"/>';
  };
  const circ = (cx, cy, R, c, extra = "") => '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + c + '"' + extra + "/>";
  /* Sol con cara simplificada (Argentina, Uruguay): disco y rayos. */
  const sol = (cx, cy, R, c) => estrella(cx, cy, R, c, -90, 16, .62) + circ(cx, cy, R * .5, c, ' stroke="#8a5a00" stroke-opacity=".35" stroke-width=".6"');
  /* Medialuna: disco claro tapado por un disco del color de fondo corrido a la derecha. */
  const luna = (cx, cy, R, dx, k, c, fondo) => circ(cx, cy, R, c) + circ(cx + dx, cy, R * k, fondo);
  /* Union Jack en el rectángulo (x, y, w, h). */
  const unionJack = (x, y, w, h) => '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 60 30" preserveAspectRatio="none">' +
    r(0, 0, 60, 30, "#012169") + '<path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/>' +
    '<path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" stroke-width="2"/>' +
    '<path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#C8102E" stroke-width="6"/></svg>';
  /* Trigrama coreano: 3 barras (true = entera, false = cortada), rotado en (cx, cy). */
  const trigrama = (cx, cy, rot, barras) => '<g transform="translate(' + cx + " " + cy + ") rotate(" + rot + ') scale(.8)" fill="#000">' +
    barras.map((entera, i) => entera ? r(-6, -4.6 + i * 3.3, 12, 2.2, "#000") : r(-6, -4.6 + i * 3.3, 5.3, 2.2, "#000") + r(.7, -4.6 + i * 3.3, 5.3, 2.2, "#000")).join("") + "</g>";
  /* Cruz nórdica. */
  const nordica = (fondo, c1, c2) => r(0, 0, 60, 60, fondo) + r(17, 0, 12, 60, c1) + r(0, 24, 60, 12, c1) + (c2 ? r(20, 0, 6, 60, c2) + r(0, 27, 60, 6, c2) : "");

  const D = {
    AR: H("#74ACDF", "#fff", "#74ACDF") + sol(30, 30, 8.5, "#F6B40E"),
    UY: rayas(9, "#fff", "#0038A8") + r(0, 0, 30, 33.4, "#fff") + sol(15, 16.7, 9, "#FCD116"),
    BR: r(0, 0, 60, 60, "#009C3B") + '<polygon points="30,7 57,30 30,53 3,30" fill="#FFDF00"/>' + circ(30, 30, 12.5, "#002776") +
      '<path d="M18.3 26.5C25 24.5 35 25 41.8 30.5" stroke="#fff" stroke-width="2.2" fill="none"/>' +
      [[24, 34], [29, 37], [34, 33.5], [36, 38], [26, 40]].map(([x, y]) => circ(x, y, .9, "#fff")).join(""),
    CL: r(0, 0, 60, 30, "#fff") + r(0, 30, 60, 30, "#D52B1E") + r(0, 0, 30, 30, "#0039A6") + estrella(15, 15, 7, "#fff"),
    PE: V("#D91023", "#fff", "#D91023"),
    CO: r(0, 0, 60, 30, "#FCD116") + r(0, 30, 60, 15, "#003893") + r(0, 45, 60, 15, "#CE1126"),
    MX: V("#006847", "#fff", "#CE1126") + '<ellipse cx="30" cy="29" rx="4.2" ry="5" fill="#8C5A2B"/>' +
      '<path d="M23.5 31.5Q30 40 36.5 31.5" stroke="#3a7d2c" stroke-width="1.8" fill="none" stroke-linecap="round"/>' + circ(30, 23.5, 2, "#8C5A2B"),
    US: rayas(13, "#B22234", "#fff") + r(0, 0, 30, 32.3, "#3C3B6E") +
      [0, 1, 2, 3, 4].map(f => [0, 1, 2, 3].map(c => estrella(5 + c * 6.7 + (f % 2) * 3.3, 4.5 + f * 5.8, 2.1, "#fff")).join("")).join(""),
    CA: V("#D80621", "#fff", "#D80621") + r(15, 0, 30, 60, "#fff") +
      '<path d="M30 15l2.6 5 3.4-1.5-1 7.5 4.6-4.5 1.2 2.7 4.2-.9-1.5 4.9 2.3 1.2-8 6.5.8 2.7-7.8-1.2V44h-1.6v-6.6l-7.8 1.2.8-2.7-8-6.5 2.3-1.2-1.5-4.9 4.2.9 1.2-2.7 4.6 4.5-1-7.5 3.4 1.5z" fill="#D80621"/>',
    CU: rayas(5, "#002A8F", "#fff") + '<polygon points="0,0 34,30 0,60" fill="#CF142B"/>' + estrella(11.5, 30, 6.5, "#fff"),
    DO: r(0, 0, 60, 60, "#fff") + r(0, 0, 25, 25, "#002D62") + r(35, 0, 25, 25, "#CE1126") + r(0, 35, 25, 25, "#CE1126") + r(35, 35, 25, 25, "#002D62") + circ(30, 30, 3.5, "#2a7d3c"),
    CR: r(0, 0, 60, 60, "#002B7F") + r(0, 10, 60, 40, "#fff") + r(0, 20, 60, 20, "#CE1126"),
    PA: r(0, 0, 60, 60, "#fff") + r(30, 0, 30, 30, "#DA121A") + r(0, 30, 30, 30, "#072357") + estrella(15, 15, 6, "#072357") + estrella(45, 45, 6, "#DA121A"),
    EC: r(0, 0, 60, 30, "#FFDD00") + r(0, 30, 60, 15, "#034EA2") + r(0, 45, 60, 15, "#ED1C24") + '<ellipse cx="30" cy="30" rx="5" ry="6" fill="#6B8E23" stroke="#FFDD00" stroke-width="1"/>',
    ES: r(0, 0, 60, 60, "#AA151B") + r(0, 15, 60, 30, "#F1BF00") +
      '<path d="M15 24h9v8q0 5-4.5 6.5Q15 37 15 32z" fill="#AA151B"/><path d="M19.5 24v14" stroke="#F1BF00" stroke-width="1"/>' + r(14.5, 21.5, 10, 2, "#AA151B"),
    PT: r(0, 0, 60, 60, "#FF0000") + r(0, 0, 24, 60, "#006600") + circ(24, 30, 10, "none", ' stroke="#FFCC00" stroke-width="2.6"') +
      '<path d="M19 24.5h10v6.5q0 5-5 6.5q-5-1.5-5-6.5z" fill="#fff" stroke="#FF0000" stroke-width="1.6"/>' + circ(24, 30.5, 1.4, "#003399"),
    FR: V("#0055A4", "#fff", "#EF4135"),
    IT: V("#009246", "#fff", "#CE2B37"),
    DE: H("#000", "#DD0000", "#FFCE00"),
    AT: H("#ED2939", "#fff", "#ED2939"),
    NL: H("#AE1C28", "#fff", "#21468B"),
    BE: V("#1a1a1a", "#FDDA24", "#EF3340"),
    IE: V("#169B62", "#fff", "#FF883E"),
    HU: H("#CD2A3E", "#fff", "#436F4D"),
    PL: H("#fff", "#DC143C"),
    CZ: r(0, 0, 60, 30, "#fff") + r(0, 30, 60, 30, "#D7141A") + '<polygon points="0,0 32,30 0,60" fill="#11457E"/>',
    GB: unionJack(-15, 0, 90, 60),
    GR: rayas(9, "#0D5EAF", "#fff") + r(0, 0, 33.4, 33.4, "#0D5EAF") + r(13.3, 0, 6.7, 33.4, "#fff") + r(0, 13.3, 33.4, 6.7, "#fff"),
    CH: r(0, 0, 60, 60, "#DA291C") + r(24.5, 13, 11, 34, "#fff") + r(13, 24.5, 34, 11, "#fff"),
    DK: nordica("#C8102E", "#fff"),
    SE: nordica("#006AA7", "#FECC00"),
    NO: nordica("#BA0C2F", "#fff", "#00205B"),
    FI: nordica("#fff", "#002F6C"),
    TR: r(0, 0, 60, 60, "#E30A17") + luna(25, 30, 12, 3, .8, "#fff", "#E30A17") + estrella(38.5, 30, 5.2, "#fff", 180),
    MA: r(0, 0, 60, 60, "#C1272D") + '<polygon points="30,17 37.6,40.5 17.6,26 42.4,26 22.4,40.5" fill="none" stroke="#006233" stroke-width="2.2" stroke-linejoin="round"/>',
    EG: H("#CE1126", "#fff", "#000") + circ(30, 30, 4.5, "#C09300"),
    ZA: r(0, 0, 60, 60, "#fff") + r(0, 0, 60, 24, "#E03C31") + r(0, 36, 60, 24, "#001489") +
      '<path d="M0 0L30 30L0 60" stroke="#fff" stroke-width="20" fill="none"/><path d="M0 0L30 30H60M0 60L30 30" stroke="#007749" stroke-width="12" fill="none"/>' +
      '<polygon points="0,9 21,30 0,51" fill="#FFB81C"/><polygon points="0,14 16,30 0,46" fill="#000"/>',
    AE: H("#00732F", "#fff", "#000") + r(0, 0, 16, 60, "#FF0000"),
    IL: r(0, 0, 60, 60, "#fff") + r(0, 8, 60, 7, "#0038B8") + r(0, 45, 60, 7, "#0038B8") +
      '<path d="M30 20.5l8.2 14.2H21.8zM30 39.5l-8.2-14.2h16.4z" fill="none" stroke="#0038B8" stroke-width="2"/>',
    JP: r(0, 0, 60, 60, "#fff") + circ(30, 30, 13, "#BC002D"),
    KR: r(0, 0, 60, 60, "#fff") +
      '<g transform="rotate(33.7 30 30)">' + circ(30, 30, 10.5, "#003478") + '<path d="M19.5 30a10.5 10.5 0 0 1 21 0z" fill="#C60C30"/>' +
      circ(24.75, 30, 5.25, "#C60C30") + circ(35.25, 30, 5.25, "#003478") + "</g>" +
      trigrama(16.5, 17.5, -56.3, [true, true, true]) + trigrama(43.5, 42.5, -56.3, [false, false, false]) +
      trigrama(43.5, 17.5, 56.3, [false, true, false]) + trigrama(16.5, 42.5, 56.3, [true, false, true]),
    CN: r(0, 0, 60, 60, "#DE2910") + estrella(17, 18, 9, "#FFDE00") +
      [[29, 9, 20], [34, 15, 45], [34, 23, 0], [29, 29, 20]].map(([x, y, a]) => estrella(x, y, 3, "#FFDE00", a)).join(""),
    HK: r(0, 0, 60, 60, "#DE2910") + '<g fill="#fff">' + [0, 72, 144, 216, 288].map(a =>
      '<path transform="rotate(' + a + ' 30 30)" d="M30 30C26 25 25 17 30 11C35 14 36 22 30 30z"/>').join("") + "</g>" +
      [0, 72, 144, 216, 288].map(a => '<g transform="rotate(' + a + ' 30 30)">' + estrella(30.5, 18, 1.5, "#DE2910") + "</g>").join(""),
    TW: r(0, 0, 60, 60, "#FE0000") + r(0, 0, 32, 30, "#000095") + estrella(16, 15, 9, "#fff", -90, 12, .6) + circ(16, 15, 4.3, "#000095") + circ(16, 15, 3.4, "#fff"),
    SG: r(0, 0, 60, 30, "#EF3340") + r(0, 30, 60, 30, "#fff") + luna(17, 15, 8, 3.2, .85, "#fff", "#EF3340") +
      [[25, 9], [29.5, 12.5], [28, 18], [22, 18], [20.5, 12.5]].map(([x, y]) => estrella(x, y, 1.7, "#fff")).join(""),
    MY: rayas(14, "#CC0001", "#fff") + r(0, 0, 32, 34.3, "#010066") + luna(13.5, 17, 9, 3, .8, "#FFCC00", "#010066") + estrella(23.5, 17, 6, "#FFCC00", -90, 14, .45),
    TH: r(0, 0, 60, 60, "#A51931") + r(0, 10, 60, 40, "#F4F5F8") + r(0, 20, 60, 20, "#2D2A4A"),
    VN: r(0, 0, 60, 60, "#DA251D") + estrella(30, 31, 13, "#FFFF00"),
    ID: H("#CE1126", "#fff"),
    PH: r(0, 0, 60, 30, "#0038A8") + r(0, 30, 60, 30, "#CE1126") + '<polygon points="0,0 30,30 0,60" fill="#fff"/>' + estrella(9, 30, 5, "#FCD116", -90, 8, .5),
    IN: H("#FF9933", "#fff", "#138808") + circ(30, 30, 6.5, "none", ' stroke="#000080" stroke-width="1.3"') +
      '<g stroke="#000080" stroke-width=".55">' + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 12; return '<path d="M' + (30 - 6.5 * Math.cos(a)).toFixed(2) + " " + (30 - 6.5 * Math.sin(a)).toFixed(2) + "L" + (30 + 6.5 * Math.cos(a)).toFixed(2) + " " + (30 + 6.5 * Math.sin(a)).toFixed(2) + '"/>'; }).join("") + "</g>",
    AU: r(0, 0, 60, 60, "#00008B") + unionJack(0, 0, 30, 30) + estrella(15, 45, 7, "#fff", -90, 7, .45) +
      [[45, 48], [37, 30], [45, 14], [52, 27]].map(([x, y]) => estrella(x, y, 3.4, "#fff", -90, 7, .45)).join("") + estrella(47.5, 33, 1.8, "#fff"),
    NZ: r(0, 0, 60, 60, "#00247D") + unionJack(0, 0, 30, 30) +
      [[45, 48], [38, 28], [45, 14], [52, 26]].map(([x, y]) => estrella(x, y, 3.6, "#fff") + estrella(x, y, 2.4, "#CC142B")).join("")
  };

  const codigo = s => {
    s = String(s || "");
    if (/^[A-Za-z]{2}$/.test(s)) return s.toUpperCase();
    const cps = [...s].map(ch => ch.codePointAt(0)).filter(cp => cp >= 0x1F1E6 && cp <= 0x1F1FF);
    return cps.length === 2 ? cps.map(cp => String.fromCharCode(cp - 0x1F1E6 + 65)).join("") : "";
  };
  window.BANDERA = s => {
    const c = codigo(s);
    return D[c] ? '<svg class="bandera" viewBox="0 0 60 60" aria-hidden="true" focusable="false">' + D[c] + "</svg>" : "";
  };
  window.BANDERA.paises = Object.keys(D);
})();
