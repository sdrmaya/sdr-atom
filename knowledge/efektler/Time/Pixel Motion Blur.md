# Pixel Motion Blur

- matchName: `ADBE OFMotionBlur`
- Kategori: Time
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE OFMotionBlur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Shutter Control | `ADBE OFMotionBlur-0001` | liste (1..2) | 1 | 1 … 2 |  |
| 2 | Shutter Angle | `ADBE OFMotionBlur-0002` | sayı | 180 | 0 … 5000 | evet |
| 3 | Shutter Samples | `ADBE OFMotionBlur-0003` | sayı | 5 | 1 … 256 | evet |
| 4 | Vector Detail | `ADBE OFMotionBlur-0004` | sayı | 20 | 5 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
