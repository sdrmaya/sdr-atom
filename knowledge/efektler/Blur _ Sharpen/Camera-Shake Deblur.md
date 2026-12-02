# Camera-Shake Deblur

- matchName: `ADBE CameraShakeDeblur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE CameraShakeDeblur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Blur Duration | `ADBE CameraShakeDeblur-0001` | liste (1..3) | 1 | 1 … 3 | evet |
| 2 | Deblur Method | `ADBE CameraShakeDeblur-0002` | liste (1..2) | 1 | 1 … 2 | evet |
| 3 | Strength | `ADBE CameraShakeDeblur-0003` | sayı | 100 | 0 … 200 | evet |
| 4 | Shake Sensitivity | `ADBE CameraShakeDeblur-0004` | sayı | 50 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
