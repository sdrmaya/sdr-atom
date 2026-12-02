# Auto Contrast

- matchName: `ADBE AutoContrast`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE AutoContrast")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Temporal Smoothing (seconds) | `ADBE AutoContrast-0001` | sayı | 0 | 0 … 10 | evet |
| 2 | Scene Detect | `ADBE AutoContrast-0002` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 3 | Black Clip | `ADBE AutoContrast-0003` | sayı | 0.1 | 0 … 10 | evet |
| 4 | White Clip | `ADBE AutoContrast-0004` | sayı | 0.1 | 0 … 10 | evet |
| 5 | Blend With Original | `ADBE AutoContrast-0005` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
