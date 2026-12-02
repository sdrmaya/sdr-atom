# CC Bend It

- matchName: `CC Bend It`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Bend It")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Bend | `CC Bend It-0001` | sayı | 0 | -250 … 250 | evet |
| 2 | Start | `CC Bend It-0002` | nokta 2B | 160, 135 |  | evet |
| 3 | End | `CC Bend It-0003` | nokta 2B | 160, 45 |  | evet |
| 4 | Render Prestart | `CC Bend It-0004` | liste (1..4) | 3 | 1 … 4 | evet |
| 5 | Distort | `CC Bend It-0005` | liste (1..2) | 1 | 1 … 2 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
