# Smear

- matchName: `ADBE SCHMEAR`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE SCHMEAR")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Source Mask | `ADBE SCHMEAR-0001` | maske seçimi | 0 |  |  |
| 2 | Boundary Mask | `ADBE SCHMEAR-0002` | maske seçimi | 0 |  |  |
| 3 | Mask Offset | `ADBE SCHMEAR-0003` | nokta 2B | 176, 90 |  | evet |
| 4 | Mask Rotation | `ADBE SCHMEAR-0004` | sayı | 0 |  | evet |
| 5 | Mask Scale | `ADBE SCHMEAR-0005` | sayı | 1 | 0.100006 … 2 | evet |
| 6 | Percent | `ADBE SCHMEAR-0006` | sayı | 0 | 0 … 100 | evet |
| 7 | Elasticity | `ADBE SCHMEAR-0007` | liste (1..9) | 1 | 1 … 9 | evet |
| 8 | Interpolation Method | `ADBE SCHMEAR-0008` | liste (1..3) | 2 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
