# Motion Tile

- matchName: `ADBE Tile`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Tile")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Tile Center | `ADBE Tile-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Tile Width | `ADBE Tile-0002` | sayı | 100 | 0 … 100 | evet |
| 3 | Tile Height | `ADBE Tile-0003` | sayı | 100 | 0 … 100 | evet |
| 4 | Output Width | `ADBE Tile-0004` | sayı | 100 | 0 … 30000 | evet |
| 5 | Output Height | `ADBE Tile-0005` | sayı | 100 | 0 … 30000 | evet |
| 6 | Mirror Edges | `ADBE Tile-0006` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 7 | Phase | `ADBE Tile-0007` | sayı | 0 |  | evet |
| 8 | Horizontal Phase Shift | `ADBE Tile-0008` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
