# NextCollect — periyodik veri toplama analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan: NCOLLECT-A01 — 30 Kasım 2026.
- Durum: Öneri, yalnızca analiz. Kurucu bağımsız özel NextCollect deposu oluşturulmasını ve periyodik olarak veri alıp kaydetme amacını belirledi. Kaynak bağlantısı, canlı veri alımı, veri erişimi, geliştirme, satın alma veya kurulum bu kayıtla yetkilendirilmez.
- Karar sahibi: HCC insan sorumlusu; veri/kaynak sahibi, uygulama sorumlusu ve bağımsız inceleyici belirlenecektir.
- Kanıt: [NextCollect](https://github.com/human-centered-computing/nextcollect) · [Framework tanımı](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextCollect) · [NextIntegration](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextIntegration/README.md) · [NextData](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextData/README.md) · [NextForm](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextForm/README.md) · [NextStorage](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextStorage/README.md). 30 Kasım 2026 tarihinde kişisel NextLife uygulama klasöründe tam olarak NextCollect adlı bir girdi görülmedi; bu tam tarihsel envanter değildir.
- Kaynak: Kurucunun modül tanımı; yapay zekâ destekli analiz önerisi.

## İnsan ihtiyacı ve sınırlar

Tekrarlanan manuel veri alımını azaltmak; yetkili kurum çalışanlarının ve etkilenen insanların değişimleri, sonuçları, eskimiş veya eksik veriyi anlayabilmeleri için güvenilir zaman serileri oluşturmak. Meşru amaç ve açık kaynak yetkisi olmadan insanları izlememek; periyodik toplamayı yetki genişletme, her alanı toplama veya ikinci bir asıl veri kaynağı yaratma izni saymamak. NextForm insanın form üzerinden veri girişini; NextData yapılandırılmış verinin yönetişimini; NextStorage dosya/nesne saklamayı; NextIntegration ortak bağlantıları yönetir. NextCollect zamanlama, görev tanımı, kontrol noktası, toplama geçmişi ve kaynak bilgisini yönetir.

## Önerilen mimari ve alternatifler

Manuel veya kaynak sistemin mevcut dışa aktarma zamanlaması, yetkili bağlantılarla yerel zamanlayıcı ve mevcut açık kaynak orkestrasyon aracını yeniden kullanma/uyarlama seçenekleri karşılaştırılacaktır. Teknoloji ve Core seçimi yapılmadı; NextOpenSource ve NextArchitecture güncel desteklenen sürümleri, lisans/edisyonları, bağımlılıkları, güvenlik, bakım, erişilebilirlik, maliyet ve geliştirmeme alternatiflerini inceleyip insan onaylı mimari karar önermelidir.

1. Kurum bazında yetkili kaynak, salt okunur kimlik bilgisi referansı (NextConfig), izinli alanlar, amaç, sorumlu, zaman periyodu/saat dilimi, saklama süresi, kayıt hedefi ve şema tanımlanır.
2. Benzersiz görev/çalışma oluşturulur, işlem izolasyonu sağlanır; NextIntegration ile sayfalı/artımlı veri alınır. UTC kaynak/olay zamanı, toplama zamanı, çalışma ve kaynak kimliği, şema sürümü kaydedilir.
3. Doğrulama ve normalizasyon yapılır; geçersiz kayıtlar erişim sınırlarıyla karantinaya alınır; izinli alanlar NextData veya dosyalar NextStorage üzerinden kaydedilir. Kaynak kimliği/sürümü veya kararlaştırılmış zaman penceresiyle tekrar önlenir; kalıcı yazım sonrası kontrol noktası ilerletilir.
4. Sınırlı yeniden deneme, gecikmeli tekrar, kaçırılan periyot, kısmi hata ve kontrollü geçmişe dönük toplama yönetilir. Son başarı, veri güncelliği, hata türü ve kayıt sayıları gizli bilgi veya hassas veri yazmadan günlüğe alınır.
5. NextID/NextRole kişi ve servis erişimini; NextLog/NextMonitor izlemeyi, NextNotify kalıcı hata bildirimlerini, NextAudit bağımsız kanıtı sağlar. Saklama, silme, düzeltme, kaynak erişimini iptal ve veri sorumluluğu belirlenir. Kimlik bilgileri depoya yazılmaz. NextReport/NextResult sadece izinli kanıtlardan yararlanabilir.

## Önerilen yol haritası (geliştirme yetkisi değildir)

- Kaynak türlerini, erişim ve veri işleme yetkilerini, etkilenen grupları ve manuel başlangıç ölçütlerini envanterle. Veri sahibi, saklama süresi, zaman boyutları, örnekleme, şema, saklama ve hata davranışını belirle.
- Alternatifleri karşılaştır, onaylı bileşen sürümlerini sabitle, riskleri ve bağımsız insan incelemesini kaydet.
- Sentetik verilerle küçük, geri alınabilir çevrimdışı pilot öner; periyot toleransı, güncellik, veri tamlığı, toparlanma, manuel emek ve kaynak sınırlarını önceden tanımla. Gerçek veri öncesinde amaç/haklar ve kaliteyi incele.
- Açık geliştirme yetkisi sonrası bağımsız ürün deposunda uygula ve test et; güvenli kurumsal yapılandırma NextConfig'te kalır.
- Beklenen, gözlemlenen ve bağımsız doğrulanan insan faydasını ayır; sonuç ve sınırlamaları doğrula.

## Önerilen kabul ölçütleri

Belirlenen periyotta alım, doğru saat dilimi/UTC ve kaynak bilgisi, yeniden deneme ve başlatmada tekrarsız kayıt, kalıcı kayıt kaybı olmaması, kesinti sonrası kontrol noktası kurtarma, eksik/kısmi çalışmaların görünürlüğü, hatalı veri yönetimi, sınırlı yeniden deneme, kurum izolasyonu, yetkisiz kaynak/görev erişiminin reddi, gizli bilgisiz günlükler, saklama/silme politikası ve kontrollü geçmiş alımı gösterilmelidir. Manuel dakika, güncellik/tamlık ve işletim yükünü başlangıç ölçüt ve önceden belirlenen eşiklerle karşılaştır; gerçek faydalananları, mahremiyet/izleme, iş yükü ve kaynak zararlarını değerlendir. Kritik hak ve güvenlik sorunları yayını engeller. Çalışan servis veya ölçülmüş insan faydası henüz yoktur.
