/* Prueba de pendientes.js (tarjeta #382). Se corre con: node herramientas/ciudad/pendientes.test.js
   No usa internet ni los datos reales: arma una ciudad chiquita en una carpeta temporal. */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const P = require("./pendientes.js");

const HOY = new Date(2026, 11, 7); // 7/12/2026

test("encuentra fechas vencidas y por vencer, y deja afuera las lejanas", () => {
  const f = P.buscarFechas("La entrada sin visa vale hasta el 31/12/2026. Reabre el 15 de marzo de 2027. Muestra hasta noviembre de 2026.", HOY);
  const dias = f.map(x => x.dias).sort((a, b) => a - b);
  assert.deepStrictEqual(dias, [-7, 24]);
});

test("no marca fechas de historia (años viejos)", () => {
  assert.strictEqual(P.buscarFechas("Fundado el 3 de mayo de 1920 y reformado en 1998.", HOY).length, 0);
});

test("no marca fechas pasadas que dicen cuándo se revisó o cuándo pasó algo", () => {
  const textos = [
    "Sale de la lista oficial del Ministerio (30/10/2026).",
    "Revisado el 26 de noviembre de 2026, con la web oficial.",
    "Se inauguró en junio de 2026 tras veinte años de obra.",
    "Desde agosto de 2026 lo maneja Radisson.",
    "Se mudó a esta dirección en mayo de 2026.",
  ];
  textos.forEach(t => assert.strictEqual(P.buscarFechas(t, HOY).length, 0, t));
  assert.strictEqual(P.buscarFechas("Cerrado por obras hasta el 30/11/2026.", HOY).length, 1);
});

test("marca frases con un año que ya pasó o termina, si hablan en presente", () => {
  const f = P.buscarAnios("En 2026 cumple 150 años y hay actividades especiales.", HOY);
  assert.strictEqual(f.length, 1);
  assert.strictEqual(P.buscarAnios("En 2026 la torre está cerrada por obras.", HOY).length, 1);
  assert.strictEqual(P.buscarAnios("Desde 2025 se llama solo Kater.", HOY).length, 0);
  assert.strictEqual(P.buscarAnios("En 2026 cumple 150 años.", new Date(2026, 3, 1)).length, 0);
});

test("elige primero lo que más cambia y lo que nunca se revisó", () => {
  const lugares = [
    { id: "torre", cat: "ver" }, { id: "bar-viejo", cat: "noche" },
    { id: "resto", cat: "comer" }, { id: "resto-al-dia", cat: "comer" },
  ];
  const reg = new Map([
    ["resto-al-dia", { fecha: "2026-11-30", resultado: "sigue" }],
    ["bar-viejo", { fecha: "2026-08-01", resultado: "sigue" }],
  ]);
  const r = P.lugaresParaRevisar(lugares, reg, HOY);
  assert.deepStrictEqual(r.map(x => x.id), ["resto", "bar-viejo", "torre"]);
});

test("lo que quedó sin confirmar vuelve antes", () => {
  const reg = new Map([["a", { fecha: "2026-11-01", resultado: "sin confirmar" }], ["b", { fecha: "2026-11-01", resultado: "sigue" }]]);
  const r = P.lugaresParaRevisar([{ id: "a", cat: "comer" }, { id: "b", cat: "comer" }], reg, HOY);
  assert.deepStrictEqual(r.map(x => x.id), ["a"]);
});

test("lee una ciudad de verdad desde sus archivos y su registro", () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "pendientes-"));
  const app = path.join(raiz, "app"), data = path.join(app, "data"), rev = path.join(raiz, "docs", "revisiones");
  fs.mkdirSync(data, { recursive: true }); fs.mkdirSync(rev, { recursive: true });
  fs.writeFileSync(path.join(data, "ciudades.js"), 'window.GUIA_CIUDADES = [{ id: "prueba", name: "Prueba", files: ["prueba"] }];');
  fs.writeFileSync(path.join(data, "prueba.js"), 'window.CITY_DATA = window.CITY_DATA || {}; window.CITY_DATA.prueba = { places: [' +
    '{ name: "Café Único", cat: "comer", sub: "Café", desc: "Cierra por obras hasta el 20/12/2026." }, { name: "Torre", cat: "ver", sub: "Ícono" }],' +
    ' transport: [{ items: [{ t: "Última revisión", d: "9 de noviembre de 2026, con el sitio oficial." }] }] };');
  fs.writeFileSync(path.join(data, "avisos.json"), JSON.stringify({ prueba: [{ titulo: "Paro", desde: "2026-12-01", hasta: "2026-12-02" }, { titulo: "Marcha", desde: "2026-12-07", hasta: "2026-12-08" }] }));
  fs.writeFileSync(path.join(rev, "prueba.tsv"), "# comentario\ntorre\t2026-12-01\tsigue\thttps://ejemplo.org\n");
  const r = P.revisarCiudad(app, "prueba", HOY);
  assert.deepStrictEqual(r.lugares.map(x => x.id), ["cafe-unico"]);
  assert.strictEqual(r.fechas.length, 1);
  assert.strictEqual(r.fechas[0].donde, "lugar cafe-unico");
  assert.deepStrictEqual(r.avisos.map(a => a.titulo), ["Paro"]);
  assert.deepStrictEqual(r.sellos.map(s => s.dias), [28]);
  assert.deepStrictEqual(r.rotas, []);
  fs.rmSync(raiz, { recursive: true, force: true });
});

test("después de borrar un lugar, encuentra todo lo que quedó apuntándolo", () => {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "pendientes-"));
  const app = path.join(raiz, "app"), data = path.join(app, "data");
  fs.mkdirSync(data, { recursive: true });
  fs.writeFileSync(path.join(data, "ciudades.js"), 'window.GUIA_CIUDADES = [{ id: "prueba", name: "Prueba", files: ["prueba"] }];');
  fs.writeFileSync(path.join(data, "prueba.js"), [
    'window.CITY_DATA = { prueba: { places: [{ name: "Torre", cat: "ver" }, { name: "Torre", cat: "ver" }], itineraries: [{ id: "dia", steps: [{ ref: "Bar Cerrado" }, { ref: "Torre" }] }] } };',
    'window.CITY_COORDS = { prueba: { torre: [1, 2], "bar-cerrado": [1, 2] } };',
    'window.CITY_EXTRA = { prueba: { photos: { "bar-cerrado": "x.jpg", "b:centro": "y.jpg" }, agenda: [{ lugar: "bar-cerrado" }], collections: [{ name: "Noche", cover: "bar-cerrado" }] } };',
  ].join("\n"));
  const r = P.revisarCiudad(app, "prueba", HOY);
  assert.deepStrictEqual(r.rotas.sort(), ["agenda → bar-cerrado", "colección Noche (portada) → bar-cerrado", "coords → bar-cerrado", "photos → bar-cerrado", "plan dia → bar-cerrado"]);
  assert.deepStrictEqual(r.repetidos, ["torre"]);
  fs.rmSync(raiz, { recursive: true, force: true });
});

/* Arreglos de la revisión del 7/12 (tarjeta #382). */

/** Arma una carpeta app/ de prueba con los archivos dados ({ "data/x.js": "…", "../docs/…": "…" }). */
function armar(archivos) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "pendientes-"));
  const app = path.join(raiz, "app");
  Object.keys(archivos).forEach(k => {
    const f = path.join(app, k);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, archivos[k]);
  });
  return { app, borrar: () => fs.rmSync(raiz, { recursive: true, force: true }) };
}
const UNA = 'window.GUIA_CIUDADES = [{ id: "prueba", name: "Prueba", files: ["prueba"] }];';

test("en un rango 'desde … hasta …' ve la fecha de fin", () => {
  const f = P.buscarFechas("Cierra por obras desde el 10/10/2026 hasta el 5/12/2026.", HOY);
  assert.deepStrictEqual(f.map(x => x.dias), [-2]);
});

test("avisa las fechas imposibles en vez de correrlas", () => {
  const f = P.buscarFechas("Vale hasta el 31/2/2027.", HOY);
  assert.strictEqual(f.length, 1);
  assert.strictEqual(f[0].invalida, true);
});

test("no marca frases de historia con un año viejo", () => {
  assert.strictEqual(P.buscarAnios("Fundado en 2015, hoy tiene 40 mesas.", HOY).length, 0);
});

test("una ciudad cuyos datos no cargan es un error, no '0 lugares'", () => {
  const c = armar({ "data/ciudades.js": UNA, "data/prueba.js": "window.CITY_DATA = {};" });
  assert.throws(() => P.revisarCiudad(c.app, "prueba", HOY), /No cargó/);
  const r = P.resumen(c.app, HOY);
  assert.strictEqual(r.fallas, 1);
  c.borrar();
});

test("el registro avisa fechas imposibles o futuras, resultados raros e ids sin lugar", () => {
  const c = armar({
    "data/ciudades.js": UNA,
    "data/prueba.js": 'window.CITY_DATA = { prueba: { places: [{ name: "Torre", cat: "ver" }, { name: "Bar", cat: "noche" }, { name: "Café", cat: "comer" }] } };',
    "../docs/revisiones/prueba.tsv": [
      "torre\t2026-12-01\tSacado\tx", "bar\t2099-01-01\tsigue\tx", "cafe\t2026-02-31\tsigue\tx",
      "cafe\t2026-12-01\tquién sabe\tx", "fantasma\t2026-12-01\tsigue\tx", "otro\t2026-11-30\tSin confirmar\tx",
    ].join("\n"),
  });
  const r = P.revisarCiudad(c.app, "prueba", HOY);
  assert.deepStrictEqual(r.malas, [2, 3, 4]);
  assert.strictEqual(r.revisados, 1, "cuenta solo los lugares que siguen en la guía (torre), no fantasma ni otro");
  assert.deepStrictEqual(r.lugares.map(l => l.id).sort(), ["bar", "cafe"]);
  assert.deepStrictEqual(r.avisosRegistro.sort(), ["en el registro como sacado pero sigue en los datos: torre", "ids del registro que no son lugares: fantasma, otro"]);
  c.borrar();
});

test("solo el renglón 'Última revisión' es un sello; otros con 'revisión' se miran como texto", () => {
  const c = armar({
    "data/ciudades.js": UNA,
    "data/prueba.js": 'window.CITY_DATA = { prueba: { places: [{ name: "Torre", cat: "ver" }], info: [' +
      '{ t: "Revisión de seguridad", d: "Controles reforzados hasta el 20/12/2026." }, { t: "Última revisión", d: "1/12/2026" }] } };',
    "../docs/fuentes-prueba.md": "Revisado el 15 de noviembre de 2026. Una errata: revisado el 1/1/2099.",
  });
  const r = P.revisarCiudad(c.app, "prueba", HOY);
  assert.strictEqual(r.fechas.length, 1);
  assert.deepStrictEqual(r.sellos.map(s => s.dias), [6]);
  assert.deepStrictEqual(r.fuentes, { fecha: "15/11/2026", dias: 22 });
  c.borrar();
});

test("un paso de plan sin lugar es una referencia rota", () => {
  const c = armar({
    "data/ciudades.js": UNA,
    "data/prueba.js": 'window.CITY_DATA = { prueba: { places: [{ name: "Torre", cat: "ver" }], itineraries: [{ id: "dia", steps: [{ ref: "Torre" }, { t: "Almuerzo" }] }] } };',
  });
  assert.deepStrictEqual(P.revisarCiudad(c.app, "prueba", HOY).rotas, ["plan dia → (sin lugar)"]);
  c.borrar();
});
