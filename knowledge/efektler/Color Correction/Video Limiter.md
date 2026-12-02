# Video Limiter

- matchName: `ADBE DigitalVideoLimiter`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE DigitalVideoLimiter")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Clip Level | `ADBE DigitalVideoLimiter-0001` | liste (1..4) | 2 | 1 … 4 |  |
| 2 | Compression before clipping | `ADBE DigitalVideoLimiter-0002` | liste (1..5) | 1 | 1 … 5 |  |
| 3 | Gamut Warning | `ADBE DigitalVideoLimiter-0003` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 4 | Gamut Warning Color | `ADBE DigitalVideoLimiter-0004` | renk | 0.941176, 0.0392157, 0.862745, 1 |  |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
