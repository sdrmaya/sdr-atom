# CC Smear

- matchName: `CC Smear`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Smear")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | From | `CC Smear-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | To | `CC Smear-0002` | nokta 2B | 240, 45 |  | evet |
| 3 | Reach | `CC Smear-0003` | sayı | 100 | -1000 … 1000 | evet |
| 4 | Radius | `CC Smear-0004` | sayı | 80 | 0 … 4000 | evet |
| 5 | Tip Type | `CC Smear-0005` | liste (1..4) | 1 | 1 … 4 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
