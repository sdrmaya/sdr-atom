# CC Toner

- matchName: `CC Toner`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Toner")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Tones | `CC Toner-0005` | liste (1..5) | 2 | 1 … 5 | evet |
| 2 | Highlights | `CC Toner-0001` | renk | 1, 1, 1, 1 |  | evet |
| 3 | Brights | `CC Toner-0006` | renk | 0.752941, 0.666667, 0.470588, 1 |  | evet |
| 4 | Midtones | `CC Toner-0002` | renk | 0.501961, 0.392157, 0.27451, 1 |  | evet |
| 5 | Darktones | `CC Toner-0007` | renk | 0.25098, 0.196078, 0.0392157, 1 |  | evet |
| 6 | Shadows | `CC Toner-0003` | renk | 0, 0, 0, 1 |  | evet |
| 7 | Blend w. Original | `CC Toner-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
