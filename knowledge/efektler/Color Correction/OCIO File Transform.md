# OCIO File Transform

- matchName: `ADBE OCIO FILE Transform`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE OCIO FILE Transform")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | File | `ADBE OCIO FILE Transform-0001` | başlık/ayraç |  |  |  |
| 2 | Inverse transform | `ADBE OCIO FILE Transform-0002` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 3 |  | `ADBE OCIO FILE Transform-0003` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 4 | Information | `ADBE OCIO FILE Transform-0004` | başlık/ayraç |  |  |  |
| 5 |  | `ADBE OCIO FILE Transform-0005` | özel (eğri/gradyan vb.) |  |  |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
