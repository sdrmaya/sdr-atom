# CC Scatterize

- matchName: `CC Scatterize`
- Kategori: Simulation
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Scatterize")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Scatter | `CC Scatterize-0001` | sayı | 0 | -10000 … 10000 | evet |
| 2 | Right Twist | `CC Scatterize-0002` | sayı | 0 |  | evet |
| 3 | Left Twist | `CC Scatterize-0003` | sayı | 0 |  | evet |
| 4 | Transfer Mode | `CC Scatterize-0004` | liste (1..4) | 1 | 1 … 4 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
