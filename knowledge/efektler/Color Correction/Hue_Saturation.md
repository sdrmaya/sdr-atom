# Hue/Saturation

- matchName: `ADBE HUE SATURATION`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE HUE SATURATION")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Channel Control | `ADBE HUE SATURATION-0002` | liste (1..7) | 1 | 1 … 7 |  |
| 2 | Channel Range | `ADBE HUE SATURATION-0003` | özel (eğri/gradyan vb.) |  |  | evet |
| 3 | Master Hue | `ADBE HUE SATURATION-0004` | sayı | 0 |  |  |
| 4 | Master Saturation | `ADBE HUE SATURATION-0005` | sayı | 0 | -100 … 100 |  |
| 5 | Master Lightness | `ADBE HUE SATURATION-0006` | sayı | 0 | -100 … 100 |  |
| 6 | Colorize | `ADBE HUE SATURATION-0007` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 7 | Colorize Hue | `ADBE HUE SATURATION-0008` | sayı | 0 |  | evet |
| 8 | Colorize Saturation | `ADBE HUE SATURATION-0009` | sayı | 25 | 0 … 100 | evet |
| 9 | Colorize Lightness | `ADBE HUE SATURATION-0010` | sayı | 0 | -100 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
