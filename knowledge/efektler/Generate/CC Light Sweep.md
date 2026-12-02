# CC Light Sweep

- matchName: `CC Light Sweep`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Light Sweep")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Center | `CC Light Sweep-0001` | nokta 2B | 160, 45 |  | evet |
| 2 | Direction | `CC Light Sweep-0002` | sayı | -30 |  | evet |
| 3 | Shape | `CC Light Sweep-0003` | liste (1..3) | 3 | 1 … 3 | evet |
| 4 | Width | `CC Light Sweep-0004` | sayı | 50 | 0 … 4000 | evet |
| 5 | Sweep Intensity | `CC Light Sweep-0005` | sayı | 25 | 0 … 500 | evet |
| 6 | Edge Intensity | `CC Light Sweep-0006` | sayı | 50 | 0 … 500 | evet |
| 7 | Edge Thickness | `CC Light Sweep-0007` | sayı | 4 | 0 … 20 | evet |
| 8 | Light Color | `CC Light Sweep-0008` | renk | 1, 0.980392, 0.941176, 1 |  | evet |
| 9 | Light Reception | `CC Light Sweep-0009` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
