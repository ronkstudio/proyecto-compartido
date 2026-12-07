/* Lista lo que hay que revisar en una ciudad para tener la guía al día (tarjeta #382).
   Lo usan el agente actualizador (.claude/agents/actualizador.md) y la skill actualizar-guia.
   No usa internet ni cambia nada: solo lee app/data y docs/revisiones.

   Uso (desde app/, como los otros scripts):
     node ../herramientas/ciudad/pendientes.js . <ciudad> [--max 40]   lo pendiente de una ciudad (--max 0: todos los lugares)
     node ../herramientas/ciudad/pendientes.js . todas                 resumen de todas, la más atrasada primero
   Para probar con otra fecha: HOY=2027-01-15 adelante. Prueba: node herramientas/ciudad/pendientes.test.js

   Qué lista:
     1. Fechas vencidas o por vencer en los textos: del año pasado en adelante, ya pasadas o dentro de los próximos 45 días.
     2. Frases con un año que termina o ya pasó y que hablan en presente ("En 2026 cumple 150 años"). El año en curso, desde octubre.
     3. Avisos cargados a mano (data/avisos.json) que ya terminaron: se pueden borrar.
     4. Lugares para revisar: los que nunca se revisaron o hace más de 60 días (180 para imperdibles y excursiones, que casi
        no cambian; 30 si la última vez quedó "sin confirmar"). Primero lo que más cambia: comer, noche, tours…
     5. La última fecha "Revisado el …" de docs/fuentes-<ciudad>.md, si tiene más de 60 días.

   Registro de revisiones: docs/revisiones/<ciudad>.tsv, una línea por lugar revisado:
     id <TAB> fecha (AAAA-MM-DD) <TAB> resultado (sigue, cambió, sacado o sin confirmar) <TAB> fuente
   Si un lugar aparece varias veces, vale la línea más nueva. Las líneas que empiezan con # son comentarios. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ORDEN = ["comer", "noche", "tours", "ocio", "compras", "dormir", "deporte", "escapadas", "ver"];
const DIAS_LOCALES = 60;
const DIAS_FIJOS = 180;
const DIAS_SIN_CONFIRMAR = 30;
const CAT_FIJAS = new Set(["ver", "escapadas"]);
const VENTANA_DIAS = 45;
const MES_AVISO_ANIO = 9; // octubre (0 = enero): desde ahí se marcan las frases del año en curso
const MAX_LUGARES = 40;
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MES_RE = "(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)";
const SALTEAR = new Set(["photos", "stations", "coords", "layers", "barrios", "fuente", "link", "url", "web", "tel", "ll", "desde"]);
/* Palabras enteras, con acentos (\b de JavaScript no entiende "está" ni "abrió"). */
const palabras = lista => new RegExp("(?<![\\p{L}\\p{N}])(?:" + lista + ")(?![\\p{L}\\p{N}])", "iu");
const PRESENTE = palabras("cumple|cumplen|hay|habrá|tiene|cambia|cambiará|cierra|cerrará|abre|abrirá|reabre|reabrirá|vence|vencen|sigue|siguen|está|están|se hace|se hacen|celebra|festeja|dura|va hasta");
/* Antes de una fecha pasada: dice cuándo se revisó o cuándo pasó algo, no que venció. */
const PASADO = palabras("revisad[oa]s?|consultad[oa]s?|actualizad[oa]s?|confirmad[oa]s?|según|desde|se inauguró|inaugurad[oa]s?|abrió|reabrió|cerró|se mudó|cambió|cumplió|fundad[oa]s?");
const ANIO_RE = /\b(?:en|durante|hasta|para|todo el|a fines de|temporada|edición)\s+(?:el\s+|de\s+)?(20\d\d)\b/gi;
const REVISION_T = /revisi[oó]n/i;

const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const numDia = (y, m, d) => Math.round(Date.UTC(y, m, d) / 864e5);
const diaDe = f => numDia(f.getFullYear(), f.getMonth(), f.getDate());
const dma = (y, m, d) => d + "/" + (m + 1) + "/" + y;
const mesNum = n => (n === "setiembre" ? 8 : MESES.indexOf(n));
const recorte = (t, i, largo) => "…" + t.slice(Math.max(0, i - 40), i + largo + 40).replace(/\s+/g, " ").trim() + "…";

/** Una fecha pasada que cuenta algo que ya pasó: "(30/10/2026)" después de una fuente, "Revisado el …", "Se inauguró en …". */
function yaPaso(t, i, largo) {
  const antes = t.slice(Math.max(0, i - 30), i);
  return PASADO.test(antes) || (/\($/.test(antes) && t[i + largo] === ")");
}

/** Todas las fechas completas de un texto (AAAA-MM-DD, D/M/AAAA, "D de mes de AAAA" y "mes de AAAA" = fin de mes).
    @returns {{y:number, mes:number, d:number, i:number, largo:number}[]} mes de 0 a 11; i y largo: dónde está en el texto. */
function fechasDe(texto) {
  let t = String(texto);
  const res = [];
  const patrones = [
    [/\b(\d{4})-(\d{2})-(\d{2})\b/g, m => [+m[1], +m[2] - 1, +m[3]]],
    [/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, m => [+m[3], +m[2] - 1, +m[1]]],
    [new RegExp("\\b(\\d{1,2}) de " + MES_RE + " de (\\d{4})\\b", "gi"), m => [+m[3], mesNum(norm(m[2])), +m[1]]],
    [new RegExp("\\b" + MES_RE + " de (\\d{4})\\b", "gi"), m => { const y = +m[2], mes = mesNum(norm(m[1])); return [y, mes, new Date(Date.UTC(y, mes + 1, 0)).getUTCDate()]; }],
  ];
  for (const [re, partes] of patrones) {
    for (const m of [...t.matchAll(re)]) {
      t = t.slice(0, m.index) + " ".repeat(m[0].length) + t.slice(m.index + m[0].length); // que "15 de marzo de 2027" no cuente otra vez como "marzo de 2027"
      const [y, mes, d] = partes(m);
      if (mes >= 0 && mes <= 11 && d >= 1 && d <= 31) res.push({ y, mes, d, i: m.index, largo: m[0].length });
    }
  }
  return res;
}

/** Fechas de un texto que ya pasaron o vencen pronto. @returns {{dias:number, fecha:string, frag:string}[]} */
function buscarFechas(texto, hoy) {
  const t = String(texto), hoyN = diaDe(hoy), minAnio = hoy.getFullYear() - 1;
  return fechasDe(t)
    .filter(f => f.y >= minAnio)
    .map(f => ({ ...f, dias: numDia(f.y, f.mes, f.d) - hoyN }))
    .filter(f => f.dias <= VENTANA_DIAS && !(f.dias < 0 && yaPaso(t, f.i, f.largo)))
    .map(f => ({ dias: f.dias, fecha: dma(f.y, f.mes, f.d), frag: recorte(t, f.i, f.largo) }));
}

/** Frases que nombran un año que termina o ya pasó y hablan en presente. @returns {{anio:number, frag:string}[]} */
function buscarAnios(texto, hoy) {
  const y = hoy.getFullYear(), tope = hoy.getMonth() >= MES_AVISO_ANIO ? y : y - 1, res = [];
  for (const frase of String(texto).split(/(?<=[.;!?])\s+/)) {
    if (!PRESENTE.test(frase)) continue;
    const m = [...frase.matchAll(ANIO_RE)].find(x => +x[1] <= tope);
    if (m) res.push({ anio: +m[1], frag: frase.trim().slice(0, 160) });
  }
  return res;
}

/** Lugares que toca revisar, primero los que más cambian y los que nunca se revisaron. */
function lugaresParaRevisar(lugares, registro, hoy) {
  const hoyN = diaDe(hoy), pos = c => (ORDEN.indexOf(c) < 0 ? ORDEN.length : ORDEN.indexOf(c));
  const vence = (l, r) => (r.resultado === "sin confirmar" ? DIAS_SIN_CONFIRMAR : CAT_FIJAS.has(l.cat) ? DIAS_FIJOS : DIAS_LOCALES);
  const desde = f => { const [a, m, d] = f.split("-").map(Number); return hoyN - numDia(a, m - 1, d); };
  return lugares
    .map(l => { const r = registro.get(l.id); return { ...l, ultima: r ? r.fecha : null, resultado: r ? r.resultado : null, toca: !r || desde(r.fecha) > vence(l, r) }; })
    .filter(l => l.toca)
    .sort((a, b) => pos(a.cat) - pos(b.cat) || (a.ultima ? 1 : 0) - (b.ultima ? 1 : 0) || String(a.ultima).localeCompare(String(b.ultima)));
}

/** Lee docs/revisiones/<ciudad>.tsv. Vale la línea más nueva de cada lugar. */
function leerRegistro(archivo) {
  const reg = new Map(), malas = [];
  if (!fs.existsSync(archivo)) return { reg, malas };
  fs.readFileSync(archivo, "utf8").replace(/^﻿/, "").split(/\r?\n/).forEach((linea, i) => {
    if (!linea.trim() || linea.startsWith("#")) return;
    const [id, fecha, resultado, fuente] = linea.split("\t");
    if (!id || !/^\d{4}-\d{2}-\d{2}$/.test(fecha || "") || !resultado) { malas.push(i + 1); return; }
    const ya = reg.get(id);
    if (!ya || ya.fecha <= fecha) reg.set(id, { fecha, resultado: resultado.trim(), fuente: (fuente || "").trim() });
  });
  return { reg, malas };
}

/** Carga los archivos de datos de una ciudad como lo hace la app, en un entorno aparte. */
function cargarDatos(appDir, id) {
  const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {} } });
  ctx.window = ctx;
  const correr = f => vm.runInContext(fs.readFileSync(path.join(appDir, "data", f + ".js"), "utf8"), ctx, { filename: f + ".js" });
  correr("ciudades");
  const meta = (ctx.GUIA_CIUDADES || []).find(c => c.id === id);
  if (!meta) throw new Error("No existe la ciudad \"" + id + "\". Las que hay: " + (ctx.GUIA_CIUDADES || []).map(c => c.id).join(", "));
  meta.files.forEach(correr);
  const de = k => (ctx[k] || {})[id] || {};
  return { meta, city: de("CITY_DATA"), extra: de("CITY_EXTRA"), zonas: de("CITY_ZONES"), coords: de("CITY_COORDS") };
}

/** Lo que apunta a un lugar que no existe (por ejemplo, después de sacar uno cerrado). Las mismas referencias que mira
    app/zz-revisar.html, más la agenda de "Hoy" y las ubicaciones que sobran, para poder controlarlo sin navegador. */
function referenciasRotas(ids, city, X, coords) {
  const rotas = [];
  const ref = (donde, k) => { if (k && !ids.has(k)) rotas.push(donde + " → " + k); };
  const claves = o => Object.keys(o || {});
  (city.itineraries || []).forEach(it => (it.steps || []).forEach(s => ref("plan " + it.id, slug(s.ref))));
  (X.collections || []).forEach(c => { ref("colección " + c.name + " (portada)", c.cover); ((c.filter || {}).ids || []).forEach(k => ref("colección " + c.name, k)); });
  claves(X.quality).forEach(l => X.quality[l].forEach(k => ref("quality " + l, k)));
  ["awards", "diet", "only", "closed"].forEach(b => claves(X[b]).forEach(k => ref(b, k)));
  (X.dietFull || []).forEach(k => ref("dietFull", k));
  claves(X.photos).forEach(k => { if (k.indexOf("b:") !== 0) ref("photos", k); });
  (X.stamps || []).forEach(s => (s.ids || s.places || []).forEach(k => ref("sello " + s.name, k)));
  (X.destacados || []).forEach(d => ref("destacado", d.place));
  (X.agenda || []).forEach(a => ref("agenda", a.lugar));
  claves(coords).forEach(k => ref("coords", k));
  return rotas;
}

/** Recorre todos los textos de un objeto: f(texto, camino). Los renglones { t: "Última revisión", d: "…" } de Info
    no son textos que venzan: van a sello(texto, camino), para saber cuándo se revisó esa parte. */
function textos(o, camino, f, sello, vistos = new Set()) {
  if (o == null) return;
  if (typeof o === "string") { f(o, camino); return; }
  if (typeof o !== "object" || vistos.has(o)) return;
  vistos.add(o);
  if (typeof o.t === "string" && REVISION_T.test(o.t) && typeof o.d === "string") { sello(o.d, camino); return; }
  Object.keys(o).forEach(k => { if (!SALTEAR.has(k)) textos(o[k], camino + "." + k, f, sello, vistos); });
}

function ultimaRevisionFuentes(archivo, hoy) {
  if (!fs.existsSync(archivo)) return null;
  const fechas = [...fs.readFileSync(archivo, "utf8").matchAll(/revisad[oa]s?\b[^.\n]{0,30}?\b(\d{1,2})\/(\d{1,2})\/(\d{4})/gi)]
    .map(m => numDia(+m[3], +m[2] - 1, +m[1]));
  if (!fechas.length) return { fecha: null, dias: null };
  const max = Math.max(...fechas), d = new Date(max * 864e5);
  return { fecha: dma(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()), dias: diaDe(hoy) - max };
}

/** Todo lo pendiente de una ciudad. */
function revisarCiudad(appDir, id, hoy) {
  const { meta, city, extra, zonas, coords } = cargarDatos(appDir, id);
  const lugares = Array.from(city.places || [], p => ({ id: slug(p.name), nombre: p.name, cat: p.cat, sub: p.sub, barrio: p.barrio, p }));
  const ids = new Set(), repetidos = [];
  lugares.forEach(l => { if (ids.has(l.id)) repetidos.push(l.id); ids.add(l.id); });
  const fechas = [], anios = [], sellos = [];
  const mirar = (t, donde) => {
    buscarFechas(t, hoy).forEach(x => fechas.push({ ...x, donde }));
    buscarAnios(t, hoy).forEach(x => anios.push({ ...x, donde }));
  };
  const sello = (t, donde) => {
    const f = fechasDe(t)[0];
    sellos.push(f ? { donde, fecha: dma(f.y, f.mes, f.d), dias: diaDe(hoy) - numDia(f.y, f.mes, f.d) } : { donde, fecha: null, dias: null });
  };
  lugares.forEach(l => textos(l.p, "", t => mirar(t, "lugar " + l.id), sello));
  textos({ ...city, places: null }, "datos", mirar, sello);
  textos(extra, "extra", mirar, sello);
  textos(zonas, "zonas", mirar, sello);
  const raiz = path.join(appDir, "..");
  const { reg, malas } = leerRegistro(path.join(raiz, "docs", "revisiones", id + ".tsv"));
  const avisosArch = path.join(appDir, "data", "avisos.json");
  const hoyIso = new Date(Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())).toISOString().slice(0, 10);
  const avisos = fs.existsSync(avisosArch) ? (JSON.parse(fs.readFileSync(avisosArch, "utf8"))[id] || []).filter(a => a.hasta && a.hasta < hoyIso) : [];
  return {
    id, nombre: meta.name, total: lugares.length, revisados: reg.size, malas,
    lugares: lugaresParaRevisar(lugares.map(({ p, ...l }) => l), reg, hoy),
    fechas: fechas.sort((a, b) => a.dias - b.dias), anios, avisos, sellos,
    rotas: referenciasRotas(ids, city, extra, coords), repetidos,
    fuentes: ultimaRevisionFuentes(path.join(raiz, "docs", "fuentes-" + id + ".md"), hoy),
  };
}

function informe(r, max, hoy) {
  const out = [], hoyTxt = dma(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  out.push("Pendientes de " + r.nombre + " (" + r.id + ") al " + hoyTxt, "");
  out.push("1. Fechas vencidas o por vencer (" + r.fechas.length + ")");
  r.fechas.forEach(f => out.push("   - " + (f.dias < 0 ? "venció hace " + -f.dias : "vence en " + f.dias) + " días (" + f.fecha + ") · " + f.donde + " · " + f.frag));
  out.push("", "2. Frases con un año que termina o ya pasó (" + r.anios.length + ")");
  r.anios.forEach(a => out.push("   - " + a.donde + " · " + a.frag));
  out.push("", "3. Avisos cargados a mano que ya terminaron (" + r.avisos.length + "): se pueden borrar de data/avisos.json");
  r.avisos.forEach(a => out.push("   - " + (a.titulo || "(sin título)") + " · hasta " + a.hasta));
  const ver = max > 0 ? r.lugares.slice(0, max) : r.lugares;
  out.push("", "4. Lugares para revisar: " + ver.length + " de " + r.lugares.length + " pendientes (" + r.total + " lugares, " + r.revisados + " con registro)");
  ver.forEach(l => out.push("   - " + l.id + " | " + l.cat + " · " + l.sub + " | " + l.nombre + " | " + l.barrio + " | " + (l.ultima ? "revisado " + l.ultima + " (" + l.resultado + ")" : "nunca")));
  if (ver.length < r.lugares.length) out.push("   (y " + (r.lugares.length - ver.length) + " más: se ven con --max 0)");
  if (r.malas.length) out.push("   ¡Ojo! Líneas del registro que no se entienden: " + r.malas.join(", "));
  const f = r.fuentes, estado = d => (d > DIAS_LOCALES ? ": toca revisarla" : ": al día");
  out.push("", "5. Fuentes e Info");
  out.push("   - " + (!f ? "no hay docs/fuentes-" + r.id + ".md" : !f.fecha ? "docs/fuentes-" + r.id + ".md no dice cuándo se revisó"
    : "docs/fuentes-" + r.id + ".md, última revisión el " + f.fecha + " (hace " + f.dias + " días)" + estado(f.dias)));
  r.sellos.forEach(s => out.push("   - Renglón \"Última revisión\" en " + s.donde + ": " + (s.fecha ? s.fecha + " (hace " + s.dias + " días)" + estado(s.dias) : "sin fecha")));
  out.push("", "6. Control (tiene que dar 0): " + r.rotas.length + " referencias rotas, " + r.repetidos.length + " lugares repetidos");
  r.rotas.forEach(x => out.push("   - rota: " + x));
  r.repetidos.forEach(x => out.push("   - repetido: " + x));
  return out.join("\n") + "\n";
}

function resumen(appDir, hoy) {
  const ctx = vm.createContext({}); ctx.window = ctx;
  vm.runInContext(fs.readFileSync(path.join(appDir, "data", "ciudades.js"), "utf8"), ctx);
  const filas = ctx.GUIA_CIUDADES.map(c => {
    try {
      const r = revisarCiudad(appDir, c.id, hoy), urg = r.fechas.length + r.avisos.length;
      return { id: c.id, urg, peso: urg * 1000 + Math.round(1000 * r.lugares.length / Math.max(1, r.total)), txt: [c.id, r.total, r.lugares.length, r.lugares.filter(l => !l.ultima).length, r.fechas.length, r.anios.length, r.avisos.length, r.rotas.length + r.repetidos.length].join("\t") };
    } catch (e) { return { id: c.id, peso: 1e9, txt: c.id + "\tNO CARGA: " + e.message }; }
  }).sort((a, b) => b.peso - a.peso);
  return "ciudad\tlugares\tpendientes\tnunca\tfechas\tfrases\tavisos\trotas\n" + filas.map(f => f.txt).join("\n") + "\n";
}

function hoyDe(env) {
  if (!env) return new Date();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(env);
  if (!m) throw new Error("HOY tiene que ser AAAA-MM-DD, por ejemplo 2027-01-15");
  return new Date(+m[1], +m[2] - 1, +m[3]);
}

function main(argv) {
  const [appDir, id] = argv;
  if (!appDir || !id) { process.stderr.write("Uso: node pendientes.js <carpeta app> <ciudad|todas> [--max N]\n"); return 2; }
  const i = argv.indexOf("--max"), max = i > -1 ? Number(argv[i + 1]) : MAX_LUGARES;
  if (!Number.isInteger(max) || max < 0) { process.stderr.write("--max tiene que ser un número entero (0 = todos)\n"); return 2; }
  try {
    const hoy = hoyDe(process.env.HOY);
    process.stdout.write(id === "todas" ? resumen(appDir, hoy) : informe(revisarCiudad(appDir, id, hoy), max, hoy));
    return 0;
  } catch (e) { process.stderr.write("Error: " + e.message + "\n"); return 1; }
}

module.exports = { buscarFechas, buscarAnios, lugaresParaRevisar, leerRegistro, revisarCiudad, slug };
if (require.main === module) process.exitCode = main(process.argv.slice(2));
