# CC Cross Blur

- matchName: `CS CrossBlur`
- Kategori: Blur & Sharpen
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CS CrossBlur")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Radius X | `CS CrossBlur-0001` | sayı | 0 | 0 … 10000 | evet |
| 2 | Radius Y | `CS CrossBlur-0002` | sayı | 0 | 0 … 10000 | evet |
| 3 | Transfer Mode | `CS CrossBlur-0003` | liste (1..6) | 1 | 1 … 6 | evet |
| 4 | Repeat Edge Pixels | `CS CrossBlur-0004` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
