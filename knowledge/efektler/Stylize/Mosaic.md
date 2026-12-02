# Mosaic

- matchName: `ADBE Mosaic`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Mosaic")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Horizontal Blocks | `ADBE Mosaic-0001` | sayı | 10 | 1 … 4000 | evet |
| 2 | Vertical Blocks | `ADBE Mosaic-0002` | sayı | 10 | 1 … 4000 | evet |
| 3 | Sharp Colors | `ADBE Mosaic-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
