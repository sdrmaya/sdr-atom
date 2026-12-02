# Fill

- matchName: `ADBE Fill`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Fill")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Fill Mask | `ADBE Fill-0001` | maske seçimi | 0 |  |  |
| 2 | All Masks | `ADBE Fill-0007` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 3 | Color | `ADBE Fill-0002` | renk | 1, 0, 0, 1 |  | evet |
| 4 | Invert | `ADBE Fill-0006` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Horizontal Feather | `ADBE Fill-0003` | sayı | 0 | 0 … 999 | evet |
| 6 | Vertical Feather | `ADBE Fill-0004` | sayı | 0 | 0 … 999 | evet |
| 7 | Opacity | `ADBE Fill-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
