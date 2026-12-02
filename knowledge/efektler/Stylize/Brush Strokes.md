# Brush Strokes

- matchName: `ADBE Brush Strokes`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Brush Strokes")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Stroke Angle | `ADBE Brush Strokes-0001` | sayı | 135 |  | evet |
| 2 | Brush Size | `ADBE Brush Strokes-0002` | sayı | 2 | 0 … 5 | evet |
| 3 | Stroke Length | `ADBE Brush Strokes-0003` | sayı | 5 | 0 … 40 | evet |
| 4 | Stroke Density | `ADBE Brush Strokes-0004` | sayı | 1 | 0 … 2 | evet |
| 5 | Stroke Randomness | `ADBE Brush Strokes-0005` | sayı | 1 | 0 … 2 | evet |
| 6 | Paint Surface | `ADBE Brush Strokes-0006` | liste (1..4) | 1 | 1 … 4 | evet |
| 7 | Blend With Original | `ADBE Brush Strokes-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
