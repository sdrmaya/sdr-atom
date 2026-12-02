# CC Light Rays

- matchName: `CC Light Rays`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Light Rays")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Intensity | `CC Light Rays-0001` | sayı | 100 | 0 … 10000 | evet |
| 2 | Center | `CC Light Rays-0002` | nokta 2B | 80, 45 |  | evet |
| 3 | Radius | `CC Light Rays-0003` | sayı | 40 | 0 … 10000 | evet |
| 4 | Warp Softness | `CC Light Rays-0004` | sayı | 50 | 0 … 400 | evet |
| 5 | Shape | `CC Light Rays-0005` | liste (1..2) | 1 | 1 … 2 |  |
| 6 | Direction | `CC Light Rays-0006` | sayı | 0 |  | evet |
| 7 | Color from Source | `CC Light Rays-0007` | onay kutusu (0/1) | 1 | 0 … 1 |  |
| 8 | Allow Brightening | `CC Light Rays-0010` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 9 | Color | `CC Light Rays-0008` | renk | 1, 1, 1, 1 |  | evet |
| 10 | Transfer Mode | `CC Light Rays-0009` | liste (1..4) | 2 | 1 … 4 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
