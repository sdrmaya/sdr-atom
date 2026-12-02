# CC Vignette

- matchName: `CS Vignette`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CS Vignette")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Amount | `CS Vignette-0001` | sayı | 100 | -1000 … 1000 | evet |
| 2 | Angle of View | `CS Vignette-0002` | sayı | 45 | 0 … 120 | evet |
| 3 | Center | `CS Vignette-0003` | nokta 2B | 160, 90 |  | evet |
| 4 | Pin Highlights | `CS Vignette-0005` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
