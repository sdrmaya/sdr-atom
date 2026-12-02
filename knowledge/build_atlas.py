import json, glob, re, os, sys
src = sys.argv[1]; outdir = sys.argv[2]
effs = {}; ae = ''
for f in sorted(glob.glob(os.path.join(src, 'batch_*.json')), key=lambda s: int(os.path.basename(s).split('_')[1])):
    d = json.load(open(f, encoding='utf-8')); ae = d['ae']
    for e in d['effects']: effs[e['matchName']] = e
TYPES = {6412: 'NO_VALUE', 6413: '3D_SPATIAL', 6414: '3D', 6415: '2D_SPATIAL', 6416: '2D', 6417: '1D', 6418: 'COLOR',
         6419: 'CUSTOM_VALUE', 6420: 'MARKER', 6421: 'LAYER_INDEX', 6422: 'MASK_INDEX', 6423: 'SHAPE', 6424: 'TEXT_DOCUMENT'}
NAMES = {'3D_SPATIAL': 'nokta 3B', '2D_SPATIAL': 'nokta 2B', 'COLOR': 'renk', 'CUSTOM_VALUE': 'özel (eğri/gradyan vb.)',
         'LAYER_INDEX': 'katman seçimi', 'MASK_INDEX': 'maske seçimi', 'NO_VALUE': 'başlık/ayraç', '1D': 'sayı', '2D': '2B', '3D': '3B'}
def kind(p):
    t = p.get('t')
    if t == 'GROUP': return 'GRUP'
    k = TYPES.get(t, str(t))
    if k == '1D':
        mn, mx, v = p.get('min'), p.get('max'), p.get('v')
        if mn == 0 and mx == 1: return 'onay kutusu (0/1)'
        if p.get('dropdown') or (mn == 1 and mx is not None and mx <= 64 and isinstance(v, (int, float)) and float(v).is_integer()): return 'liste (1..%g)' % mx
    return NAMES.get(k, k)
def fmt(v):
    if isinstance(v, list): return ', '.join('%g' % x if isinstance(x, (int, float)) else str(x) for x in v)
    if isinstance(v, float): return '%g' % v
    return '' if v is None else str(v)
def safe(s): return re.sub(r'[^\w\-. ]+', '_', s).strip()[:80]
done = sorted([e for e in effs.values() if e.get('params')], key=lambda e: (e['category'], e['displayName'].lower()))
skipped = sorted([e for e in effs.values() if not e.get('params')], key=lambda e: (e['category'], e['displayName'].lower()))
adobe = ('ADBE', 'CC ', 'APC', 'CS ')
idx = ['# After Effects efekt atlası (AE %s)' % ae, '',
       'Kurulu efektlerin her biri After Effects içinde bir katmana eklenip parametreleri tek tek okunarak çıkarıldı. '
       'Her efektin ayrıntısı `efektler/<kategori>/<efekt>.md` dosyasında; ham veri `ae_efekt_atlasi.json`.', '',
       'Komut dosyasında efekti `matchName` ile ekle, parametresine de `matchName` ile eriş (ör. `fx.property("PEDG2-0017")`). Görünen adlar dile ve sürüme göre değişir, matchName değişmez.', '',
       '| Kategori | Efekt | matchName | Ayar sayısı | Üçüncü parti |', '|---|---|---|---|---|']
out_json = []
for e in done:
    ps = [p for p in e['params'] if p.get('mn') != 'ADBE Effect Built In Params']
    rel = 'efektler/%s/%s.md' % (safe(e['category']), safe(e['displayName']))
    n = len([p for p in ps if p.get('t') not in ('GROUP', 6412)])
    idx.append('| %s | [%s](%s) | `%s` | %d | %s |' % (e['category'], e['displayName'], rel.replace(' ', '%20'), e['matchName'], n, '' if e['matchName'].startswith(adobe) else 'evet'))
    md = ['# %s' % e['displayName'], '', '- matchName: `%s`' % e['matchName'], '- Kategori: %s' % e['category'],
          '- Ekleme: `layer.property("ADBE Effect Parade").addProperty("%s")`' % e['matchName'], '- Kaynak: AE %s, parametreler otomatik okundu.' % ae, '',
          '| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |', '|---|---|---|---|---|---|---|']
    for p in ps:
        if p.get('t') == 6412 and not (p.get('name') or '').strip(): continue
        ind = '· ' * p.get('d', 0)
        rng = ('%s … %s' % (fmt(p.get('min')), fmt(p.get('max')))) if ('min' in p or 'max' in p) else ''
        if p.get('t') == 6418: rng = ''
        md.append('| %s | %s%s | `%s` | %s | %s | %s | %s |' % (p['i'], ind, (p['name'] or '—').replace('|', '/').replace('\n', ' ').strip(), p['mn'], kind(p), fmt(p.get('v')).replace('|', '/'), rng, 'evet' if p.get('anim') else ''))
    md += ['', 'Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1\'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.']
    os.makedirs(os.path.dirname(os.path.join(outdir, rel)), exist_ok=True)
    open(os.path.join(outdir, rel), 'w', encoding='utf-8').write('\n'.join(md) + '\n')
    out_json.append({'displayName': e['displayName'], 'matchName': e['matchName'], 'category': e['category'],
                     'params': [{'index': p['i'], 'name': p['name'], 'matchName': p['mn'], 'depth': p.get('d', 0), 'type': kind(p), 'default': p.get('v'),
                                 'min': p.get('min'), 'max': p.get('max'), 'animatable': p.get('anim')} for p in ps]})
idx += ['', '## Okunmayanlar (%d)' % len(skipped), '', 'Eski (_Obsolete) ve ses efektleri, kategorisiz iç efektler ve eklenince pencere açan efektler atlandı.', '',
        '| Kategori | Efekt | matchName | Neden |', '|---|---|---|---|']
for e in skipped:
    why = 'hata: ' + e['error'] if e.get('error') else ('eski' if 'bsolete' in e['category'] else ('ses' if e['category'] == 'Audio' else ('kategorisiz' if not e['category'] else 'pencere açıyor / elle bakılmalı')))
    idx.append('| %s | %s | `%s` | %s |' % (e['category'] or '—', e['displayName'], e['matchName'], why))
open(os.path.join(outdir, 'EFEKT_ATLASI.md'), 'w', encoding='utf-8').write('\n'.join(idx) + '\n')
json.dump({'ae': ae, 'effects': out_json}, open(os.path.join(outdir, 'ae_efekt_atlasi.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print(len(done), 'pages;', len(skipped), 'skipped')
