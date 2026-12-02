# Color Profile Converter

- matchName: `ADBE ProfileToProfile`
- Kategori: Utility
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE ProfileToProfile")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Input Profile | `ADBE ProfileToProfile-0001` | sayı | 1 | 1 … 162 |  |
| 2 | Linearize Input Profile | `ADBE ProfileToProfile-0002` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 3 | Output Profile | `ADBE ProfileToProfile-0003` | sayı | 1 | 1 … 156 |  |
| 4 | Linearize Output Profile | `ADBE ProfileToProfile-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Intent | `ADBE ProfileToProfile-0005` | liste (1..4) | 3 | 1 … 4 |  |
| 6 | Use Black Point Compensation | `ADBE ProfileToProfile-0006` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 7 | Scene-ref. Profile Compensation | `ADBE ProfileToProfile-0007` | liste (1..3) | 1 | 1 … 3 |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
