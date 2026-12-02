# CC Twister

- matchName: `CC Twister`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Twister")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CC Twister-0002` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 2 | Backside | `CC Twister-0001` | katman seçimi | 1 |  |  |
| 3 | Shading | `CC Twister-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 4 | Center | `CC Twister-0004` | nokta 2B | 160, 90 |  | evet |
| 5 | Axis | `CC Twister-0005` | sayı | -120 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
