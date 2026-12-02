# Twirl (Legacy)

- matchName: `ADBE Twirl`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Twirl")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Angle | `ADBE Twirl-0001` | sayı | 0 |  | evet |
| 2 | Twirl Radius | `ADBE Twirl-0002` | sayı | 30 | 0 … 100 | evet |
| 3 | Twirl Center | `ADBE Twirl-0003` | nokta 2B | 160, 90 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
