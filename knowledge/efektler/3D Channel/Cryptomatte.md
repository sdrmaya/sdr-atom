# Cryptomatte

- matchName: `Cryptomatte`
- Kategori: 3D Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("Cryptomatte")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Settings | `Cryptomatte-0001` | özel (eğri/gradyan vb.) |  |  |  |
| 2 | Output | `Cryptomatte-0002` | liste (1..4) | 1 | 1 … 4 | evet |
| 3 | Selection Mode | `Cryptomatte-0003` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
