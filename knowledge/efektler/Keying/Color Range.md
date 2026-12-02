# Color Range

- matchName: `ADBE Color Range`
- Kategori: Keying
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Color Range")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Preview | `ADBE Color Range-0001` | başlık/ayraç |  |  |  |
| 2 | Fuzziness | `ADBE Color Range-0002` | sayı | 20 | 0 … 200 | evet |
| 3 | Color Space | `ADBE Color Range-0003` | liste (1..3) | 1 | 1 … 3 | evet |
| 4 | Min (L, Y, R) | `ADBE Color Range-0004` | sayı | 127 | 0 … 255 | evet |
| 5 | Max (L, Y, R) | `ADBE Color Range-0005` | sayı | 127 | 0 … 255 | evet |
| 6 | Min (a, U, G) | `ADBE Color Range-0006` | sayı | 127 | 0 … 255 | evet |
| 7 | Max (a, U, G) | `ADBE Color Range-0007` | sayı | 127 | 0 … 255 | evet |
| 8 | Min (b, V, B) | `ADBE Color Range-0008` | sayı | 127 | 0 … 255 | evet |
| 9 | Max (b, V, B) | `ADBE Color Range-0009` | sayı | 127 | 0 … 255 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
