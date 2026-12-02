# Unmult

- matchName: `ADBE Unmult`
- Kategori: Keying
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Unmult")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Background Color | `ADBE Unmult-0030` | liste (1..2) | 1 | 1 … 2 | evet |
| 2 | Black Level | `ADBE Unmult-0031` | sayı | 0 | -10000 … 10000 | evet |
| 3 | Softness | `ADBE Unmult-0032` | sayı | 1 | 0 … 10000 | evet |
| 4 | Remove Color Matting | `ADBE Unmult-0033` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 5 | Clip HDR Results | `ADBE Unmult-0034` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
