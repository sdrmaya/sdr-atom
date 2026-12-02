# Change Color

- matchName: `ADBE Change Color`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Change Color")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | View | `ADBE Change Color-0001` | liste (1..2) | 1 | 1 … 2 | evet |
| 2 | Hue Transform | `ADBE Change Color-0002` | sayı | 0 | -1800 … 1800 | evet |
| 3 | Lightness Transform | `ADBE Change Color-0003` | sayı | 0 | -100 … 100 | evet |
| 4 | Saturation Transform | `ADBE Change Color-0004` | sayı | 0 | -100 … 100 | evet |
| 5 | Color To Change | `ADBE Change Color-0005` | renk | 0, 0, 1, 1 |  | evet |
| 6 | Matching Tolerance | `ADBE Change Color-0006` | sayı | 15 | 0 … 100 | evet |
| 7 | Matching Softness | `ADBE Change Color-0007` | sayı | 0 | 0 … 100 | evet |
| 8 | Match Colors | `ADBE Change Color-0008` | liste (1..3) | 1 | 1 … 3 | evet |
| 9 | Invert Color Correction Mask | `ADBE Change Color-0009` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
