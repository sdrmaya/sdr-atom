# Circle

- matchName: `ADBE Circle`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Circle")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Center | `ADBE Circle-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Radius | `ADBE Circle-0002` | sayı | 75 | -10000 … 10000 | evet |
| 3 | Edge | `ADBE Circle-0003` | liste (1..5) | 1 | 1 … 5 | evet |
| 4 | Contextual Slider | `ADBE Circle-0004` | sayı | 10 | 0 … 10000 | evet |
| 5 | Feather | `ADBE Circle-0005` | başlık/ayraç |  |  |  |
| 6 | Feather Outer Edge | `ADBE Circle-0006` | sayı | 0 | 0 … 10000 | evet |
| 7 | Feather Inner Edge | `ADBE Circle-0007` | sayı | 0 | 0 … 10000 | evet |
| 8 | Feather Inner Edge | `ADBE Circle-0008` | başlık/ayraç |  |  |  |
| 9 | Invert Circle | `ADBE Circle-0009` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 10 | Color | `ADBE Circle-0010` | renk | 1, 1, 1, 1 |  | evet |
| 11 | Opacity | `ADBE Circle-0011` | sayı | 100 | 0 … 100 | evet |
| 12 | Blending Mode | `ADBE Circle-0012` | liste (1..23) | 1 | 1 … 23 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
