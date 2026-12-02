# Rolling Shutter Repair

- matchName: `ADBE Rolling Shutter`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Rolling Shutter")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Rolling Shutter Rate | `ADBE Rolling Shutter-0001` | sayı | 50 | 0 … 100 | evet |
| 2 | Scan Direction | `ADBE Rolling Shutter-0002` | liste (1..4) | 1 | 1 … 4 |  |
| 3 | Advanced | `ADBE Rolling Shutter-0003` | başlık/ayraç |  |  |  |
| 4 | Method | `ADBE Rolling Shutter-0004` | liste (1..2) | 1 | 1 … 2 |  |
| 5 | Detailed Analysis | `ADBE Rolling Shutter-0005` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 6 | Pixel Motion Detail | `ADBE Rolling Shutter-0006` | sayı | 20 | 5 … 100 | evet |
| 7 | Advanced | `ADBE Rolling Shutter-0007` | başlık/ayraç |  |  |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
