# Mesh Warp

- matchName: `ADBE MESH WARP`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE MESH WARP")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Rows | `ADBE MESH WARP-0001` | liste (1..31) | 7 | 1 … 31 |  |
| 2 | Columns | `ADBE MESH WARP-0002` | liste (1..31) | 7 | 1 … 31 |  |
| 3 | Quality | `ADBE MESH WARP-0005` | liste (1..10) | 8 | 1 … 10 | evet |
| 4 | Distortion Mesh | `ADBE MESH WARP-0004` | özel (eğri/gradyan vb.) |  |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
