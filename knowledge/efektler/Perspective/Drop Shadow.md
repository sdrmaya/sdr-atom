# Drop Shadow

- matchName: `ADBE Drop Shadow`
- Kategori: Perspective
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Shadow Color | `ADBE Drop Shadow-0001` | renk | 0, 0, 0, 1 |  | evet |
| 2 | Opacity | `ADBE Drop Shadow-0002` | sayı | 127.5 | 0 … 255 | evet |
| 3 | Direction | `ADBE Drop Shadow-0003` | sayı | 135 |  | evet |
| 4 | Distance | `ADBE Drop Shadow-0004` | sayı | 5 | 0 … 4000 | evet |
| 5 | Softness | `ADBE Drop Shadow-0005` | sayı | 0 | 0 … 30000 | evet |
| 6 | Shadow Only | `ADBE Drop Shadow-0006` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
