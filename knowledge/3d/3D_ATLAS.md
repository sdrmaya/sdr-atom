# 3D Atlası (After Effects 26.5x89, canlı tarama + Adobe belgeleri)

## 1. Renderer adları — TUZAK
| Script adı (`comp.renderer`) | AE 26.5 (release) | AE Beta / yeni adlandırma |
|---|---|---|
| `ADBE Advanced 3d` | **Classic 3D** | **Advanced 3D** (anlam değişti!) |
| `ADBE Calder` | Advanced 3D | — |
| `ADBE Ernst` | Cinema 4D | `ADBE Cinema 4d` |
| — | — | `ADBE Classic 3d` = Classic 3D |

- Yeni comp varsayılanı: `ADBE Advanced 3d` (26.5'te = Classic 3D).
- **Kural:** Renderer'ı adla seçme; `comp.renderers` listesine bak, `app.version`'a göre eşleştir. Advanced 3D istiyorsan 26.x release'te `ADBE Calder`.
- 3D model, environment light ya da Substance materyal eklenince AE renderer'ı kendiliğinden Advanced 3D'ye geçirir.

## 2. Script'in göremediği: renderer'a göre kullanım
Tarama, bütün Material/Light/Camera özelliklerini her renderer'da "aktif" döndürüyor (UI gizler, script gizlemez). Belgelere göre:
- **Advanced 3D:** GLTF/GLB/OBJ/FBX modeller; HDRI environment light; extrude text/shape; Adobe Standard Material (solid, precomp, text, shape). Gölge veren en fazla 8 Spot/Parallel + 1 Environment ışık.
- Advanced 3D'de **yansımayı sadece Environment Light üretir.** Hiç ışık yoksa gizli bir varsayılan environment light kullanılır; **ilk ışığı eklediğin anda bu varsayılan kapanır** → yansıma istiyorsan .HDR'li Environment Light ekle.
- Gölge kalitesi: Composition Settings > 3D Renderer > Options: Shadows Resolution (Half/Full/Double), Smoothness 1–32, Casting Box Size/Center, Fit to Scene.
- Mac: Apple silicon, macOS 12+, Metal, ≥16 GB RAM (Intel + entegre GPU desteklenmez).
- Script ile materyal atama (`setMaterialOverride`, `isMaterialSource`) **AE Beta 27.1x52+** ile geldi; 26.5 release'te yok.

## 3. Material Options (solid/text/shape 3D) → Adobe Standard Material karşılığı
- Ambient ≈ emissive (diğer objeleri aydınlatmaz) · Diffuse = Base Color · Specular Intensity = specular level · Specular Shininess = ters roughness (doğrusal değil, etkisi orta değerlerde) · Metal = yansıma rengini yüzey rengine boyar.
- **2D görünümü birebir korumak:** Ambient 100, Diffuse 100, Specular Intensity 0, Shininess 0, Metal 0.
- Fiziksel düşüş için ışık Falloff = Inverse Square Clamped.

| Özellik | matchName | Varsayılan | Aralık |
|---|---|---|---|
| Casts Shadows | `ADBE Casts Shadows` | 0 |  |
| Light Transmission | `ADBE Light Transmission` | 0 | 0..100 |
| Accepts Shadows | `ADBE Accepts Shadows` | 1 |  |
| Accepts Lights | `ADBE Accepts Lights` | 1 |  |
| Shadow Color | `ADBE Shadow Color` | [0, 0, 0, 1] | -3921568.62745098..3921568.62745098 |
| Appears in Reflections | `ADBE Appears in Reflections` | 1 |  |
| Ambient | `ADBE Ambient Coefficient` | 100 | 0..100 |
| Diffuse | `ADBE Diffuse Coefficient` | 50 | 0..100 |
| Specular Intensity | `ADBE Specular Coefficient` | 50 | 0..100 |
| Specular Shininess | `ADBE Shininess Coefficient` | 5 | 0..100 |
| Metal | `ADBE Metal Coefficient` | 100 | 0..100 |
| Reflection Intensity | `ADBE Reflection Coefficient` | 0 | 0..100 |
| Reflection Sharpness | `ADBE Glossiness Coefficient` | 100 | 0..100 |
| Reflection Rolloff | `ADBE Fresnel Coefficient` | 0 | 0..100 |
| Transparency | `ADBE Transparency Coefficient` | 0 | 0..100 |
| Transparency Rolloff | `ADBE Transp Rolloff` | 0 | 0..100 |
| Index of Refraction | `ADBE Index of Refraction` | 1 | 1..5 |

## 4. Geometry Options
Solid/precomp: Curvature + Segments (eğik düzlem). Text/Shape: Extrusion + Bevel.
| Özellik | matchName | Varsayılan | Aralık |
|---|---|---|---|
| Curvature | `ADBE Plane Curvature` | 0 | -100..100 |
| Segments | `ADBE Plane Subdivision` | 4 | 2..256 |
| Bevel Style | `ADBE Bevel Styles` | 1 | 1..4 |
| Bevel Direction | `ADBE Bevel Direction` | 1 | 1..2 |
| Bevel Depth | `ADBE Bevel Depth` | 2 | 0..1000 |
| Hole Bevel Depth | `ADBE Hole Bevel Depth` | 100 | 0..100 |
| Extrusion Depth | `ADBE Extrsn Depth` | 0 | 0..10000 |

## 5. Kamera — Camera Options
| Özellik | matchName | Varsayılan | Aralık |
|---|---|---|---|
| Zoom | `ADBE Camera Zoom` | 2666.667 | 1.. |
| Depth of Field | `ADBE Camera Depth of Field` | 0 |  |
| Focus Distance | `ADBE Camera Focus Distance` | 2666.667 | 0.. |
| Aperture | `ADBE Camera Aperture` | 25.309 | 0.. |
| Blur Level | `ADBE Camera Blur Level` | 100 | 0.. |
| Focus Area Width | `ADBE Camera Focus Area Width` | 0 | 0.. |
| Near, Far Blur Level | `ADBE Camera Split Blur Level` | [100, 100] | 0.. |
| Iris Shape | `ADBE Iris Shape` | 1 | 1..10 |
| Iris Rotation | `ADBE Iris Rotation` | 0 |  |
| Iris Roundness | `ADBE Iris Roundness` | 0 | 0..100 |
| Iris Aspect Ratio | `ADBE Iris Aspect Ratio` | 1 | 0.00999999977648..100 |
| Iris Diffraction Fringe | `ADBE Iris Diffraction Fringe` | 0 | 0..500 |
| Highlight Gain | `ADBE Iris Highlight Gain` | 0 | 0..100 |
| Highlight Threshold | `ADBE Iris Highlight Threshold` | 1 | 0..1 |
| Highlight Saturation | `ADBE Iris Hightlight Saturation` | 0 | 0..100 |

## 6. Işık — Light Options
Türler (`light.lightType = LightType.X`): PARALLEL, SPOT, POINT, AMBIENT, **ENVIRONMENT** (hepsi 26.5'te script ile eklenebildi). Script bütün türlerde aynı özellik listesini gösterir; UI'da türe göre gizlenir (ör. Cone yalnız Spot, Source/Background yalnız Environment).
| Özellik | matchName | Varsayılan | Aralık |
|---|---|---|---|
| Background Visible | `ADBE Light Backgd Visible` | 0 |  |
| Background Opacity | `ADBE Light Backgd Opacity` | 100 | 0..100 |
| Background Blur | `ADBE Light Backgd Blur` | 0 | 0..100 |
| Intensity | `ADBE Light Intensity` | 100 |  |
| Color | `ADBE Light Color` | [1, 1, 1, 1] | -3921568.62745098..3921568.62745098 |
| Cone Angle | `ADBE Light Cone Angle` | 90 | 0..180 |
| Cone Feather | `ADBE Light Cone Feather 2` | 50 | 0..100 |
| Falloff | `ADBE Light Falloff Type` | 1 | 1..3 |
| Radius | `ADBE Light Falloff Start` | 500 | 0.. |
| Falloff Distance | `ADBE Light Falloff Distance` | 500 | 0.. |
| Casts Shadows | `ADBE Casts Shadows` | 0 |  |
| Shadow Darkness | `ADBE Light Shadow Darkness` | 100 | 0.. |
| Shadow Diffusion | `ADBE Light Shadow Diffusion` | 0 | 0.. |

## 7. Transform (3D)
| Özellik | matchName | Varsayılan | Aralık |
|---|---|---|---|
| Anchor Point | `ADBE Anchor Point` | [250, 250, 0] |  |
| Position | `ADBE Position` | [960, 540, 0] |  |
| X Position | `ADBE Position_0` | 0 |  |
| Y Position | `ADBE Position_1` | 0 |  |
| Z Position | `ADBE Position_2` | 0 |  |
| Scale | `ADBE Scale` | [100, 100, 100] |  |
| Orientation | `ADBE Orientation` | [0, 0, 0] |  |
| X Rotation | `ADBE Rotate X` | 0 |  |
| Y Rotation | `ADBE Rotate Y` | 0 |  |
| Z Rotation | `ADBE Rotate Z` | 0 |  |
| Opacity | `ADBE Opacity` | 100 | 0..100 |
| Appears in Reflections | `ADBE Envir Appear in Reflect` | 1 |  |

## 8. Henüz taranmadı
- 3D model katmanı (GLB/OBJ/FBX) ve parametric mesh özellikleri — bir model içe aktarılınca `ae_effect_probe` benzeri canlı tarama yapılacak.
- Advanced 3D render options'ın script erişimi.
