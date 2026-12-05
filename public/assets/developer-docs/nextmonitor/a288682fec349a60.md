# NextMonitor — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- NMON-A01 ve NMON-01 korunur. 27 Kasım ilk analiz, 29 Kasım 2026 ek analiz.
- Durum: Öneri, yalnız belge. P1 önceliği korunur; güvenlik önkoşulu P0. Sorumlu insan, bağımsız inceleyen ve eşikler belirlenecek.
- Murat Delen için yapay zekâ destekli önceki karar ve kaynak incelemesi; belge onayı uygulama yetkisi değildir.

## Eski çalışma ve somut durum

9 Haziran 2026 önce NextLife-Core altyapısında monitoring düşünülmüş, ardından yeniden kullanılabilir bağımsız açık kaynak yapılandırma paketi oluşturulması kabul edilmiştir. Compose, Prometheus scrape, Grafana dashboard/datasource, Loki, Promtail, OpenTelemetry, Uptime Kuma, ortak Docker ağı, lisans notları ve Alertmanager önerisi önceki çalışmalarda yer almıştır. 11 Eylül ekosisteminde NextLog hata/olay kaydı ve düzeltme sürecinden, NextMonitor canlı sağlık, performans, kaynak, bağımlılık ve uyarıdan sorumludur. NextSupport/NextDeveloper düzeltmeye, NextView insan etkisinin görünürlüğüne bağlanır. 27 Ekim modül klasörü eklenmiş, kaynak aktarılmamıştır.

[NextMonitor-Core](https://github.com/muratdelen/NextMonitor-Core) bir monitoring motorunu baştan yazmaz. İncelenen [README](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/README.md), [compose](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/docker-compose.monitor.yml), [Prometheus](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/prometheus/prometheus.yml), [OTel](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/otel/otel-collector-config.yml) ve [lisans notları](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/LICENSE-NOTICES.md) mevcut durumu belgeliyor. Tam blob kimlikleri İngilizce analizde kayıtlıdır.

| Gözlenen bileşen | Compose sürümü | İşlev |
|---|---|---|
| Prometheus | v2.55.1 | Metrik ve alarm kuralı |
| Grafana OSS | 11.3.0 | Dashboard |
| Loki | 3.2.1 | Operasyon logları |
| Promtail | 3.2.1 | Log taşıma, değişim adayı |
| OpenTelemetry Collector Contrib | 0.114.0 | Standart telemetri |
| Uptime Kuma | 1.23.16 | Erişilebilirlik kontrolü |

Bunlar gözlenen sürüm etiketleridir, güncel/onaylı imaj özeti değildir. Prometheus 15 saniye aralıkla eski statik servis hedeflerine Actuator üzerinden erişmeyi hedefliyor; güncel servis isimleri ve portlar doğrulanmalı. Ortak NextLife ağı yapılandırılmış. OTel OTLP girişlerini ve batch işlemeyi tanımlar fakat yalnız debug exporter kullanır; kalıcı telemetri akışı doğrulanmamıştır. Gözlenen compose'da Alertmanager yoktur. Alarm iletimi, tekrar önleme, eskalasyon ve iyileşme bildirimi test edilmemiştir. Geliştirme güvenlik varsayımları üretime taşınmamalı. Lisans, yama, sürüm ve SBOM incelemesi açık. Kişisel ve HCC NextMonitor uygulama belgeleri var; çalışan ürün, imaj yayını, üretim dashboard'ları veya entegrasyon kanıtı yok.

## Tasarım

- Tek merkezden tüm yetkili servis/API/veritabanı/kuyruk/container/depolama ve bağımlılık sağlığı; merkezi kurum yalıtımlı ve kurumun bağımsız kurulumu. NextConfig kurum ayarı/gizli değer referansı, NextID kimlik, NextRole kurum/ortam/servis bazlı okuma ve yönetim yetkisi. Yalıtım yalnız arayüzde değil sunucuda ve veri kaynağında.
- Servis envanteri, sorumlu, çalışma penceresi, kullanılabilirlik, yanıt süresi yüzdelikleri, hata oranı, trafik, kuyruk, CPU/RAM/disk/ağ/DB, sertifika süresi, veri güncelliği, yedek ve kurtarma. Sağlıklı, kısıtlı, kesinti, bilinmiyor/eski ölçüm ve planlı bakım ayrı. Veri gelmiyorsa sağlıklı sayılmaz; gerçek kullanıcı akışı ile basit liveness ayrılır. SLI/SLO ve alarm eşikleri sorumlu insan tarafından onaylanır.
- Güvenli Actuator/Prometheus veya OTLP, kurum/servis/ortam ve korelasyon kimliği; yüksek kardinaliteli kişisel etiket, ham içerik, parola/token yok. Kaynakta ve Collector'da redaksiyon, TLS, yetkili sorgu/dışa aktarma, ayrı servis kimliği, ağ ve yönetim portu kısıtları, yetki iptalinin testi. Gözetim veya çalışan puanlama yok.
- Alarm akışı: algıla → güncelliği doğrula → grupla/tekilleştir → önemine göre bildir → okundu/eskalasyon → gerekirse olay ve görev aç → hizmetin düzeldiğini doğrula → kapat/yeniden aç. NextNotify/NextMessage bildirim, NextLog olay ve hata geçmişi, NextTask insan işi, NextProject tekrarlayan yapısal sorun, NextFlow onaylı iş akışı. NextSecurity güvenlik, NextAudit bağımsız denetim, NextResult insan faydası. Loki teknik log tutar; NextLog'un yetkili incident kaydını çoğaltmaz. NextMonitor otomatik üretim müdahalesi veya onay atlama yapmaz.
- İzleme sisteminin kendisi de izlenir; sinyal kaybı, alarm ulaşmaması, yanlış alarm, planlı bakım, bağlantı kesilmesi ve tekrar oluşum ele alınır. Kuyruk sınırı, yeniden deneme, yedek ve doğrulanmış geri yükleme, sınıflandırılmış saklama ve dışa aktarım. Promtail için önceki analizde belirlenen Alloy veya OTel Collector geçişi karşılaştırılacak; kalıcı OTLP çıkışı, Alertmanager veya mevcut kurum alarm sistemi değerlendirilecek. Son teknoloji/sürüm seçimi yok. İngilizce varsayılan, Türkçe/Almanca/Arapça seçilebilir, erişilebilir renk dışı durum gösterimi, okunabilir grafikler ve RTL.

## Yol haritası ve insan faydası

1. Gerçek servis hedefleri, sahipler, desteklenen sürümler/lisans/SBOM, veri sınıflandırması, mimari ve güvenlik doğrulanır; kurum izolasyonu ve güvenli üretim varsayımları gerçek veri önkoşulu.
2. Sentetik kesinti, yavaşlama, kaynak tükenmesi, bağımlılık/telemetri/uyarı kaybı simülasyonları; operasyon ekranı ve alarmın doğru durum göstermesi, kurum dışı veri veya gizli değer sızıntısı olmaması, NextLog/NextTask korelasyonu; onaysız otomatik müdahale yok.
3. Promtail geçişi, kalıcı OTel çıkışı ve uyarı seçenekleri karşılaştırılır. Maliyet, kaynak, kayıp/mükerrer kayıt, saklama, portabilite, geri yükleme ve geri dönüş testleri. Kesin eşiği, sorumluyu ve bağımsız inceleyeni insan belirler.
4. Sentetik doğrulama ardından ayrı izinle gerçek hizmet pilotu. İnsan faydası: kesinti süresi, başarısız kullanıcı işlemleri, gecikme, algılama/okunma/geri kazanım süresi, tekrar eden sorun ve destek yükü; yanlış/kaçan alarm, nöbet yükü, kaynak maliyeti ve izleme sisteminin kendi sağlığı. Başlangıç değeriyle karşılaştırılır; NextResult kullanıcıya gerçekleşen faydayı bağımsız ölçer. Uptime veya kapanan alarm tek başına fayda değildir. Güvenlik ve hak ihlali kabul edilmez; belirsizlik ve zarar kayda geçirilir.

**Sonuç:** Önceki çalışmalar ve mevcut depo kanıtları korunmuştur. Yalnız analiz; kod, yayın, kurulum, erişim değişikliği, teknoloji seçimi, üretim testi veya gerçekleşen insan faydası iddiası yoktur.
