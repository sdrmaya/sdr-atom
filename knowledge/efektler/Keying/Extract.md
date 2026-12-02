# Extract

- matchName: `ADBE Extract`
- Kategori: Keying
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Extract")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Histogram | `ADBE Extract-0001` | başlık/ayraç |  |  |  |
| 2 | Channel | `ADBE Extract-0002` | liste (1..5) | 1 | 1 … 5 | evet |
| 3 | Black Point | `ADBE Extract-0003` | sayı | 0 | 0 … 255 | evet |
| 4 | White Point | `ADBE Extract-0004` | sayı | 255 | 0 … 255 | evet |
| 5 | Black Softness | `ADBE Extract-0005` | sayı | 0 | 0 … 255 | evet |
| 6 | White Softness | `ADBE Extract-0006` | sayı | 0 | 0 … 255 | evet |
| 7 | Invert | `ADBE Extract-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
