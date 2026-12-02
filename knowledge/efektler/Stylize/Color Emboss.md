# Color Emboss

- matchName: `ADBE Color Emboss`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Color Emboss")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Direction | `ADBE Color Emboss-0001` | sayı | 45 |  | evet |
| 2 | Relief | `ADBE Color Emboss-0002` | sayı | 1 | 0 … 1000 | evet |
| 3 | Contrast | `ADBE Color Emboss-0003` | sayı | 100 | 0 … 32767 | evet |
| 4 | Blend With Original | `ADBE Color Emboss-0004` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
