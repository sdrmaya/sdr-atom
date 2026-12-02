# Ripple

- matchName: `ADBE Ripple`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Ripple")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Radius | `ADBE Ripple-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Center of Ripple | `ADBE Ripple-0002` | nokta 2B | 160, 90 |  | evet |
| 3 | Type of Conversion | `ADBE Ripple-0003` | liste (1..2) | 1 | 1 … 2 | evet |
| 4 | Wave Speed | `ADBE Ripple-0004` | sayı | 1 | -15 … 15 | evet |
| 5 | Wave Width | `ADBE Ripple-0005` | sayı | 20 | 2 … 100 | evet |
| 6 | Wave Height | `ADBE Ripple-0006` | sayı | 20 | 0 … 400 | evet |
| 7 | Ripple Phase | `ADBE Ripple-0007` | sayı | 0 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
