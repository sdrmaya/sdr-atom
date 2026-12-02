# CC Bender

- matchName: `CC Bender`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Bender")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Amount | `CC Bender-0001` | sayı | 0 | -250 … 250 | evet |
| 2 | Style | `CC Bender-0002` | liste (1..4) | 1 | 1 … 4 | evet |
| 3 | Adjust To Distance | `CC Bender-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 4 | Top | `CC Bender-0004` | nokta 2B | 160, 45 |  | evet |
| 5 | Base | `CC Bender-0005` | nokta 2B | 160, 135 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
