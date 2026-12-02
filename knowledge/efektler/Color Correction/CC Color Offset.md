# CC Color Offset

- matchName: `CC Color Offset`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Color Offset")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Red Phase | `CC Color Offset-0001` | sayı | 0 |  | evet |
| 2 | Green Phase | `CC Color Offset-0002` | sayı | 0 |  | evet |
| 3 | Blue Phase | `CC Color Offset-0003` | sayı | 0 |  | evet |
| 4 | Overflow | `CC Color Offset-0004` | liste (1..3) | 2 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
