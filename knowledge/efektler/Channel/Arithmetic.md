# Arithmetic

- matchName: `ADBE Arithmetic`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Arithmetic")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Operator | `ADBE Arithmetic-0001` | liste (1..13) | 3 | 1 … 13 | evet |
| 2 | Red Value | `ADBE Arithmetic-0002` | sayı | 0 | 0 … 255 | evet |
| 3 | Green Value | `ADBE Arithmetic-0003` | sayı | 0 | 0 … 255 | evet |
| 4 | Blue Value | `ADBE Arithmetic-0004` | sayı | 0 | 0 … 255 | evet |
| 5 | Clipping | `ADBE Arithmetic-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
