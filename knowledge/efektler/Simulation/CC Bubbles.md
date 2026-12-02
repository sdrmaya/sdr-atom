# CC Bubbles

- matchName: `CC Bubbles`
- Kategori: Simulation
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Bubbles")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Bubble Amount | `CC Bubbles-0001` | sayı | 150 | 0 … 5000 | evet |
| 2 | Bubble Speed | `CC Bubbles-0002` | sayı | 1 | -30 … 30 | evet |
| 3 | Wobble Amplitude | `CC Bubbles-0003` | sayı | 10 | 0 … 600 | evet |
| 4 | Wobble Frequency | `CC Bubbles-0004` | sayı | 1 | 0 … 50 | evet |
| 5 | Bubble Size | `CC Bubbles-0005` | liste (1..50) | 4 | 1 … 50 | evet |
| 6 | Reflection Type | `CC Bubbles-0006` | liste (1..2) | 1 | 1 … 2 | evet |
| 7 | Shading Type | `CC Bubbles-0007` | liste (1..5) | 4 | 1 … 5 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
