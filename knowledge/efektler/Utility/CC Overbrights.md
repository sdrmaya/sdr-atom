# CC Overbrights

- matchName: `CC Overbrights`
- Kategori: Utility
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Overbrights")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Channel | `CC Overbrights-0001` | liste (1..7) | 5 | 1 … 7 | evet |
| 2 | Clip Color | `CC Overbrights-0002` | renk | 1, 0, 0, 1 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
