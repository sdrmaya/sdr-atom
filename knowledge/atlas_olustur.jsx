// SDR Atom - efekt atlası çıkarıcı (bağımsız sürüm; File > Scripts > Run Script File ile çalışır).
// Kurulu her efekti geçici bir katmana ekler, parametrelerini okur ve JSON yazar.
// Çıktı: ~/Downloads/SDR_Atom_bilgi/ae<sürüm>_effects/batch_0_<n>.json  (build_atlas.py ile Markdown'a çevrilir)
(function () {
  var SKIP = /LUT|Cineware|Mocha|Numbers|Text/i;   // eklenince pencere açanlar
  function q(s) { return '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "") + '"'; }
  function js(v) {
    if (v === null || v === undefined) { return "null"; }
    if (typeof v == "number") { return isFinite(v) ? String(v) : "null"; }
    if (typeof v == "boolean") { return v ? "true" : "false"; }
    if (typeof v == "string") { return q(v); }
    if (v instanceof Array) { var a = []; for (var i = 0; i < v.length; i++) { a.push(js(v[i])); } return "[" + a.join(",") + "]"; }
    var o = []; for (var k in v) { if (v.hasOwnProperty(k)) { o.push(q(k) + ":" + js(v[k])); } } return "{" + o.join(",") + "}";
  }
  function dump(g, depth, arr) {
    for (var p = 1; p <= g.numProperties; p++) {
      var pr = g.property(p), o = { i: p, d: depth, name: pr.name, mn: pr.matchName };
      if (pr.propertyType == PropertyType.PROPERTY) {
        o.t = pr.propertyValueType;
        try { var v = pr.value; o.v = (v instanceof Array) ? v : (typeof v == "number" ? Math.round(v * 10000) / 10000 : (v === undefined ? null : String(v))); } catch (e) { o.v = null; }
        try { if (pr.hasMin) { o.min = pr.minValue; } if (pr.hasMax) { o.max = pr.maxValue; } } catch (e) {}
        try { o.anim = pr.canVaryOverTime; } catch (e) {}
        try { if (pr.isDropdownEffect) { o.dropdown = true; } } catch (e) {}
        arr.push(o);
      } else { o.t = "GROUP"; arr.push(o); try { dump(pr, depth + 1, arr); } catch (e) {} }
    }
  }
  if (!app.project) { app.newProject(); }
  app.beginUndoGroup("SDR Atom efekt atlası");
  var comp = app.project.items.addComp("_atlas_probe", 320, 180, 1, 2, 25);
  var sol = comp.layers.addSolid([0.5, 0.5, 0.5], "_atlas", 320, 180, 1, 2);
  var parade = sol.property("ADBE Effect Parade");
  var res = [];
  for (var i = 0; i < app.effects.length; i++) {
    var e = app.effects[i];
    var rec = { displayName: e.displayName, matchName: e.matchName, category: e.category || "", version: e.version || "" };
    if (!e.category || e.category.indexOf("bsolete") >= 0 || e.category == "Audio" || SKIP.test(e.matchName + " " + e.displayName)) { rec.skipped = true; res.push(rec); continue; }
    try { var fx = parade.addProperty(e.matchName); rec.params = []; dump(fx, 0, rec.params); fx.remove(); } catch (err) { rec.error = err.toString(); }
    res.push(rec);
  }
  var src = sol.source; comp.remove(); try { src.remove(); } catch (e) {}
  app.endUndoGroup();
  var ver = app.version.split(".")[0];
  var dir = new Folder(Folder.myDocuments.parent.fsName + "/Downloads/SDR_Atom_bilgi/ae" + ver + "_effects"); dir.create();
  var f = new File(dir.fsName + "/batch_0_" + app.effects.length + ".json");
  f.encoding = "UTF-8"; f.open("w"); f.write(js({ ae: app.version, start: 0, end: app.effects.length, effects: res })); f.close();
  alert("Efekt atlası yazıldı:\n" + f.fsName);
})();
