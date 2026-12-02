# CC WarpoMatic

- matchName: `CC WarpoMatic`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC WarpoMatic")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CC WarpoMatic-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Layer to Reveal | `CC WarpoMatic-0002` | katman seçimi | 1 |  |  |
| 3 | Reactor | `CC WarpoMatic-0003` | liste (1..4) | 1 | 1 … 4 | evet |
| 4 | Smoothness | `CC WarpoMatic-0004` | sayı | 50 | 5 … 250 | evet |
| 5 | Warp Amount | `CC WarpoMatic-0005` | sayı | 25 | -1000 … 1000 | evet |
| 6 | Warp Direction | `CC WarpoMatic-0006` | liste (1..3) | 1 | 1 … 3 | evet |
| 7 | Blend Span | `CC WarpoMatic-0007` | sayı | 75 | 1 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
