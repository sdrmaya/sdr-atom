# Set Matte

- matchName: `ADBE Set Matte3`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Set Matte3")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Take Matte From Layer | `ADBE Set Matte3-0001` | katman seçimi | 1 |  |  |
| 2 | Use For Matte | `ADBE Set Matte3-0002` | liste (1..10) | 4 | 1 … 10 | evet |
| 3 | Invert Matte | `ADBE Set Matte3-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 4 | If Layer Sizes Differ | `ADBE Set Matte3-0004` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 5 | Composite Matte with Original | `ADBE Set Matte3-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 6 | Premultiply Matte Layer | `ADBE Set Matte3-0006` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
