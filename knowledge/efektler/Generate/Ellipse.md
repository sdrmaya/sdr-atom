# Ellipse

- matchName: `ADBE ELLIPSE`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE ELLIPSE")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Center | `ADBE ELLIPSE-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Width | `ADBE ELLIPSE-0002` | sayı | 50 | 0 … 2000 | evet |
| 3 | Height | `ADBE ELLIPSE-0003` | sayı | 50 | 0 … 2000 | evet |
| 4 | Thickness | `ADBE ELLIPSE-0004` | sayı | 8 | 0 … 1000 | evet |
| 5 | Softness | `ADBE ELLIPSE-0005` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 6 | Inside Color | `ADBE ELLIPSE-0006` | renk | 1, 0.745098, 0.980392, 0.72549 |  | evet |
| 7 | Outside Color | `ADBE ELLIPSE-0007` | renk | 1, 0.0980392, 0.0980392, 0.588235 |  | evet |
| 8 | Composite On Original | `ADBE ELLIPSE-0008` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
