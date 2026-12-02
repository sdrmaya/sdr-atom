# Lens Flare

- matchName: `ADBE Lens Flare`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Lens Flare")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Flare Center | `ADBE Lens Flare-0001` | nokta 2B | 128, 72 |  | evet |
| 2 | Flare Brightness | `ADBE Lens Flare-0002` | sayı | 100 | 0 … 300 | evet |
| 3 | Lens Type | `ADBE Lens Flare-0004` | liste (1..3) | 1 | 1 … 3 | evet |
| 4 | Blend With Original | `ADBE Lens Flare-0003` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
