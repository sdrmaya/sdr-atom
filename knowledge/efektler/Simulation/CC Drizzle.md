# CC Drizzle

- matchName: `CC Drizzle`
- Kategori: Simulation
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Drizzle")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Drip Rate | `CC Drizzle-0001` | sayı | 1 | 0 … 100 | evet |
| 2 | Longevity (sec) | `CC Drizzle-0002` | sayı | 1 | 0 … 100 | evet |
| 3 | Rippling | `CC Drizzle-0003` | sayı | 360 |  | evet |
| 4 | Displacement | `CC Drizzle-0004` | sayı | 20 | -1024 … 1024 | evet |
| 5 | Ripple Height | `CC Drizzle-0005` | sayı | 100 | 0 … 200 | evet |
| 6 | Spreading | `CC Drizzle-0006` | sayı | 100 | 0 … 5000 | evet |
| 7 | Light | `CC Drizzle-0007` | başlık/ayraç |  |  |  |
| 8 | Using | `CC Drizzle-0022` | liste (1..2) | 1 | 1 … 2 |  |
| 9 | Light Intensity | `CC Drizzle-0008` | sayı | 100 | 0 … 1000 | evet |
| 10 | Light Color | `CC Drizzle-0009` | renk | 1, 1, 1, 1 |  | evet |
| 11 | Light Type | `CC Drizzle-0010` | liste (1..2) | 1 | 1 … 2 |  |
| 12 | Light Height | `CC Drizzle-0011` | sayı | 65 | -100 … 100 | evet |
| 13 | Light Position | `CC Drizzle-0012` | nokta 2B | 80, 45 |  | evet |
| 14 | Light Direction | `CC Drizzle-0013` | sayı | -45 |  | evet |
| 16 | Shading | `CC Drizzle-0015` | başlık/ayraç |  |  |  |
| 17 | Ambient | `CC Drizzle-0016` | sayı | 100 | 0 … 200 | evet |
| 18 | Diffuse | `CC Drizzle-0017` | sayı | 0 | 0 … 100 | evet |
| 19 | Specular | `CC Drizzle-0018` | sayı | 100 | 0 … 100 | evet |
| 20 | Roughness | `CC Drizzle-0019` | sayı | 0.015 | 0.000991821 … 0.5 | evet |
| 21 | Metal | `CC Drizzle-0020` | sayı | 100 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
