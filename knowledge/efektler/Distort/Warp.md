# Warp

- matchName: `ADBE WRPMESH`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE WRPMESH")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Warp Style | `ADBE WRPMESH-0001` | liste (1..15) | 1 | 1 … 15 | evet |
| 2 | Warp Axis | `ADBE WRPMESH-0002` | liste (1..2) | 1 | 1 … 2 | evet |
| 3 | Bend | `ADBE WRPMESH-0003` | sayı | 50 | -100 … 100 | evet |
| 4 | Horizontal Distortion | `ADBE WRPMESH-0004` | sayı | 0 | -100 … 100 | evet |
| 5 | Vertical Distortion | `ADBE WRPMESH-0005` | sayı | 0 | -100 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
