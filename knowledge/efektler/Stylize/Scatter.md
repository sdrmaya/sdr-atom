# Scatter

- matchName: `ADBE Scatter`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Scatter")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Scatter Amount | `ADBE Scatter-0001` | sayı | 0 | 0 … 1000 | evet |
| 2 | Grain | `ADBE Scatter-0002` | liste (1..3) | 1 | 1 … 3 | evet |
| 3 | Scatter Randomness | `ADBE Scatter-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
