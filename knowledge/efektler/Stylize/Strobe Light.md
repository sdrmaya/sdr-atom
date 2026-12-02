# Strobe Light

- matchName: `ADBE Strobe`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Strobe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Strobe Color | `ADBE Strobe-0001` | renk | 1, 1, 1, 1 |  | evet |
| 2 | Blend With Original | `ADBE Strobe-0002` | sayı | 0 | 0 … 100 | evet |
| 3 | Strobe Duration (secs) | `ADBE Strobe-0003` | sayı | 0.5 | 0 … 32000 | evet |
| 4 | Strobe Period (secs) | `ADBE Strobe-0004` | sayı | 1 | 0 … 32000 | evet |
| 5 | Random Strobe Probablity | `ADBE Strobe-0005` | sayı | 0 | 0 … 100 | evet |
| 6 | Strobe | `ADBE Strobe-0006` | liste (1..2) | 1 | 1 … 2 | evet |
| 7 | Strobe Operator | `ADBE Strobe-0007` | liste (1..13) | 1 | 1 … 13 | evet |
| 8 | Random Seed | `ADBE Strobe-0008` | sayı | 0 | 0 … 100000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
