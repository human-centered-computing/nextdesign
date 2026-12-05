# NextRole — temel plan

> Çeviri durumu: Yapay zekâ destekli taslak; insan dil incelemesi bekliyor.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan kimliği:** NROLE-01

**Durum:** Öneri / ertelendi — yalnız planlama.

**Tasarım referansı:** [Mevcut çalışma alanı NextRole](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextRole).

## Ne ve neden
Kapsamlı rol yetkileri, görev ayrılığı, bireysel insan kararı ve bağımsız inceleyenler.

## Planlanan çalışma (başlamadı)
1. NextRole/Core sözleşmeleri; rol kimliği, kaynak/eylem/proje kapsamı, sona erme, delege, iptal, çıkar çatışması.
2. NextDeveloper rollerini dar kapsama eşle; ajana yönetici, korumalı dal yazma veya üretim yetkisi verme; insan son onayı ayrı.
3. Servis sınırında yetki kontrolü ve bağımsız negatif testler.

## Önkoşullar ve kabul
İnsan yetkilendirmesi, sorumlu, onaylı kapsam, bağımlılık ve gizlilik incelemesi, bağımsız inceleyen ve sentetik test verisi.
- Yanlış proje, eski/iptal/izinsiz yetki, kendi onayı, yükseltme ve çatışan inceleyen reddedilir; yetki hizmeti yoksa kapalı.
- Sentetik görevde ayrı inceleyen/onaylayan kimlikleri ve denetim kanıtı; tasarım çalışan kontrol değildir.

## Sonuç ve sonraki adım
Mevcut mimari dokümantasyonu incelendi. Bu plan kod, servis, yapılandırma, erişim, dağıtım veya gerçek kabul testi yetkisi ya da gerçekleştiği iddiası değildir. Gelecekteki uygulama ve kanıtları plana bağla. [Temel sıralama](../NextLife-Framework/README.md).

## 2026-12-01 — all-module catalog delivery

45 declared modules / 229 permission contracts; local Docker verification completed. Planned permissions are not implemented services. [Current analysis](ANALYSIS.md) · [Requirement/source/test evidence](DELIVERY-EVIDENCE.md). Eleven service regressions and the shared 41-test frontend suite pass. Independent review, main merge and production release remain pending.
