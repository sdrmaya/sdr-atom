# Gradient Ramp

- matchName: `ADBE Ramp`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Ramp")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Start of Ramp | `ADBE Ramp-0001` | nokta 2B | 160, 0 |  | evet |
| 2 | Start Color | `ADBE Ramp-0002` | renk | 0, 0, 0, 1 |  | evet |
| 3 | End of Ramp | `ADBE Ramp-0003` | nokta 2B | 160, 180 |  | evet |
| 4 | End Color | `ADBE Ramp-0004` | renk | 1, 1, 1, 1 |  | evet |
| 5 | Ramp Shape | `ADBE Ramp-0005` | liste (1..2) | 1 | 1 … 2 | evet |
| 6 | Ramp Scatter | `ADBE Ramp-0006` | sayı | 0 | 0 … 512 | evet |
| 7 | Blend With Original | `ADBE Ramp-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
