# Tritone

- matchName: `ADBE Tritone`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Tritone")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Highlights | `ADBE Tritone-0001` | renk | 1, 1, 1, 0 |  | evet |
| 2 | Midtones | `ADBE Tritone-0002` | renk | 0.498039, 0.392157, 0.27451, 0 |  | evet |
| 3 | Shadows | `ADBE Tritone-0003` | renk | 0, 0, 0, 0 |  | evet |
| 4 | Blend With Original | `ADBE Tritone-0004` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
