# Gaussian Blur

- matchName: `ADBE Gaussian Blur 2`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Blurriness | `ADBE Gaussian Blur 2-0001` | sayı | 25 | 0 … 30000 | evet |
| 2 | Blur Dimensions | `ADBE Gaussian Blur 2-0002` | liste (1..3) | 1 | 1 … 3 | evet |
| 3 | Repeat Edge Pixels | `ADBE Gaussian Blur 2-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
