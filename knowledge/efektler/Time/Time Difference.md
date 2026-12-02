# Time Difference

- matchName: `ADBE Difference`
- Kategori: Time
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Difference")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Target | `ADBE Difference-0001` | katman seçimi | 1 |  |  |
| 2 | Time Offset (sec) | `ADBE Difference-0002` | sayı | 0 | -2000 … 2000 | evet |
| 3 | Contrast | `ADBE Difference-0003` | sayı | 50 | -10000 … 10000 | evet |
| 4 | Absolute Difference | `ADBE Difference-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Alpha Channel | `ADBE Difference-0005` | liste (1..11) | 1 | 1 … 11 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
