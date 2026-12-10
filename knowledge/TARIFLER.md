# Denenmiş tarifler ve tuzaklar

Bu dosya efekt atlasının yanında durur. Atlas bir efektin hangi ayarlara sahip olduğunu söyler; bu dosya hangi ayarların birlikte ne verdiğini söyler. Yalnızca gerçekten denenmiş şeyler yazılır; her tarifin altında nerede denendiği var. Yeni tarif `ae_recipes` aracıyla (`add`) eklenir.

## Cam kırılma + büyüteç (şerit ve panellerin altındaki akışı kırmak)

Denendi: OPET Carya, AE 2026, 29 Kasım 2026.

Katman yığını (üstten alta):
1. `KENAR_<öğe>`: öğenin kendisi, blend **Add** (koyu haleli PNG'de **Screen**, aşağıya bak), opaklık %80.
2. `MATTE_<öğe>`: öğenin kendisi, yalnızca alfa matı (kapalı katman, AE 2023+ track matte herhangi sırada olabilir).
3. `CAM_<öğe>`: arka plan (akış) kopyası, `setTrackMatte(MATTE, TrackMatteType.ALPHA)`. Efektler:
   - **CC Glass**: Bump Map = `MAP_<öğe>` (`CC Glass-0002`), Softness 60 (`-0004`), Height 30 (`-0005`), Displacement 30 (`-0006`), Light 45 (`-0009`), Specular 90 (`-0019`).
   - **Transform** (`ADBE Geometry2`): Anchor (`-0001`) ve Position (`-0002`) = öğenin merkezi, Scale (`-0003`, `-0004`) = **fake magnify**. Şeritlerde 118, dev logoda 130.
   - **Fast Box Blur** (`ADBE Box Blur2`): yarıçap 2.
4. `MAP_<öğe>` (kapalı ön-comp): siyah zemin + öğe **Fill** beyaz + üstte Box Blur 60–90 (ayar katmanı, Repeat Edge Pixels).

Tuzaklar:
- CC Glass Displacement 100+ / Height 40+ ince şeritlerde parçacıkları dikey çizgiye uzatır. Kırılmayı Transform büyütmesiyle yap.
- Tam duvar boyunda (29700 px) 14 CAM katmanı tam çözünürlükte çok ağır (kırpılmış 4800 px kare ~70 sn). Tek öğelik test comp'u 6 kareyi 2,5 sn'de verdi. Final için CAM katmanlarına öğe kutusu kadar maske koy.
- Öğe büyüyüp küçülürken (ölçek ifadesi) KENAR, MATTE ve MAP içindeki öğe aynı ifadeye bağlanmalı; CAM'in Transform merkezi öğenin merkezinde kalmalı.

## Koyu (lacivert) haleli PNG'ler: Screen + Extract

Denendi: OPET Carya cam O (`L05_Oblique_Neon_Blue_Glass_Swoosh`), 29 Kasım 2026. PSD'de Screen modunda duran öğelerin alfası çevresindeki koyu haleyi de kapsar; Add'de ve kırılma matında hale "lacivert bulut" olarak görünür.
- KENAR katmanı **Screen** (`BlendingMode.SCREEN`).
- KENAR, MATTE ve MAP içindeki öğeye en üste **Extract** (`ADBE Extract`): Channel 1 = Luminance (`-0002`), Black Point 30 (`-0003`), Black Softness 50 (`-0005`). MATTE ve MAP'teki değerleri KENAR'dakine ifadeyle bağla.
- Screen Add'den sönük; opaklığı ~%8 artır.
- Bir PNG'de koyu hale var mı: alfası > 0,5 olan piksellerin parlaklığı < 45 olanların oranı (%10'dan fazlaysa uygula).

## Dev cam logo (vektörden, kadrajı taşan arka plan)

Denendi: OPET dev cam logosu, orta ekran 24 m, 30 Kasım 2026. PSD'deki cam logo PNG'si (1223 px) 22 m'ye büyüyünce bulanıklaşıyor; vektör harflerden kur.
- Harfler: `opet_logo_harfler.json` → shape layer, her harf ayrı grup, Fill Rule 2 (Even-Odd). Köşe noktaları doğrudan ölçeklenir (katman ölçeği 100 kalır, çizgi kalınlıkları pikselde kalır).
- Ön-comp katmanları (alttan üste): `MAP` (kapalı), `CAM` (arka plan kopyası, CC Glass Softness 40 / Height 35 / Displacement 40, Transform fake magnify 130, Box Blur 2, mat = MATTE), `MATTE` (beyaz harfler, kapalı), `GOVDE` (mavi dolgu, opaklık 30), `BEVEL` (siyah dolgu + Bevel Alpha `ADBE Bevel Alpha`: kalınlık 70, ışık açısı −50, renk açık mavi, şiddet 0,8; **Screen**), `KENAR` (çizgi 12 px, mavi-camgöbeği + Glow `ADBE Glo2`: yarıçap 140, şiddet 1,3; **Screen**), `IC_ISIK` (çizgi 90 px + Gaussian Blur 45, harf matıyla içeride, Screen, %70).
- Logo duvar genişliğine yakın (~22 m), 4 m yükseklik üstünü ve altını kırpar (kadrajlı kullanım). Sahnede arka plan olarak opaklık %65.
- Kırılma karşılaştırması tek öğelik test comp'unda hold keyframe'lerle tek render'da: her kare farklı ayar (BG, yalnız kırılma, magnify 100/115/130/145).

## Harf harf giriş/çıkış: harfler birbirinden bağımsız (Expression Selector)

Denendi: OPET kimlik yazıları, 30 Kasım 2026. Range Selector + Ramp Up harfleri birbirine bağlı bir dalga gibi taşır; kullanıcı "tek tek harfler yerinden çıksın" dedi. Çözüm: GIRIS ve CIKIS animatörlerinde Range Selector yerine **Expression Selector** (`ADBE Text Expressible Selector`, tutar: `ADBE Text Expressible Amount`):

```
// GIRIS: T0 başlangıç, SPAN toplam süre, DUR harf başına süre
var T0=2,SPAN=4,DUR=1.2;var n=Math.max(1,textTotal);var d=(n>1)?(SPAN-DUR)/(n-1):0;
var p=(time-(T0+(textIndex-1)*d))/DUR;p=Math.min(1,Math.max(0,p));
var e=1-Math.pow(1-p,3);var v=100*(1-e);[v,v,v]
// CIKIS: aynı, son satır: var e=p*p;var v=100*e;[v,v,v]
```
- Animatör değerleri başlangıç/bitiş hâlidir: GIRIS Position (0, +0,5 m) + Opacity 0; CIKIS Position (0, −0,3 m) + Opacity 0. Sola kayan varyant: x ±0,8 m.
- Animatöre özellik eklemek: `animator.property("ADBE Text Animator Properties").addProperty("ADBE Text Position 3D")` / `"ADBE Text Opacity"`. Ekledikten sonra animatörü adıyla yeniden bul.
- OPET kararı: 16 harflik satır 2–6 sn'de (2 kat yavaş), alt satır ("aralık 2026") 4,5–7,5 sn'de aynı modda; slam kaldırıldı. Logo harfleri ayrı shape layer'larda keyframe ile (harf başına 1 sn, 0,5 sn arayla).
- Nefes: üçüncü animatör, Expression Selector, Position y −0,036 m + Scale %104, periyot 6 sn (60'ın böleni).

## Keyframe zamanlarını esnetmek (2 kat / 3 kat yavaşlatma)

- Keyframe taşınamaz: değer, interpolasyon ve `keyIn/OutTemporalEase` okunur, keyler silinir, yeni zamanlarda `setValueAtTime` ile kurulur.
- Süre k kat uzarsa `KeyframeEase` hızını (speed) k'ya böl, etkiyi (influence) koru; eğri aynı kalır.
- İfadeli özelliklerin ham değeri: `prop.valueAtTime(t, true)` (preExpression).

## Plazma geçişleri: tek kontrol null'ı (Mr Horse / Animation Composer davranışı ifadeyle)

Denendi: OPET Carya, 30 Kasım 2026. Animation Composer presetleri yerine `BUYUME_KONTROL` null'ında grup başına iki slider ifadesi (`<GRUP>_olcek`, `<GRUP>_opak`); öğelerin Scale/Opacity'si bunlarla çarpılır, loop kırılmaz.

```
var E=21,D=22,T=effect("gecis_sn")(1),G=effect("surekli_olcek (%)")(1),Z=effect("cikis_olcek (%)")(1);
var tp=((time-E)%60+60)%60;var s=100;
if(tp<=D){if(tp<T){var u=tp/T,c1=1.70158,c3=c1+1;s=50+50*(1+c3*Math.pow(u-1,3)+c1*Math.pow(u-1,2));}   // %50'den overshoot, bounce yok
 else if(tp<D-T){s=100+G*(tp-T)/Math.max(0.001,D-2*T);}                                                 // sürekli büyüme (%4)
 else{var u=(tp-(D-T))/T,s0=100+G,dip=(u<0.35)?Math.sin(Math.PI*u/0.35):0;s=s0*(1-0.05*dip)*Math.pow(Z/s0,u*u);}} // geri çekilip %5000'e
s
// opaklık: girişte 0→100 (T), çıkışta 100→0 (T)
```
- E = giriş anı, D = görünür süre, T = 3 sn. Gelen grup gidenden 1 sn sonra başlar (paralel geçiş). "Üst üste binmesin" denirse gelen, gidenin opaklığı %10'a indiğinde (çıkışın 0,9T'si) başlar.
- Anchor öğenin merkezinde (kullanıcı kararı). Kenardan sabitlemek de mümkün: anchor'ı öğenin bir kenarına al, konumu `pos += (yeniAnchor − eskiAnchor) × ölçek` ile telafi et; büyüme o kenardan öteye geçmez.
- Ortadaki tek öğeler (cam O, dev logo, hale) için ayrı slider'larla doğrusal opaklık keyleri.

## Render: parça kuralları ve "Undo group mismatch"

- `renderQueue.render()` bir undo grubunun içinde çalışınca ve köprü yanıtı beklerken zaman aşımına düşünce AE "Undo group mismatch, will attempt to fix" uyarısını sürekli yeniden açıp kilitlenebilir; OK işe yaramayabilir, AE'yi zorla kapatmak gerekir. **Render'ı `ae_render` aracıyla yap** (undo grubu yok, arka planda çalışır, `ae_render_status` ile izlenir).
- `ae_run_jsx` içinde render edilecekse çağrı 100 sn'yi geçmeyecek kadar kısa parça seç; ağır geçişlerde (dev ölçekli zoom) 2–3 sn.
- Bir çağrıda tek RQ ögesi. Diğer QUEUED ögeleri `render=false` yap.
- Tek kare TIFF: şablon "TIFF Sequence with Alpha", dosya adı `ad_[#####].tif`. (Kurulu şablonlarda "PNG Sequence" yok.)
- Render önbelleği: değişmeyen aralıkları yeniden render etmek çok daha hızlı biter (aynı kareler önbellekten).

## Deep Glow 2 (`PEDG2`)

Denendi: AE 2024 (lisanslı) ve AE 2026 (lisanssız görünüyor).
- Radius `PEDG2-0017` = 0,45 m × px/m; Exposure `PEDG2-0018` = 0,22; Threshold `PEDG2-0020` = 45; Threshold Smooth `PEDG2-0021` = 30. Threshold 0'da koyu zemin de parlar.
- Arka plan (akış) glowsuz kalır; glow yalnız öndeki ögelere (KENAR katmanları ya da ön-comp). CAM katmanına uygulama.
- Ekranlara bölmeden önce tüm duvar comp'unda uygula; yoksa ekran sınırında kesilir.

## Işık süpürmesi (CC Light Sweep)

- Parametreler: `-0001` Center, `-0002` Direction, `-0003` Shape (1..3), `-0004` Width, `-0005` Sweep Intensity, `-0006` Edge Intensity, `-0007` Edge Thickness, `-0008` Light Color, `-0009` Reception.
- Çok yavaş: 90 m'lik duvarı 20 sn'de geçer. Kontrol null'ının x konumu; her katmanda Center = `fromComp(n.toComp(n.anchorPoint))`. Ön-comp içindeki katmanda: `comp("ANA").layer("KONTROL")` ile oku, ön-comp kaymasını çıkar, sonra fromComp.
- Ölçeği 0 olan katmanda fromComp hata verir; `if(|scale|<0.5){value}` koruması koy.

## Komut dosyası tuzakları (ExtendScript / ES3)

- Efekt ya da katman ekleyince daha önce tutulan referanslar geçersiz olur ("Object is invalid"). Eklemeden sonra adıyla yeniden bul.
- Katman seçen parametreler (Bump Map vb.) index ile ayarlanır, ama sonra katman sırası değişse de aynı katmanı izler.
- Açılır liste seçeneklerinin adları okunamaz; değer 1'den başlayan sıra numarası.
- Pencere açan efektler: Apply Color LUT, Numbers, Basic/Path Text, Cineware, Mocha AE. Otomatik ekleme.
- `JSON` yok: okumak için `eval("(" + metin + ")")`.
- Değerleri stringe çevirirken "invalid numeric result" hatası: `try` + `Math.round` + `isFinite`.
- `comp.saveFrameToPng` büyük comp viewer'da açıkken boş dönebilir; başka bir comp aç.
- Text layer'ın çerçevesi: `sourceRectAtTime(t,false)` + anchor/konum/ölçekle comp koordinatına çevir.

## Ölçek kuralı (LED işleri)

Piksel değil metre başına piksel düşün. Yarıçap, blur, kayma gibi ayarları metre cinsinden belirle ve px/m ile çarp.

## Geçici comp temizliği (tarama/test script'leri)
- `comp.remove()` comp'u siler ama `addSolid()` ve `addNull()` ile oluşan **solid/null kaynakları projede kalır** (Solids klasöründe, `usedIn.length === 0`). Geçici iş bitince oluşturduğun öğelerin `id`'lerini tut ve onları da `remove()` et; `app.project.numItems` önce/sonra aynı olmalı.
- Renderer adı tuzağı için bkz. `knowledge/3d/3D_ATLAS.md` §1 (`ADBE Advanced 3d` 26.5 release'te Classic 3D'dir).

## PNG logodan 3D extrude (vektör yoksa)
Denendi: Koç 100 logosu, AE 26.5, 3 Aralık 2026 (4K comp, Advanced 3D = `ADBE Calder`).
- Tek renkli PNG → `tools/png_to_shape_trace.py` (potracer, `pip install potracer`): alfa > 128, **`potrace.Bitmap(~alfa)`** (ters vermezsen arka planı şekil sanar). 2233 px logoda 11 path / 255 nokta, PNG ile fark %0,3.
- Path'leri tek grupta `Shape` (vertices/inTangents/outTangents, merkeze göre kaydırılmış) olarak kur, Fill Rule 2 (Even-Odd).
- **Extrude delik tuzağı:** 2D'de Even-Odd doğru görünür ama Advanced 3D extrude'u bazı iç içe delikleri doldurur (koç kıvrımları). Çözüm: gruba Fill'in üstüne **Merge Paths** (`ADBE Vector Filter - Merge`), Mode = 5 (Exclude Intersections).
- Ayarlar: Extrusion 140, Bevel Style 4 (Convex), Bevel Depth 10; Diffuse 85, Specular 60, Shininess 65, Metal 0; Environment light %70 + Parallel anahtar ışık %85; Y dönüşü −28→28° (8 sn, ease 60).

## Renderer'ın gizlediği özellikleri script'ten bulmak
Script her özelliği aktif gösterir ama **gizli bir özelliğe `setValue` hata verir** ("property or a parent property is hidden"). `try { p.setValue(p.value) }` ile her renderer'da tara. AE 26.5 sonucu (shape layer, 3D):
- **Advanced 3D (`ADBE Calder`)** gizli: Light Transmission, Appears in Reflections, Reflection Intensity/Sharpness/Rolloff, Transparency, Transparency Rolloff, Index of Refraction; Bevel Direction.
- **Classic 3D (`ADBE Advanced 3d`)** gizli: Shadow Color, Appears in Reflections, Reflection ×3, Transparency ×2, IOR; **bütün extrude/bevel ayarları** (Classic 3D extrude etmez).
- **Cinema 4D (`ADBE Ernst`)** gizli: Light Transmission, Shadow Color, Transparency ×2, IOR; Bevel Direction.
- Gizli özelliğe yazan script yarıda kalır ve o ana kadar yapılanlar comp'ta kalır → önce bu taramayı yap ya da her `setValue`'yu `try` ile sar.
- **Advanced 3D'de katman motion blur yok:** `layer.motionBlur = true` → "Motion blur is not supported by the current composition renderer". Yavaş harekette gerek yok; gerekiyorsa CC Force Motion Blur / Pixel Motion Blur ile 2D'de.
- **3D↔2D geçiş tuzağı:** `threeDLayer = false` yapıp geri açmak X/Y Rotation keyframe'lerini (ve değerlerini) siler; extrude/materyal kalır. Test için katmanı kapatmak yerine **duplicate** al.
- Koç 100 test render: 4K comp Half (1920×1080), 8 sn, 50 fps, H.264 → 10 sn'de bitti (M-serisi Mac Studio).

## HDRI yokken metal yansıması: yapay stüdyo ortamı (Environment Light Source)
Denendi: Koç 100, AE 26.5, 3 Aralık 2026.
- Metal (Metal 100) yüzey Advanced 3D'de yansıtacak ortam yoksa koyu/donuk görünür (altın bronza, krom antrasite döner).
- `STUDIO_ENV` comp'u (4096×2048, 2:1): koyu dikey gradyan + beyaz/sıcak/soğuk solid "softbox"lar (Gaussian 30–40).
- Comp'a katman olarak ekle, `enabled = false`, sonra **`envLight.lightSource = comp.layer("ENV_KAYNAK")`** (özellik listesinde görünmez ama script'te çalışır).
- Altın: Fill [1, 0.76, 0.36], Diffuse 75, Specular 95, Shininess 85, Metal 100, env %90. Krom: Fill [0.85, 0.87, 0.9], Diffuse 40, Specular 100, Shininess 95, Metal 100, env %90.
- `TextDocument.allCaps` salt okunur (setValue hatası).
- **Gerçek HDRI (Poly Haven `studio_small_09_4k.hdr`, CC0):** `importFile` → comp'a katman, `enabled=false`, `envLight.lightSource = layer`. 8 bpc projede de çalışır. Denge: HDRI tek başına aydınlatır → env %70–80, Parallel anahtar %55, kenar %55; metal düz ön yüzler tekdüze görünürse **env light'ı Y'de döndür** (−40→50°, 8 sn) → parlamalar yüzeyde gezer.

## Görüntüleyici durunca siyah / tel kafes (Wireframe) gösteriyor

Denendi: OPET Carya, 1 Aralık 2026, AE 2026. Comp'un kendisi doğru render ediyor (ae_preview_frame çalışıyor) ama görüntüleyici dururken sağ üstte "Wireframe" yazıyor, katmanlar kutu/üçgen olarak görünüyor. Sebep: her viewer'ın kendi Fast Previews ayarı Wireframe'de (`views[0].options.fastPreview` = 8016). `app.activeViewer.fastPreview` tek başına yetmiyor; `views[0].options.fastPreview` de ayarlanmalı. Yeni açılan comp sekmeleri yine Wireframe gelebilir.
- Çözüm: snippet `viewer_wireframe_kapat` (ARGS.comp). Kod: `var v=comp.openInViewer(); v.views[0].options.fastPreview=FastPreviewType.FP_OFF; v.fastPreview=FastPreviewType.FP_OFF;`
- FP_OFF=8012, FP_WIREFRAME=8016.

## "unsupported frame size (30148 x 1584)" — geniş comp'ta Glow katmanı büyütüyor

Denendi: OPET Carya, 1 Aralık 2026. 29700 px genişlikteki BG_FLOW içinde 29700×1320'lik bir ön-comp katmanına AE Glow (yarıçap 40 + 180) uygulanınca katman sınırları büyüyüp 30000 px sınırını aşıyor; AE hata verip kareyi çizmiyor. Çözüm: Glow'ları katmandan kaldırıp ön-comp'un (PARTIKUL_TUM) içine, en üste bir adjustment layer'a taşı. Adjustment layer comp sınırının dışına büyümez; görünüm aynı kalır. Kural: 29000 px üstü katmanlara sınırı büyüten efekt (Glow, Blur, Deep Glow) koyma, adjustment layer kullan.

## Enerji / elektrik teli (eş-yükselti yöntemi) — AE 26.5'te test edildi, 4 Ara 2026
- NOISE_MAP solid (gizli): Fractal Noise Basic, Soft Linear, Contrast 100, Brightness 0, Scale 300, Complexity 4, Evolution `time*200` → Extract (Luminance, Black 126, White 129, Softness 3/3) → Fill beyaz → Turbulent Displace (Amount 30, Size 15, Evolution `time*300`).
- ENERJI solid (1, 0.85, 0.6), alpha matte = NOISE_MAP, şerit maskesi (dikey feather ~240 px).
- GLOW_AYAR ayar katmanı üstte: Glow ×2, A&B renk (A 1/0.75/0.35, B 1/0.25/0.02); dar Thr %50 R15 I2, geniş Thr %40 R120 I1. En üstte Glow Thr %75 R10 I0.2.
- Tuzaklar: Contrast/Brightness tek başına ince tel vermez. Glow'u matte'li katmana koyma (efektler matte'den önce işlenir). Turbulent Displace düz solid'de etkisiz, haritaya koy. Fractal Noise'ta Invert, Contrast/Brightness'tan SONRA uygulanır.

## Light wrap — AE 26.5'te test edildi, 4 Ara 2026
- Arka plan kopyası en üstte → Set Matte (ön plan Alpha, Invert açık) → Fast Box Blur 8 (Iterations 3, Repeat Edge Pixels kapalı) → Set Matte (ön plan Alpha) → Add %40. 1080p için; blur ≈ kare yüksekliğinin %0,5–1'i.
- 20 px / %50 nesneyi flu gösterir. Set Matte matte katmanının hareketini izler. Script'te Take Matte From Layer indeksini katmanları taşıdıktan sonra ata.
