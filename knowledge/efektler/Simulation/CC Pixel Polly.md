# CC Pixel Polly

- matchName: `CC Pixel Polly`
- Kategori: Simulation
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Pixel Polly")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Force | `CC Pixel Polly-0001` | sayı | 100 | -10000 … 10000 | evet |
| 2 | Gravity | `CC Pixel Polly-0002` | sayı | 1 | -128 … 128 | evet |
| 3 | Spinning | `CC Pixel Polly-0003` | sayı | 360 |  | evet |
| 4 | Force Center | `CC Pixel Polly-0004` | nokta 2B | 160, 90 |  | evet |
| 5 | Direction Randomness | `CC Pixel Polly-0005` | onay kutusu (0/1) | 0.1 | 0 … 1 | evet |
| 6 | Speed Randomness | `CC Pixel Polly-0006` | onay kutusu (0/1) | 0.15 | 0 … 1 | evet |
| 7 | Grid Spacing | `CC Pixel Polly-0007` | sayı | 25 | 1 … 250 | evet |
| 8 | Object | `CC Pixel Polly-0008` | liste (1..5) | 2 | 1 … 5 | evet |
| 9 | Start Time (sec) | `CC Pixel Polly-0010` | sayı | 0 | -10000 … 10000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
