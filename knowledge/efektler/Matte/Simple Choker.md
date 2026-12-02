# Simple Choker

- matchName: `ADBE Simple Choker`
- Kategori: Matte
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Simple Choker")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | View | `ADBE Simple Choker-0001` | liste (1..2) | 1 | 1 … 2 | evet |
| 2 | Choke Matte | `ADBE Simple Choker-0002` | sayı | 0 | -100 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
