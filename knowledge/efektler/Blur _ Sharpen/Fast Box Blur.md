# Fast Box Blur

- matchName: `ADBE Box Blur2`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Box Blur2")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Blur Radius | `ADBE Box Blur2-0001` | sayı | 0 | 0 … 30000 | evet |
| 2 | Iterations | `ADBE Box Blur2-0002` | liste (1..50) | 3 | 1 … 50 | evet |
| 3 | Blur Dimensions | `ADBE Box Blur2-0003` | liste (1..3) | 1 | 1 … 3 | evet |
| 4 | Repeat Edge Pixels | `ADBE Box Blur2-0004` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
