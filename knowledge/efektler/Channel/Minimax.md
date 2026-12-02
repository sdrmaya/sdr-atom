# Minimax

- matchName: `ADBE Minimax`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Minimax")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Operation | `ADBE Minimax-0001` | liste (1..4) | 2 | 1 … 4 | evet |
| 2 | Radius | `ADBE Minimax-0002` | sayı | 0 | 0 … 32000 | evet |
| 3 | Channel | `ADBE Minimax-0003` | liste (1..6) | 1 | 1 … 6 | evet |
| 4 | Direction | `ADBE Minimax-0004` | liste (1..3) | 1 | 1 … 3 | evet |
| 5 | Don't Shrink Edges | `ADBE Minimax-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
