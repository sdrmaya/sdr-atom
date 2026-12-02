# Cineon Converter

- matchName: `ADBE Cineon Converter2`
- Kategori: Utility
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("ADBE Cineon Converter2")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Conversion Type | `ADBE Cineon Converter2-0001` | liste (1..3) | 2 | 1 … 3 | evet |
| 2 | 10 Bit Black Point | `ADBE Cineon Converter2-0002` | sayı | 95 | 0 … 1023 | evet |
| 3 | Internal Black Point | `ADBE Cineon Converter2-0008` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 4 | 10 Bit White Point | `ADBE Cineon Converter2-0004` | sayı | 685 | 0 … 1023 | evet |
| 5 | Internal White Point | `ADBE Cineon Converter2-0009` | onay kutusu (0/1) | 1 | 0 … 1 | evet |
| 6 | Gamma | `ADBE Cineon Converter2-0006` | sayı | 1.7 | 0.00999451 … 5 | evet |
| 7 | Highlight Rolloff | `ADBE Cineon Converter2-0007` | sayı | 20 | 0 … 150 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
