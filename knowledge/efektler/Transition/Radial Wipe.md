# Radial Wipe

- matchName: `ADBE Radial Wipe`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Radial Wipe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Transition Completion | `ADBE Radial Wipe-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Start Angle | `ADBE Radial Wipe-0002` | sayı | 0 |  | evet |
| 3 | Wipe Center | `ADBE Radial Wipe-0003` | nokta 2B | 160, 90 |  | evet |
| 4 | Wipe | `ADBE Radial Wipe-0004` | liste (1..3) | 1 | 1 … 3 | evet |
| 5 | Feather | `ADBE Radial Wipe-0005` | sayı | 0 | 0 … 32000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
