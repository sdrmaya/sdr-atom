# Timecode

- matchName: `ADBE Timecode`
- Kategori: Text
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Timecode")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Display Format | `ADBE Timecode-0002` | liste (1..4) | 1 | 1 … 4 | evet |
| 2 | Time Source | `ADBE Timecode-0009` | liste (1..3) | 1 | 1 … 3 | evet |
| 3 | Custom | `ADBE Timecode-0013` | başlık/ayraç |  |  |  |
| 4 | Time Units | `ADBE Timecode-0003` | sayı | 30 | 1 … 1000 | evet |
| 5 | Drop Frame | `ADBE Timecode-0008` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 6 | Starting Frame | `ADBE Timecode-0004` | sayı | 0 | -100000 … 10000000 | evet |
| 8 | Text Position | `ADBE Timecode-0005` | nokta 2B | 32, 18 |  | evet |
| 9 | Text Size | `ADBE Timecode-0006` | sayı | 36 | 8 … 128 | evet |
| 10 | Text Color | `ADBE Timecode-0007` | renk | 1, 1, 1, 1 |  | evet |
| 11 | Show Box | `ADBE Timecode-0010` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 12 | Box Color | `ADBE Timecode-0011` | renk | 0, 0, 0, 1 |  | evet |
| 13 | Opacity | `ADBE Timecode-0012` | sayı | 100 | 0 … 100 | evet |
| 14 | Composite On Original | `ADBE Timecode-0015` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
