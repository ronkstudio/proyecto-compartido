/* Arma app/data/escapadas.js: el índice de "Escapadas cerca tuyo" (tarjeta #464).
   La app carga solo los datos de la ciudad elegida, así que para buscar escapadas de todas las ciudades hace falta
   un índice chico con: dónde queda cada ciudad (la lista GEO de js/globo.js) y los lugares de la categoría "escapadas"
   de cada ciudad que tienen punto en el mapa (<ciudad>-coords.js).
   Uso: node herramientas/ciudad/escapadas.js   (también lo corre "Publicar la guía" antes de publicar, así las ciudades nuevas entran solas). */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const app = path.join(__dirname, "..", "..", "app");
const texto = f => fs.readFileSync(path.join(app, f), "utf8");
const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const r3 = n => Math.round(n * 1e3) / 1e3;   // unos 100 m: alcanza para medir distancias de escapadas

const caja0 = { window: {} };
vm.runInNewContext(texto("data/ciudades.js"), caja0);
const CIUDADES = caja0.window.GUIA_CIUDADES || [];
const m = texto("js/globo.js").match(/const GEO = (\{[^;]*\});/);
const GEO = m ? vm.runInNewContext("(" + m[1] + ")") : {};

const ciudades = {}, lugares = {};
let sinPunto = 0, total = 0;
CIUDADES.forEach(c => {
  const g = GEO[c.id];
  if (!g) { console.log("sin ubicación en GEO: " + c.id); return; }
  ciudades[c.id] = [r3(g[1]), r3(g[0])];
  const caja = { window: {}, document: { documentElement: {}, querySelector: () => null }, navigator: {}, location: { search: "" } };
  caja.window.window = caja.window;
  c.files.forEach(f => {
    const p = "data/" + f + ".js";
    if (!fs.existsSync(path.join(app, p))) return;
    try { vm.runInNewContext(texto(p), caja); } catch (e) { console.log("no se pudo leer " + p + ": " + e.message); }
  });
  const W = caja.window, city = W.CITY_DATA && W.CITY_DATA[c.id];
  const co = (W.CITY_COORDS && W.CITY_COORDS[c.id]) || {};
  if (!city) { console.log("sin datos: " + c.id); return; }
  const vistos = new Set();
  (city.places || []).filter(p => p.cat === "escapadas").forEach(p => {
    const id = slug(p.name);
    if (vistos.has(id)) return; vistos.add(id);
    const ll = co[id];
    if (!ll) { sinPunto++; return; }
    (lugares[c.id] = lugares[c.id] || []).push([p.name, r3(ll[0]), r3(ll[1])]);
    total++;
  });
});
const salida = "/* Índice de \"Escapadas cerca tuyo\" (tarjeta #464). Lo arma herramientas/ciudad/escapadas.js: no lo edites a mano.\n" +
  "   ciudades: id → [latitud, longitud]. lugares: ciudad → [nombre, latitud, longitud] de la categoría \"escapadas\" (el id del lugar se arma con el nombre, como en js/app.js). */\n" +
  "window.GUIA_ESCAPADAS = {\n  ciudades: " + JSON.stringify(ciudades) + ",\n  lugares: {\n" +
  Object.keys(lugares).map(id => "    " + id + ": " + JSON.stringify(lugares[id])).join(",\n") + "\n  }\n};\n";
fs.writeFileSync(path.join(app, "data", "escapadas.js"), salida);
console.log(Object.keys(ciudades).length + " ciudades, " + total + " escapadas con punto, " + sinPunto + " sin punto");
