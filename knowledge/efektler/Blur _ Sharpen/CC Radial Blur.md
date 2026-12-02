# CC Radial Blur

- matchName: `CC Radial Blur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Radial Blur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Type | `CC Radial Blur-0001` | liste (1..7) | 6 | 1 … 7 | evet |
| 2 | Amount | `CC Radial Blur-0002` | sayı | 0 | -250 … 250 | evet |
| 3 | Quality | `CC Radial Blur-0003` | sayı | 50 | 10 … 100 | evet |
| 4 | Center | `CC Radial Blur-0004` | nokta 2B | 160, 90 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
