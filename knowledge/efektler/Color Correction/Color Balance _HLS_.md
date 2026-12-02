# Color Balance (HLS)

- matchName: `ADBE Color Balance (HLS)`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Color Balance (HLS)")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Hue | `ADBE Color Balance (HLS)-0001` | sayı | 0 |  | evet |
| 2 | Lightness | `ADBE Color Balance (HLS)-0002` | sayı | 0 | -100 … 100 | evet |
| 3 | Saturation | `ADBE Color Balance (HLS)-0003` | sayı | 0 | -100 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
