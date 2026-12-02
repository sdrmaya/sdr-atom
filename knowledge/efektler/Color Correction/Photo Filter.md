# Photo Filter

- matchName: `ADBE PhotoFilterPS`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE PhotoFilterPS")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Filter | `ADBE PhotoFilterPS-0001` | liste (1..22) | 1 | 1 … 22 | evet |
| 2 | Color | `ADBE PhotoFilterPS-0002` | renk | 0.92549, 0.541176, 0, 0 |  | evet |
| 3 | Density | `ADBE PhotoFilterPS-0003` | sayı | 25 | 0 … 100 | evet |
| 4 | Preserve Luminosity | `ADBE PhotoFilterPS-0004` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
