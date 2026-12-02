# Echo

- matchName: `ADBE Echo`
- Kategori: Time
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Echo")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Echo Time (seconds) | `ADBE Echo-0001` | sayı | -0.0333 | -30000 … 30000 | evet |
| 2 | Number Of Echoes | `ADBE Echo-0002` | sayı | 1 | 0 … 30000 | evet |
| 3 | Starting Intensity | `ADBE Echo-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 4 | Decay | `ADBE Echo-0004` | sayı | 1 | 0 … 100 | evet |
| 5 | Echo Operator | `ADBE Echo-0005` | liste (1..7) | 1 | 1 … 7 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
