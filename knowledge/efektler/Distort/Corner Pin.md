# Corner Pin

- matchName: `ADBE Corner Pin`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Corner Pin")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Upper Left | `ADBE Corner Pin-0001` | nokta 2B | 0, 0 |  | evet |
| 2 | Upper Right | `ADBE Corner Pin-0002` | nokta 2B | 320, 0 |  | evet |
| 3 | Lower Left | `ADBE Corner Pin-0003` | nokta 2B | 0, 180 |  | evet |
| 4 | Lower Right | `ADBE Corner Pin-0004` | nokta 2B | 320, 180 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
