# Solid Composite

- matchName: `ADBE Solid Composite`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Solid Composite")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Source Opacity | `ADBE Solid Composite-0001` | sayı | 100 | 0 … 100 | evet |
| 2 | Color | `ADBE Solid Composite-0002` | renk | 1, 1, 1, 1 |  | evet |
| 3 | Opacity | `ADBE Solid Composite-0003` | sayı | 100 | 0 … 100 | evet |
| 4 | Blending Mode | `ADBE Solid Composite-0004` | liste (1..21) | 1 | 1 … 21 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
