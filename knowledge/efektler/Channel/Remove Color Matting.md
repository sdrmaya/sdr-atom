# Remove Color Matting

- matchName: `ADBE Remove Color Matting`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Remove Color Matting")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Background Color | `ADBE Remove Color Matting-0001` | renk | 0, 0, 0, 0 |  | evet |
| 2 | Clipping | `ADBE Remove Color Matting-0002` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
