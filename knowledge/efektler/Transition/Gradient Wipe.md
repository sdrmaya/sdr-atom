# Gradient Wipe

- matchName: `ADBE Gradient Wipe`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Gradient Wipe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Transition Completion | `ADBE Gradient Wipe-0001` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 2 | Transition Softness | `ADBE Gradient Wipe-0002` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 3 | Gradient Layer | `ADBE Gradient Wipe-0003` | katman seçimi | 1 |  |  |
| 4 | Gradient Placement | `ADBE Gradient Wipe-0004` | liste (1..3) | 3 | 1 … 3 | evet |
| 5 | Invert Gradient | `ADBE Gradient Wipe-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
