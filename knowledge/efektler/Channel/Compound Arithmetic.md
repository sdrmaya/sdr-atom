# Compound Arithmetic

- matchName: `ADBE Compound Arithmetic`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Compound Arithmetic")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Second Source Layer | `ADBE Compound Arithmetic-0001` | katman seçimi | 1 |  |  |
| 2 | Operator | `ADBE Compound Arithmetic-0002` | liste (1..15) | 1 | 1 … 15 | evet |
| 3 | Operate on Channels | `ADBE Compound Arithmetic-0003` | liste (1..3) | 1 | 1 … 3 | evet |
| 4 | Overflow Behavior | `ADBE Compound Arithmetic-0004` | liste (1..3) | 1 | 1 … 3 | evet |
| 5 | Stretch Second Source to Fit | `ADBE Compound Arithmetic-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 6 | Blend With Original | `ADBE Compound Arithmetic-0006` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
