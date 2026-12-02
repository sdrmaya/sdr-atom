# CC Lens

- matchName: `CC Lens`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Lens")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Center | `CC Lens-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Size | `CC Lens-0002` | sayı | 50 | 0 … 500 | evet |
| 3 | Convergence | `CC Lens-0003` | sayı | 100 | -200 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
