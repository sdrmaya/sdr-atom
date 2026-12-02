# Fog 3D

- matchName: `ADBE FOG_3D`
- Kategori: 3D Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE FOG_3D")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Fog Color | `ADBE FOG_3D-0001` | renk | 1, 1, 1, 0 |  | evet |
| 2 | Fog Start Depth | `ADBE FOG_3D-0002` | sayı | 0 | -10000000 … 10000000 | evet |
| 3 | Fog End Depth | `ADBE FOG_3D-0003` | sayı | 0 | -10000000 … 10000000 | evet |
| 4 | Fog Opacity | `ADBE FOG_3D-0004` | sayı | 100 | 0 … 100 | evet |
| 5 | Scattering Density | `ADBE FOG_3D-0005` | sayı | 50 | 0 … 100 | evet |
| 6 | Foggy Background | `ADBE FOG_3D-0006` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 7 | Gradient Layer | `ADBE FOG_3D-0007` | katman seçimi | 0 |  |  |
| 8 | Layer Contribution | `ADBE FOG_3D-0008` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
