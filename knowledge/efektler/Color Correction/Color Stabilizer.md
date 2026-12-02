# Color Stabilizer

- matchName: `ADBE Deflicker`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Deflicker")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Stabilize | `ADBE Deflicker-0001` | liste (1..3) | 2 | 1 … 3 | evet |
| 2 | Black Point | `ADBE Deflicker-0002` | nokta 2B | 64, 90 |  | evet |
| 3 | Mid Point | `ADBE Deflicker-0003` | nokta 2B | 160, 90 |  | evet |
| 4 | White Point | `ADBE Deflicker-0004` | nokta 2B | 256, 90 |  | evet |
| 5 | Sample Size | `ADBE Deflicker-0005` | liste (1..50) | 3 | 1 … 50 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
