# Noise

- matchName: `ADBE Noise2`
- Kategori: Noise & Grain
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Noise2")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Amount of Noise | `ADBE Noise2-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Noise Type | `ADBE Noise2-0002` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 3 | Clipping | `ADBE Noise2-0003` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
