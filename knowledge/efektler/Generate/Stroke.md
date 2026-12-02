# Stroke

- matchName: `ADBE Stroke`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Stroke")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Path | `ADBE Stroke-0001` | maske seçimi | 0 |  |  |
| 2 | All Masks | `ADBE Stroke-0010` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 3 | Stroke Sequentially | `ADBE Stroke-0011` | onay kutusu (0/1) | 1 | 0 … 1 |  |
| 4 | Color | `ADBE Stroke-0002` | renk | 1, 1, 1, 1 |  | evet |
| 5 | Brush Size | `ADBE Stroke-0003` | sayı | 2 | 0 … 200 | evet |
| 6 | Brush Hardness | `ADBE Stroke-0004` | sayı | 0.75 | 0 … 0.949997 | evet |
| 7 | Opacity | `ADBE Stroke-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 8 | Start | `ADBE Stroke-0008` | sayı | 0 | 0 … 100 | evet |
| 9 | End | `ADBE Stroke-0009` | sayı | 100 | 0 … 100 | evet |
| 10 | Spacing | `ADBE Stroke-0006` | sayı | 15 | 0 … 100 | evet |
| 11 | Paint Style | `ADBE Stroke-0007` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
