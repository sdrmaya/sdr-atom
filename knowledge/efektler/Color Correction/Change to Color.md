# Change to Color

- matchName: `ADBE Change To Color`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Change To Color")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | From | `ADBE Change To Color-0001` | renk | 1, 1, 1, 1 |  | evet |
| 2 | To | `ADBE Change To Color-0002` | renk | 1, 1, 1, 1 |  | evet |
| 3 | Change | `ADBE Change To Color-0003` | liste (1..4) | 1 | 1 … 4 | evet |
| 4 | Change By | `ADBE Change To Color-0004` | liste (1..2) | 1 | 1 … 2 | evet |
| 5 | Tolerance | `ADBE Change To Color-0010` | başlık/ayraç |  |  |  |
| 6 | Hue | `ADBE Change To Color-0005` | sayı | 0.1 | 0 … 2 | evet |
| 7 | Lightness | `ADBE Change To Color-0006` | sayı | 1 | 0 … 2 | evet |
| 8 | Saturation | `ADBE Change To Color-0007` | sayı | 1 | 0 … 2 | evet |
| 9 | Saturation | `ADBE Change To Color-0011` | başlık/ayraç |  |  |  |
| 10 | Softness | `ADBE Change To Color-0008` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 11 | View Correction Matte | `ADBE Change To Color-0009` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
