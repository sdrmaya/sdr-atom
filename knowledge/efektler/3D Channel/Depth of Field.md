# Depth of Field

- matchName: `ADBE DEPTH FIELD`
- Kategori: 3D Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE DEPTH FIELD")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Focal Plane | `ADBE DEPTH FIELD-0001` | sayı | 0 | -10000000 … 10000000 | evet |
| 2 | Maximum Radius | `ADBE DEPTH FIELD-0002` | sayı | 0 | 0 … 1000 | evet |
| 3 | Focal Plane Thickness | `ADBE DEPTH FIELD-0003` | sayı | 0 | 0 … 10000 | evet |
| 4 | Focal Bias | `ADBE DEPTH FIELD-0004` | sayı | 50 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
