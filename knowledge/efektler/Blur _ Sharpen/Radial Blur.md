# Radial Blur

- matchName: `ADBE Radial Blur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Radial Blur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 2 | Amount | `ADBE Radial Blur-0001` | sayı | 10 | 0 … 1000 | evet |
| 3 | Center | `ADBE Radial Blur-0002` | nokta 2B | 160, 90 |  | evet |
| 4 | Type | `ADBE Radial Blur-0003` | liste (1..2) | 1 | 1 … 2 | evet |
| 5 | Antialiasing (Best Quality) | `ADBE Radial Blur-0004` | liste (1..2) | 1 | 1 … 2 | evet |
| 6 | Random Seed | `ADBE Radial Blur-0006` | sayı | 0 | 0 … 10000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
