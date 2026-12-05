# NextID — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NI-A01 (mevcut kilometre taşlarını değiştirmez)
- Durum: Önceki analiz 27.11.2026; 29.11.2026 ürün durum eki aşağıda.
- Önerilen öncelik: P0 (bağımlılık ve insan incelemesine göre)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici belirlenir.

## Amaç ve tarihsel referans
Kimlik, tek oturum açma (SSO) ve hesap yaşam döngüsü. İnsan faydası önce tanımlanır, sonra bağımsız doğrulanır. [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextID), [kişisel NextID-Core](https://github.com/muratdelen/NextID-Core), [kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextID), [yol haritası](README.md), [Keycloak](https://github.com/keycloak/keycloak), [PostgreSQL](https://github.com/postgres/postgres) referansları korunur. Tarihsel kişisel Core Keycloak türevi Apache-2.0 kaynak ve üst kaynak eşzamanlama PR iş akışını içerir; kişisel NextID ayrı özelleştirilmiş dağıtımdır. Tema, realm/config, Docker ve eklenti katmanları bulunur. Önceki analiz imaj adı tutarsızlığı ve özgün ürün ekleri için lisans doğrulama ihtiyacını kaydetmiştir. Üst kaynak → Core → özelleştirilmiş ürün ve ayrık kurumsal yapılandırma modeli [Core–ürün referansı](../NextLife-Framework/CORE-PRODUCT-ANALYSIS.md) ile korunur; her ürün fork gerektirmez.

Önceki adaylar Keycloak/PostgreSQL; kurum/realm eşlemeleri, taşıma, tema/yerelleştirme, eklentiler, kararlı insan/yazılım kimliği ve iptal HCC'ye özgü gereksinimlerdir. NextRole, NextOrg, NextPerson, NextLog bağımlılıkları korunur. Kesin sürüm, kaynak geçmişi, lisans/bağımlılık, yama, güvenlik, bakım, maliyet, alternatif, erişilebilirlik, gizlilik, taşınabilirlik, yükseltme/geri alma incelenir. Onaylı ADR, sentetik pilot, başlangıç, yararlanıcı ve kabul eşikleri uygulama öncesi belirlenir. SSO, süre dolmuş/iptal oturum, yükseltme ve geri alma testleri; giriş süresi, erişilebilirlik, beklenen/gözlenen/bağımsız doğrulanan fayda, zarar ve belirsizlik kaydedilir. Kurumsal dağıtım ayrıca yetkilendirilir.

## 29.11.2026 durum eki — mevcut ürün ve kalan hazırlık koşulları

**Kapsam:** Kurucu NextID'nin daha önce yapıldığını doğruladı; yeniden geliştirme yerine mevcut çalışmanın incelenmesini onayladı. NI-A01, NI-01, kişisel tarihsel referans ve onaylanan bağımsız HCC ürünü korunur. Aşağıdaki güncel kanıt eski durumu yalnız belirtilen hususlarda günceller. Ürün kodu/dağıtım değişikliği yoktur.

### Doğrulanan ürün ve kaynak bilgileri
- Bağımsız ve herkese açık [human-centered-computing/nextid](https://github.com/human-centered-computing/nextid) main dalı mevcut. Erişilebilen son commit [78e9998f](https://github.com/human-centered-computing/nextid/commit/78e9998fd33628dff985004a13708468c72ee02c) (27.11.2026); mesajı önceki aday derleme ve sentetik realm kontrolünün başarılı olduğunu kaydeder. [Ürün README](https://github.com/human-centered-computing/nextid/blob/main/README.md) (blob `5011aef817f9e2d9d90e2e20e972fb039d1f63e7`) önceki aday kontrollerini bildirir, güncel yayın/üretim doğrulaması değildir.
- [NextOpenSource/NextID-Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextID-Core) README (blob `bb032093951b92f26de190b27ec55526c743265e`) tam Keycloak üst kaynak görüntüsünü ve Apache-2.0 kaynağını belgeler. Ürün [core.lock](https://github.com/human-centered-computing/nextid/blob/main/core.lock) (blob `df49c5f5661e5a36b1578df8341e3a5680b52dc1`): NextOpenSource `857048365d9a5265f43c10c0f1611409c00233ee`, kaynak ağacı `6f439a9bda71c39bf725150cea5d50f149e423f6`, Keycloak 26.8.2, üst kaynak commit `e514445f9dcdabc5bdcf67cab56c1e49655de067`. Ürün kaynağı kişisel fork değil bu kilitli kaynaktır. Üst kaynak lisans/NOTICE korunur; özgün eklerin yeniden dağıtım lisansı kesinleşmelidir.
- [Docker Compose](https://github.com/human-centered-computing/nextid/blob/main/docker-compose.yml) (blob `9c4d1e1e50042f3f150cbcd1a44bb0efd7f9f28a`): PostgreSQL 16; `ghcr.io/human-centered-computing/nextid` değiştirilebilir etiket; ortamdan benzersiz parola, sentetik realm ve yalnız loopback HTTP. [Derleme notları](https://github.com/human-centered-computing/nextid/blob/main/docs/BUILD.md) (blob `99a29d6c0536d6540637fa7c4ece12415dbd3e1e`) yerel kaynak derleme, çalışma kontrolü ve main GHCR yayını tasarımını gösterir. Üretim ayarı değildir; yayınlanan imaj ve taban digest'leri sabitlenmelidir.
- Son commit durum sorgusu boş; PR tetiklemeli iş akışı sorgusu boş döndü, main/push çalıştırmalarını dışlamaz. Güncel başarılı derleme veya yayımlanmış paket digest'i doğrulanmadı. Önceki başarı tarihsel kayıt; bu incelemede derleme, CI düzeltme veya gerçek giriş yapılmadı.
- [NextConfig](../NextConfig/ANALYSIS.md) özel kurum/modül yapılandırmasını, harran.edu.tr ilk çalışma alanını içerir. Gerçek kurum ayarı veya gizli bilgi incelenmedi/taşınmadı.

### Yetkinlik ve hazırlık
NextID, **entegre edilen** NextLife uygulamalarında merkezi kimlik ve SSO; OpenID Connect/OAuth 2.0 tasarım yönü, ayrı insan/yazılım kimliği, hesap, oturum/çıkış/iptal, kurtarma ve kurum realm/grup eşlemesi. NextID kimlik ve onaylı grup üyeliğini; NextRole yetki politikası ve rol tanımlarını; uygulama kaynak kapsamını; NextApproval işleme özel onayı; NextConfig kurumsal ayarı yönetir. Gizli bilgiler Git dışında kalır. NextPerson/NextOrg yetkili kişi/kurum referansı verebilir, kimlik bilgisi çoğaltmaz. NextLog/NextAudit/NextSecurity hassas belirteçleri kaydetmeden denetler. AI iş yükleri ayrıdır, insan kimliğine bürünemez veya insan karar yetkisi alamaz. Federasyon, taşıma, hesap bağlantısı, MFA/kurtarma, iptal ve kurum ayrımı kanıt ister.

| Hazırlık | Durum ve kalan iş |
|---|---|
| Bağımsız açık ürün ve kilitli Core | Depo, belge, kilit görüldü; kaynak izi korunacak. |
| Docker/izole pilot | Dosyalar mevcut, eski aday çalışma başarısı kayıtlı; son derleme ve taban digest'leri doğrulanacak. |
| GHCR dağıtımı | İmaj ve iş akışı belgeli; güncel yayın/başarı/digest doğrulanmadı. Yetkili CI/paket kanıtı ve sabit digest ile çekme testi. |
| SSO ve yaşam döngüsü | İki sentetik istemciyle SSO, çıkış, süre dolumu/iptal, bağlama/kurtarma, grup değişimi, iş yükü ayrımı; belirteç/oturum türleri açısından iptal testi. |
| Yerelleştirme/erişilebilirlik | İngilizce/Türkçe belge ve tema desteği kayıtlı; Almanca/Arapça geçerli dil kuralı gereği eklenecek/doğrulanacak. Dört dil, erişilebilirlik, çeviri/yer tutucu, e-posta/hesap/yönetim/giriş ekranı testi. |
| Güvenlik/üretim | Doğrulanmadı; sürüm güvenlik/lisans incelemesi, TLS/hostname/proxy, gizli bilgi/rotasyon, yönetici güvenliği, yedek/geri yükleme, yükseltme/geri alma, kurum ayrımı, asgari yetki, bağımsız NextSecurity kanıtı. Yayın ve kurum dağıtım onayı ayrı. |

### İnsan faydası ve karar
Ayrı onaylı pilotta başlangıca göre giriş başarı/süresi, tekrar hesap/parola yükü, başarısız/engellenen erişim ve kurtarma, erişilebilirlik/grup hata oranı, yönetim emeği, güvenlik olayı ve hak/gizlilik zararı ölçülür. Yalnız izinli uygulamaya erişim başarıdır; aşırı yetkiyle hızlı giriş fayda değildir. Eşik, karşılaştırma ve örneklem pilot öncesi; NextResult gerçek faydayı doğrular. Önceki aday testi teknik kanıttır, insan faydası değildir. Kurulmuş Keycloak ürününde yeni teknoloji seçimi gerekmiyor; yayının kanıtı, istemci/güvenlik entegrasyonu, eksik yerelleştirme öncelikli. Mevcut uygulama ve erişim izinleri değiştirilmedi. Nihai analiz birleştirme kararı kurucuya aittir; bağımsız inceleme ve kurum dağıtım onayı bekler. Yapay zekâ destekli dokümantasyon.

## 29.11.2026 açıklaması — kimlik sahipliği ve iki kurulum seçeneği

NextID kullanıcıları, grupları ve üyelikleri, ayrı servis/iş yükü kimliklerini oluşturur ve yönetir. Harici federasyon güvenilen kimlik kaynağıdır; onaylı sağlayıcı/kararlı özne eşlemesiyle yerel kimliğe bağlanır. NextRole bu kimlik/gruplara kapsamlı rol atar, grup üyeliği oluşturmaz. Bkz. [NextRole](../NextRole/ANALYSIS.tr.md). Eski ürün/yapılandırma ifadelerini netleştirir; uyumlama ayrı çalışmadır.

**Her iki kurulum biçimi (kurucunun değerlendirme önerisi):**
- **Merkezi NextID:** Tek işletilen hizmet birden fazla kurumu ayrı realm/kimlik alanıyla barındırabilir. Ayrı yapılandırma, sınırlandırılmış yönetici, kesin kurum/veri ayrımı ve kurum politikası gerekir. Ortak altyapı kesinti/güvenlik etkisini büyütebilir; işletici/veri sorumluluğu ve kurum ayrımı doğrulanmalıdır.
- **Kuruma özel NextID:** Her kurum aynı onaylı/sabitlenmiş Docker imajını kendi ortamında, kendi kimlik deposu, alan adı/sağlayıcı, yöneticileri ve özel NextConfig ile çalıştırır. Daha fazla kontrol ve ayrım; kurum bazında bakım, yükseltme, kurtarma ve izleme yükü.
- Tek ürün dağıtımıyla her ikisi desteklenir; kurulum biçimi kurum yapılandırmasıdır, ayrı kod fork'u değil. NextRole bağları kurum/sağlayıcı kapsamında tutulur; gerektiğinde açıkça yetkilendirilmiş federasyon. Kimlik, grup üyeliği, parola veya yetki kendiliğinden paylaşılmaz; federasyonla giriş diğer kuruma erişim yetkisi değildir.
- İki biçim sentetik kurumlarla bağımsız test edilir: aynı kullanıcı/grup adı, yanlış sağlayıcı/kurum, kurumlar arası yetkisiz erişim, yönetici izolasyonu, SSO, iptal, yedek/geri yükleme, kesinti/toparlanma. Kurumun yetkili karar sahibi hassasiyet, işletim kapasitesi, hukuki yönetişim ve maliyete göre seçer; daha güçlü ayrım gerektiğinde bağımsız kurulum tercih edilir. Gerçek yapılandırma/dağıtım yetkisi yoktur.

## 29.11.2026 açıklaması — temel kişi profilleri (önerilen)

> Tarihsel karar: Bağımsız NextPerson kararıyla (30.11.2026; 01.12.2026 tarihinde teyit edildi) yürürlükten kalkmıştır. Aşağıdaki önceki ifade tarihçe için korunur.

Kurucunun yönlendirmesi doğrultusunda NextID, kimlikle ilişkili asgari kişi profilini ve yaşam döngüsünü de yönetir; bağımsız etkin bir NextPerson kimlik/profil modülü planlanmaz. Önceki NextPerson atıfları bu şekilde açıklığa kavuşturulur. [Önceki analiz ve gereksinimler](../NextPerson/ANALYSIS.md) ikinci veri deposu değil, tarihsel kanıt olarak korunur. Kurum içi konum/ilişkiler NextOrg'un, kapsamlı izinler NextRole'un sorumluluğundadır. Alana özgü hassas kayıtlar yetkili sahiplerinde kalır; NextID ve [NextHuman](../NextHuman/ANALYSIS.tr.md) evrensel kişi dosyası değildir. Kurum/sağlayıcı kapsamlı kararlı referanslar, amaç sınırlaması, kişinin kendi profilini düzeltmesi ve uygun erişim/saklama/dışa aktarma/silme kontrolleri korunur. İkinci kimlik kaydı oluşturmadan iki kurulum biçimi, kurum izolasyonu ve profil düzeltme doğrulanır. Taşıma veya ürün değişikliği yetkisi yoktur.

## 30.11.2026 durum eki — masaüstü Codex entegrasyonu

Kurucu masaüstü çalışmasının bugün (30 Kasım) yapıldığını açıkladı. Bu ek önceki analiz ve kararları, NextID'nin kişi profili sahipliğini ve iki kurulum biçimini korur. Birbiriyle bağlantılı üç değişiklik talebi **açık taslaktır**; onaylı yayın değildir:

- [NextID #3](https://github.com/human-centered-computing/nextid/pull/3), dal ucu `6af5939190a69f77195d70bdb732a0bdfb209342`: bağımsız ürün ve kuruma özel imaj derleyicisi; NextOpenSource'taki kilitli Keycloak 26.8.2 Core değişmemiştir. Özgün NextLog olay dinleyicisi bu Core'a karşı derlenir. Genel pilot olay iletimini etkinleştirmez.
- [NextConfig #2](https://github.com/human-centered-computing/nextconfig/pull/2), dal ucu `c32eac3887e7638f93032ca6aa5881adaa006176`: özel `harran.edu.tr/NextID` alanı realm ayarlarını, temaları, rol/grupları, OIDC istemci/kapsamlarını ve sınırlı servis hesabı tanımlarını sağlar. Yerel kurum imajı `nextid:harran-local` realm/tema dosya bağları olmadan çalışır; insan kullanıcı kayıtları ve kimlik bilgileri imaja alınmaz, gizli bilgiler çalışma zamanı girdisidir. Mevcut yerel veritabanının yedeklendiği ve uzlaştırıldığı raporlanır; üretim kullanıcı taşıması yapılmamıştır.
- [NextLife Framework #6](https://github.com/human-centered-computing/nextlife-framework/pull/6), dal ucu `f938eef94d19b0607af3b952e72f58a73775a9c6`: NextLife, NextRole, NextLog ve NextSupport ayrı Compose projeleri olarak ortak NextID'ye URL üzerinden erişir. Merkezi NextOpenSource kişisel Core derleme bağlantılarının yerini alır; özgün ürün kodu üçüncü taraf Core'dan ayrılır. Yeni yeniden dağıtım lisansı verilmiş sayılmaz.

### Kanıt ve güncel hazırlık

- **Doğrudan GitHub CI kanıtı:** NextID #3 için [46348981510 numaralı çalışma](https://github.com/human-centered-computing/nextid/actions/runs/46348981510) başarılı: kilitli Core çekme/doğrulama, Core/ürün imajı derleme, ürün dağıtımı kontrolü ve PostgreSQL/sentetik realm çalışma testi. İmaj aktarımı ve yayın adımları atlanmış; yayımlanmış digest doğrulanmamıştır.
- **Kayıtlı masaüstü doğrulaması (bu incelemede yeniden çalıştırılmadı):** [özel doğrulama raporu](https://github.com/human-centered-computing/nextconfig/blob/c32eac3887e7638f93032ca6aa5881adaa006176/harran.edu.tr/VALIDATION.txt), kurum imajı derlemesi ve dosya bağı olmadan boş veritabanına realm aktarımı; 23 erişim modeli rolü, altı model istemcisi/eşleyicisi, 17 kapsam, grup ve servis hesabı eşlemeleri; profil/grup/rol bilgileriyle Authorization Code + PKCE girişi; NextLog olay iletimi; modüller arası SSO, yetkili API ve anonim erişim reddi; bağımsız modül durdurma/başlatma kontrolleri; Angular üretim derlemesi ve 13 başarılı birim testi bildirir. Yerel/sentetik teknik sonuçlar güvenlik sertifikası veya ölçülmüş insan faydası değildir. Özel kurum derleme iş akışı henüz çalıştırılmamıştır; registry yayını veya üretim alan adı geçişi kanıtı yoktur.

### Kalan işler ve inceleme sırası

1. Ürün/yapılandırma/framework farklarını birlikte incele: kaynak kökeni ve özgün eklerin lisansı, özel imaj içeriği/gizli bilgi dışlama, asgari servis yetkisi, NextID/NextRole sahiplik sınırları, yeniden üretilebilir girdiler, güvenli veritabanı taşıma/geri alma. Eş zamanlı NextID [#2](https://github.com/human-centered-computing/nextid/pull/2) dört dilli belge değişikliği (EN/TR/DE/AR) ile çakışmaları değerlendir; README çevirisi dört dilli temanın çalıştığının kanıtı değildir.
2. İncelemeler sonrası üç taslak PR'ın birleştirmesini koordineli yap; tek PR birleşmesini bütünleşik yayın sayma. Özel manuel iş akışını incelenmiş sabit ürün/yapılandırma revizyonlarıyla önce yayın kapalıyken doğrula; temiz veritabanı ve uçtan uca kontrollerden sonra özel registry yayını için ayrıca yetki al ve digest/görünürlüğü doğrula. Kurum verileri/ayarları açık ürün dışında kalır.
3. Merkezi çok kurumlu ve kuruma ait kurulumların ikisini, kurum/issuer ayrımını, yönetici yetkilerini, temel kişi profili düzeltmesini, iptal/çıkışı, kurtarma, yükseltme/geri alma, güvenlik ve dört dilde erişilebilirliği sına. Yeni NextPerson deposu veya ürün fork'u yoktur.
4. NextResult ile insan faydası başlangıç ölçümlerini ve onaylı pilotu tanımla (giriş başarısı/süresi, yinelenen hesap yükü, erişim/kurtarma, gizlilik ve zarar); teknik başarıyı, gözlenen sonucu ve bağımsız doğrulanan faydayı ayrı kaydet.

**30 Kasım uzlaştırma kapsamı:** yalnızca yol haritası/belge. Ürün taslaklarının onaylanması, dağıtım, registry yayını, yeni kullanıcı taşıma veya masaüstü çalışma alanı değişikliği yapılmamıştır.


## 01.12.2026 — NextPerson sorumluluk sınırı (güncel karar)

NextID tekil kimlik, hesap, kimlik doğrulama, oturum ve onaylı teknik grup eşlemelerini yönetir. Asgari hesap öznitelikleri bu amaçla NextID'de kalabilir; insanla ilgili tüm bilgilerin bir araya getirildiği bağımsız modül [NextPerson](../NextPerson/ANALYSIS.md)'dur. Önceki bağımsız modül olmaması önerisi yürürlükten kalkmıştır. NextRole yetki politikası, NextOrg kurumsal üyelik, kaynak servisler esas alan kayıtlarından sorumludur. NextPerson her iki NextID kurulum biçiminde de doğrulanmış sağlayıcı/kurum kapsamlı referanslar ile yetkili verileri bütünleştirir; kimlik bilgisi kopyalamaz ve kurumlar arası yetkisiz erişime izin vermez. Bu açıklama dağıtım veya kaynak kod değişikliği değildir.
