# CC Slant

- matchName: `CC Slant`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Slant")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Slant | `CC Slant-0001` | sayı | 0 | -1000 … 1000 | evet |
| 2 | Stretching | `CC Slant-0002` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 3 | Height | `CC Slant-0003` | sayı | 100 | -1000 … 1000 | evet |
| 4 | Floor | `CC Slant-0004` | nokta 2B | 160, 180 |  | evet |
| 5 | Set Color | `CC Slant-0005` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 6 | Color | `CC Slant-0006` | renk | 0, 0, 0, 1 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
