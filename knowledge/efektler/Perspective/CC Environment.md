# CC Environment

- matchName: `CC Environment`
- Kategori: Perspective
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Environment")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Environment | `CC Environment-0001` | katman seçimi | 1 |  |  |
| 2 | Mapping | `CC Environment-0004` | liste (1..3) | 1 | 1 … 3 |  |
| 3 | Horizontal Pan | `CC Environment-0002` | sayı | 0 | -10000 … 10000 | evet |
| 4 | Filter Environment | `CC Environment-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Lens Distortion | `CC Environment-0005` | sayı | 0 | -200 … 500 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
