# 4-Color Gradient

- matchName: `ADBE 4ColorGradient`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE 4ColorGradient")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Positions & Colors | `ADBE 4ColorGradient-0011` | başlık/ayraç |  |  |  |
| 2 | Point 1 | `ADBE 4ColorGradient-0001` | nokta 2B | 32, 18 |  | evet |
| 3 | Color 1 | `ADBE 4ColorGradient-0002` | renk | 1, 1, 0, 1 |  | evet |
| 4 | Point 2 | `ADBE 4ColorGradient-0003` | nokta 2B | 288, 18 |  | evet |
| 5 | Color 2 | `ADBE 4ColorGradient-0004` | renk | 0, 1, 0, 1 |  | evet |
| 6 | Point 3 | `ADBE 4ColorGradient-0005` | nokta 2B | 32, 162 |  | evet |
| 7 | Color 3 | `ADBE 4ColorGradient-0006` | renk | 1, 0, 1, 1 |  | evet |
| 8 | Point 4 | `ADBE 4ColorGradient-0007` | nokta 2B | 288, 162 |  | evet |
| 9 | Color 4 | `ADBE 4ColorGradient-0008` | renk | 0, 0, 1, 1 |  | evet |
| 10 | Color 4 | `ADBE 4ColorGradient-0012` | başlık/ayraç |  |  |  |
| 11 | Blend | `ADBE 4ColorGradient-0009` | sayı | 100 | 5 … 10000 | evet |
| 12 | Jitter | `ADBE 4ColorGradient-0010` | sayı | 0 | 0 … 500 | evet |
| 13 | Opacity | `ADBE 4ColorGradient-0013` | sayı | 100 | 0 … 100 | evet |
| 14 | Blending Mode | `ADBE 4ColorGradient-0014` | liste (1..22) | 1 | 1 … 22 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
