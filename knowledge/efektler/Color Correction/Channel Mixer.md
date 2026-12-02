# Channel Mixer

- matchName: `ADBE CHANNEL MIXER`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE CHANNEL MIXER")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Red-Red | `ADBE CHANNEL MIXER-0001` | sayı | 100 | -200 … 200 | evet |
| 2 | Red-Green | `ADBE CHANNEL MIXER-0002` | sayı | 0 | -200 … 200 | evet |
| 3 | Red-Blue | `ADBE CHANNEL MIXER-0003` | sayı | 0 | -200 … 200 | evet |
| 4 | Red-Const | `ADBE CHANNEL MIXER-0004` | sayı | 0 | -200 … 200 | evet |
| 5 | Green-Red | `ADBE CHANNEL MIXER-0005` | sayı | 0 | -200 … 200 | evet |
| 6 | Green-Green | `ADBE CHANNEL MIXER-0006` | sayı | 100 | -200 … 200 | evet |
| 7 | Green-Blue | `ADBE CHANNEL MIXER-0007` | sayı | 0 | -200 … 200 | evet |
| 8 | Green-Const | `ADBE CHANNEL MIXER-0008` | sayı | 0 | -200 … 200 | evet |
| 9 | Blue-Red | `ADBE CHANNEL MIXER-0009` | sayı | 0 | -200 … 200 | evet |
| 10 | Blue-Green | `ADBE CHANNEL MIXER-0010` | sayı | 0 | -200 … 200 | evet |
| 11 | Blue-Blue | `ADBE CHANNEL MIXER-0011` | sayı | 100 | -200 … 200 | evet |
| 12 | Blue-Const | `ADBE CHANNEL MIXER-0012` | sayı | 0 | -200 … 200 | evet |
| 13 | Monochrome | `ADBE CHANNEL MIXER-0013` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
