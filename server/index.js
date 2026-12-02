#!/usr/bin/env node
// SDR Atom — After Effects bridge for Claude (MCP, stdio, zero dependencies)
// Serdar Özen için. macOS + Adobe After Effects.
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFile, execFileSync } = require("child_process");

const VERSION = "0.2.0";
const DATA_DIR = path.join(os.homedir(), "Library", "Application Support", "sdr-atom");
const CHECKPOINT_DIR = path.join(DATA_DIR, "checkpoints");
const SNIPPET_DIR = path.join(DATA_DIR, "snippets");
const TMP_DIR = path.join(DATA_DIR, "tmp");
const LOG_FILE = path.join(DATA_DIR, "debug.log");
const RENDER_DIR = path.join(DATA_DIR, "renders");
const USER_KNOW_DIR = path.join(DATA_DIR, "knowledge");
const PKG_KNOW_DIR = path.join(__dirname, "..", "knowledge");
const PKG_SNIPPET_DIR = path.join(__dirname, "..", "snippets");
function dlog(o) { try { fs.appendFileSync(LOG_FILE, new Date().toISOString() + " " + JSON.stringify(o) + "\n"); } catch (_) {} }
for (const d of [DATA_DIR, CHECKPOINT_DIR, SNIPPET_DIR, TMP_DIR, RENDER_DIR, USER_KNOW_DIR]) fs.mkdirSync(d, { recursive: true });

// Paketle gelen bilgi ve snippet'leri kullanıcının klasörüne tohumla (var olanların üzerine yazmaz).
function seed() {
  try {
    const t = path.join(USER_KNOW_DIR, "TARIFLER.md"), src = path.join(PKG_KNOW_DIR, "TARIFLER.md");
    if (!fs.existsSync(t) && fs.existsSync(src)) fs.copyFileSync(src, t);
  } catch (_) {}
  try {
    if (fs.existsSync(PKG_SNIPPET_DIR))
      for (const f of fs.readdirSync(PKG_SNIPPET_DIR).filter((x) => x.endsWith(".json"))) {
        const d = path.join(SNIPPET_DIR, f);
        if (!fs.existsSync(d)) fs.copyFileSync(path.join(PKG_SNIPPET_DIR, f), d);
      }
  } catch (_) {}
}
seed();

// Arka planda süren render varken AE başka komuta yanıt vermez.
function activeRender() {
  try {
    for (const f of fs.readdirSync(RENDER_DIR).filter((x) => x.endsWith(".json"))) {
      const j = JSON.parse(fs.readFileSync(path.join(RENDER_DIR, f), "utf8"));
      if (j.state === "running" && !fs.existsSync(path.join(RENDER_DIR, j.id + ".done.json")) && Date.now() - j.started < (j.timeoutSec || 7200) * 1000) return j;
    }
  } catch (_) {}
  return null;
}

// ---------------------------------------------------------------------------
// After Effects detection
// ---------------------------------------------------------------------------
function findAfterEffects() {
  if (process.env.AE_APP) return process.env.AE_APP;
  // 1) running instance
  try {
    const ps = execFileSync("/bin/ps", ["-axo", "comm="], { encoding: "utf8" });
    const m = ps.split("\n").map((l) => l.match(/\/([^/]*After Effects[^/]*)\.app\/Contents\/MacOS\//)).find(Boolean);
    if (m) return m[1];
  } catch (_) {}
  // 2) newest installed
  try {
    const apps = fs.readdirSync("/Applications").filter((n) => /^Adobe After Effects/.test(n)).sort().reverse();
    for (const dir of apps) {
      const full = path.join("/Applications", dir);
      if (dir.endsWith(".app")) return dir.replace(/\.app$/, "");
      const inner = fs.readdirSync(full).find((n) => /^Adobe After Effects.*\.app$/.test(n));
      if (inner) return inner.replace(/\.app$/, "");
    }
  } catch (_) {}
  return null;
}

function isAeRunning() {
  try {
    const ps = execFileSync("/bin/ps", ["-axo", "comm="], { encoding: "utf8" });
    return /After Effects[^\n]*\.app\/Contents\/MacOS\//.test(ps);
  } catch (_) {
    return false;
  }
}

// ---------------------------------------------------------------------------
// JSX runtime (ExtendScript is ES3: no let/const/arrow functions/JSON)
// ---------------------------------------------------------------------------
const JSX_HELPERS = `
var __logs = [];
function log() { var a = []; for (var i = 0; i < arguments.length; i++) a.push(typeof arguments[i] === "string" ? arguments[i] : __sdrSer(arguments[i], 0)); __logs.push(a.join(" ")); }
function __sdrStr(s) {
  s = String(s);
  var o = '"';
  for (var i = 0; i < s.length; i++) {
    var c = s.charAt(i), k = s.charCodeAt(i);
    if (c === '"') o += '\\\\"';
    else if (c === "\\\\") o += "\\\\\\\\";
    else if (c === "\\n") o += "\\\\n";
    else if (c === "\\r") o += "\\\\r";
    else if (c === "\\t") o += "\\\\t";
    else if (k < 32) { var h = k.toString(16); o += "\\\\u" + ("0000" + h).slice(-4); }
    else o += c;
  }
  return o + '"';
}
function __sdrSer(v, d) {
  if (d > 8) return '"[...]"';
  if (v === null || v === undefined) return "null";
  var t = typeof v;
  if (t === "number") return isFinite(v) ? String(v) : "null";
  if (t === "boolean") return v ? "true" : "false";
  if (t === "string") return __sdrStr(v);
  if (t === "function") return '"[function]"';
  if (v instanceof Array) { var a = []; for (var i = 0; i < v.length; i++) a.push(__sdrSer(v[i], d + 1)); return "[" + a.join(",") + "]"; }
  var ctor = null; try { ctor = v.constructor; } catch (e) {}
  if (ctor && ctor !== Object) {
    var label = ctor.name || "Object";
    try { if (v.name !== undefined) return __sdrStr("[" + label + ": " + v.name + "]"); } catch (e) {}
    return __sdrStr("[" + label + "]");
  }
  var p = [];
  for (var k in v) { if (v.hasOwnProperty(k)) p.push(__sdrStr(k) + ":" + __sdrSer(v[k], d + 1)); }
  return "{" + p.join(",") + "}";
}
var __sdr = {
  json: function (v) { return __sdrSer(v, 0); },
  comp: function (name) {
    if (!name) { var a = app.project.activeItem; if (a && a instanceof CompItem) return a; throw new Error("Aktif comp yok. Bir comp adi ver ya da timeline'da bir comp ac."); }
    for (var i = 1; i <= app.project.numItems; i++) { var it = app.project.item(i); if (it instanceof CompItem && it.name === name) return it; }
    throw new Error("Comp bulunamadi: " + name);
  },
  layerType: function (l) {
    if (l instanceof TextLayer) return "text";
    if (l instanceof ShapeLayer) return "shape";
    if (l instanceof CameraLayer) return "camera";
    if (l instanceof LightLayer) return "light";
    if (l.nullLayer) return "null";
    if (l.adjustmentLayer) return "adjustment";
    try { if (l.source instanceof CompItem) return "precomp"; if (l.source.mainSource instanceof SolidSource) return "solid"; if (l.source.mainSource && l.source.mainSource.isStill) return "image"; if (l.source.hasAudio && !l.source.hasVideo) return "audio"; } catch (e) {}
    return "footage";
  }
};
`;

function buildJsx(userCode, outPath, undoName, undo = true) {
  const header =
    "(function () {\n" +
    JSX_HELPERS +
    "\nvar __res;\n" + (undo ? "app.beginUndoGroup(" + JSON.stringify(undoName || "Claude") + ");\n" : "") +
    "try {\n  __res = { ok: true, result: (function () {\n";
  const footer =
    "\n  })() };\n} catch (e) {\n  __res = { ok: false, error: String(e), line: (e.line || 0) - __HDR__ };\n}\n" +
    (undo ? "try { app.endUndoGroup(); } catch (e2) {}\n" : "") +
    "__res.logs = __logs;\n" +
    "var __s = __sdrSer(__res, 0);\n" +
    "try { var __f = new File(" + JSON.stringify(outPath) + "); __f.encoding = 'UTF-8'; __f.open('w'); __f.write(__s); __f.close(); } catch (e3) {}\n" +
    "return __s;\n})();\n";
  const hdrLines = header.split("\n").length - 1;
  return header + userCode + footer.replace("__HDR__", String(hdrLines));
}

function runJsx(userCode, { undoName = "Claude", timeoutSec = 600, undo = true } = {}) {
  return new Promise((resolve) => {
    if (process.platform !== "darwin") return resolve({ ok: false, error: "Bu eklenti yalnızca macOS'ta çalışır." });
    const app = findAfterEffects();
    if (!app) return resolve({ ok: false, error: "After Effects bulunamadı. /Applications altında kurulu olmalı (ya da AE_APP ortam değişkenini ayarla)." });
    if (!isAeRunning()) return resolve({ ok: false, error: `After Effects açık değil. Önce "${app}" uygulamasını aç.` });
    const busy = activeRender();
    if (busy) return resolve({ ok: false, error: `After Effects şu an arka planda render ediyor (${busy.id}: ${busy.comp}, ${busy.start}–${busy.start + busy.duration} sn). Bitene kadar başka komut gönderme; ae_render_status ile izle.` });

    const id = Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    const jsxPath = path.join(TMP_DIR, `run_${id}.jsx`);
    const outPath = path.join(TMP_DIR, `out_${id}.json`);
    const asPath = path.join(TMP_DIR, `run_${id}.applescript`);
    fs.writeFileSync(jsxPath, buildJsx(userCode, outPath, undoName, undo), "utf8");

    // Load file as UTF-8 inside AE so Turkish characters survive.
    const loader =
      `var f = new File("${jsxPath}"); f.encoding = "UTF-8"; f.open("r"); var s = f.read(); f.close(); eval(s);`;
    const applescript =
      `on run argv\n` +
      `  with timeout of ${timeoutSec} seconds\n` +
      `    tell application "${app.replace(/"/g, '\\"')}"\n` +
      `      return DoScript (item 1 of argv)\n` +
      `    end tell\n` +
      `  end timeout\n` +
      `end run\n`;
    fs.writeFileSync(asPath, applescript, "utf8");

    execFile("/usr/bin/osascript", [asPath, loader], { timeout: (timeoutSec + 10) * 1000, maxBuffer: 50 * 1024 * 1024 }, (err, stdout, stderr) => {
      let raw = null, src = "file";
      try { raw = fs.readFileSync(outPath, "utf8"); } catch (_) { raw = (stdout || "").trim(); src = "stdout"; }
      dlog({ app, src, err: err ? String(err.message) : null, stdout: String(stdout).slice(0, 500), stderr: String(stderr).slice(0, 500), raw: String(raw).slice(0, 500) });
      if (!process.env.SDR_KEEP) for (const p of [jsxPath, outPath, asPath]) fs.rm(p, { force: true }, () => {});
      if (err && !raw) {
        let msg = (stderr || err.message || "").trim();
        if (/-1743|not allowed|Not authorized/i.test(msg))
          msg += "\n→ macOS izni gerekli: Sistem Ayarları > Gizlilik ve Güvenlik > Otomasyon > Claude için 'Adobe After Effects' kutusunu aç.";
        return resolve({ ok: false, error: "osascript hatası: " + msg });
      }
      try {
        const parsed = JSON.parse(raw);
        if (typeof parsed === "number" || String(raw).trim() === "1")
          return resolve({ ok: false, error: "After Effects komutu çalıştırmadı: büyük olasılıkla açık bir uyarı penceresi var (ör. 'Undo group mismatch'). AE'ye geçip pencereyi kapat. Pencere her OK'dan sonra yeniden açılıyorsa AE'yi zorla kapatıp projeyi yeniden aç (son kayıt korunur)." });
        if (!parsed || typeof parsed !== "object" || typeof parsed.ok !== "boolean" || (!parsed.ok && !parsed.error))
          return resolve({ ok: false, error: "Beklenmeyen yanıt", raw: "file/stdout: " + String(raw).slice(0, 1500) + "\nstdout: " + String(stdout).slice(0, 800) + "\nstderr: " + String(stderr).slice(0, 800) + "\napp: " + app });
        resolve(parsed);
      } catch (_) {
        resolve({ ok: false, error: "After Effects'ten okunamayan yanıt geldi (" + src + ").", raw: "stderr: " + String(stderr).slice(0, 600) + "\nraw: " + String(raw).slice(0, 2000) + "\n(İpucu: AE > Settings > Scripting & Expressions > 'Allow Scripts to Write Files and Access Network' açık olmalı.)" });
      }
    });
  });
}

// ---------------------------------------------------------------------------
// Ready-made JSX for the inspection tools
// ---------------------------------------------------------------------------
const JSX_STATUS = `
var p = app.project;
var a = p.activeItem;
return {
  aeVersion: app.version,
  buildName: app.buildName,
  projectFile: p.file ? p.file.fsName : null,
  projectSaved: !p.dirty,
  numItems: p.numItems,
  activeComp: (a && a instanceof CompItem) ? { name: a.name, width: a.width, height: a.height, fps: a.frameRate, duration: a.duration, time: a.time, numLayers: a.numLayers } : null,
  selectedLayers: (a && a instanceof CompItem) ? (function(){ var r=[]; for (var i=0;i<a.selectedLayers.length;i++) r.push(a.selectedLayers[i].index + ": " + a.selectedLayers[i].name); return r; })() : [],
  renderQueueItems: p.renderQueue.numItems
};`;

const JSX_OVERVIEW = `
var p = app.project, out = [];
var lim = Math.min(p.numItems, 400);
for (var i = 1; i <= lim; i++) {
  var it = p.item(i);
  var o = { id: it.id, name: it.name, folder: it.parentFolder ? it.parentFolder.name : null };
  if (it instanceof CompItem) { o.type = "comp"; o.size = it.width + "x" + it.height; o.fps = it.frameRate; o.duration = it.duration; o.layers = it.numLayers; }
  else if (it instanceof FolderItem) { o.type = "folder"; o.children = it.numItems; }
  else if (it instanceof FootageItem) { o.type = "footage"; try { o.file = it.file ? it.file.fsName : (it.mainSource instanceof SolidSource ? "solid" : null); } catch (e) {} if (it.hasVideo) { o.size = it.width + "x" + it.height; o.duration = it.duration; } o.missing = it.footageMissing; }
  out.push(o);
}
return { totalItems: p.numItems, shown: lim, items: out };`;

function jsxCompDetails(compName, includeProps, maxLayers) {
  return `
var c = __sdr.comp(${compName ? JSON.stringify(compName) : "null"});
var withProps = ${includeProps ? "true" : "false"};
var budget = 600;
function walk(g, pathStr, acc, depth) {
  if (depth > 10 || budget <= 0) return;
  for (var i = 1; i <= g.numProperties; i++) {
    var pr; try { pr = g.property(i); } catch (e) { continue; }
    if (!pr) continue;
    var nm = pathStr ? pathStr + " > " + pr.name : pr.name;
    if (pr.propertyType === PropertyType.PROPERTY) {
      var hasExpr = false; try { hasExpr = pr.canSetExpression && pr.expression !== ""; } catch (e) {}
      var nk = 0; try { nk = pr.numKeys; } catch (e) {}
      if (nk > 0 || hasExpr) {
        budget--;
        var o = { path: nm, matchName: pr.matchName };
        if (nk > 0) { o.keys = []; for (var k = 1; k <= Math.min(nk, 30); k++) { var kv; try { kv = pr.keyValue(k); } catch (e) { kv = "?"; } o.keys.push({ t: Math.round(pr.keyTime(k) * 1000) / 1000, v: (kv && typeof kv === "object" && !(kv instanceof Array)) ? (kv.text !== undefined ? kv.text : String(kv)) : kv }); } if (nk > 30) o.moreKeys = nk - 30; }
        if (hasExpr) { o.expression = pr.expression; o.expressionEnabled = pr.expressionEnabled; if (pr.expressionError) o.expressionError = pr.expressionError; }
        acc.push(o);
      }
    } else { walk(pr, nm, acc, depth + 1); }
  }
}
var layers = [];
var n = Math.min(c.numLayers, ${maxLayers});
for (var i = 1; i <= n; i++) {
  var l = c.layer(i);
  var o = { index: l.index, name: l.name, type: __sdr.layerType(l), enabled: l.enabled, solo: l.solo, locked: l.locked, inPoint: l.inPoint, outPoint: l.outPoint, startTime: l.startTime, parent: l.parent ? l.parent.index + ": " + l.parent.name : null, label: l.label };
  try { o.threeD = l.threeDLayer; } catch (e) {}
  try { if (l.source) o.source = l.source.name; } catch (e) {}
  try { if (l.trackMatteType && l.trackMatteType !== TrackMatteType.NO_TRACK_MATTE) o.trackMatte = String(l.trackMatteType); } catch (e) {}
  try { if (l instanceof TextLayer) o.text = l.property("ADBE Text Properties").property("ADBE Text Document").value.text; } catch (e) {}
  try { var fx = l.property("ADBE Effect Parade"); if (fx && fx.numProperties) { o.effects = []; for (var ei = 1; ei <= fx.numProperties; ei++) o.effects.push(fx.property(ei).name + " (" + fx.property(ei).matchName + ")"); } } catch (e) {}
  if (withProps) { o.animated = []; walk(l, "", o.animated, 0); }
  layers.push(o);
}
return { comp: c.name, size: c.width + "x" + c.height, pixelAspect: c.pixelAspect, fps: c.frameRate, duration: c.duration, workArea: [c.workAreaStart, c.workAreaStart + c.workAreaDuration], bgColor: c.bgColor, time: c.time, numLayers: c.numLayers, shownLayers: n, layers: layers };`;
}

function jsxSaveFrame(compName, time, outPng) {
  return `
var c = __sdr.comp(${compName ? JSON.stringify(compName) : "null"});
var t = ${time === undefined || time === null ? "c.time" : Number(time)};
var f = new File(${JSON.stringify(outPng)});
c.saveFrameToPng(t, f);
return { comp: c.name, time: t, size: c.width + "x" + c.height };`;
}

let ATLAS = null;
function loadAtlas() {
  if (ATLAS) return ATLAS;
  let a = [];
  try { a = JSON.parse(fs.readFileSync(path.join(PKG_KNOW_DIR, "ae_efekt_atlasi.json"), "utf8")).effects || []; } catch (_) {}
  try {
    const ua = JSON.parse(fs.readFileSync(path.join(USER_KNOW_DIR, "user_atlas.json"), "utf8"));
    const seen = new Set(ua.map((e) => e.matchName));
    a = a.filter((e) => !seen.has(e.matchName)).concat(ua);
  } catch (_) {}
  ATLAS = a;
  return a;
}

const JSX_PROBE = `
var MN = __MN__;
function typ(pr){try{switch(pr.propertyValueType){case PropertyValueType.OneD:return "sayı";case PropertyValueType.TwoD_SPATIAL:case PropertyValueType.TwoD:return "nokta 2B";case PropertyValueType.ThreeD_SPATIAL:case PropertyValueType.ThreeD:return "nokta 3B";case PropertyValueType.COLOR:return "renk";case PropertyValueType.LAYER_INDEX:return "katman";case PropertyValueType.MASK_INDEX:return "maske";case PropertyValueType.NO_VALUE:return "ayraç";case PropertyValueType.CUSTOM_VALUE:return "özel";}}catch(e){}return "?";}
function num(v){ if (typeof v === "number") return isFinite(v) ? Math.round(v*10000)/10000 : null; if (v instanceof Array){var a=[];for(var i=0;i<v.length;i++)a.push(num(v[i]));return a;} return v===undefined?null:String(v); }
function dump(g, depth, arr){ for (var p=1;p<=g.numProperties;p++){ var pr; try{pr=g.property(p);}catch(e){continue;} var o={index:p,name:pr.name,matchName:pr.matchName,depth:depth};
  if (pr.propertyType==PropertyType.PROPERTY){ o.type=typ(pr); try{o["default"]=num(pr.value);}catch(e){o["default"]=null;} try{if(pr.hasMin)o.min=num(pr.minValue);if(pr.hasMax)o.max=num(pr.maxValue);}catch(e){} try{o.animatable=pr.canVaryOverTime;}catch(e){} try{if(pr.isDropdownEffect)o.type="liste";}catch(e){} arr.push(o);}
  else { o.type="GRUP"; arr.push(o); try{dump(pr,depth+1,arr);}catch(e){} } } }
var info=null; for (var i=0;i<app.effects.length;i++){ var e=app.effects[i]; if (e.matchName===MN||e.displayName===MN){info=e;break;} }
if (!info) throw new Error("Kurulu efektlerde yok: "+MN);
var c=app.project.items.addComp("_sdr_probe",320,180,1,1,25); var s=c.layers.addSolid([0.5,0.5,0.5],"_sdr",320,180,1,1); var res;
try { var fx=s.property("ADBE Effect Parade").addProperty(info.matchName); var params=[]; dump(fx,0,params); res={displayName:info.displayName,matchName:info.matchName,category:info.category,params:params}; }
finally { var src=s.source; c.remove(); try{src.remove();}catch(e){} }
return res;`;

const JSX_RENDER = `
var A = __ARGS__;
var c = __sdr.comp(A.comp);
var rq = app.project.renderQueue;
for (var i = 1; i <= rq.numItems; i++) { try { if (rq.item(i).status == RQItemStatus.QUEUED) rq.item(i).render = false; } catch (e) {} }
var it = rq.items.add(c);
it.setSettings({ "Resolution": A.resolution || "Full" });
if (A.start !== undefined && A.start !== null) it.timeSpanStart = A.start;
if (A.duration !== undefined && A.duration !== null) it.timeSpanDuration = A.duration;
var om = it.outputModule(1);
om.applyTemplate(A.template);
if (A.resize) om.setSettings({ "Resize": true, "Resize to": { "x": A.resize[0], "y": A.resize[1] }, "Resize Quality": "High" });
om.file = new File(A.output);
var t0 = new Date().getTime();
rq.render();
return { comp: c.name, output: A.output, seconds: (new Date().getTime() - t0) / 1000 };`;

// ---------------------------------------------------------------------------
// Tools
// ---------------------------------------------------------------------------
const TOOLS = [
  {
    name: "ae_status",
    description: "After Effects açık mı, sürümü, açık proje, aktif comp ve seçili layer'lar. Her işe bununla başla.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "ae_project_overview",
    description: "Projedeki tüm öğeler: comp'lar (boyut, fps, süre, layer sayısı), footage (dosya yolu, eksik mi), klasörler.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "ae_comp_details",
    description:
      "Bir comp'un layer listesi: tip, parent, in/out, efektler, text içeriği. include_properties=true ile keyframe'li ve expression'lı tüm property'ler, keyframe değerleri ve expression HATALARI da gelir.",
    inputSchema: {
      type: "object",
      properties: {
        comp: { type: "string", description: "Comp adı. Boş bırakılırsa aktif comp." },
        include_properties: { type: "boolean", description: "Keyframe/expression detayları (varsayılan false)." },
        max_layers: { type: "number", description: "En fazla kaç layer (varsayılan 150)." },
      },
    },
  },
  {
    name: "ae_run_jsx",
    description:
      "After Effects'te ExtendScript (ES3) çalıştırır. Kod bir fonksiyon gövdesidir: sonucu `return` ile döndür. Tek bir undo grubu içinde çalışır (kullanıcı tek Cmd+Z ile geri alabilir). Kullanılabilir yardımcılar: log(...), __sdr.comp(ad?) (ad yoksa aktif comp), __sdr.layerType(layer), __sdr.json(v). ES3 kuralları: let/const/arrow function/template string/JSON YOK — var ve function kullan. Property'lere matchName ile eriş (ör. layer.property('ADBE Transform Group').property('ADBE Position')). Ya `code` ya da kayıtlı bir `snippet` adı ver.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "ExtendScript fonksiyon gövdesi." },
        snippet: { type: "string", description: "Kayıtlı snippet adı (code yerine)." },
        args: { type: "object", description: "Snippet'e/koda `ARGS` değişkeni olarak geçen parametreler." },
        undo_name: { type: "string", description: "Edit > Undo menüsünde görünecek ad." },
      },
    },
  },
  {
    name: "ae_preview_frame",
    description:
      "Comp'un bir karesini render edip görüntü olarak döndürür, böylece yaptığın değişikliğin nasıl göründüğünü kontrol edebilirsin. Animasyon için birkaç farklı zamana bak.",
    inputSchema: {
      type: "object",
      properties: {
        comp: { type: "string", description: "Comp adı. Boşsa aktif comp." },
        time: { type: "number", description: "Saniye cinsinden zaman. Boşsa playhead'in olduğu yer." },
        max_size: { type: "number", description: "Uzun kenar piksel (varsayılan 1280)." },
      },
    },
  },
  {
    name: "ae_checkpoint",
    description:
      "Proje checkpoint'leri. 'save': projeyi kaydeder ve bir kopyasını checkpoint olarak saklar (büyük değişikliklerden ÖNCE kullan). 'list': mevcut checkpoint'ler. 'restore': seçilen checkpoint'i geri yükler (önce mevcut hali 'pre-restore' olarak saklanır). Proje en az bir kez kaydedilmiş olmalı.",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["save", "list", "restore"] },
        label: { type: "string", description: "save için kısa açıklama." },
        id: { type: "string", description: "restore için checkpoint dosya adı (list'ten)." },
      },
      required: ["action"],
    },
  },
  {
    name: "ae_snippet",
    description:
      "Kendi 'skill' kütüphanen: işe yarayan ExtendScript'leri adla kaydet, listele, oku, sil. Kaydedilenler ae_run_jsx'te `snippet` parametresiyle çalıştırılır; parametreler `ARGS` nesnesinden okunur.",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["save", "list", "get", "delete"] },
        name: { type: "string", description: "Snippet adı (harf, rakam, - ve _)." },
        description: { type: "string", description: "save için: ne işe yarar, hangi ARGS'ı bekler." },
        code: { type: "string", description: "save için: ExtendScript fonksiyon gövdesi." },
      },
      required: ["action"],
    },
  },
  {
    name: "ae_effect_info",
    description:
      "Efekt atlası: kurulu efektin matchName'ini ve bütün parametrelerini (matchName, tür, varsayılan, aralık) döndürür; efekti eklemeden ya da ayarlamadan önce çağır. query: görünen ad, matchName ya da parçası (ör. 'Light Sweep', 'PEDG2'). filter: yalnızca adı bunu içeren parametreler. Sorgu boşsa kategori listesi; 'kategori:Distort' ile kategorideki efektler. Atlasta yoksa ae_effect_probe kullan.",
    inputSchema: { type: "object", properties: { query: { type: "string" }, filter: { type: "string" } } },
  },
  {
    name: "ae_effect_probe",
    description:
      "Bir efektin parametrelerini AE'den canlı okur (geçici comp'a ekler, okur, siler) ve kullanıcı atlasına kaydeder. Atlasta olmayan ya da yeni kurulan eklentiler (Deep Glow, Saber, Trapcode vb.) için. Pencere açan efektlerde (Apply Color LUT, Numbers, Text, Cineware, Mocha) kullanma. list=true ise kurulu bütün efektlerin ad/matchName/kategori listesini döndürür (filter ile süz).",
    inputSchema: { type: "object", properties: { match_name: { type: "string" }, list: { type: "boolean" }, filter: { type: "string" } } },
  },
  {
    name: "ae_recipes",
    description:
      "Denenmiş tarifler ve tuzaklar (TARIFLER.md): cam kırılma, harf harf animasyon, geçiş kontrol null'ı, render kuralları, Deep Glow, eklenti parametreleri. search: yalnızca bu kelimeyi içeren bölümler. add: yeni tarif (Markdown, '## Başlık' ile; yalnızca gerçekten denenip işe yarayanı ekle).",
    inputSchema: { type: "object", properties: { search: { type: "string" }, add: { type: "string" } } },
  },
  {
    name: "ae_render",
    description:
      "Bir comp'u (ya da bir zaman aralığını) arka planda render eder; undo grubu kullanmaz, çağrı hemen döner. Uzun render'larda ae_run_jsx yerine bunu kullan (zaman aşımı ve 'Undo group mismatch' kilitlenmesini önler). Render sürerken AE başka komut almaz; ilerlemeyi ae_render_status ile izle. ARGS: comp, output (tam yol), start, duration (sn), resolution (Full/Half/Third/Quarter), template (Output Module şablonu, varsayılan 'H.264 - Match Render Settings - 15 Mbps'), resize [w,h].",
    inputSchema: {
      type: "object",
      properties: {
        comp: { type: "string" }, output: { type: "string" }, start: { type: "number" }, duration: { type: "number" },
        resolution: { type: "string" }, template: { type: "string" }, resize: { type: "array", items: { type: "number" } },
      },
      required: ["comp", "output"],
    },
  },
  {
    name: "ae_render_status",
    description: "ae_render işlerinin durumu (running / done / error), geçen süre ve çıktı dosyasının boyutu. id verilmezse son işler.",
    inputSchema: { type: "object", properties: { id: { type: "string" } } },
  },
];

const INSTRUCTIONS = `SDR Atom: Adobe After Effects'i (macOS) ExtendScript ile kontrol edersin. Kullanıcı Serdar, deneyimli bir animasyon yönetmeni; Türkçe konuş.
Çalışma şekli:
1. Önce ae_status, sonra gerekiyorsa ae_comp_details ile mevcut durumu oku. Layer/comp adlarını tahmin etme.
2. Birden fazla layer'ı etkileyen ya da yıkıcı değişikliklerden önce ae_checkpoint save yap.
3. Değişiklikleri ae_run_jsx ile yap. Kod ES3'tür (var/function; let, const, =>, JSON yok). Property'lere matchName ile eriş. Easing için KeyframeEase ve setTemporalEaseAtKey, interpolation için setInterpolationTypeAtKey kullan.
4. Görsel iş yaptıktan sonra ae_preview_frame ile birkaç zamandan kare alıp sonucu kendin kontrol et, sorun varsa düzelt.
5. Expression hatalarını ae_comp_details include_properties=true ile bul (expressionError alanı).
6. İşe yarayan, tekrar kullanılabilir bir kodu ae_snippet ile kaydetmeyi öner.
7. Efekt eklemeden ya da ayarlamadan önce ae_effect_info ile matchName ve parametre matchName'lerini öğren (tahmin etme); atlasta yoksa ae_effect_probe. İlgili bir tarif var mı diye ae_recipes'e bak; denenip işe yarayan yeni birleşimi ae_recipes add ile ekle.
8. Render'ı ae_render ile yap (arka planda, undo grubu yok). ae_run_jsx içinde renderQueue.render() çağırma; çağırman gerekirse 100 sn'yi geçmeyecek kısa parçalar kullan.
9. Bir araç "açık uyarı penceresi" hatası verirse kullanıcıdan AE'deki pencereyi kapatmasını iste; tekrar tekrar komut gönderme.
Kullanıcı her ae_run_jsx değişikliğini AE'de tek bir Cmd+Z ile geri alabilir.`;

// ---------------------------------------------------------------------------
// Tool handlers
// ---------------------------------------------------------------------------
const text = (s) => ({ content: [{ type: "text", text: typeof s === "string" ? s : JSON.stringify(s, null, 2) }] });
const fail = (s) => ({ content: [{ type: "text", text: s }], isError: true });

function fmtJsx(r) {
  if (!r || typeof r !== "object") return fail("Boş yanıt: " + String(r));
  if (!r.ok) {
    let s = "HATA: " + (r.error === undefined ? "(hata metni yok) " + JSON.stringify(r).slice(0, 1500) : r.error) + (r.line > 0 ? ` (satır ${r.line})` : "");
    if (r.raw) s += "\n" + r.raw;
    if (r.logs && r.logs.length) s += "\nlog:\n" + r.logs.join("\n");
    return fail(s);
  }
  const out = { result: r.result };
  if (r.logs && r.logs.length) out.logs = r.logs;
  return text(out);
}

const safeName = (n) => String(n || "").replace(/[^\w\-]/g, "_").slice(0, 80);

async function handleTool(name, args) {
  args = args || {};
  switch (name) {
    case "ae_status": {
      const app = findAfterEffects();
      if (!app) return fail("After Effects kurulu görünmüyor.");
      if (!isAeRunning()) return fail(`After Effects (${app}) açık değil.`);
      const r = await runJsx(JSX_STATUS, { undoName: "Claude: status" });
      if (r.ok) r.result.app = app;
      return fmtJsx(r);
    }
    case "ae_project_overview":
      return fmtJsx(await runJsx(JSX_OVERVIEW, { undoName: "Claude: overview" }));
    case "ae_comp_details":
      return fmtJsx(await runJsx(jsxCompDetails(args.comp, !!args.include_properties, Math.max(1, Number(args.max_layers) || 150)), { undoName: "Claude: inspect" }));

    case "ae_run_jsx": {
      let code = args.code;
      if (!code && args.snippet) {
        const f = path.join(SNIPPET_DIR, safeName(args.snippet) + ".json");
        if (!fs.existsSync(f)) return fail("Snippet bulunamadı: " + args.snippet);
        code = JSON.parse(fs.readFileSync(f, "utf8")).code;
      }
      if (!code) return fail("`code` ya da `snippet` gerekli.");
      const prelude = "var ARGS = " + JSON.stringify(args.args || {}) + ";\n";
      return fmtJsx(await runJsx(prelude + code, { undoName: args.undo_name || "Claude: " + (args.snippet || "edit") }));
    }

    case "ae_preview_frame": {
      const id = Date.now().toString(36);
      const png = path.join(TMP_DIR, `frame_${id}.png`);
      const jpg = path.join(TMP_DIR, `frame_${id}.jpg`);
      const r = await runJsx(jsxSaveFrame(args.comp, args.time, png), { undoName: "Claude: preview" });
      if (!r.ok) return fmtJsx(r);
      // saveFrameToPng may finish asynchronously — wait for a stable file.
      let last = -1;
      for (let i = 0; i < 240; i++) {
        let size = -1;
        try { size = fs.statSync(png).size; } catch (_) {}
        if (size > 0 && size === last) break;
        last = size;
        await new Promise((res) => setTimeout(res, 250));
      }
      if (!fs.existsSync(png))
        return fail("Kare dosyası oluşmadı. AE > Settings > Scripting & Expressions > 'Allow Scripts to Write Files and Access Network' açık mı?");
      const max = Math.max(256, Math.min(Number(args.max_size) || 1280, 3840));
      try {
        execFileSync("/usr/bin/sips", ["-Z", String(max), "-s", "format", "jpeg", "-s", "formatOptions", "85", png, "--out", jpg], { stdio: "ignore" });
      } catch (_) {}
      const file = fs.existsSync(jpg) ? jpg : png;
      const data = fs.readFileSync(file).toString("base64");
      for (const p of [png, jpg]) fs.rm(p, { force: true }, () => {});
      return {
        content: [
          { type: "image", data, mimeType: file === jpg ? "image/jpeg" : "image/png" },
          { type: "text", text: `${r.result.comp} @ ${r.result.time}s (${r.result.size})` },
        ],
      };
    }

    case "ae_checkpoint": {
      if (args.action === "list") {
        const files = fs.readdirSync(CHECKPOINT_DIR).filter((f) => f.endsWith(".aep")).sort().reverse();
        return text(files.length ? files.slice(0, 50) : "Henüz checkpoint yok.");
      }
      if (args.action === "save") {
        const r = await runJsx(`if (!app.project.file) throw new Error("Proje hiç kaydedilmemiş. Önce AE'de File > Save ile bir kez kaydet."); app.project.save(); return app.project.file.fsName;`, { undoName: "Claude: checkpoint" });
        if (!r.ok) return fmtJsx(r);
        const src = r.result;
        const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19);
        const base = path.basename(src, ".aep");
        const dest = path.join(CHECKPOINT_DIR, `${safeName(base)}__${stamp}${args.label ? "__" + safeName(args.label) : ""}.aep`);
        fs.copyFileSync(src, dest);
        fs.writeFileSync(dest + ".src", src, "utf8");
        return text({ saved: path.basename(dest), project: src });
      }
      if (args.action === "restore") {
        if (!args.id) return fail("restore için `id` gerekli (ae_checkpoint list).");
        const cp = path.join(CHECKPOINT_DIR, path.basename(args.id));
        if (!fs.existsSync(cp)) return fail("Checkpoint bulunamadı: " + args.id);
        const target = fs.existsSync(cp + ".src") ? fs.readFileSync(cp + ".src", "utf8").trim() : null;
        if (!target) return fail("Bu checkpoint'in hangi projeye ait olduğu bilinmiyor.");
        // 1) back up the current state
        const pre = await handleTool("ae_checkpoint", { action: "save", label: "pre-restore" });
        if (pre.isError) return pre;
        // 2) close without saving, swap file, reopen
        const c = await runJsx(`app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES); return true;`, { undoName: "Claude: close" });
        if (!c.ok) return fmtJsx(c);
        fs.copyFileSync(cp, target);
        const o = await runJsx(`app.open(new File(${JSON.stringify(target)})); return app.project.file.fsName;`, { undoName: "Claude: open" });
        if (!o.ok) return fmtJsx(o);
        return text({ restored: path.basename(cp), project: target, backup: JSON.parse(pre.content[0].text).saved });
      }
      return fail("action: save | list | restore");
    }

    case "ae_effect_info": {
      const atlas = loadAtlas();
      if (!atlas.length) return fail("Efekt atlası bulunamadı. ae_effect_probe list=true ile canlı liste alabilirsin.");
      const q = String(args.query || "").trim();
      if (!q) {
        const cats = {};
        for (const e of atlas) cats[e.category || "?"] = (cats[e.category || "?"] || 0) + 1;
        return text({ effects: atlas.length, categories: cats, hint: "query: ad/matchName; 'kategori:<ad>' ile listele" });
      }
      if (/^kategori:/i.test(q)) {
        const c = q.split(":")[1].trim().toLowerCase();
        return text(atlas.filter((e) => String(e.category).toLowerCase().includes(c)).map((e) => `${e.displayName} — ${e.matchName}`));
      }
      const ql = q.toLowerCase();
      let hits = atlas.filter((e) => e.matchName.toLowerCase() === ql || String(e.displayName).toLowerCase() === ql);
      if (!hits.length) hits = atlas.filter((e) => e.matchName.toLowerCase().includes(ql) || String(e.displayName).toLowerCase().includes(ql));
      if (!hits.length) return fail(`Atlasta yok: ${q}. ae_effect_probe ile canlı oku (match_name).`);
      if (hits.length > 1 && hits.length <= 25 && !hits.find((e) => String(e.displayName).toLowerCase() === ql))
        return text({ matches: hits.map((e) => `${e.displayName} — ${e.matchName} (${e.category})`) });
      const e = hits[0];
      const f = String(args.filter || "").toLowerCase();
      const params = (e.params || []).filter((p) => p.depth === 0 || p.type !== "GRUP").filter((p) => !f || String(p.name).toLowerCase().includes(f))
        .filter((p) => !/^ADBE Effect (Mask|Built In)/.test(p.matchName));
      return text({ displayName: e.displayName, matchName: e.matchName, category: e.category, source: e._source || "atlas", params });
    }

    case "ae_effect_probe": {
      if (args.list) {
        const r = await runJsx(`var out=[];for(var i=0;i<app.effects.length;i++){var e=app.effects[i];out.push([e.displayName,e.matchName,e.category||""]);}return out;`, { undoName: "Claude: effects" });
        if (!r.ok) return fmtJsx(r);
        const f = String(args.filter || "").toLowerCase();
        const rows = r.result.filter((x) => !f || x.join(" ").toLowerCase().includes(f));
        return text({ count: rows.length, effects: rows.map((x) => `${x[0]} — ${x[1]} (${x[2]})`) });
      }
      const mn = String(args.match_name || "").trim();
      if (!mn) return fail("match_name gerekli (ya da list=true).");
      if (/LUT|Cineware|Mocha|Numbers/i.test(mn)) return fail("Bu efekt eklenince pencere açar ve AE'yi kilitler; canlı okunmaz.");
      const r = await runJsx(JSX_PROBE.replace("__MN__", JSON.stringify(mn)), { undoName: "Claude: effect probe" });
      if (!r.ok) return fmtJsx(r);
      try {
        const file = path.join(USER_KNOW_DIR, "user_atlas.json");
        let ua = []; try { ua = JSON.parse(fs.readFileSync(file, "utf8")); } catch (_) {}
        ua = ua.filter((e) => e.matchName !== r.result.matchName); r.result._source = "probe " + new Date().toISOString().slice(0, 10); ua.push(r.result);
        fs.writeFileSync(file, JSON.stringify(ua, null, 1));
      } catch (_) {}
      return text(r.result);
    }

    case "ae_recipes": {
      const file = path.join(USER_KNOW_DIR, "TARIFLER.md");
      let md = ""; try { md = fs.readFileSync(file, "utf8"); } catch (_) {}
      if (args.add) {
        let a = String(args.add).trim();
        if (!/^## /.test(a)) a = "## " + a;
        fs.appendFileSync(file, "\n\n" + a + "\n");
        return text("Eklendi: " + a.split("\n")[0]);
      }
      if (!md) return fail("TARIFLER.md yok.");
      const q = String(args.search || "").toLowerCase();
      if (!q) return text(md);
      const parts = md.split(/\n(?=## )/).filter((p) => p.toLowerCase().includes(q));
      return text(parts.length ? parts.join("\n\n") : "Eşleşen tarif yok: " + args.search);
    }

    case "ae_render": {
      const busy = activeRender();
      if (busy) return fail(`Zaten süren bir render var: ${busy.id}. ae_render_status ile izle.`);
      const app = findAfterEffects();
      if (!app || !isAeRunning()) return fail("After Effects açık değil.");
      const id = "r" + Date.now().toString(36);
      const stateFile = path.join(RENDER_DIR, id + ".json");
      const job = { id, comp: args.comp, output: args.output, start: Number(args.start) || 0, duration: args.duration === undefined ? null : Number(args.duration), state: "running", started: Date.now(), timeoutSec: 7200 };
      fs.writeFileSync(stateFile, JSON.stringify(job));
      const code = JSX_RENDER
        .replace("__ARGS__", JSON.stringify({ comp: args.comp, output: args.output, start: args.start, duration: args.duration, resolution: args.resolution || "Full", template: args.template || "H.264 - Match Render Settings - 15 Mbps", resize: args.resize || null }));
      const doneFile = path.join(RENDER_DIR, id + ".done.json");
      const jsxPath = path.join(TMP_DIR, `render_${id}.jsx`);
      fs.writeFileSync(jsxPath, buildJsx(code, doneFile, "", false), "utf8");
      const loader = `var f = new File("${jsxPath}"); f.encoding = "UTF-8"; f.open("r"); var s = f.read(); f.close(); eval(s);`;
      const asPath = path.join(TMP_DIR, `render_${id}.applescript`);
      fs.writeFileSync(asPath, `on run argv\n  with timeout of 7200 seconds\n    tell application "${app.replace(/"/g, '\\"')}"\n      return DoScript (item 1 of argv)\n    end tell\n  end timeout\nend run\n`, "utf8");
      const child = require("child_process").spawn("/usr/bin/osascript", [asPath, loader], { detached: true, stdio: "ignore" });
      child.on("exit", () => {
        let res = null; try { res = JSON.parse(fs.readFileSync(doneFile, "utf8")); } catch (_) {}
        const j = Object.assign(job, { state: res && res.ok ? "done" : "error", finished: Date.now(), result: res ? (res.ok ? res.result : res.error) : "yanıt yok (açık uyarı penceresi olabilir)" });
        try { fs.writeFileSync(stateFile, JSON.stringify(j)); } catch (_) {}
      });
      child.unref();
      return text({ id, started: true, note: "Render arka planda başladı. ae_render_status ile izle; bitene kadar AE'ye başka komut gönderme." });
    }

    case "ae_render_status": {
      const files = fs.readdirSync(RENDER_DIR).filter((x) => /^r[\w]+\.json$/.test(x) && !x.includes(".done")).sort().reverse();
      const pick = args.id ? files.filter((f) => f.startsWith(args.id)) : files.slice(0, 5);
      const out = pick.map((f) => {
        const j = JSON.parse(fs.readFileSync(path.join(RENDER_DIR, f), "utf8"));
        if (j.state === "running") { try { const d = JSON.parse(fs.readFileSync(path.join(RENDER_DIR, j.id + ".done.json"), "utf8")); j.state = d.ok ? "done" : "error"; j.result = d.ok ? d.result : d.error; j.finished = j.finished || fs.statSync(path.join(RENDER_DIR, j.id + ".done.json")).mtimeMs; } catch (_) {} }
        let size = null; try { size = fs.statSync(j.output).size; } catch (_) {}
        return { id: j.id, comp: j.comp, state: j.state, elapsedSec: Math.round(((j.finished || Date.now()) - j.started) / 1000), outputBytes: size, result: j.result };
      });
      return text(out.length ? out : "Render işi yok.");
    }

    case "ae_snippet": {
      const n = safeName(args.name);
      const f = path.join(SNIPPET_DIR, n + ".json");
      if (args.action === "list") {
        const list = fs.readdirSync(SNIPPET_DIR).filter((x) => x.endsWith(".json")).map((x) => {
          try { const j = JSON.parse(fs.readFileSync(path.join(SNIPPET_DIR, x), "utf8")); return { name: j.name, description: j.description }; } catch (_) { return { name: x }; }
        });
        return text(list.length ? list : "Henüz kayıtlı snippet yok.");
      }
      if (!n) return fail("`name` gerekli.");
      if (args.action === "save") {
        if (!args.code) return fail("`code` gerekli.");
        fs.writeFileSync(f, JSON.stringify({ name: n, description: args.description || "", code: args.code, updated: new Date().toISOString() }, null, 2));
        return text(`Kaydedildi: ${n}`);
      }
      if (args.action === "get") return fs.existsSync(f) ? text(JSON.parse(fs.readFileSync(f, "utf8"))) : fail("Yok: " + n);
      if (args.action === "delete") { if (fs.existsSync(f)) fs.unlinkSync(f); return text("Silindi: " + n); }
      return fail("action: save | list | get | delete");
    }
  }
  return fail("Bilinmeyen araç: " + name);
}

// ---------------------------------------------------------------------------
// MCP stdio transport (newline-delimited JSON-RPC 2.0)
// ---------------------------------------------------------------------------
function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }

async function onMessage(msg) {
  const { id, method, params } = msg;
  if (id === undefined || id === null) return; // notification
  try {
    let result;
    if (method === "initialize") {
      result = {
        protocolVersion: (params && params.protocolVersion) || "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: "sdr-atom", version: VERSION },
        instructions: INSTRUCTIONS,
      };
    } else if (method === "tools/list") {
      result = { tools: TOOLS };
    } else if (method === "tools/call") {
      result = await handleTool(params.name, params.arguments);
    } else if (method === "ping") {
      result = {};
    } else if (method === "resources/list") {
      result = { resources: [] };
    } else if (method === "prompts/list") {
      result = { prompts: [] };
    } else {
      return send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found: " + method } });
    }
    send({ jsonrpc: "2.0", id, result });
  } catch (e) {
    send({ jsonrpc: "2.0", id, result: fail("Sunucu hatası: " + (e && e.stack || e)) });
  }
}

let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  buf += chunk;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (!line) continue;
    let msg;
    try { msg = JSON.parse(line); } catch (_) { continue; }
    onMessage(msg);
  }
});
process.stdin.on("end", () => process.exit(0));
