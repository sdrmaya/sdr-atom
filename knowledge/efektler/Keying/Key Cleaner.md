# Key Cleaner

- matchName: `ADBE KeyCleaner`
- Kategori: Keying
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE KeyCleaner")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Additional Edge Radius | `ADBE KeyCleaner-0006` | sayı | 10 | 0 … 250 | evet |
| 2 | Reduce Chatter | `ADBE KeyCleaner-0002` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 3 | Alpha Contrast | `ADBE KeyCleaner-0016` | sayı | 0 | 0 … 100 | evet |
| 4 | Strength | `ADBE KeyCleaner-0001` | sayı | 100 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
