# CC Snowfall

- matchName: `CSSnowfall`
- Kategori: Simulation
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CSSnowfall")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Flakes | `CSSnowfall-0001` | sayı | 10000 | 0 … 2000000 | evet |
| 2 | Size | `CSSnowfall-0002` | sayı | 3 | 0 … 15 | evet |
| 3 | Variation % (Size) | `CSSnowfall-0003` | sayı | 25 | 0 … 100 |  |
| 4 | Scene Depth | `CSSnowfall-0004` | sayı | 5000 | 100 … 50000 |  |
| 5 | Speed | `CSSnowfall-0005` | sayı | 250 | 0.01 … 2000 | evet |
| 6 | Variation % (Speed) | `CSSnowfall-0006` | sayı | 50 | 0 … 100 |  |
| 7 | Wind | `CSSnowfall-0007` | sayı | 0 | -10000 … 10000 | evet |
| 8 | Variation % (Wind) | `CSSnowfall-0008` | sayı | 0 | 0 … 100 |  |
| 9 | Spread | `CSSnowfall-0009` | sayı | 15 | 0 … 90 |  |
| 10 | Wiggle | `CSSnowfall-0010` | başlık/ayraç |  |  |  |
| 11 | Amount | `CSSnowfall-0011` | sayı | 20 | 0 … 1000 | evet |
| 12 | Variation % (Amount) | `CSSnowfall-0012` | sayı | 0 | 0 … 100 |  |
| 13 | Frequency | `CSSnowfall-0013` | sayı | 1 | 0 … 10 |  |
| 14 | Variation % (Frequency) | `CSSnowfall-0014` | sayı | 75 | 0 … 100 |  |
| 15 | Stochastic Wiggle | `CSSnowfall-0015` | onay kutusu (0/1) | 1 | 0 … 1 |  |
| 16 | Flake Flatness % | `CSSnowfall-0016` | sayı | 50 | 0 … 100 | evet |
| 18 | Color | `CSSnowfall-0018` | renk | 1, 1, 1, 1 |  | evet |
| 19 | Opacity | `CSSnowfall-0019` | sayı | 50 | 0 … 100 | evet |
| 20 | Background Illumination | `CSSnowfall-0020` | başlık/ayraç |  |  |  |
| 21 | Influence % | `CSSnowfall-0021` | sayı | 80 | 0 … 100 | evet |
| 22 | Spread Width | `CSSnowfall-0022` | sayı | 150 | 0 … 1000 | evet |
| 23 | Spread Height | `CSSnowfall-0023` | sayı | 50 | 0 … 1000 | evet |
| 25 | Transfer Mode | `CSSnowfall-0025` | liste (1..2) | 2 | 1 … 2 | evet |
| 26 | Composite With Original | `CSSnowfall-0026` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 27 | Extras | `CSSnowfall-0027` | başlık/ayraç |  |  |  |
| 28 | Offset | `CSSnowfall-0028` | nokta 2B | 160, 90 |  | evet |
| 29 | Ground Level % | `CSSnowfall-0029` | sayı | 100 | 0 … 100 | evet |
| 30 | Embed Depth % | `CSSnowfall-0030` | sayı | 100 | 0 … 100 | evet |
| 31 | Random Seed | `CSSnowfall-0031` | sayı | 0 | 0 … 10000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
