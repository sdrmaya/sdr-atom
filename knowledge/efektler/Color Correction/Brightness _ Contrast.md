# Brightness & Contrast

- matchName: `ADBE Brightness & Contrast 2`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Brightness & Contrast 2")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Brightness | `ADBE Brightness & Contrast 2-0001` | sayı | 0 | -150 … 150 | evet |
| 2 | Contrast | `ADBE Brightness & Contrast 2-0002` | sayı | 0 | -100 … 100 | evet |
| 3 | Use Legacy (supports HDR) | `ADBE Brightness & Contrast 2-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
