# Bezier Warp

- matchName: `ADBE BEZMESH`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE BEZMESH")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Top Left Vertex | `ADBE BEZMESH-0001` | nokta 2B | 0, 0 |  | evet |
| 2 | Top Left Tangent | `ADBE BEZMESH-0002` | nokta 2B | 106.656, 0 |  | evet |
| 3 | Top Right Tangent | `ADBE BEZMESH-0003` | nokta 2B | 213.312, 0 |  | evet |
| 4 | Right Top Vertex | `ADBE BEZMESH-0004` | nokta 2B | 320, 0 |  | evet |
| 5 | Right Top Tangent | `ADBE BEZMESH-0005` | nokta 2B | 320, 59.994 |  | evet |
| 6 | Right Bottom Tangent | `ADBE BEZMESH-0006` | nokta 2B | 320, 119.988 |  | evet |
| 7 | Bottom Right Vertex | `ADBE BEZMESH-0007` | nokta 2B | 320, 180 |  | evet |
| 8 | Bottom Right Tangent | `ADBE BEZMESH-0008` | nokta 2B | 213.312, 180 |  | evet |
| 9 | Bottom Left Tangent | `ADBE BEZMESH-0009` | nokta 2B | 106.656, 180 |  | evet |
| 10 | Left Bottom Vertex | `ADBE BEZMESH-0010` | nokta 2B | 0, 180 |  | evet |
| 11 | Left Bottom Tangent | `ADBE BEZMESH-0011` | nokta 2B | 0, 119.988 |  | evet |
| 12 | Left Top Tangent | `ADBE BEZMESH-0012` | nokta 2B | 0, 59.994 |  | evet |
| 13 | Quality | `ADBE BEZMESH-0014` | liste (1..10) | 8 | 1 … 10 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
