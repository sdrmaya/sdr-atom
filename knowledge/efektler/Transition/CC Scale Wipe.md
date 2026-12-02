# CC Scale Wipe

- matchName: `CC Scale Wipe`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Scale Wipe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Stretch | `CC Scale Wipe-0001` | sayı | 0 | -100 … 100 | evet |
| 2 | Center | `CC Scale Wipe-0002` | nokta 2B | 160, 90 |  | evet |
| 3 | Direction | `CC Scale Wipe-0003` | sayı | 50 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
