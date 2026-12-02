# CC Griddler

- matchName: `CC Griddler`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Griddler")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Horizontal Scale | `CC Griddler-0001` | sayı | 100 | -2000 … 2000 | evet |
| 2 | Vertical Scale | `CC Griddler-0002` | sayı | 100 | -2000 … 2000 | evet |
| 3 | Tile Size | `CC Griddler-0003` | sayı | 10 | 1 … 200 | evet |
| 4 | Rotation | `CC Griddler-0004` | sayı | 0 |  | evet |
| 5 | Cut Tiles | `CC Griddler-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
