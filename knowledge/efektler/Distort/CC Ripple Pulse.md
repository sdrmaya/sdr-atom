# CC Ripple Pulse

- matchName: `CC Ripple Pulse`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Ripple Pulse")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Center | `CC Ripple Pulse-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Pulse Level (Animate) | `CC Ripple Pulse-0002` | sayı | 100 | -10000 … 10000 | evet |
| 3 | Time Span (sec) | `CC Ripple Pulse-0003` | sayı | 1 | 0 … 10 | evet |
| 4 | Amplitude | `CC Ripple Pulse-0004` | sayı | 100 | -10000 … 10000 | evet |
| 5 | Render Bump Map (RGBA) | `CC Ripple Pulse-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
