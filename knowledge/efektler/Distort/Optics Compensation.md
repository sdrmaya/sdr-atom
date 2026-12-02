# Optics Compensation

- matchName: `ADBE Optics Compensation`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Optics Compensation")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Field Of View (FOV) | `ADBE Optics Compensation-0001` | sayı | 0 | 0 … 180 | evet |
| 2 | Reverse Lens Distortion | `ADBE Optics Compensation-0002` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 3 | FOV Orientation | `ADBE Optics Compensation-0003` | liste (1..3) | 1 | 1 … 3 | evet |
| 4 | View Center | `ADBE Optics Compensation-0004` | nokta 2B | 160, 90 |  | evet |
| 5 | Optimal Pixels (Invalidates Reversal) | `ADBE Optics Compensation-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 6 | Resize | `ADBE Optics Compensation-0006` | liste (1..4) | 1 | 1 … 4 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
