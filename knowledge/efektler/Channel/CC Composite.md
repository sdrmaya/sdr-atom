# CC Composite

- matchName: `CS Composite`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CS Composite")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Top Layer | `CS Composite-0004` | katman seçimi | 0 |  |  |
| 2 | Opacity | `CS Composite-0001` | sayı | 100 | 0 … 100 | evet |
| 3 | Transfer Mode | `CS Composite-0002` | liste (1..41) | 3 | 1 … 41 |  |
| 4 | RGB Only | `CS Composite-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
