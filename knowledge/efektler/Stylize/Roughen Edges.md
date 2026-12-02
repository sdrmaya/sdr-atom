# Roughen Edges

- matchName: `ADBE Roughen Edges`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Roughen Edges")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Edge Type | `ADBE Roughen Edges-0001` | liste (1..8) | 1 | 1 … 8 | evet |
| 2 | Edge Color | `ADBE Roughen Edges-0010` | renk | 0.6, 0.2, 0, 1 |  | evet |
| 3 | Border | `ADBE Roughen Edges-0002` | sayı | 8 | 0 … 500 | evet |
| 4 | Edge Sharpness | `ADBE Roughen Edges-0003` | sayı | 1 | 0 … 10 | evet |
| 5 | Fractal Influence | `ADBE Roughen Edges-0004` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 6 | Scale | `ADBE Roughen Edges-0005` | sayı | 100 | 10 … 1000 | evet |
| 7 | Stretch Width or Height | `ADBE Roughen Edges-0006` | sayı | 0 | -100 … 100 | evet |
| 8 | Offset (Turbulence) | `ADBE Roughen Edges-0007` | nokta 2B | 0, 0 |  | evet |
| 9 | Complexity | `ADBE Roughen Edges-0008` | liste (1..10) | 2 | 1 … 10 | evet |
| 10 | Evolution | `ADBE Roughen Edges-0009` | sayı | 0 |  | evet |
| 11 | Evolution Options | `ADBE Roughen Edges-0011` | başlık/ayraç |  |  |  |
| 12 | Cycle Evolution | `ADBE Roughen Edges-0012` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 13 | Cycle (in Revolutions) | `ADBE Roughen Edges-0013` | sayı | 1 | 1 … 88 | evet |
| 14 | Random Seed | `ADBE Roughen Edges-0014` | sayı | 0 | 0 … 100000 | evet |
| 15 | Random Seed | `ADBE Roughen Edges-0015` | başlık/ayraç |  |  |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
