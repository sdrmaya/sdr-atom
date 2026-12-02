# Linear Wipe

- matchName: `ADBE Linear Wipe`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Linear Wipe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Transition Completion | `ADBE Linear Wipe-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Wipe Angle | `ADBE Linear Wipe-0002` | sayı | 90 |  | evet |
| 3 | Feather | `ADBE Linear Wipe-0003` | sayı | 0 | 0 … 32000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
