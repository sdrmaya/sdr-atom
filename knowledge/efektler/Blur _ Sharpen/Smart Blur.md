# Smart Blur

- matchName: `ADBE Smart Blur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Smart Blur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Radius | `ADBE Smart Blur-0001` | sayı | 3 | 0.1 … 100 | evet |
| 2 | Threshold | `ADBE Smart Blur-0002` | sayı | 25 | 0.1 … 100 | evet |
| 3 | Mode | `ADBE Smart Blur-0003` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
