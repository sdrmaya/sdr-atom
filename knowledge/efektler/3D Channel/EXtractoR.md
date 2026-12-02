# EXtractoR

- matchName: `EXtractoR`
- Kategori: 3D Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("EXtractoR")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Channel Info | `EXtractoR-0013` | özel (eğri/gradyan vb.) |  |  |  |
| 2 | Process | `EXtractoR-0011` | başlık/ayraç |  |  |  |
| 3 | Black Point | `EXtractoR-0005` | sayı | 0 | -3.40282e+38 … 3.40282e+38 | evet |
| 4 | White Point | `EXtractoR-0006` | sayı | 1 | -3.40282e+38 … 3.40282e+38 | evet |
| 5 | UnMult | `EXtractoR-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
