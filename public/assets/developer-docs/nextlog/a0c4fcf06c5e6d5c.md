# NextLog — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan: NLOG-A01 ve NLOG-01 korunur; 27 Kasım 2026 ilk analiz, 29 Kasım 2026 ek çalışma.
- Durum: Öneri, yalnız analiz. Öncelik: P0 (bağımlılık kaynaklı; kesin takvim yok).
- Karar: HCC insan sorumlusu; Murat Delen'in belge onayı, bağımsız teknik/hak incelemesi ve uygulama yetkisi ayrı. Yapay zekâ destekli kaynak ve geçmiş karar incelemesi.

## Önceki çalışmalar ve mevcut kanıt

12 Haziran 2026 çalışmasında NextLog'un özel, bağımsız Java 25/Spring Boot/Maven/PostgreSQL/Flyway Core ürünü olması ve NextLife tarafından kullanılması tanımlanmıştı. Kullanıcı GHCR imaj dağıtımını onaylamıştı. Önceki sohbetlerde incident oluşturma, detay, çözüm, okunma/aksiyon geçmişi, filtreleme/sayfalama ve lazy-loading düzeltmesi bildirildi; bildirilen `5f7f9b73fab6946995946e0c48395c3790e5e4` sürümü bu incelemede alınamadı. NextID olay dinleyicisinin entegrasyonu o aşamada tamamlanmış üretim kurulumu değildi. 11 Eylül 2026 notları; giriş, işlem, hata, güvenlik ve sistem olaylarının merkezileştirilmesini, geliştiriciye iletim ile okunma, inceleme, düzeltme ve kapanış takibini tanımlar. Kasım kararları: NextLog olay kaydeder, NextMonitor sağlık/performans izler, NextAudit bağımsız denetler, NextSecurity risk ve koruma kontrollerini yönetir. Analiz NextRoadmap'te, geliştirme ayrı ürün deposunda yapılır.

- [Core katalog](https://github.com/human-centered-computing/nextlife-framework/blob/main/Core/README.md) kişisel [NextLog-Core f8b19a813c419a636af01ccd95b5c187473301f2](https://github.com/muratdelen/NextLog-Core/commit/f8b19a813c419a636af01ccd95b5c187473301f2) revizyonunu gösterir. Bu sürümün [README'si](https://github.com/muratdelen/NextLog-Core/blob/f8b19a813c419a636af01ccd95b5c187473301f2/README.md) incelendi: Spring Boot, JPA, PostgreSQL, Flyway, JWT resource server, OpenAPI, SSE ve Angular istemci. Gözlenen POM Spring Boot 3.5.0 ve 0.1.0-SNAPSHOT tanımlar. Yama, lisans, uyumluluk ve bağımlılık incelemesi gereklidir.
- [NextLife kişisel uygulaması](https://github.com/muratdelen/NextLife/tree/main/apps/NextLog) merkezi toplama, indeksleme ve sorgulamayı tanımlar. Gözlenen [compose](https://github.com/muratdelen/NextLife/blob/HEAD/docker-compose.yml) yerel build/imaj ve NextID/NextRole/NextDocs olay bağlantılarını içeriyor. Bu, eski GHCR kararıyla farklı; mevcut yayın, imaj özeti ve çalışan entegrasyon doğrulanmadı. Yeniden üretilebilir sabit sürümle GHCR yayın modelinin doğrulanması gerekiyor.
- [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextLog) uygulama belgesidir, aktarılmış/çalışan ürün değildir. Core geliştirme yapılandırmasındaki gevşek güvenlik ayarları üretim için uygun değil; gizli değerler buraya taşınmadı.

## İşlevler ve kapsam

Mevcut Core'u ve API sözleşmesini koruyup doğrula; sıfırdan yazma.

| Mevcut belgelenen alan | İşlev |
|---|---|
| audit_events | Giriş/çıkış, hatalı giriş, MFA, hesap, yetki/grup ve yönetim/güvenlik olayları, kaynak, aktör, durum ve zaman. |
| application_logs | Yapılandırılmış servis/uygulama kayıtları; TRACE, DEBUG, INFO, WARN, ERROR, CRITICAL düzeyleri. |
| developer_incidents | Hata oluşturma, detay, canlı SSE, OPEN, READ, IN_PROGRESS, FIXED, RESOLVED, IGNORED, REOPENED durumları. |
| incident_actions | Okunma, görevlendirme, inceleme, düzeltme, çözüm, yeniden açma ve gerekçeli aksiyon geçmişi. Atama ve tüm geçişlerin gerçek davranışı test edilecek. |
| Sorgu ve ekranlar | Modül, aktör, IP (kısıtlı), durum/seviye/tarih ve request/correlation filtreleri, sayfalama; özet, modül/günlük sayılar, hata eğilimi, son/hatalı giriş, yönetim, şüpheli IP ve MFA ekranları. |
| Entegrasyon | Mevcut audit, incident, action/read/start/resolve/reopen/ignore, uygulama logu, dashboard/güvenlik API'leri ve SSE; NextID normalizasyonu, NextRole/NextDocs üreticileri. |

NextID kim ve hangi gruba ait sorularını; NextRole kişinin/grubun/servis hesabının kurum-modül-kaynak bazında yetkisini çözer. NextConfig gizli olmayan kurum ayarı ve gizli değer referansını yönetir. NextLog kaydeder ve ilişkilendirir; NextMonitor sağlık ölçer ve olay tetikleyebilir. NextNotify/NextMessage sorumlu kişiyi haberdar eder, NextTask düzeltme görevini yönetir, NextProject tekrarlayan yapısal sorunları çözer. NextSecurity kontrolleri, NextAudit bağımsız kanıt denetimini, NextDeveloper geliştirmeyi yönetir. NextContribution emek görünürlüğünde ayrı kanıt kullanır; günlük sayısıyla kişi puanlanmaz. NextResult gerçek insan faydasını ölçer. Aynı ürün hem merkezi kurum yalıtımlı hem kuruma özel bağımsız kurulumu destekler; yetkisiz kurumlar arası arama yoktur.

## Olay ve güvenlik modeli

- Sürümlü kayıt şeması: olay/tekrar önleme ID'si, doğrulanmış kurum, üretici, ortam ve modül; kategori, seviye, eylem/durum, olay ve alınma UTC zamanı; mümkün olan en az aktör/kaynak referansı, request/trace/correlation ID ve temiz metadata. Şema, boyut, kimlik, yetki ve zaman sapması kontrolü; yeniden deneme, kuyruk sınırı, tekrar tespiti, kayıp ve replay görünürlüğü. Ham istek/yanıt gövdeleri yasak; serbest hata metni temizlenir.
- Üreticiye özel servis kimliği, TLS, kapsamlı yetki, anahtar/token dönüşümü, hız sınırı; kalıcı ortak yazma anahtarı yerine ayrı kimlikler. Okuma, SSE, dışa aktarma ve yönetim için NextID ve NextRole ile sunucu tarafında kurum/kaynak bazlı kontrol; yetki kalkınca canlı akış da kesilmeli. Anonim erişim, tanıtım parolası ve üretimde açık veritabanı portu olmamalı.
- Parola, token, çerez, kişisel kimlik, e-posta ve hassas içeriğin kaynaktan itibaren maskelenmesi gerekir; belgelenen maskeleme gerçek iç içe/kodlanmış veriyle test edilmeli. IP/kimlik gibi veriler yalnız gerekçeli güvenlik amacıyla kısıtlı; iletişim içeriği ve gözetim toplanmamalı. Personel puanlama, suçlama ve performans çıkarımı log hacmiyle yapılmaz. Saklama süresi veri sınıfı ve amaç bazında onaylanır; silme, hukuki muhafaza, düzeltme, dışa aktarma ve yedeklerin yaşam döngüsü belirlenir.
- Yazma, hassas okuma, incident yönetimi ve bağımsız denetim ayrılır. Erişim/dışa aktarma/yönetim kayıtları tutulur. Orijinal kayıt değiştirilmeksizin düzeltme referansı, bütünlük denetimi, şifreleme, kontrollü yedekleme ve doğrulanmış geri yükleme. Değiştirilemezlik iddiası test olmadan yapılmaz.
- Akış: algıla → sınıflandır/tekilleştir → bildir/okundu → sorumluya ata (gerekirse NextTask) → incele → düzelt → hizmetin düzeldiğini doğrula → kapat → gerekirse yeniden aç. Zaman, sorumlu, gerekçe, düzeltme referansı, kanıt ve tekrar durumu kaydı. IGNORED için yetki ve gerekçe şart. Teknik düzeltme kullanıcı faydasının kanıtı değildir.
- Mevcut PostgreSQL tabanlı olay/incident iş akışı korunarak OpenTelemetry Collector ve Loki yüksek hacimli operasyon logları için alternatif olarak değerlendirilir; yerel/no-build seçenek ile hacim, maliyet, bakım, lisans, gizlilik, aktarım ve geri yükleme karşılaştırılır. Seçim yapılmadı. İngilizce varsayılan, Türkçe/Almanca/Arapça seçilebilir; erişilebilir filtre, bildirim, renk dışı durum gösterimi, RTL.

## Yol haritası ve insan faydası

1. P0: Gerçek kaynak sürümü, önceki GitHub/GHCR ve listener kararları, lisans/SBOM, güvenlik ve sorumluluk matrisi; GHCR-yerel build farkını araştır.
2. P0: Üretici kimliği, kapalı varsayılan güvenlik, kurum izolasyonu (sorgu, SSE, dashboard, export), redaksiyon, tekrar/kayıp, hız sınırı, saklama, bütünlük ve geri yüklemeyi sentetik veriyle test et. Gizli/hassas verinin yetkisiz açığa çıkması kabul edilemez.
3. P0: Mevcut incident akışını, NextID normalizasyonunu, NextRole/NextDocs sözleşmelerini ve geçmişi doğrula. Sürüm uyumluluğu ve kontrollü geri dönüş.
4. P1: NextMonitor/NextNotify/NextMessage/NextTask bağlantıları, alternatif karşılaştırması, sabit imaj sürümü, erişilebilirlik ve bağımsız denetim. Uygulama için ayrı insan onayı.

**İnsan faydası:** Kullanıcı, destek personeli ve geliştirici için kesinti süresi, hatanın algılanması/okunması/teşhisi/çözümü için geçen süre, tekrar eden iş ve hata, yanlış alarm yükü; güvenlik ve haklar için kayıp/mükerrer kayıt, redaksiyon başarısızlığı, yetkisiz erişim ve aşırı veri toplama; kaynak maliyeti ve geri yükleme başarısı. Önce başlangıç değeri, ölçüm penceresi ve kabul eşiği sorumlu insanla belirlenir. NextResult etkilenen kullanıcılardan ve kanıttan gerçekleşen faydayı bağımsız değerlendirir. Log sayısı veya kapatılan iş sayısı fayda demek değildir. Belirsizlik, zarar ve sınırlamalar kaydedilir; çözümlenmemiş hak/güvenlik ihlalleri kabul edilmez.

**Sonuç:** Erişilebilen eski sohbet ve belge kararları ile depo kanıtı korundu. Geçmişte bildirilen her iş çalışıyor sayılmadı. Uygulama, yayın, kurulum, yetki değişikliği, test ve gerçek insan faydası doğrulaması yapılmadı. Sorumlu, bağımsız inceleyen ve kesin eşikler henüz atanmadı.
