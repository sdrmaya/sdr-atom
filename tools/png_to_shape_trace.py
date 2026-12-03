import json, numpy as np, potrace
from PIL import Image, ImageDraw
im = Image.open('/mnt/user-data/uploads/OPET_Carya_Loop_v2/assets/koc100/koc100.png').convert('RGBA')
a = np.array(im)[:, :, 3] > 128
bm = potrace.Bitmap(~a)
plist = bm.trace(turdsize=4, alphamax=1.0, opticurve=True, opttolerance=0.2)
paths = []
def P(p): return [round(float(p.x), 2), round(float(p.y), 2)]
for curve in plist:
    verts, ins, outs = [], [], []
    start = curve.start_point
    pts = [P(start)]; tin = [[0, 0]]; tout = [[0, 0]]
    for seg in curve.segments:
        cur = pts[-1]
        if seg.is_corner:
            c = P(seg.c); e = P(seg.end_point)
            pts.append(c); tin.append([0, 0]); tout.append([0, 0])
            pts.append(e); tin.append([0, 0]); tout.append([0, 0])
        else:
            c1 = P(seg.c1); c2 = P(seg.c2); e = P(seg.end_point)
            tout[-1] = [round(c1[0] - cur[0], 2), round(c1[1] - cur[1], 2)]
            pts.append(e); tin.append([round(c2[0] - e[0], 2), round(c2[1] - e[1], 2)]); tout.append([0, 0])
    # closed: last point == start -> merge
    if abs(pts[-1][0] - pts[0][0]) < 0.01 and abs(pts[-1][1] - pts[0][1]) < 0.01:
        tin[0] = tin[-1]; pts.pop(); tin.pop(); tout.pop()
    paths.append({'v': pts, 'i': tin, 'o': tout})
json.dump({'w': im.width, 'h': im.height, 'paths': paths}, open('koc100_paths.json', 'w'))
# preview: rasterize beziers even-odd
W, H = im.width, im.height
mask = Image.new('L', (W, H), 0)
for p in paths:
    poly = []
    n = len(p['v'])
    for k in range(n):
        a0 = np.array(p['v'][k]); a3 = np.array(p['v'][(k + 1) % n])
        c1 = a0 + np.array(p['o'][k]); c2 = a3 + np.array(p['i'][(k + 1) % n])
        for t in np.linspace(0, 1, 12, endpoint=False):
            poly.append(tuple(((1-t)**3)*a0 + 3*((1-t)**2)*t*c1 + 3*(1-t)*t*t*c2 + t**3*a3))
    layer = Image.new('L', (W, H), 0); ImageDraw.Draw(layer).polygon(poly, fill=255)
    mask = Image.fromarray(np.bitwise_xor(np.array(mask), np.array(layer)))
diff = np.abs(np.array(mask) > 128) ^ a
print('paths', len(paths), 'verts', sum(len(p['v']) for p in paths), 'pixel mismatch %', round(diff.mean() * 100, 3))
Image.fromarray((np.array(mask))).resize((1116, 434)).save('trace_preview.png')
