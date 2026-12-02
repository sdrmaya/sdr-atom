# Reshape

- matchName: `ADBE RESHAPE`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE RESHAPE")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Source Mask | `ADBE RESHAPE-0001` | maske seçimi | 0 |  |  |
| 2 | Destination Mask | `ADBE RESHAPE-0002` | maske seçimi | 0 |  |  |
| 3 | Boundary Mask | `ADBE RESHAPE-0003` | maske seçimi | 0 |  |  |
| 4 | Percent | `ADBE RESHAPE-0004` | sayı | 0 | 0 … 100 | evet |
| 5 | Elasticity | `ADBE RESHAPE-0005` | liste (1..9) | 1 | 1 … 9 | evet |
| 6 | Correspondence Points | `ADBE RESHAPE-0006` | özel (eğri/gradyan vb.) |  |  | evet |
| 7 | Interpolation Method | `ADBE RESHAPE-0009` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
