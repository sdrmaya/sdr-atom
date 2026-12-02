# Bulge

- matchName: `ADBE Bulge`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Bulge")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Horizontal Radius | `ADBE Bulge-0001` | sayı | 50 | 0 … 8000 | evet |
| 2 | Vertical Radius | `ADBE Bulge-0002` | sayı | 50 | 0 … 8000 | evet |
| 3 | Bulge Center | `ADBE Bulge-0003` | nokta 2B | 160, 90 |  | evet |
| 4 | Bulge Height | `ADBE Bulge-0004` | sayı | 1 | -4 … 4 | evet |
| 5 | Taper Radius | `ADBE Bulge-0005` | sayı | 0 | 0 … 8000 | evet |
| 6 | Antialiasing (Best Qual Only) | `ADBE Bulge-0006` | liste (1..2) | 1 | 1 … 2 | evet |
| 7 | Pinning | `ADBE Bulge-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
