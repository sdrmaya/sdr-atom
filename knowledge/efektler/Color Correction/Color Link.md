# Color Link

- matchName: `ADBE Color Link`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Color Link")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Source Layer | `ADBE Color Link-0001` | katman seçimi | 1 |  |  |
| 2 | Sample | `ADBE Color Link-0002` | liste (1..11) | 1 | 1 … 11 | evet |
| 3 | Clip (%) | `ADBE Color Link-0006` | sayı | 5 | 0 … 50 | evet |
| 4 | Stencil Original Alpha | `ADBE Color Link-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Opacity | `ADBE Color Link-0004` | sayı | 100 | 0 … 100 | evet |
| 6 | Blending Mode | `ADBE Color Link-0005` | liste (1..21) | 1 | 1 … 21 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
