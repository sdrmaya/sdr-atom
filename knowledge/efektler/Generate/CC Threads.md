# CC Threads

- matchName: `CS Threads`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CS Threads")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Width | `CS Threads-0001` | sayı | 50 | 3 … 10000 | evet |
| 2 | Height | `CS Threads-0002` | sayı | 50 | 3 … 10000 | evet |
| 3 | Overlaps | `CS Threads-0003` | sayı | 3 | 1 … 1000 |  |
| 4 | Direction | `CS Threads-0004` | sayı | 0 |  | evet |
| 5 | Center | `CS Threads-0005` | nokta 2B | 160, 90 |  | evet |
| 6 | Coverage | `CS Threads-0006` | sayı | 75 | 0 … 100 | evet |
| 7 | Shadowing | `CS Threads-0007` | sayı | 50 | 0 … 100 | evet |
| 8 | Texture | `CS Threads-0008` | sayı | 15 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
