# CC Light Wipe

- matchName: `CC Light Wipe`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Light Wipe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CC Light Wipe-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Center | `CC Light Wipe-0002` | nokta 2B | 160, 90 |  | evet |
| 3 | Intensity | `CC Light Wipe-0003` | sayı | 100 | 0 … 400 | evet |
| 4 | Shape | `CC Light Wipe-0004` | liste (1..3) | 2 | 1 … 3 |  |
| 5 | Direction | `CC Light Wipe-0005` | sayı | 0 |  | evet |
| 6 | Color from Source | `CC Light Wipe-0006` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 7 | Color | `CC Light Wipe-0007` | renk | 1, 1, 1, 1 |  | evet |
| 8 | Reverse Transition | `CC Light Wipe-0008` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
