# CC Split

- matchName: `CC Split`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Split")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Point A | `CC Split-0001` | nokta 2B | 80, 90 |  | evet |
| 2 | Point B | `CC Split-0002` | nokta 2B | 240, 90 |  | evet |
| 3 | Split | `CC Split-0003` | sayı | 0 | 0 … 250 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
