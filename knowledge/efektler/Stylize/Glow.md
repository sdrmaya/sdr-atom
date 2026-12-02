# Glow

- matchName: `ADBE Glo2`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Glo2")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Glow Based On | `ADBE Glo2-0001` | liste (1..2) | 2 | 1 … 2 | evet |
| 2 | Glow Threshold | `ADBE Glo2-0002` | sayı | 153 | 0 … 255 | evet |
| 3 | Glow Radius | `ADBE Glo2-0003` | sayı | 10 | 0 … 1000 | evet |
| 4 | Glow Intensity | `ADBE Glo2-0004` | sayı | 1 | 0 … 255 | evet |
| 5 | Composite Original | `ADBE Glo2-0005` | liste (1..3) | 2 | 1 … 3 | evet |
| 6 | Glow Operation | `ADBE Glo2-0006` | liste (1..25) | 3 | 1 … 25 | evet |
| 7 | Glow Colors | `ADBE Glo2-0007` | liste (1..3) | 1 | 1 … 3 | evet |
| 8 | Color Looping | `ADBE Glo2-0008` | liste (1..4) | 3 | 1 … 4 | evet |
| 9 | Color Loops | `ADBE Glo2-0009` | sayı | 1 | 1 … 127 | evet |
| 10 | Color Phase | `ADBE Glo2-0010` | sayı | 0 |  | evet |
| 11 | A & B Midpoint | `ADBE Glo2-0011` | sayı | 0.5 | 0.00999451 … 0.990005 | evet |
| 12 | Color A | `ADBE Glo2-0012` | renk | 1, 1, 1, 1 |  | evet |
| 13 | Color B | `ADBE Glo2-0013` | renk | 0, 0, 0, 1 |  | evet |
| 14 | Glow Dimensions | `ADBE Glo2-0014` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
