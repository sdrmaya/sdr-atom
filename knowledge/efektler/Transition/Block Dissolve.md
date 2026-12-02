# Block Dissolve

- matchName: `ADBE Block Dissolve`
- Kategori: Transition
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Block Dissolve")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Transition Completion | `ADBE Block Dissolve-0001` | sayı | 0 | 0 … 100 | evet |
| 2 | Block Width | `ADBE Block Dissolve-0002` | sayı | 1 | 1 … 32000 | evet |
| 3 | Block Height | `ADBE Block Dissolve-0003` | sayı | 1 | 1 … 32000 | evet |
| 4 | Feather | `ADBE Block Dissolve-0004` | sayı | 0 | 0 … 32000 | evet |
| 5 | Soft Edges (Best Quality) | `ADBE Block Dissolve-0005` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
