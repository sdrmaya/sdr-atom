# Advanced Spill Suppressor

- matchName: `ADBE Spill2`
- Kategori: Keying
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Spill2")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Method | `ADBE Spill2-0001` | liste (1..2) | 1 | 1 … 2 | evet |
| 2 | Suppression | `ADBE Spill2-1001` | sayı | 100 | 0 … 100 | evet |
| 3 | Ultra Settings | `ADBE Spill2-0002` | başlık/ayraç |  |  |  |
| 4 | Key Color | `ADBE Spill2-0003` | renk | 0, 1, 0, 1 |  | evet |
| 5 | Tolerance | `ADBE Spill2-0004` | sayı | 50 | 0 … 100 | evet |
| 6 | Desaturate | `ADBE Spill2-0005` | sayı | 50 | 0 … 100 | evet |
| 7 | Spill Range | `ADBE Spill2-0006` | sayı | 50 | 0 … 100 | evet |
| 8 | Spill Color Correction | `ADBE Spill2-0007` | sayı | 50 | 0 … 100 | evet |
| 9 | Luma Correction | `ADBE Spill2-0008` | sayı | 0 | 0 … 100 | evet |
| 10 | Luma Correction | `ADBE Spill2-0009` | başlık/ayraç |  |  |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
