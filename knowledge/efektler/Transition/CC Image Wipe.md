# CC Image Wipe

- matchName: `CC Image Wipe`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CC Image Wipe")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CC Image Wipe-0001` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 2 | Border Softness | `CC Image Wipe-0002` | onay kutusu (0/1) | 0.1 | 0 … 1 | evet |
| 3 | Auto Softness | `CC Image Wipe-0003` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 4 | Gradient | `CC Image Wipe-0008` | başlık/ayraç |  |  |  |
| 5 | Layer | `CC Image Wipe-0005` | katman seçimi | 1 |  |  |
| 6 | Property | `CC Image Wipe-0006` | liste (1..8) | 5 | 1 … 8 | evet |
| 7 | Blur | `CC Image Wipe-0004` | sayı | 0 | 0 … 100 | evet |
| 8 | Inverse Gradient | `CC Image Wipe-0007` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
