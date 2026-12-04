# Efekt Kullanım Rehberi — ne işe yarar, nasıl etkili olur, nasıl birleşir

SDR Atom ve `sdr-ae-craft` için. Kaynak: Andrew Kramer / Video Copilot'un 100% AE (eklentisiz) teknikleri, SonduckFilm "Top Effects" listeleri ve AE'nin kendi davranışı. Tutorial adımları birebir kopyalanmadı; teknik mantığı ve işe yarayan ayar aralıkları kendi sözlerimizle yazıldı. matchName'ler 26.5 atlasından (`ae_efekt_atlasi.json`).

> Değerler başlangıç noktasıdır; her zaman `ae_preview_frame` ile bak ve ayarla. Piksel değerleri 1920×1080 için; LED/büyük tuvalde ölçekle (SKILL: metre × px/m).

---

## 1. Kramer'in çalışma felsefesi (her işte geçerli)

1. **Önce harita, sonra efekt.** Kramer'in neredeyse her prosedürel efekti siyah-beyaz bir "harita" katmanıyla başlar (genelde Fractal Noise). Harita ayrı precomp'ta durur, gizlenir ve başka efektlere girdi olur: Displacement Map, CC Glass, Set Matte, track matte, Time Displacement. Haritayı değiştirmek tüm efekti değiştirir → hızlı varyasyon.
2. **Fractal Noise her şeydir.** Bulut, sis, duman, enerji, elektrik, şok dalgası, glitch, su yüzeyi, ısı dalgası, eski film lekesi, yıldız tüneli… Hepsi Fractal Noise + doğru kontrast/parlaklık + bir dönüştürücü (Polar Coordinates, Find Edges, Turbulent Displace, Colorama).
3. **Işık eklenerek kurulur.** Parlak öğeler siyah zeminde üretilir, **Add / Screen** ile bindirilir. Glow tek katta yetmez: aynı katmanı kopyala, birinde dar, birinde geniş blur/glow → katmanlı ışık.
4. **Gerçekçilik kusurdan gelir.** Hafif chromatic aberration, lens distorsiyonu, grain, vinyet, kameraya göre DOF, ışık sarması (light wrap). Kusursuz CG sahte görünür.
5. **Kontrolü bir yerde topla.** Null/Slider kontrolleri + expression (ör. `valueAtTime`, `wiggle`) ile birçok katmanı tek yerden yönet.
6. **Render notu:** Fractal Noise GPU'da bazen yanlış render olur → Project Settings > "Mercury Software Only" ile dene.

---

## 2. Efekt kartları

Biçim: **Ne işe yarar** · **Etkili ayar** · **Tuzak** · **İyi eşleşir**

### Üreticiler (harita / doku)

**Fractal Noise** `ADBE Fractal Noise`
- Ne: prosedürel gürültü dokusu; neredeyse her haritanın kaynağı.
- Etkili: Contrast/Brightness tek başına **ince tel üretmez** (AE 26.5 testi, 4 Ara 2026): kalın leke ya da düz beyaz verir. İnce, kesintisiz tel için **eş-yükselti (bant) yöntemi**: Basic + Soft Linear → **Extract** (Luminance, Black 126, White 129, Softness 3/3) → Fill beyaz → gürültünün %50 çizgileri ince teller olarak kalır (bkz. 3.1). Fractal Type: *Dynamic* / *Dynamic Twist* (akışkan), *Turbulent Smooth* (bulut). Noise Type *Soft Linear* (yumuşak) / *Block* (glitch için dikdörtgen). Transform > Scale geniş = büyük formlar; Uniform Scaling kapalı + Scale Width 2000+ = yatay çizgiler (glitch/yağmur hızı). Animasyon: **Evolution** expression `time*90`; akış için Offset Turbulence'ı canlandır. Loop: Evolution Options > Cycle Evolution açık, Cycle (in Revolutions) tam sayı ve süreyle eşleşsin.
- Tuzak: GPU render hatası (yukarıda). Çok küçük Complexity düz görünür; 8+ ağırlaşır.
- Tuzak (26.5 testi): **Invert, Contrast/Brightness'tan sonra uygulanıyor.** Invert açıkken *negatif* Brightness görüntüyü aydınlatır, pozitif karartır. Seyrek koyu nokta: Invert kapalı + Brightness yüksek pozitif; seyrek parlak nokta: Invert açık + Brightness yüksek pozitif (ya da Invert kapalı + negatif).
- Tuzak: script'te Fractal Type açılır listesinin adları okunamıyor; 1 = Basic (varsayılan). Liste 5 parlak ağırlıklı çıktı veriyor (Contrast 250 / Brightness −50'de bile kare çoğunlukla beyaz). Başka tip seçeceksen önce `ae_preview_frame` ile bak.
- Eşleşir: Colorama/Tint (renk), Polar Coordinates (tünel/halka), Find Edges (enerji ağı), Turbulent Displace, Displacement Map, Set Matte, Levels.

**Turbulent Noise** `ADBE AIF Perlin Noise 3D` — Fractal Noise'un hızlı (GPU) kuzeni; arka plan dokusu için daha hafif. Aynı mantık.

**Cell Pattern** `ADBE Cell Pattern` — hücre/kristal/teknoloji ağı. *Crystals* / *Plates* + Contrast yüksek → hücre kenarları; CC Glass haritası olarak buzlu cam, Displacement'a girerek damla dokusu.

**Gradient Ramp** `ADBE Ramp` / **4-Color Gradient** `ADBE 4ColorGradient` — maske/geçiş haritası, renk zemini. Gradient Wipe ile birleşince harita tabanlı geçiş.

**Noise** `ADBE Noise2` / **Add Grain** `VISINF Grain Implant` — film tanesi. Add Grain'de preset (ör. Kodak 5218) + Intensity 0.3–0.6, Size ~1; Noise'ta %2–5 ve "Use Color Noise" kapalı. Noise'u doğrudan ayar katmanında kullanacaksan **yanına blur/sharpen koyma**; tane şekillendirilecekse ayrı %50 gri solid + Overlay kullan (bkz. 5.1/2).

**Grid** `ADBE Grid`, **Venetian Blinds**, **Radio Waves** `APC Radio Waves` — HUD/tech motifleri. Radio Waves: dalgaları prosedürel halka/sonar olarak üretir; Glow ile.

**Lens Flare** `ADBE Lens Flare` — yerleşik ama düz; Screen ile, kopyasında blur. (Kramer'in Optical Flares'ı eklenti.)

### Bozucular (distort)

**Turbulent Displace** `ADBE Turbulent Displace`
- Ne: katmanı kendi içinde fractal ile büker → organik dalgalanma, yanma kenarı, sıvı, elektrik titremesi.
- Etkili: Amount 20–60, Size 20–80; *Twist* (girdap), *Turbulent Smoother* (yumuşak). Evolution canlandır. Pinning: *Pin All* kenarları sabitler.
- Eşleşir: Fractal Noise (önce harita, sonra bükme), Glow, CC Vector Blur.

**Displacement Map** `ADBE Displacement Map`
- Ne: başka bir katmanın parlaklığına göre pikselleri kaydırır. Isı dalgası, cam kırılması, glitch, su altı.
- Etkili: Map katmanı **precomp** olsun (efektleri haritada kalsın). Horizontal/Vertical: Luminance, Max 5–40 px. Glitch için map'te Block noise + Levels sert. "Wrap Pixels Around" kapalı.
- Tuzak: Map katmanının boyutu farklıysa "Stretch Map to Fit". Harita %50 gri = kaydırma yok; siyah/beyaz iki yöne iter → harita ortalaması grimsi değilse görüntü kayar.

**CC Glass** `CC Glass` — harita tabanlı kırılma + ışık + specular; cam, su damlası, buz. (OPET cam reçetesi SKILL'de.) Bump Map ayrı precomp; Softness 10–60; Displacement yüksek → kırılma.

**CC Lens** `CC Lens` — balık gözü/küre; Size + Convergence. Logo için mercek, geçişlerde "içine düşme".

**Optics Compensation** `ADBE Optics Compensation` — lens distorsiyonu ekle/kaldır. FOV 30–60 + "Reverse Lens Distortion" → kenarlarda bükülme (gerçek lens hissi). Kamera hızlanırken canlandır → "hız" etkisi.

**Polar Coordinates** `ADBE Polar Coordinates` — Rect→Polar: yatay çizgileri merkezden ışınlara/halkalara çevirir. Fractal Noise (yatay gerilmiş) + Polar = yıldız tüneli / hız tüneli / şok halkası. Interpolation 100%.

**Wave Warp** `ADBE Wave Warp` — sinüs dalgası; bayrak, su, sıcak hava. Küçük değer (Height 2–5) + Pinning kenarlar.

**Bulge** `ADBE Bulge`, **Spherize**, **Ripple**, **CC Twister** — lokal bükme; geçiş vurguları.

**Motion Tile** `ADBE Tile` — katmanı kenarlardan tekrar eder; **Mirror Edges** açık → büyütme/kayma/sarsıntıda kenar boşluğu kalmaz. Shake ve zoom geçişlerinin olmazsa olmazı.

**Offset** `ADBE Offset` — görüntüyü sarmal kaydırır; kesintisiz loop doku kaydırma.

**Mirror** `ADBE Mirror`, **CC Kaleida** `CC Kaleida` — simetri/kaleydoskop; soyut arka plan.

### Bulanıklıklar

**Fast Box Blur** `ADBE Box Blur2` — en hızlı; Iterations 3 ≈ Gaussian. Haritaları yumuşatmada standart. "Repeat Edge Pixels" açık → kenar kararmaz.

**Gaussian Blur** `ADBE Gaussian Blur 2` — genel yumuşatma, glow katmanları.

**Camera Lens Blur** `ADBE Camera Lens Blur` — gerçek bokeh şekli (iris bıçak sayısı), **Blur Map** ile derinliğe göre DOF. Highlight Threshold düşür → parlak noktalar bokeh diskine döner. Ağır; son aşamada.

**Directional Blur** `ADBE Motion Blur` — tek yönlü hareket izi; hızlı geçiş, yazı "uçuşu".

**CC Radial Fast Blur** `CC Radial Fast Blur` / **Radial Blur** `ADBE Radial Blur` — merkezden ışın/zoom. *Brightest* modu + bir parlak katman = ışık huzmesi (god rays).

**CC Light Rays** `CC Light Rays` — tek efektle ışık huzmesi; Intensity, Radius; Transfer Mode Add. Yazıların arkasından ışık sızdırmak için.

**CC Vector Blur** `CC Vector Blur` — haritaya göre yönlü bulanıklık; dumanı/fractal'ı **akan, ipeksi** yapar. Type: *Natural*, Amount 10–40.

**Channel Blur** `ADBE Channel Blur` — R/G/B'yi ayrı bulanıklaştır → yumuşak kromatik saçılma, light wrap'ta renk saçması.

### Renk / ton

**Levels** `ADBE Easy Levels2` — haritaların kontrastını keskinleştirmenin en temiz yolu; Input Black/White sıkıştır. Alpha kanalında Levels → matte'i daralt/sertleştir.
**Curves** `ADBE CurvesCustom` — ton şekillendirme; alpha eğrisi ile matte kontrolü.
**Exposure** `ADBE Exposure2` — 32-bit'te ışığı doğal patlatır.
**Tint** `ADBE Tint` — gri haritayı iki renge eşle (siyah→koyu, beyaz→renk).
**Colorama** `APC Colorama` — parlaklığı renk paletine eşler; fractal'dan ateş/enerji/termal renk. Output Cycle preset'leri (Fire, Golden...) iyi başlangıç.
**CC Toner** `CC Toner` — 3/5 tonlu eşleme; sinematik grade.
**Hue/Saturation** `ADBE HUE SATURATION` — Colorize ile tek renge boya.
**Lumetri Color** `ADBE Lumetri` — son grade; LUT, Creative.
**Black & White**, **Leave Color**, **Change to Color**, **Photo Filter**, **Vibrance** — seçici renk.

### Matte / kanal

**Set Matte** `ADBE Set Matte3` — başka katmanın alpha/luma'sını bu katmana maske yapar (track matte'in efekt hali, efekt zincirinde ortada kullanılabilir). Light wrap'ın çekirdeği; "Invert Matte" ile kenar şeridi.
**Simple Choker** `ADBE Simple Choker` / **Matte Choker** `ADBE Matte Choker` — matte'i daralt/genişlet; keying sonrası kenar temizliği, ve "kontur" üretmek (choke farkı).
**Minimax** `ADBE Minimax` — Max/Min ile parlak/koyu alanları büyüt-küçült; matte genişletme, kenar ışığı, partikülleri kalınlaştırma.
**Shift Channels** `ADBE Shift Channels` — kanalları birbirine ata; Alpha'yı Luminance'tan al → siyahı şeffaf yap (Unmult alternatifi), RGB kaydırma glitch.
**Extract** `ADBE Extract`, **Linear Color Key**, **Keylight** `Keylight 906` — luma/renk keying.
**Unmult** `ADBE Unmult` — siyah zeminli elemanı alfaya çevirir (ateş/flare stock).
**CC Composite** `CS Composite` — efekt zincirinin ortasında "orijinali şuraya bindir" (Add/Screen/Copy); zinciri bölmeden katman çoğaltma hissi.

### Zaman / iz

**Echo** `ADBE Echo` — önceki kareleri üst üste koyar: ışık izi, hareketli yazı izi, stroboskop. Echo Time −0.02…−0.05, Number 5–15, Decay 0.6–0.85, Operator *Add* (ışık) / *Maximum*.
**Posterize Time** `ADBE Posterize Time` — kare hızını düşür (12 fps "elde çizilmiş" his, glitch kekemeliği).
**Time Displacement** `ADBE Time Displacement` — haritaya göre farklı piksel farklı zamandan: dalgalanan zaman, "slit-scan".
**CC Force Motion Blur** / **Pixel Motion Blur** — prosedürel/footage hareket bulanıklığı.

### Stilize / ışık

**Glow** `ADBE Glo2`
- Etkili: Threshold 40–80%, Radius 10–100 (iki kopya: dar + geniş), Intensity 0.5–2. Glow Colors: *A & B Colors* + Color Looping ile renkli hale; Glow Dimensions Horizontal → anamorfik çizgi.
- Tuzak: tek büyük glow bulanık görünür → katmanla. 32-bit'te çok daha doğal.

**Find Edges** `ADBE Find Edges` — kenarları çizgiye çevirir; Fractal Noise üstünde "enerji ağı/plazma" (Kramer'in Freaky Fractals'ı). Invert açık → siyah zeminde parlak hatlar.
**Roughen Edges** `ADBE Roughen Edges` — alfa kenarını yırt/pasla/yak; *Rusty*, *Photocopier*; Evolution canlandır → yanan kenar.
**Stroke** / **Vegas** `APC Vegas` / **Write-on** — kontur boyunca ışık koşturma; Vegas: Segments 1, Length 0.1–0.3, Rotation canlandır → çizgide ilerleyen ışık.
**CC Light Sweep** `CC Light Sweep` — logo üstünde ışık geçişi (SKILL'deki koruma ifadesiyle).
**Bevel Alpha** `ADBE Bevel Alpha` / **Drop Shadow** — hızlı derinlik.
**Mosaic**, **Threshold**, **Posterize**, **Cartoon** — stilizasyon; glitch bloklarında Mosaic.
**Strobe Light** — flaş; ölçülü.

### Simülasyon

**CC Particle World** `CC Particle World` — 3D parçacık: kıvılcım, toz, kar, debris. Birth Rate düşük + Longevity uzun = ambient toz; Particle Type *Faded Sphere* (yumuşak), *Lens Convex* (kırılan damla), *Textured* (kendi şeklin). Gravity 0 + Floor kapalı = uzay tozu.
**CC Mr. Mercury** `CC Mr. Mercury` — sıvı metal/damla; damla haritası olarak da kullanılır (Kramer: camda damla).
**Shatter** `APC Shatter` — kırılma; özel şekil haritası, Force konumu.
**Caustics** `APC Caustics` + **Wave World** `APC Wave World` — Wave World yükseklik haritası üretir → Caustics'e girer: havuz dibi ışık desenleri.
**Card Dance** / **Card Wipe** — kart/ızgara 3D dağılımı; mozaik geçişler.

---

## 3. Kombinasyon tarifleri (eklentisiz)

Her tarif: **katmanlar (üstten alta)** → **kilit ayarlar** → **neden işe yarıyor**.

### 3.1 Enerji / elektrik (Kramer: Electric Energy) — *AE 26.5'te test edildi, 4 Ara 2026*
1. `NOISE_MAP` solid (gizli): Fractal Noise *Basic, Soft Linear*, Contrast 100, Brightness 0, Scale 300, Complexity 4, Evolution `time*200` → **Extract** (Luminance, Black 126, White 129, Black/White Softness 3) → **Fill** beyaz → **Turbulent Displace** (Amount 30, Size 15, Evolution `time*300`).
2. `ENERJI` solid, beyaza yakın turuncu (1, 0.85, 0.6); **alpha matte** = NOISE_MAP; şerit maskesi (yalnız dikey feather ~240 px) enerjiyi bir banda toplar.
3. `GLOW_AYAR` ayar katmanı ENERJI'nin üstünde: Glow ×2, Glow Colors *A & B* (A 1/0.75/0.35, B 1/0.25/0.02) — dar: Threshold %50, Radius 15, Intensity 2; geniş: Threshold %40, Radius 120, Intensity 1.
4. En üstte `SON_PARILTI` ayar katmanı: Glow Threshold %75, Radius 10, Intensity 0.2.
- Neden: Extract'ın dar bandı gürültünün %50 eş-yükselti çizgilerini bırakır → ince, kesintisiz, kıvrılan teller; displace titretir, katmanlı glow ışığı verir.
- Testte çıkan tuzaklar (eski tarif): *Dynamic* + Contrast 250 / Brightness −50 + luma matte kareyi neredeyse tamamen doldurdu (ince tel yok). **Glow'u matte'li katmana koyma** — efektler matte'den önce işlenir, ışık telin dışına taşamaz; glow ayar katmanında olmalı. Turbulent Displace düz renkli solid'de hiçbir şey yapmaz; haritaya uygulanmalı.

### 3.2 Plazma / enerji ağı (Freaky Fractals)
Fractal Noise → **Find Edges** (Invert açık) → Levels (siyahları bastır) → Tint/Colorama (mavi-mor) → Glow. Evolution canlandır. → canlı, damarlı enerji alanı.

### 3.3 Isı dalgası (heat haze)
1. `HEAT_MAP` precomp: Fractal Noise (Contrast 120, Scale 30–60, yukarı doğru Offset Turbulence animasyonu) + Fast Box Blur 5.
2. Görüntüye/ayar katmanına Displacement Map, Map = HEAT_MAP, Max H/V 3–8 px.
3. İsteğe bağlı: map'i yalnız egzoz/ateş üstünde tut (maske + feather).

### 3.4 Işık huzmesi / god rays
Yazı veya logo kopyası → Fill beyaz → **CC Radial Fast Blur** (*Brightest*, Amount 80–95) ya da **CC Light Rays** → Tint sıcak → Add. Merkezi kontrol null'una bağla, hafifçe gezdir → hacimli ışık.

### 3.5 Light wrap (kompozitte entegrasyon)
1. Arka planın kopyası üstte.
2. Set Matte: kaynak = ön plan alpha, **Invert Matte** açık → arka plan yalnız ön planın dışında.
3. Fast Box Blur 10–30 → bulanık ışık ön planın kenarına taşar.
4. İkinci Set Matte: ön plan alpha (invert yok) → yalnız ön plan sınırları içinde kalsın.
5. Mode Add / Screen, Opacity %30–60.
- Neden: arka plan ışığı nesnenin kenarını sarar; kesilmiş gibi durmaz.
- *AE 26.5 testi (4 Ara 2026, 1920×1080, parlak radyal arka plan önünde koyu yazı):* tarif olduğu gibi çalışıyor. Fast Box Blur 20 + Add %50 fazla geldi — nesne flu görünüyor. Doğal sonuç: **Fast Box Blur 8** (Iterations 3, Repeat Edge Pixels kapalı), **Add %40**. Kabaca blur ≈ kare yüksekliğinin %0,5–1'i; büyük tuvalde (LED) ölçekle.
- Set Matte matte katmanının hareketini izliyor (expression'lı Position ile hareket eden yazıda sarma yazıyla birlikte gitti); precomp gerekmedi.
- Set Matte, "Take Matte From Layer"ı katman sırasıyla tutar; script'te katmanları taşıdıktan *sonra* indeksi ata.

### 3.6 Renkli glitch (Kramer: Colorful Glitch)
1. `GLITCH_MAP` precomp: Fractal Noise *Block* noise, Uniform Scaling kapalı, Scale Width 3000+, Height 20–80 (yatay bantlar), Contrast yüksek; ikinci Fractal Noise ince çizgiler Screen; Posterize Time 12; Fast Box Blur ince.
2. Yazıya Displacement Map (Horizontal Luminance, 50–200 px) → Set Matte ile ayrı renk kopyaları (R/G/B kanalları ayrı Shift Channels) hafif kaydırılmış, Add.
3. Animasyon: Map'in Brightness'ını glitch anlarında canlandır (−200 → 0 → −200).
- Not: haritanın glitchsiz anında ortalama %50 gri değilse yazı kayar → map'i %50 gri üzerine Multiply/Overlay ile kur.

### 3.7 Kromatik sapma + lens gerçekliği (Sonduck listesindeki trio)
Ayar katmanı: **Optics Compensation** (FOV 30–50, Reverse) → kopya katmanlarda **Shift Channels** ile R ve B'yi ayır, Transform Scale 100.3 / 99.7 → **Camera Lens Blur** kenarlara haritayla (radyal gradyan Blur Map) → **Add Grain** → vinyet (CC Vignette).
- Neden: gerçek lensin üç kusuru (bükülme, renk saçma, kenar yumuşaması) bir arada.

### 3.8 Şok dalgası / halka patlaması (Kramer: Shockwaves)
1. Fractal Noise (Uniform Scaling kapalı, Scale Width çok büyük → yatay çizgiler) → **Linear Wipe** ile tek kenarda keskin bant.
2. **Polar Coordinates** Rect→Polar → bant halkaya döner.
3. Linear Wipe'ın Transition Completion'ını canlandır → halka dışa büyür.
4. Turbulent Displace (kenarı yırt), Colorama/Tint (sıcak), Glow ×2, Add.
5. 3D'de kullanmak için precomp → 3D katman, yere yatır (X 90°).

### 3.9 Yıldız / hız tüneli
Fractal Noise (Contrast 400, Brightness −100, Scale Width 4000, Height 5) → Polar Coordinates → Offset Turbulence'ı canlandır (ileri akış) → CC Radial Fast Blur (Zoom) → Glow. Hyperspace / hız hissi.

### 3.10 Yağmur damlası camda (Kramer: Realistic Rain Drop)
1. `DROP_MAP` precomp: CC Particle World (*Faded Sphere* küçük damlalar, düşük hız) + aşağı akan izler (Fractal Noise dikey gerilmiş + Linear Wipe) → Levels ile sertleştir, Fast Box Blur 2–3.
2. Arka plana CC Glass (Bump Map = DROP_MAP, Displacement yüksek) ya da Displacement Map.
3. Arka planı **Camera Lens Blur** ile flu yap; damlalar net kalsın → gerçek kamera DOF'u.
4. Specular için CC Glass Light'ı düşük açıyla, Screen kopya.

### 3.11 Prosedürel parçalanma / yanma (Kramer: Disintegration)
1. `DISS_MAP`: Fractal Noise (yüksek kontrast) + Gradient Ramp Multiply → Levels ile eşik canlandır (beyaz alan büyür).
2. Ana katmana Set Matte (DISS_MAP luma, invert) → katman haritaya göre yok olur.
3. Kenar: haritanın dar bir şeridi (Simple Choker farkı veya Levels dar aralık) turuncu Fill + Glow → yanan kenar.
4. CC Particle World kenardan debris (Producer konumunu kenara bağla) + Turbulent Displace + CC Vector Blur → savrulan kül.

### 3.12 Duman / sis / bulut
Fractal Noise (*Dynamic Twist*, Contrast 80–120, Complexity 6–8, büyük Scale) → **CC Vector Blur** (*Natural*, 20–40) → Levels → maske feather 200+ → Screen, Opacity %20–50. Birden fazla katmanı farklı hızlarda ve ölçeklerde üst üste koy → derinlik (parallax).

### 3.13 Hologram / HUD
Yazı/şekil → Fill mavi-turkuaz → **Venetian Blinds** veya Grid (tarama çizgileri, ince) → Fractal Noise Block flicker'ı opacity'ye (expression) → Displacement Map hafif glitch → Glow → Echo (kısa iz) → Add.

### 3.14 Neon yazı
Yazı → Stroke/Outline → Fill parlak renk → Glow ×3 (Radius 5 / 30 / 120, artan yumuşaklık) → Gaussian kopya düşük opaklık arka plana yansıma → hafif flicker (wiggle opacity 90–100).

### 3.15 Işık izi / hız izi
Hareketli parlak öğe → **Echo** (Time −0.03, Number 10, Decay 0.75, Add) → Directional Blur → Glow. Yazı geçişlerinde kalıcı ışık çizgisi.

### 3.16 Eski film / film look
Ayar katmanı: Add Grain → Fractal Noise (çok küçük Scale, yüksek kontrast, Evolution hızlı) Multiply %10 (toz/leke) → Wave Warp çok küçük (kapı titremesi) → Curves (S + siyahları kaldır) → CC Vignette → Posterize Time 18–24.

### 3.17 Sıvı / su yüzeyi
Wave World (yükseklik haritası, precomp) → Caustics (havuz ışığı) veya Displacement Map (yüzey bükülmesi) → Exposure. Hızlı alternatif: Fractal Noise *Dynamic* + Turbulent Displace + CC Glass.

### 3.18 Kesintisiz zoom / shake geçişi
Katman → **Motion Tile** (Output Width/Height 300, Mirror Edges) → Transform (Scale/Position canlandır, Shutter Angle 360) → Directional/Radial Blur hız anında. Kenar boşluğu olmadan sert zoom/whip geçişi.

---

## 4. SonduckFilm "Top 10 / Top 5" listelerinden kısa notlar

Listede öne çıkan efektler ve SDR kullanımı:
- **CC Lens** — mercek/top etkisi; logo "içine çekilme" geçişleri.
- **Glow (composite)** — katmanlı glow (yukarıda).
- **Shift Channels** — kanal ayırma; RGB split, siyahı alfaya.
- **Optics Compensation** — lens bükülmesi; hız/zoom geçişi.
- **Camera Lens Blur** — gerçek DOF/bokeh.
- **Noise** — tane ve doku.
- **Echo** — iz ve stroboskop.
- **Motion Tile** — kenar doldurma; shake/zoom.
- **Wave Warp** — ince dalgalanma.
(Not: kullanıcının gönderdiği Short'un ("Top 5 Best Effects", SonduckFilm) içeriği metin olarak okunamadı; liste kanalın aynı dönem videolarından.)

---

## 5. Texturelabs (Brady Erickson) teknikleri

Texturelabs'in AE yaklaşımı Kramer'e benzer ama **doku ve baskı/analog estetiği** odaklı: her öğe ayrı bir ayar katmanı ya da solid, hepsi yerleşik efekt, çoğu `wiggle`/`time` ile kendi kendine canlanıyor (keyframe yok). Ayarları sitede yazılı veriyor (texturelabs.org).

### 5.1 Analog film hasarı (9 parçalı, karıştır-eşle)
Üstten alta, hepsi 16-bit comp'ta:
1. **Gate weave** (ayar katmanı): Transform, Position'da iki eksen ayrı `wiggle` (yatay hızlı-küçük, dikey yavaş), Scale ~%101,5 (kenar boşluğu gizlenir).
2. **Grain** — *test düzeltmesi:* ayar katmanında Gaussian 6 + Unsharp 300 **tüm görüntüyü** yumuşatıp hale yapar (yazı kenarlarında belirgin). Doğrusu: **%50 gri solid, Overlay, Opacity %35**: Noise %60 (Use Color Noise kapalı) → Gaussian 2 → Unsharp Mask (Amount 300, Radius 3) → tane "keskin topak" olur, görüntü bozulmaz.
3. **Çizikler** (solid, Multiply): Fractal Noise Invert açık, Contrast 400, **Brightness +150** (Invert sonra uygulandığı için pozitif → beyaz zeminde ince koyu çizgi), Uniform Scaling kapalı, Scale Width 8, Height 2000, Offset Turbulence `[value[0]+time*300, value[1]]`, Random Seed `Math.floor(time*6)`; Turbulent Displace Amount 8, Size 200, Evolution `wiggle(2,90)`. *Testte doğru göründü.*
4. **Lekeler** (solid, Multiply) — *test düzeltmesi:* "Dynamic + ters + çok yüksek kontrast" kareyi neredeyse siyaha boğdu. Çalışan: **Basic**, Invert kapalı, Contrast 500, Brightness 200, Scale 70, Complexity 3, Random Seed `Math.floor(time*25)` → beyaz zeminde seyrek koyu lekeler; CC Toner (Midtones 0.15/0.2/0.1, Shadows 0.05/0.08/0.03) koyu yeşilimsi.
5. **Hasar** (solid, Opacity %60): Fractal Noise Contrast 300, **Brightness −120** (−60 karenin üçte birini kapladı), Uniform kapalı, Scale Width 300, Height `200+wiggle(3,60)-value`, Random Seed `Math.floor(time*25)` → Extract (Black Point 40, Black Softness 20) → CC Toner yeşil. İkinci Fractal Noise (Hard Light) testte eklenmedi.
6. **Toz** (solid, Multiply): Basic, Invert açık, Contrast 400, Brightness −150, Scale 30, Random Seed `Math.floor(time*25)` → Shift Channels (Alpha ← Luminance). *Testte doğru göründü* (koyu toz). Beyaz toz istiyorsan Invert'i kapat, Screen kullan.
7. **Titreme** (ayar): Exposure'da küçük `wiggle`.
8. **Renk** (ayar): Glow (Screen, Threshold %50, çok büyük Radius ~500, Intensity ~0.2 → genel hale), Channel Mixer (mavi kanala yeşil karışımı), Lumetri Look "Cinespace 2383" (film baskı LUT'u), CC Vignette, Levels ile siyah çıkışını kaldır / beyazı düşür (soluk baskı).
9. **Işık sızması** (solid, Screen): iki büyük ölçekli Fractal Noise `time` ile, CC Toner pentaton palet (sıcak turuncu-kırmızı), orta tonlar wiggle'lı.
- *Test düzeltmesi (4 Ara 2026):* tam kare Fractal Noise'lu ışık sızması, varsayılan kontrastla bütün kareyi kaldırıp pembeye boyuyor. Çalışan: Fractal Noise Scale 900, Complexity 2, **Contrast 200, Brightness −60** (çoğu siyah → Screen'de etkisiz, yalnız birkaç sıcak leke kalır), Evolution `time*40`, Screen **%30**. Renk katmanı (8) tek başına sorunsuz; birlikte kullanınca Glow Intensity **0.1** (0.2 siyahları griye kaldırıyor). Lekeler (4) Opacity %70. Lumetri Look script ile eklenmedi (Look seçimi panelden). Tam yığın render edildi: `EFEKT_TEST/T51_FILM_HASARI.mp4`. Gate weave (`[wiggle(12,1.5)[0], wiggle(2,3)[1]]`, Transform Scale 101.5) kare başına ~1–2 px kayıyor, titreme (Exposure `wiggle(12,0.08)`) ±0.08 stop: ikisi de ölçüldü, değiştirmeye gerek yok. 16-bit comp, 1080p 5 sn render ≈ 20 sn.
- Neden işe yarıyor: her kusur ayrı katmanda → yoğunluğu tek tek ayarlanır; seed/time animasyonu her kareyi farklı yapar, tekrar eden doku hissi olmaz.

### 5.2 CC Time Blend FX — "AE'nin gizli efekti"
- Ne: önceki karelerin sonucunu biriktirir (feedback döngüsü). Efekt yığınının başına ve sonuna konur; aradaki efektler (Turbulent Displace, Offset, Transform, Blur) **her karede birikimli** uygulanır.
- Kullanım: başa CC Time Blend FX (Instance: *Paste*), araya bozucular, sona CC Time Blend FX (Instance: *Blend*, Accumulate ~%90–98). Clear: *At Start*. Sonuç: dağılan mürekkep, suluboya yayılması, kendi içine dönen duman, girdaplı geçişler.
- Tuzak: önbelleğe bağlı → zamanda geri atlarsan sonuç değişir; render baştan sırayla. Önizlemeyi her zaman baştan al.
- Texturelabs kullanımları: mürekkep/suluboya açılışı (yazı maskesi + Turbulent Displace birikimi), Turbulent Displace + Offset ile girdaplı geçiş ve duman.

### 5.3 Radyal (psikedelik) displacement
Radyal gradyan (merkez beyaz → kenar siyah) haritası + Displacement Map → görüntü merkezden dışa itilir; haritanın parlaklığını/ölçeğini canlandır → "nefes alan" ya da dışa akan görüntü. Harita yerine Fractal Noise × radyal gradyan → organik dalga.

### 5.4 CC Plastic ile fragman tipografisi
Yazıya CC Plastic: Bump Layer = yazının kendisi (ya da blurlu kopyası, softness için), ışık yukarıdan dik → kenarlarda keskin specular, gövde koyu. Üstte metal/paslı boya dokusu Overlay/Multiply, arkada sert tepe ışığı + Glow. Tek comp, birkaç katmanla "stüdyo ışıklı" fragman yazısı.

### 5.5 Diğer Texturelabs başlıkları (henüz ayar notu yok)
80'ler krom yazı (yerleşik efektlerle gradyan + flare + ışık animasyonu), Particle World ile loop partikül arka planları, CRT/analog monitör görünümü, damlayan kan (yalnız efekt + layer style), prosedürel ateş, yanma geçişi (kor + iz duman + ısı dalgası), grungy krom (PS ve AE karşılaştırmalı). Bunlar video içinde; ilk ihtiyaçta canlı kurup ayarlarını buraya ekle.

### 5.6 Photoshop tarafı
Texturelabs'in asıl ağırlığı Photoshop doku/baskı teknikleri (halftone, distress, krom, ışık-atmosfer). Photoshop köprüsü olmadığı için burada tutulmuyor; PS işi gelince ayrı not açılacak. Büyütmede Topaz (Photoshop Beta).

---

## 6. Atom için çalışma kuralları

- Haritaları **ayrı precomp** olarak kur, adlandır (`*_MAP`), gizle (shy + guide); efekt girdisi olarak bağla.
- Glow/ışık katmanları **Add/Screen**; siyah zeminli eleman → Unmult ya da Shift Channels (alpha ← luminance).
- Ağır efektler (Camera Lens Blur, CC Particle World, Fractal Noise yüksek Complexity) **en sona** ve mümkünse ayar katmanına.
- Prosedürel animasyonda keyframe yerine expression: `time*hız`, `wiggle(f,a)`, `loopOut()`; kontrolleri null'da Slider olarak topla.
- Her tarifi uyguladıktan sonra 3 farklı zamandan `ae_preview_frame` al; harita katmanını da ayrıca kontrol et.
- Tarif işe yaradıysa `ae_recipes add` ile ayarlarıyla kaydet.

## Kaynaklar
- Video Copilot blog/tutorials: Electric Energy (2008), Freaky Fractals (2011), Procedural Disintegration (2009), Shockwaves (2014), Realistic Rain Drop FX (2017), Colorful Glitch FX (2018) — videocopilot.net
- SonduckFilm "Top 10 Best Effects of 2020" (CC Lens, Glow Composite, Shift Channels, Optics Compensation, Camera Lens Blur, Noise, Echo, Motion Tile, Wave Warp)
- Light wrap: Set Matte + Fast Blur + Add yöntemi (PremiumBeat / ProVideo Coalition derlemeleri)
- Texturelabs.org (Brady Erickson): Analog Film Damage (yazılı ayarlar), Advanced Animated Ink Bleed (CC Time Blend FX), Psychedelic Radial Displacement, Movie Trailer GFX (CC Plastic), After Effects tutorial arşivi
