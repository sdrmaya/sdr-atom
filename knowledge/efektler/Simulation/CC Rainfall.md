# CC Rainfall

- matchName: `CSRainfall`
- Kategori: Simulation
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CSRainfall")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Drops | `CSRainfall-0001` | sayı | 5000 | 0 … 2000000 | evet |
| 2 | Size | `CSRainfall-0002` | sayı | 3 | 0 … 15 | evet |
| 3 | Scene Depth | `CSRainfall-0003` | sayı | 5000 | 100 … 50000 |  |
| 4 | Speed | `CSRainfall-0004` | sayı | 4000 | 0.01 … 20000 | evet |
| 5 | Wind | `CSRainfall-0005` | sayı | 0 | -10000 … 10000 | evet |
| 6 | Variation % (Wind) | `CSRainfall-0006` | sayı | 0 | 0 … 100 |  |
| 7 | Spread | `CSRainfall-0007` | sayı | 6 | 0 … 90 |  |
| 8 | Color | `CSRainfall-0008` | renk | 1, 1, 1, 1 |  | evet |
| 9 | Opacity | `CSRainfall-0009` | sayı | 25 | 0 … 100 | evet |
| 10 | Background Reflection | `CSRainfall-0010` | başlık/ayraç |  |  |  |
| 11 | Influence % | `CSRainfall-0011` | sayı | 80 | 0 … 100 | evet |
| 12 | Spread Width | `CSRainfall-0012` | sayı | 150 | 0 … 1000 | evet |
| 13 | Spread Height | `CSRainfall-0013` | sayı | 15 | 0 … 1000 | evet |
| 15 | Transfer Mode | `CSRainfall-0015` | liste (1..2) | 2 | 1 … 2 | evet |
| 16 | Composite With Original | `CSRainfall-0016` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 17 | Extras | `CSRainfall-0017` | başlık/ayraç |  |  |  |
| 18 | Appearance | `CSRainfall-0018` | liste (1..2) | 2 | 1 … 2 | evet |
| 19 | Offset | `CSRainfall-0019` | nokta 2B | 160, 90 |  | evet |
| 20 | Ground Level % | `CSRainfall-0020` | sayı | 100 | 0 … 100 | evet |
| 21 | Embed Depth % | `CSRainfall-0021` | sayı | 100 | 0 … 100 | evet |
| 22 | Random Seed | `CSRainfall-0022` | sayı | 0 | 0 … 10000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
