# CC Flo Motion

- matchName: `CC Flo Motion`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Flo Motion")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Finer Controls | `CC Flo Motion-0001` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 2 | Knot 1 | `CC Flo Motion-0002` | nokta 2B | 80, 45 |  | evet |
| 3 | Amount 1 | `CC Flo Motion-0003` | sayı | 0 | -1600 … 1600 | evet |
| 4 | Knot 2 | `CC Flo Motion-0004` | nokta 2B | 240, 135 |  | evet |
| 5 | Amount 2 | `CC Flo Motion-0005` | sayı | 0 | -1600 … 1600 | evet |
| 6 | Tile Edges | `CC Flo Motion-0006` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 7 | Antialiasing | `CC Flo Motion-0007` | liste (1..3) | 2 | 1 … 3 | evet |
| 8 | Falloff | `CC Flo Motion-0008` | sayı | 1 | 0 … 10 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
