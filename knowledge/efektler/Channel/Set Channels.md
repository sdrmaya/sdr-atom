# Set Channels

- matchName: `ADBE Set Channels`
- Kategori: Channel
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Set Channels")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Source Layer 1 | `ADBE Set Channels-0001` | katman seçimi | 0 |  |  |
| 2 | Set Red To Source 1’s | `ADBE Set Channels-0002` | liste (1..10) | 1 | 1 … 10 | evet |
| 3 | Source Layer 2 | `ADBE Set Channels-0003` | katman seçimi | 0 |  |  |
| 4 | Set Green To Source 2’s | `ADBE Set Channels-0004` | liste (1..10) | 2 | 1 … 10 | evet |
| 5 | Source Layer 3 | `ADBE Set Channels-0005` | katman seçimi | 0 |  |  |
| 6 | Set Blue To Source 3’s | `ADBE Set Channels-0006` | liste (1..10) | 3 | 1 … 10 | evet |
| 7 | Source Layer 4 | `ADBE Set Channels-0007` | katman seçimi | 0 |  |  |
| 8 | Set Alpha To Source 4’s | `ADBE Set Channels-0008` | liste (1..10) | 4 | 1 … 10 | evet |
| 9 | If Layer Sizes Differ | `ADBE Set Channels-0009` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
