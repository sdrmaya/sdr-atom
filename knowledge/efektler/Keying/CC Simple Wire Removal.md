# CC Simple Wire Removal

- matchName: `CC Simple Wire Removal`
- Kategori: Keying
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Simple Wire Removal")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Point A | `CC Simple Wire Removal-0001` | nokta 2B | 160, 135 |  | evet |
| 2 | Point B | `CC Simple Wire Removal-0002` | nokta 2B | 160, 45 |  | evet |
| 3 | Removal Style | `CC Simple Wire Removal-0003` | liste (1..4) | 3 | 1 … 4 |  |
| 4 | Thickness | `CC Simple Wire Removal-0004` | sayı | 2 | 0 … 100 | evet |
| 5 | Slope | `CC Simple Wire Removal-0005` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 6 | Mirror Blend | `CC Simple Wire Removal-0006` | onay kutusu (0/1) | 0.25 | 0 … 1 | evet |
| 7 | Frame Offset | `CC Simple Wire Removal-0007` | sayı | 5 | -120 … 120 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
