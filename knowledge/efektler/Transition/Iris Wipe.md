# Iris Wipe

- matchName: `ADBE IRIS_WIPE`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE IRIS_WIPE")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Iris Center | `ADBE IRIS_WIPE-0001` | nokta 2B | 160, 90 |  | evet |
| 2 | Iris Points | `ADBE IRIS_WIPE-0002` | sayı | 6 | 6 … 32 | evet |
| 3 | Outer Radius | `ADBE IRIS_WIPE-0003` | sayı | 0 | 0 … 2000 | evet |
| 4 | Use Inner Radius | `ADBE IRIS_WIPE-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Inner Radius | `ADBE IRIS_WIPE-0005` | sayı | 0 | 0 … 2000 | evet |
| 6 | Rotation | `ADBE IRIS_WIPE-0006` | sayı | 0 |  | evet |
| 7 | Feather | `ADBE IRIS_WIPE-0007` | sayı | 0 | 0 … 1000 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
