# NextDesign

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

## NextDesign nedir?

NextLife'ın tüm HCC projelerine hizmet veren bağımsız kullanıcı deneyimi, arayüz tasarımı ve erişilebilirlik çalışma alanıdır. İnsan ihtiyaçlarını ve görevlerini araştırır, özgün arayüzler tasarlar; kullanılabilirlik, kapsayıcılık ve yerelleştirmeyi değerlendirir.

**Durum:** Özel kuruluş dokümantasyonu çalışma alanı; çalışan servis, konuşlandırılmış ajan, yetki, doğrulanmış proje sonucu veya otomatik kural uygulaması söz konusu değildir.

## Rol ve çalışma standartları

[NextDeveloper](https://github.com/human-centered-computing/nextdeveloper) içindeki **UX/UI Tasarımcısı** rolü burada yetkilendirilmiş insan, yapay zekâ veya hibrit olarak çalışır. İnsan sorumluluğu, bağımsız inceleme ve insan onayı gereklidir.

- Yetkilendirilmiş kullanıcı araştırması, görev akışları, bilgi mimarisi ve tasarım alternatifleri.
- Ürüne özgü tasarım kimliği, bileşenler, erişilebilirlik, duyarlı tasarım, klavye kullanımı ve dil/yerelleştirme gereksinimleri.
- Onam ve kişisel veri minimizasyonuyla prototip ve kullanılabilirlik değerlendirme kayıtları; kanıt ve tasarım sürümlerine bağlantılar.
- Tasarım konseptinin insan onayı; bağımsız kabul testleri için HCTA, teknik mimar ve NextSecurity ile koordinasyon.

NextRoadmap gereksinimleri, NextDesign UX/UI tasarım çalışmaları ve kanıtlarını yönetir. Ürün depoları varlıkları ve uygulamayı, NextSecurity bağımsız kabul doğrulamasını yönetir. Tescilli arayüzler kopyalanmaz.

## Proje çalışma alanları ve iş akışı

- Her projenin/modülün sabit kimliği ile kökte tek klasör kullanılır. Yetkilendirilmiş çalışma başladığında klasör oluşturulup burada listelenir; sonraki güncellemelerde aynı klasör kullanılır. Yinelenen veya boş proje klasörleri oluşturulmaz.
- Önce onaylı [NextRoadmap](https://github.com/human-centered-computing/nextroadmap) proje analizi ve ilgili HCC politikaları okunur. [Çalışma kayıt şablonu](templates/WORKSPACE.md) kullanılır.
- Kapsam, rol, sorumlu insan, kesin kaynak sürümü, kanıt, karar, kısıtlar, ölçülebilir kabul ve insan faydası, bağımsız inceleme ve gerekli insan onayı kaydedilir. Kapsamı belirli değişiklikler incelenebilir PR'larla sunulur.
- Gizli bilgiler, kişisel veriler ve hassas kanıtlar olağan Git geçmişinde tutulmaz; yetki dahilinde erişim kontrollü kanıta bağlantı verilir. Kendi çalışmasını onaylama, kapsamı sessizce genişletme ve kanıtsız sonuç iddiası yasaktır.

## Ortak tasarım temeli

- [Tasarım sistemi](DESIGN-SYSTEM.md) — ilkeler, katmanlar, durumlar, duyarlı tasarım, yerelleştirme ve yönetişim.
- [Tasarım belirteçleri](TOKENS.md) — temalar ve uygulamalar için anlamsal token sözleşmesi.
- [Bileşen sözleşmesi](COMPONENTS.md) — asgari yeniden kullanılabilir bileşen kümesi ve etkileşim gereksinimleri.
- [Erişilebilirlik](ACCESSIBILITY.md) — varsayılan olarak erişilebilir tasarım gereksinimleri ve doğrulama kanıtları.
- [Tasarım inceleme şablonu](templates/DESIGN-REVIEW.md) — insan merkezlilik, erişilebilirlik, yerelleştirme ve devir kontrol listesi.

## Projeler

Henüz projeye özel çalışmaya başlanmamıştır.

## Ortak politika

[Mühendislik standartları](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md) · [Yapay zekâ yönetişimi](https://github.com/human-centered-computing/.github/blob/main/AI-GOVERNANCE.md) · [Güvenlik](https://github.com/human-centered-computing/.github/blob/main/SECURITY.md).

İngilizce esas sürümdür. Kök README dosyaları dört dilli standarda uyar. Depo özeldir; gelecekte yayın ve lisanslama uygun inceleme gerektirir. Yayın veya lisans hakkı verildiği anlamına gelmez.
