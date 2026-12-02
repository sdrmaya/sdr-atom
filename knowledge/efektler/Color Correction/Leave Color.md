# Leave Color

- matchName: `ADBE Leave Color`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Leave Color")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Amount to Decolor | `ADBE Leave Color-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Color To Leave | `ADBE Leave Color-0002` | renk | 1, 0, 0, 0 |  | evet |
| 3 | Tolerance | `ADBE Leave Color-0003` | sayı | 15 | 0 … 100 | evet |
| 4 | Edge Softness | `ADBE Leave Color-0004` | sayı | 0 | 0 … 100 | evet |
| 5 | Match colors | `ADBE Leave Color-0005` | liste (1..2) | 1 | 1 … 2 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
