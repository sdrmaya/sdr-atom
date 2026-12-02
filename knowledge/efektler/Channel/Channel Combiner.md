# Channel Combiner

- matchName: `ADBE Channel Combiner`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Channel Combiner")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Source Options | `ADBE Channel Combiner-0001` | başlık/ayraç |  |  |  |
| 2 | Use 2nd Layer | `ADBE Channel Combiner-0002` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 3 | Source Layer | `ADBE Channel Combiner-0003` | katman seçimi | 1 |  |  |
| 4 | Source Layer | `ADBE Channel Combiner-0004` | başlık/ayraç |  |  |  |
| 5 | From | `ADBE Channel Combiner-0005` | liste (1..19) | 1 | 1 … 19 | evet |
| 6 | To | `ADBE Channel Combiner-0006` | liste (1..17) | 7 | 1 … 17 | evet |
| 7 | Invert | `ADBE Channel Combiner-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 8 | Solid Alpha | `ADBE Channel Combiner-0008` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
