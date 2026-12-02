# CC HexTile

- matchName: `CS HexTile`
- Kategori: Stylize
- Ekleme: `layer.property("ADBE Effect Parade").addProperty("CS HexTile")`
- Kaynak: AE 26.5x89, parametreler otomatik okundu.

| # | Parametre | matchName | Tür | Varsayılan | Aralık | Anim. |
|---|---|---|---|---|---|---|
| 1 | Render | `CS HexTile-0001` | liste (1..3) | 1 | 1 … 3 | evet |
| 2 | Radius | `CS HexTile-0002` | sayı | 50 | 3 … 10000 | evet |
| 3 | Center | `CS HexTile-0003` | nokta 2B | 160, 90 |  | evet |
| 4 | Lock Center Tile | `CS HexTile-0004` | onay kutusu (0/1) | 0 | 0 … 1 | evet |
| 5 | Rotate | `CS HexTile-0005` | sayı | 0 |  | evet |
| 6 | Smearing | `CS HexTile-0006` | sayı | 0 | -100 … 100 | evet |
| 1 | · Masks | `ADBE Effect Mask Parade` | GRUP |  |  |  |
| 2 | · Effect Opacity | `ADBE Effect Mask Opacity` | sayı | 100 | 0 … 100 | evet |
| 3 | · GPU Rendering | `ADBE Force CPU GPU` | liste (1..3) | 1 | 1 … 3 |  |

Not: liste (açılır menü) seçeneklerinin adları komut dosyasıyla okunamıyor; değer 1'den başlayan sıra numarasıdır. Renkler 0–1 aralığında RGBA.
