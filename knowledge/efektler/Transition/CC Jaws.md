# CC Jaws

- matchName: `CC Jaws`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Jaws")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CC Jaws-0001` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 2 | Center | `CC Jaws-0002` | nokta 2B | 160, 90 |  | evet |
| 3 | Direction | `CC Jaws-0003` | sayı | 0 |  | evet |
| 4 | Height | `CC Jaws-0004` | onay kutusu (0/1) | 0.1 | 0 … 1 | evet |
| 5 | Width | `CC Jaws-0005` | sayı | 10 | 2 … 25 | evet |
| 6 | Shape | `CC Jaws-0006` | liste (1..4) | 1 | 1 … 4 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
