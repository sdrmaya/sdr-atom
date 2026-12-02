# Channel Blur

- matchName: `ADBE Channel Blur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Channel Blur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Red Blurriness | `ADBE Channel Blur-0001` | sayı | 0 | 0 … 32767 | evet |
| 2 | Green Blurriness | `ADBE Channel Blur-0002` | sayı | 0 | 0 … 32767 | evet |
| 3 | Blue Blurriness | `ADBE Channel Blur-0003` | sayı | 0 | 0 … 32767 | evet |
| 4 | Alpha Blurriness | `ADBE Channel Blur-0004` | sayı | 0 | 0 … 32767 | evet |
| 5 | Edge Behavior | `ADBE Channel Blur-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 6 | Blur Dimensions | `ADBE Channel Blur-0006` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
