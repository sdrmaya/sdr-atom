# Compound Blur

- matchName: `ADBE Compound Blur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Compound Blur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Blur Layer | `ADBE Compound Blur-0001` | katman seçimi | 1 |  |  |
| 2 | Maximum Blur | `ADBE Compound Blur-0002` | sayı | 20 | 0 … 4000 | evet |
| 3 | If Layer Sizes Differ | `ADBE Compound Blur-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 4 | Invert Blur | `ADBE Compound Blur-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
