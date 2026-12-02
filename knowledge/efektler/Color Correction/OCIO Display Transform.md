# OCIO Display Transform

- matchName: `ADBE OCIO Display Transform`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE OCIO Display Transform")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Input Color Space | `ADBE OCIO Display Transform-0001` | liste (1..1) | 3 | 1 … 1 |  |
| 2 | Display Device | `ADBE OCIO Display Transform-0002` | liste (1..1) | 1 | 1 … 1 |  |
| 3 | View Transform | `ADBE OCIO Display Transform-0003` | liste (1..1) | 1 | 1 … 1 |  |
| 4 | Inverse transform | `ADBE OCIO Display Transform-0004` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 5 | Reset Control | `ADBE OCIO Display Transform-0005` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 6 | Information | `ADBE OCIO Display Transform-0006` | başlık/ayraç |  |  |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
