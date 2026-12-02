# Broadcast Colors

- matchName: `ADBE Broadcast Colors`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Broadcast Colors")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Broadcast Locale | `ADBE Broadcast Colors-0001` | liste (1..2) | 1 | 1 … 2 | evet |
| 2 | How to Make Color Safe | `ADBE Broadcast Colors-0002` | liste (1..5) | 1 | 1 … 5 | evet |
| 3 | Maximum Signal Amplitude (IRE) | `ADBE Broadcast Colors-0003` | sayı | 110 | 90 … 120 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
