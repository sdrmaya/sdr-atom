# Audio Waveform

- matchName: `ADBE AudWave`
- Kategori: Generate
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE AudWave")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Audio Layer | `ADBE AudWave-0001` | katman seçimi | 1 |  |  |
| 2 | Start Point | `ADBE AudWave-0002` | nokta 2B | 32, 90 |  | evet |
| 3 | End Point | `ADBE AudWave-0003` | nokta 2B | 288, 90 |  | evet |
| 4 | Path | `ADBE AudWave-0004` | maske seçimi | 0 |  |  |
| 5 | Displayed Samples | `ADBE AudWave-0005` | sayı | 120 | 1 … 44100 | evet |
| 6 | Maximum Height | `ADBE AudWave-0006` | sayı | 120 | 1 … 4000 | evet |
| 7 | Audio Duration (milliseconds) | `ADBE AudWave-0007` | sayı | 125 | 0 … 30000 | evet |
| 8 | Audio Offset (milliseconds) | `ADBE AudWave-0008` | sayı | 0 | -30000 … 30000 | evet |
| 9 | Thickness | `ADBE AudWave-0009` | sayı | 3 | 0 … 4000 | evet |
| 10 | Softness | `ADBE AudWave-0010` | onay kutusu (0/1) | 0.5 | 0 … 1 | evet |
| 11 | Random Seed (Analog) | `ADBE AudWave-0011` | sayı | 0 | 0 … 32000 | evet |
| 12 | Inside Color | `ADBE AudWave-0012` | renk | 1, 0, 1, 0 |  | evet |
| 13 | Outside Color | `ADBE AudWave-0013` | renk | 1, 0.196078, 0.588235, 0.196078 |  | evet |
| 14 | Waveform Options | `ADBE AudWave-0014` | liste (1..3) | 1 | 1 … 3 | evet |
| 15 | Display Options | `ADBE AudWave-0015` | liste (1..3) | 2 | 1 … 3 | evet |
| 16 | Composite On Original | `ADBE AudWave-0016` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
