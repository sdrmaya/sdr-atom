# Wave Warp

- matchName: `ADBE Wave Warp`
- Kategori: Distort
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Wave Warp")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Wave Type | `ADBE Wave Warp-0001` | liste (1..9) | 1 | 1 … 9 | evet |
| 2 | Wave Height | `ADBE Wave Warp-0002` | sayı | 10 | -32000 … 32000 | evet |
| 3 | Wave Width | `ADBE Wave Warp-0003` | sayı | 40 | 1 … 32000 | evet |
| 4 | Direction | `ADBE Wave Warp-0004` | sayı | 90 |  | evet |
| 5 | Wave Speed | `ADBE Wave Warp-0005` | sayı | 1 | -100 … 100 | evet |
| 6 | Pinning | `ADBE Wave Warp-0006` | liste (1..11) | 1 | 1 … 11 | evet |
| 7 | Phase | `ADBE Wave Warp-0007` | sayı | 0 |  | evet |
| 8 | Antialiasing (Best Quality) | `ADBE Wave Warp-0008` | liste (1..3) | 1 | 1 … 3 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
