# OCIO CDL Transform

- matchName: `ADBE OCIO CDL Transform`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE OCIO CDL Transform")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | File | `ADBE OCIO CDL Transform-0001` | başlık/ayraç |  |  |  |
| 2 | CCCID | `ADBE OCIO CDL Transform-0002` | liste (1..1) | 1 | 1 … 1 |  |
| 3 | Inverse transform | `ADBE OCIO CDL Transform-0003` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 4 |  | `ADBE OCIO CDL Transform-0004` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 5 | Information | `ADBE OCIO CDL Transform-0005` | başlık/ayraç |  |  |  |
| 6 |  | `ADBE OCIO CDL Transform-0006` | özel (eğri/gradyan vb.) |  |  |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
