# CC Wide Time

- matchName: `CC Wide Time`
- Kategori: Time
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Wide Time")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Forward Steps | `CC Wide Time-0001` | sayı | 1 | 0 … 126 | evet |
| 2 | Backward Steps | `CC Wide Time-0002` | sayı | 1 | 0 … 126 | evet |
| 3 | Native Motion Blur | `CC Wide Time-0003` | liste (1..2) | 2 | 1 … 2 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
