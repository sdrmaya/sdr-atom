# CC Force Motion Blur

- matchName: `CC Force Motion Blur`
- Kategori: Time
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Force Motion Blur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Motion Blur Samples | `CC Force Motion Blur-0001` | sayı | 8 | 1 … 255 | evet |
| 2 | Override Shutter Settings | `CC Force Motion Blur-0002` | onay kutusu (0/1) | 1 | 0 … 1 |  |
| 3 | Shutter Angle | `CC Force Motion Blur-0003` | sayı | 180 | 0 … 3600 | evet |
| 4 | Shutter Phase | `CC Force Motion Blur-0005` | sayı | 0 | -360 … 360 | evet |
| 5 | Native Motion Blur | `CC Force Motion Blur-0004` | liste (1..2) | 2 | 1 … 2 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
