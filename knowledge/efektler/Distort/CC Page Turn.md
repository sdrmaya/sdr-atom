# CC Page Turn

- matchName: `CC Page Turn`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Page Turn")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Controls | `CC Page Turn-0008` | liste (1..6) | 6 | 1 … 6 | evet |
| 2 | Fold Position | `CC Page Turn-0001` | nokta 2B | 240, 90 |  | evet |
| 3 | Fold Direction | `CC Page Turn-0002` | sayı | -60 |  | evet |
| 4 | Fold Radius | `CC Page Turn-0003` | sayı | 50 | 4 … 1000 | evet |
| 5 | Light Direction | `CC Page Turn-0004` | sayı | -60 |  | evet |
| 6 | Render | `CC Page Turn-0007` | liste (1..3) | 1 | 1 … 3 | evet |
| 7 | Back Page | `CC Page Turn-0005` | katman seçimi | 1 |  |  |
| 8 | Back Opacity | `CC Page Turn-0009` | sayı | 85 | 0 … 100 | evet |
| 9 | Paper Color | `CC Page Turn-0006` | renk | 0.768627, 0.768627, 0.705882, 1 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
