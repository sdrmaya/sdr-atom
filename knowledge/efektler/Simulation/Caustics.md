# Caustics

- matchName: `APC Caustics`
- Kategori: Simulation
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("APC Caustics")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Bottom | `APC Caustics-0003` | başlık/ayraç |  |  |  |
| 2 | Bottom | `APC Caustics-0002` | katman seçimi | 1 |  |  |
| 3 | Scaling | `APC Caustics-0004` | sayı | 1 | -10 … 10 | evet |
| 4 | Repeat Mode | `APC Caustics-0006` | liste (1..3) | 3 | 1 … 3 | evet |
| 5 | If Layer Size Differs | `APC Caustics-0008` | liste (1..2) | 1 | 1 … 2 | evet |
| 6 | Blur | `APC Caustics-0084` | sayı | 0 | 0 … 10 | evet |
| 8 | Water | `APC Caustics-0017` | başlık/ayraç |  |  |  |
| 9 | Water Surface | `APC Caustics-0010` | katman seçimi | 0 |  |  |
| 10 | Wave Height | `APC Caustics-0012` | onay kutusu (0/1) | 0.2 | 0 … 1 | evet |
| 11 | Smoothing | `APC Caustics-0028` | liste (1..50) | 5 | 1 … 50 | evet |
| 12 | Water Depth | `APC Caustics-0014` | onay kutusu (0/1) | 0.1 | 0 … 1 | evet |
| 13 | Refractive Index | `APC Caustics-0016` | sayı | 1.2 | 1 … 2 | evet |
| 14 | Surface Color | `APC Caustics-0020` | renk | 0, 0.498039, 1, 1 |  | evet |
| 15 | Surface Opacity | `APC Caustics-0022` | onay kutusu (0/1) | 0.3 | 0 … 1 | evet |
| 16 | Caustics Strength | `APC Caustics-0082` | sayı | 0 | 0 … 5 | evet |
| 18 | Sky | `APC Caustics-0037` | başlık/ayraç |  |  |  |
| 19 | Sky | `APC Caustics-0070` | katman seçimi | 0 |  |  |
| 20 | Scaling | `APC Caustics-0072` | sayı | 1 | -10 … 10 | evet |
| 21 | Repeat Mode | `APC Caustics-0074` | liste (1..3) | 3 | 1 … 3 | evet |
| 22 | If Layer Size Differs | `APC Caustics-0076` | liste (1..2) | 1 | 1 … 2 | evet |
| 23 | Intensity | `APC Caustics-0080` | sayı | 0.3 | 0 … 2 | evet |
| 24 | Convergence | `APC Caustics-0078` | sayı | 0.2 | 0 … 10 | evet |
| 26 | Lighting | `APC Caustics-0090` | başlık/ayraç |  |  |  |
| 27 | Light Type | `APC Caustics-0038` | liste (1..3) | 2 | 1 … 3 | evet |
| 28 | Light Intensity | `APC Caustics-0030` | sayı | 1 | 0 … 50 | evet |
| 29 | Light Color | `APC Caustics-0032` | renk | 1, 1, 1, 1 |  | evet |
| 30 | Light Position | `APC Caustics-0034` | nokta 2B | 160, 90 |  | evet |
| 31 | Light Height | `APC Caustics-0036` | sayı | 1 | 0.000991821 … 100 | evet |
| 32 | Ambient Light | `APC Caustics-0040` | sayı | 0.25 | 0 … 2 | evet |
| 34 | Material | `APC Caustics-0092` | başlık/ayraç |  |  |  |
| 35 | Diffuse Reflection | `APC Caustics-0042` | sayı | 0.75 | 0 … 2 | evet |
| 36 | Specular Reflection | `APC Caustics-0044` | sayı | 0.1 | 0 … 2 | evet |
| 37 | Highlight Sharpness | `APC Caustics-0046` | sayı | 10 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
