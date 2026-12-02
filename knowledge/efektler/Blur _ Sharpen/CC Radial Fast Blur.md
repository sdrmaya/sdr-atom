# CC Radial Fast Blur

- matchName: `CC Radial Fast Blur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Radial Fast Blur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Center | `CC Radial Fast Blur-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Amount | `CC Radial Fast Blur-0002` | sayı | 50 | 0 … 100 | evet |
| 3 | Zoom | `CC Radial Fast Blur-0003` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
