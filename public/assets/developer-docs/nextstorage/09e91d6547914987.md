# NextStorage — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan: NST-A01; NSTO-01 ve önceki kilometre taşları korunur.
- Durum: Öneri, yalnız analiz (27.11.2026, 29.11.2026 ek analizi).
- Öncelik: P0; sorumlu uygulama sahibi ve bağımsız inceleyici belirlenecek.
- Kaynak: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextStorage) · [kişisel Core](https://github.com/muratdelen/NextStorage-Core) · [kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextStorage) · [Yol haritası](README.md) · [MinIO](https://github.com/minio/minio) · [SeaweedFS](https://github.com/seaweedfs/seaweedfs) · [Garage](https://github.com/deuxfleurs-org/garage).

## Önceki analiz
Korumalı nesne depolama ve güvenli iletim; fayda önce tanımlanır ve sonra bağımsız doğrulanır. Core MinIO imajını yeniden yayımlar; önceki analiz üst kaynağın arşivlendiğini kaydetti. SeaweedFS (Apache-2.0) ve Garage (AGPLv3) aday, MinIO incelenen taşıma başlangıcı olarak korunur. S3 sağlayıcı bağdaştırıcısı, nesne bazlı izin, şifreleme/saklama, sürümlü dışa aktarma/geri yükleme; NextID, NextRole, NextArchive bağımlılıkları. Kesin sürüm, kaynak geçmişi, lisans/bağımlılık, güvenlik, maliyet, bakım, erişilebilirlik, gizlilik, taşınabilirlik ve alternatifler incelenir; insan onaylı ADR, sentetik/izinli pilot, başlangıç, yararlanıcılar, kabul eşikleri ve bağımsız inceleyici uygulamadan önce belirlenir. S3, süreli erişim, parçalı yükleme, sürüm/yaşam döngüsü, kurtarma ve taşıma eşdeğerliği test edilir. Beklenen/gözlenen/bağımsız doğrulanan fayda, zarar, maliyet, belirsizlik ayrı; çözülmemiş hak/güvenlik sorunları kabul edilmez. Klonlama, derleme, lisans görüşü, taşıma veya dağıtım yapılmış değildir.

## 29.11.2026 ek analizi — güvenli depolama, erişim ve kurtarma

**Kapsam:** Kurucu NextConfig (#29) sonrasında NextStorage analizine geçilmesini onayladı. Mevcut çalışmalar korunur; gerçek veri erişimi, taşıma, sağlayıcı seçimi, kod, izin veya dağıtım yetkisi değildir.

**Doğrulanan durum:** [Framework NextStorage](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextStorage/README.md) (blob `7c5b6f7030614fd1d57ae50b05e359f7c787b78d`), [NSTO-01](README.md) (`eb492f6996cc5588177875286ec3bb1d8a8838f2`), [kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextStorage) README (`f17dfd59ab07794f2cc3d9ffca7316516486d94a`) ve [NextStorage-Core](https://github.com/muratdelen/NextStorage-Core/blob/main/README.md) (`042f5e4faaf5e49547981a55aa9060337e8c9e5a`). Kişisel Core mevcut, `ghcr.io/muratdelen/nextstorage-core` altında MinIO imajı yeniden yayını belgeli; ayrı depolama uygulaması değil. README örneği güvenli üretim ayarı değildir; uygun sır, ağ ve kalıcı disk gerekir. GitHub üstverisi MinIO ana deposunun arşivli, SeaweedFS/Garage depolarının arşivli olmadığını doğruladı; bakım/güvenlik/uyumluluk garantisi değildir. Ayrı HCC ürününe sorgulanan adla erişilemedi; güncel imaj digest, çalışma, lisans uyumu veya üretim kurulumu doğrulanmadı.

### İnsan ihtiyacı ve iş bölümü
Dosya, belge, üretilen iş ve izinli kanıtı kayıp, tekrar, erişim engeli ve ifşa olmadan sakla/eriştir. NextStorage nesne içeriği, fiziksel referans, sürüm/bütünlük, güvenli iletim ve kurtarmayı; NextDocs belge/işbirliği/üstveriyi; NextArchive saklama, imha ve yasal muhafaza politikasını; NextSearch yetkili aramayı; NextData yapılandırılmış veriyi yönetir. NextAudit ve NextContribution izinli sürüm/sağlama toplamını referans alır, ham kanıtı yayımlamaz. NextID kişi/grup/iş yükü kimliğini, NextRole kapsamlı izinleri, NextApproval gereken işlem onayını, NextConfig kurum/ortam sağlayıcı referansını, NextLog/NextMonitor/NextSecurity denetim/testi, NextResult insan faydasını yönetir.

### Önerilen depolama sözleşmesi
- Kararlı nesne kimliği, kurum, sahip modül/kişi/kurum, sınıf, sürüm, sağlama toplamı, boyut, içerik türü ve kaynak; fiziksel konum özel tutulur. İçerik, üstveri ve denetim ayrı; varsayılan ret, nesne/işlem kapsamı, süreli imzalı bağlantı, paylaşım/iptal/ifşa testi. Yönetici kimlikleri kullanıcıya veya kamusal istemciye verilmez.
- Sağlayıcıdan bağımsız S3 uyumlu sözleşme ile yükleme/indirme, parçalı/yüklemeye devam, sürüm, yetkili silme/geri yükleme, bütünlük, yaşam döngüsü ve taşınabilirlik; her sağlayıcıda doğrulanır. Güvensiz yüklemeyi karantinaya al ve uygun zararlı içerik kontrolü yap. Nesne adı/bucket/prefix tek başına izin değildir.
- Aktarımda ve depoda şifreleme, onaylı anahtar saklama/döndürme/yedekleme, asgari erişim/saklama ve güvenli log. Git, açık imaj veya blockchain'e parola, ham özel kanıt veya kişisel veri yok. NextArchive saklama/muhafaza/serbest bırakma/imha politikasını verir; NextStorage uygular, çelişki kaydeder. Silme/sürüm sonu muhafaza ve yedek saklama kurallarına uyar; doğrulanmadan anında silme garantisi verilmez.
- Bağımsız kurum kurulumu ve ortak barındırma yalnız doğrulanmış kurum ayrımı, ayrı politika/kimlik, kota, kurtarma ve bağımsız güvenlik kanıtıyla. NextConfig uç nokta/sağlayıcı/sır referansı, NextRole kurum/nesne kapsamı. Kurumlar arası paylaşım varsayılan kapalı.
- Bağımsız yedek, manifest/sağlama toplamlı dışa aktarma, doğrulanmış geri yükleme, veri kaybı ve hizmet kurtarma hedefi ve kriz işleyişi pilot öncesi tanımlanır. Replikasyon tek başına yedek değildir. Hata/bozulma/yetkisiz geri yükleme/ele geçirilen kimlik ve sağlayıcı geçişi içerik, üstveri, muhafaza ve izinle test edilir.

### Teknoloji ve sonraki çalışma
MinIO mevcut incelenmiş taşıma başlangıcı olarak korunur; arşivli üst kaynağın güncelleme sağlayacağı veya değişken imaj etiketinin güvenli olduğu varsayılmaz. SeaweedFS/Garage ve uygun basit yerel seçeneklerle; zorunlu S3 işlemleri, kimlik/izin, çok parçalı yükleme, süreli bağlantı, sürüm/saklama/muhafaza, şifreleme/anahtar kontrolü, tutarlılık, taşınabilirlik, performans, kapasite, yedek/geri yükleme, bakım, güvenlik desteği ve maliyet karşılaştırılır. Kesin sürüm, kaynak, lisans/bağımlılık ve dağıtım yükümlülüğü incelenmeden seçim yapılmaz. Sağlayıcı bağımsız bağdaştırıcı, veri taşıma/dışa aktarma ve güvenli geri alma; sessiz veri kopyası yok.

### Önerilen kabul ve insan faydası (uygulanmadı)
- Sentetik kişi/grup/servis yetkisiz veya başka kurum nesnesine erişemez; nesne/sürüm, sınır, bağlantı süresi, izin/iptal ve güvenli log test edilir.
- Kesinti/parçalı yükleme, mükerrer istek, bozulma, sürüm çakışması, yaşam döngüsü/muhafaza, silme, yedek kaybı/geri yükleme, kurtarma ve sağlayıcı taşıması bütünlük/politikayı korur. Sabit sürümlü adaylar eşdeğer sözleşmeyle karşılaştırılır.
- Yükleme/erişim başarı/süre, kayıp/bozulmuş/mükerrer dosya, erişim hatası, erişilebilirlik, kesinti ve gerçek kurtarma süresi, depolama/yönetim yükü, maliyet ve gizlilik/güvenlik zararı başlangıçla karşılaştırılır. Pilot öncesi hedef ve örneklem; NextResult gerçek faydayı doğrular. Çalışan hizmet, test edilmiş ayar veya gerçek fayda iddiası yok.

Nihai birleştirme kurucuya aittir. Bağımsız inceleyici, uygulama sahibi, kesin sağlayıcı/sürümler ve ölçüm eşikleri bekliyor. Yapay zekâ destekli analiz.
