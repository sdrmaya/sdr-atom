# Time Displacement

- matchName: `ADBE Time Displacement`
- Kategori: Time
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Time Displacement")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Time Displacement Layer | `ADBE Time Displacement-0001` | katman seçimi | 1 |  |  |
| 2 | Max Displacement Time [sec] | `ADBE Time Displacement-0002` | sayı | 1 | -3600 … 3600 | evet |
| 3 | Time Resolution [fps] | `ADBE Time Displacement-0003` | sayı | 60 | 0.00999451 … 3600 | evet |
| 4 | If Layer Sizes Differ | `ADBE Time Displacement-0004` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
