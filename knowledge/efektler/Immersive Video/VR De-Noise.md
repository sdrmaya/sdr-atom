# VR De-Noise

- matchName: `Mettle SkyBox Denoise`
- Kategori: Immersive Video
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("Mettle SkyBox Denoise")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Auto VR Properties | `Mettle SkyBox Denoise-0005` | onay kutusu (0/1) | 0 | 0 … 1 |  |
| 2 | Frame Layout | `Mettle SkyBox Denoise-0004` | liste (1..3) | 1 | 1 … 3 |  |
| 3 | Horizontal Field of View | `Mettle SkyBox Denoise-0006` | sayı | 360 | 60 … 360 | evet |
| 4 | Vertical Field of View | `Mettle SkyBox Denoise-0007` | sayı | 180 | 60 … 180 | evet |
| 5 | Noise Type | `Mettle SkyBox Denoise-0002` | liste (1..2) | 1 | 1 … 2 | evet |
| 6 | Noise Level | `Mettle SkyBox Denoise-0003` | onay kutusu (0/1) | 0.2 | 0 … 1 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
