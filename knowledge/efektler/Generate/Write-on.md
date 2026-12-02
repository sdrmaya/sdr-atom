# Write-on

- matchName: `ADBE Write-on`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Write-on")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Brush Position | `ADBE Write-on-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Color | `ADBE Write-on-0002` | renk | 1, 1, 1, 1 |  | evet |
| 3 | Brush Size | `ADBE Write-on-0003` | sayı | 2 | 0 … 200 | evet |
| 4 | Brush Hardness | `ADBE Write-on-0004` | sayı | 0.75 | 0 … 0.949997 | evet |
| 5 | Brush Opacity | `ADBE Write-on-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 6 | Stroke Length (secs) | `ADBE Write-on-0006` | sayı | 0 | 0 … 3000 | evet |
| 7 | Brush Spacing (secs) | `ADBE Write-on-0007` | sayı | 0.01 | 0.00100708 … 3000 | evet |
| 8 | Paint Time Properties | `ADBE Write-on-0008` | liste (1..3) | 3 | 1 … 3 | evet |
| 9 | Brush Time Properties | `ADBE Write-on-0009` | liste (1..4) | 1 | 1 … 4 | evet |
| 10 | Paint Style | `ADBE Write-on-0010` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
