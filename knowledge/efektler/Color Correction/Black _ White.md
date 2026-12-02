# Black & White

- matchName: `ADBE Black&White`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Black&White")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Reds | `ADBE Black&White-0001` | sayı | 40 | -200 … 300 | evet |
| 2 | Yellows | `ADBE Black&White-0002` | sayı | 60 | -200 … 300 | evet |
| 3 | Greens | `ADBE Black&White-0003` | sayı | 40 | -200 … 300 | evet |
| 4 | Cyans | `ADBE Black&White-0004` | sayı | 60 | -200 … 300 | evet |
| 5 | Blues | `ADBE Black&White-0005` | sayı | 20 | -200 … 300 | evet |
| 6 | Magentas | `ADBE Black&White-0006` | sayı | 80 | -200 … 300 | evet |
| 7 | Tint: | `ADBE Black&White-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 8 | Tint Color | `ADBE Black&White-0008` | renk | 0.882353, 0.827451, 0.701961, 1 |  | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
