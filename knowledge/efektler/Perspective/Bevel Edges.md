# Bevel Edges

- matchName: `ADBE Bevel Edges`
- Kategori: Perspective
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Bevel Edges")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Edge Thickness | `ADBE Bevel Edges-0001` | sayı | 0.1 | 0 … 0.5 | evet |
| 2 | Light Angle | `ADBE Bevel Edges-0002` | sayı | -60 |  | evet |
| 3 | Light Color | `ADBE Bevel Edges-0003` | renk | 1, 1, 1, 1 |  | evet |
| 4 | Light Intensity | `ADBE Bevel Edges-0004` | onay kutusu (0/1) | 0.4 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
