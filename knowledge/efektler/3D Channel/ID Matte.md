# ID Matte

- matchName: `ADBE ID MATTE`
- Kategori: 3D Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE ID MATTE")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Aux. Channel | `ADBE ID MATTE-0001` | liste (1..2) | 2 | 1 … 2 |  |
| 2 | ID Selection | `ADBE ID MATTE-0002` | sayı | 0 | 0 … 32000 | evet |
| 3 | Feather | `ADBE ID MATTE-0003` | sayı | 0 | 0 … 32000 | evet |
| 4 | Invert | `ADBE ID MATTE-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Use Coverage | `ADBE ID MATTE-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
