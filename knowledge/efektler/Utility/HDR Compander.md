# HDR Compander

- matchName: `ADBE Compander`
- Kategori: Utility
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Compander")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Mode: | `ADBE Compander-0001` | liste (1..2) | 1 | 1 … 2 | evet |
| 2 | Gain | `ADBE Compander-0002` | sayı | 1 | 0.01 … 100 | evet |
| 3 | Gamma | `ADBE Compander-0003` | sayı | 1 | 0.1 … 10 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
