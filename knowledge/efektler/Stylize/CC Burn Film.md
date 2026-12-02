# CC Burn Film

- matchName: `CC Burn Film`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Burn Film")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Burn | `CC Burn Film-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Center | `CC Burn Film-0002` | nokta 2B | 160, 90 |  | evet |
| 3 | Random Seed | `CC Burn Film-0003` | sayı | 0 | 0 … 5000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
