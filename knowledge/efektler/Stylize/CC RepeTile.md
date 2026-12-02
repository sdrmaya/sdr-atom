# CC RepeTile

- matchName: `CC RepeTile`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC RepeTile")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Expand Right | `CC RepeTile-0001` | sayı | 0 | 0 … 20000 | evet |
| 2 | Expand Left | `CC RepeTile-0002` | sayı | 0 | 0 … 20000 | evet |
| 3 | Expand Down | `CC RepeTile-0003` | sayı | 0 | 0 … 20000 | evet |
| 4 | Expand Up | `CC RepeTile-0004` | sayı | 0 | 0 … 20000 | evet |
| 5 | Tiling | `CC RepeTile-0005` | liste (1..17) | 1 | 1 … 17 |  |
| 6 | Blend Borders | `CC RepeTile-0006` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
