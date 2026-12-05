# NextFlow — temel plan

> Çeviri durumu: Yapay zekâ destekli taslak; insan dil incelemesi bekliyor.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Plan kimliği:** NF-01

**Durum:** Öneri / ertelendi — yalnız planlama.

**Tasarım referansı:** [Mevcut çalışma alanı NextFlow](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextFlow).

## Ne ve neden
Kalıcı, yapılandırılabilir iş akışı yönetimi; proje yetkisini veya model sağlayıcılarını tekrarlama.

## Planlanan çalışma (başlamadı)
1. Java durum makinesi ve kalıcı iş akışı adaylarını ADR ile karşılaştır; yeniden başlatma, zamanlama, taşınabilirlik, maliyet ve bakım.
2. Sürümlü geçiş kuralları, görev referansları, değişmez karar, sınırlı tekrar, idempotent olay/outbox ve insan kontrolü.
3. Kesintide iptal, duraklatma, eskalasyon ve uzlaştırma; başarısız/bekleyen inceleme otomatik ilerlemez.

## Önkoşullar ve kabul
İnsan yetkilendirmesi, sorumlu, onaylı kapsam, bağımlılık ve gizlilik incelemesi, bağımsız inceleyen ve sentetik test verisi.
- Yeniden başlatma sonrası toparlanma, tekrar/sırasız geçiş reddi, denetim geçmişi, eksik önkoşulda bloke durum.
- Bağımsız sentetik testte başarısız/eski onay ilerlemez; sağlayıcı değişimi akış kuralını değiştirmez.

## Sonuç ve sonraki adım
Mevcut mimari dokümantasyonu incelendi. Bu plan kod, servis, yapılandırma, erişim, dağıtım veya gerçek kabul testi yetkisi ya da gerçekleştiği iddiası değildir. Gelecekteki uygulama ve kanıtları plana bağla. [Temel sıralama](../NextLife-Framework/README.md).
