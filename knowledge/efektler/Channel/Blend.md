# Blend

- matchName: `ADBE Blend`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Blend")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Blend With Layer | `ADBE Blend-0001` | katman seçimi | 0 |  |  |
| 2 | Mode | `ADBE Blend-0002` | liste (1..5) | 1 | 1 … 5 | evet |
| 3 | Blend With Original | `ADBE Blend-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 4 | If Layer Sizes Differ | `ADBE Blend-0004` | liste (1..2) | 1 | 1 … 2 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
