# CC Grid Wipe

- matchName: `CC Grid Wipe`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Grid Wipe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CC Grid Wipe-0001` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 2 | Center | `CC Grid Wipe-0002` | nokta 2B | 160, 90 |  | evet |
| 3 | Rotation | `CC Grid Wipe-0003` | sayı | 45 |  | evet |
| 4 | Border | `CC Grid Wipe-0004` | sayı | 75 | 30 … 200 | evet |
| 5 | Tiles | `CC Grid Wipe-0005` | liste (1..25) | 10 | 1 … 25 | evet |
| 6 | Shape | `CC Grid Wipe-0006` | liste (1..3) | 2 | 1 … 3 | evet |
| 7 | Reverse Transition | `CC Grid Wipe-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
