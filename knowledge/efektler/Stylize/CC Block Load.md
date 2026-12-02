# CC Block Load

- matchName: `CS BlockLoad`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CS BlockLoad")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CS BlockLoad-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Scans | `CS BlockLoad-0002` | liste (1..16) | 4 | 1 … 16 | evet |
| 3 | Start Cleared | `CS BlockLoad-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 4 | Bilinear | `CS BlockLoad-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
