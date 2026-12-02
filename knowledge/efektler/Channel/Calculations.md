# Calculations

- matchName: `ADBE Calculations`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Calculations")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Input | `ADBE Calculations-0001` | başlık/ayraç |  |  |  |
| 2 | Input Channel | `ADBE Calculations-0002` | liste (1..6) | 1 | 1 … 6 | evet |
| 3 | Invert Input | `ADBE Calculations-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Second Source | `ADBE Calculations-0005` | başlık/ayraç |  |  |  |
| 6 | Second Layer | `ADBE Calculations-0006` | katman seçimi | 1 |  |  |
| 7 | Second Layer Channel | `ADBE Calculations-0007` | liste (1..6) | 1 | 1 … 6 | evet |
| 8 | Second Layer Opacity | `ADBE Calculations-0008` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 9 | Invert Second Layer | `ADBE Calculations-0009` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 10 | Stretch Second Layer to Fit | `ADBE Calculations-0010` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 12 | Blending Mode | `ADBE Calculations-0012` | liste (1..37) | 1 | 1 … 37 | evet |
| 13 | Preserve Transparency | `ADBE Calculations-0013` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
