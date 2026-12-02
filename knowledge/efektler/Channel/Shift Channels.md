# Shift Channels

- matchName: `ADBE Shift Channels`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Shift Channels")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Take Alpha From | `ADBE Shift Channels-0001` | liste (1..10) | 1 | 1 … 10 | evet |
| 2 | Take Red From | `ADBE Shift Channels-0002` | liste (1..10) | 2 | 1 … 10 | evet |
| 3 | Take Green From | `ADBE Shift Channels-0003` | liste (1..10) | 3 | 1 … 10 | evet |
| 4 | Take Blue From | `ADBE Shift Channels-0004` | liste (1..10) | 4 | 1 … 10 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
