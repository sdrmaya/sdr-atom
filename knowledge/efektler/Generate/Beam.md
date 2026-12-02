# Beam

- matchName: `ADBE Laser`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Laser")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Starting Point | `ADBE Laser-0001` | nokta 2B | 32, 90 |  | evet |
| 2 | Ending Point | `ADBE Laser-0002` | nokta 2B | 288, 90 |  | evet |
| 3 | Length | `ADBE Laser-0003` | onay kutusu (0/1) | 0.25 | 0 … 1 | evet |
| 4 | Time | `ADBE Laser-0004` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 5 | Starting Thickness | `ADBE Laser-0005` | sayı | 8 | 0 … 4000 | evet |
| 6 | Ending Thickness | `ADBE Laser-0006` | sayı | 8 | 0 … 4000 | evet |
| 7 | Softness | `ADBE Laser-0007` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 8 | Inside Color | `ADBE Laser-0008` | renk | 1, 0.745098, 0.980392, 0.72549 |  | evet |
| 9 | Outside Color | `ADBE Laser-0009` | renk | 1, 0.0980392, 0.0980392, 0.588235 |  | evet |
| 10 | 3D Perspective | `ADBE Laser-0010` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 11 | Composite On Original | `ADBE Laser-0011` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
