# Colorama

- matchName: `APC Colorama`
- Kategori: Color Correction
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("APC Colorama")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Input Phase | `APC Colorama-0003` | başlık/ayraç |  |  |  |
| 2 | Get Phase From | `APC Colorama-0002` | liste (1..10) | 1 | 1 … 10 | evet |
| 3 | Add Phase | `APC Colorama-0004` | katman seçimi | 0 |  |  |
| 4 | Add Phase From | `APC Colorama-0006` | liste (1..10) | 1 | 1 … 10 | evet |
| 5 | Add Mode | `APC Colorama-0040` | liste (1..4) | 1 | 1 … 4 | evet |
| 6 | Phase Shift | `APC Colorama-0008` | sayı | 0 |  | evet |
| 8 | Output Cycle | `APC Colorama-0017` | başlık/ayraç |  |  |  |
| 9 | Use Preset Palette | `APC Colorama-0010` | liste (1..35) | 1 | 1 … 35 |  |
| 10 | Output Cycle | `APC Colorama-0012` | özel (eğri/gradyan vb.) |  |  | evet |
| 11 | Cycle Repetitions | `APC Colorama-0038` | sayı | 1 | 0 … 64 | evet |
| 12 | Interpolate Palette | `APC Colorama-0014` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 14 | Modify | `APC Colorama-0029` | başlık/ayraç |  |  |  |
| 15 | Modify | `APC Colorama-0016` | liste (1..14) | 1 | 1 … 14 | evet |
| 16 | Modify Alpha | `APC Colorama-0018` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 17 | Change Empty Pixels | `APC Colorama-0034` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 19 | Pixel Selection | `APC Colorama-0039` | başlık/ayraç |  |  |  |
| 20 | Matching Color | `APC Colorama-0020` | renk | 1, 0, 0, 1 |  | evet |
| 21 | Matching Tolerance | `APC Colorama-0022` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 22 | Matching Softness | `APC Colorama-0024` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 23 | Matching Mode | `APC Colorama-0026` | liste (1..4) | 1 | 1 … 4 | evet |
| 25 | Masking | `APC Colorama-0051` | başlık/ayraç |  |  |  |
| 26 | Mask Layer | `APC Colorama-0028` | katman seçimi | 0 |  |  |
| 27 | Masking Mode | `APC Colorama-0030` | liste (1..5) | 1 | 1 … 5 | evet |
| 29 | Composite Over Layer | `APC Colorama-0032` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 30 | Blend With Original | `APC Colorama-0036` | sayı | 0 | 0 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
