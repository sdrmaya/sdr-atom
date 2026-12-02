# 3D Channel Extract

- matchName: `ADBE AUX CHANNEL EXTRACT`
- Kategori: 3D Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE AUX CHANNEL EXTRACT")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | 3D Channel | `ADBE AUX CHANNEL EXTRACT-0001` | liste (1..8) | 1 | 1 … 8 |  |
| 2 | Black Point | `ADBE AUX CHANNEL EXTRACT-0002` | sayı | 5000 | -10000000 … 10000000 | evet |
| 3 | White Point | `ADBE AUX CHANNEL EXTRACT-0003` | sayı | 0 | -10000000 … 10000000 | evet |
| 4 | Anti-alias | `ADBE AUX CHANNEL EXTRACT-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Clamp Output | `ADBE AUX CHANNEL EXTRACT-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 6 | Invert Depth Map | `ADBE AUX CHANNEL EXTRACT-0006` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
