# CC Line Sweep

- matchName: `CS LineSweep`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CS LineSweep")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Completion | `CS LineSweep-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Direction | `CS LineSweep-0002` | sayı | 180 |  |  |
| 3 | Thickness | `CS LineSweep-0003` | sayı | 50 | 1 … 1000 |  |
| 4 | Slant | `CS LineSweep-0004` | sayı | 50 | 0 … 99 | evet |
| 5 | Flip Direction | `CS LineSweep-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
