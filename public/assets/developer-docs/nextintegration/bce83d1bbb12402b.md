# NextIntegration — temel plan

> Çeviri durumu: Yapay zekâ destekli taslak; insan dil incelemesi bekliyor.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan kimliği:** NINT-01

**Durum:** Öneri / ertelendi — yalnız planlama.

**Tasarım referansı:** [Mevcut çalışma alanı NextIntegration](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextIntegration).

## Ne ve neden
Taşınabilir arayüz ve eşlemeler: GitHub öncelikli çalışmadan yerel ve NextLife servislerine geçiş.

## Planlanan çalışma (başlamadı)
1. Dış/iç sınırlar, sürümlü API/olay şemaları, kayıt sahipliği, kalıcı kimlik ve sağlayıcı eşlemeleri.
2. Kimliği doğrulanmış asgari yetkili adaptör, tekrar/zaman sınırı, tekrar saldırısı koruması, uyumluluk; izinsiz kısıtlı veri kopyalama yok.
3. Güvenli kapalı durum, kontrollü iki yönlü uzlaştırma, geçmişi ezmeden geçiş ve geri alma.

## Önkoşullar ve kabul
İnsan yetkilendirmesi, sorumlu, onaylı kapsam, bağımlılık ve gizlilik incelemesi, bağımsız inceleyen ve sentetik test verisi.
- Sahte GitHub ve yerel adaptör aynı sözleşmeyi kullanır; tekrarlar işi/katkıyı çoğaltmaz, izinsiz erişim ve desteklenmeyen sürüm reddedilir.
- Çevrimdışı çalışma ve uzlaştırma kaynak zamanları ile çatışmaları korur; gerçek bağlantıdan önce test.

## Sonuç ve sonraki adım
Mevcut mimari dokümantasyonu incelendi. Bu plan kod, servis, yapılandırma, erişim, dağıtım veya gerçek kabul testi yetkisi ya da gerçekleştiği iddiası değildir. Gelecekteki uygulama ve kanıtları plana bağla. [Temel sıralama](../NextLife-Framework/README.md).
