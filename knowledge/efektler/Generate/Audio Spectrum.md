# Audio Spectrum

- matchName: `ADBE AudSpect`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE AudSpect")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Audio Layer | `ADBE AudSpect-0001` | katman seçimi | 1 |  |  |
| 2 | Start Point | `ADBE AudSpect-0002` | nokta 2B | 32, 90 |  | evet |
| 3 | End Point | `ADBE AudSpect-0003` | nokta 2B | 288, 90 |  | evet |
| 4 | Path | `ADBE AudSpect-0004` | maske seçimi | 0 |  |  |
| 5 | Use Polar Path | `ADBE AudSpect-0005` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 6 | Start Frequency | `ADBE AudSpect-0006` | sayı | 20 | 1 … 22050 | evet |
| 7 | End Frequency | `ADBE AudSpect-0007` | sayı | 2000 | 1 … 22050 | evet |
| 8 | Frequency bands | `ADBE AudSpect-0008` | sayı | 64 | 1 … 4096 | evet |
| 9 | Maximum Height | `ADBE AudSpect-0009` | sayı | 480 | 1 … 32000 | evet |
| 10 | Audio Duration (milliseconds) | `ADBE AudSpect-0010` | sayı | 90 | 0 … 30000 | evet |
| 11 | Audio Offset (milliseconds) | `ADBE AudSpect-0011` | sayı | 0 | -30000 … 30000 | evet |
| 12 | Thickness | `ADBE AudSpect-0012` | sayı | 3 | 0 … 4000 | evet |
| 13 | Softness | `ADBE AudSpect-0013` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 14 | Inside Color | `ADBE AudSpect-0014` | renk | 1, 0, 1, 0 |  | evet |
| 15 | Outside Color | `ADBE AudSpect-0015` | renk | 1, 0.196078, 0.588235, 0.196078 |  | evet |
| 16 | Blend Overlapping Colors | `ADBE AudSpect-0016` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 17 | Hue Interpolation | `ADBE AudSpect-0017` | sayı | 0.0005 |  | evet |
| 18 | Dynamic Hue Phase | `ADBE AudSpect-0018` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 19 | Color Symmetry | `ADBE AudSpect-0019` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 20 | Display Options | `ADBE AudSpect-0020` | liste (1..3) | 1 | 1 … 3 | evet |
| 21 | Side Options | `ADBE AudSpect-0021` | liste (1..3) | 3 | 1 … 3 | evet |
| 22 | Duration Averaging | `ADBE AudSpect-0022` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 23 | Composite On Original | `ADBE AudSpect-0023` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
