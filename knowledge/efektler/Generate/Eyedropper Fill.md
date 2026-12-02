# Eyedropper Fill

- matchName: `ADBE Eyedropper Fill`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Eyedropper Fill")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Sample Point | `ADBE Eyedropper Fill-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Sample Radius | `ADBE Eyedropper Fill-0002` | sayı | 10 | 0.5 … 200 | evet |
| 3 | Average Pixel Colors | `ADBE Eyedropper Fill-0003` | liste (1..4) | 1 | 1 … 4 | evet |
| 4 | Maintain Original Alpha | `ADBE Eyedropper Fill-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Blend With Original | `ADBE Eyedropper Fill-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
