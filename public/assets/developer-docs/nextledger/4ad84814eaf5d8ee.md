# NextLedger — Blockchain & Record Integrity Analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

> **Güncel yön (NLEDGER-D04, 30 Kasım 2026):** Dört kurumlu pilotla başlanır; iki çevrim içi kurumla hizmet sürekliliği hedeflenir, güvenli blok kesinleşmesi için üç oy gerekir. Yedi bağımsız alan iki kurum kesintisinde kesinleşme için ileride değerlendirilebilecek seçenektir. Önceki kararlar geçmiş olarak korunur; kurulum ve gerçek katılım doğrulanmamıştır.

- Analiz: NLEDGER-A01 — 30 Kasım 2026.
- Karar: Kurucu kayıt bütünlüğü için bağımsız NextLedger modülü ve izinli blok zinciri yönünü onayladı. Öncelikli pilot adayı Hyperledger Fabric. Canlı teknoloji/sürüm, düğüm yöneticileri, hukuki veri politikası, anahtar ve dağıtım yetkisi verilmedi.
- Sorumlu: HCC insan yöneticisi; kaynak/kurum sahipleri, bağımsız yönetilen doğrulayıcı alanlar, etkilenen kişiler ve inceleyiciler belirlenecek.
- Kanıt: [NextLedger](https://github.com/human-centered-computing/nextledger) · [Framework tanımı](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextLedger) · [Security & Governance](https://github.com/human-centered-computing/nextlife/tree/main/Security-and-Governance) · [NextContribution](../NextContribution/ANALYSIS.md) · [NextAudit](../NextAudit/ANALYSIS.md) · [NLF-A02](../NextLife-Framework/MODULE-RESPONSIBILITIES.tr.md) · [NIST IR 8202](https://csrc.nist.gov/pubs/ir/8202/final) · [Fabric endorsement](https://hyperledger-fabric.readthedocs.io/en/latest/endorsement-policies.html).
- Kurucu yönü; AI destekli analiz. Depo ve dokümantasyon temeli, çalışan sistem ya da doğrulanmış gerçek kayıt kanıtı değil.

## Human Need & Scope

Kurum kayıtları, emek/katkı, onaylar, periyodik toplanmış veriler ve yayımlanmış sonuçların gizlice değiştirilmesine/silinmesine karşı korunması; anlaşılabilir düzeltme ve itiraz hakkı. Bütünlük ilk girdinin doğruluğunu, hukuka uygunluğu, insan onayını, adaleti veya insan faydasını tek başına kanıtlamaz. Zincire her logu veya ham oyu yazmayız; amaç, veri sınıfı, saklama ve bağımsız incelemeyle uygun kanıtı seçeriz.

## Alternatives & Proposed Architecture

(A) Yetki, yalnız eklemeli denetim ve korumalı yedek; (B) Merkle toplu kanıtları ve bağımsız tanıklı imzalı kayıt; (C) bağımsız organizasyonların izinli Fabric ağı. A/B daha basit başlangıç ve karşılaştırma; bağımsız güven alanları maliyeti haklı çıkarıyorsa C öncelikli pilot yönüdür. Yeni protokol/kripto para/token geliştirilmez. NextArchitecture ve NextOpenSource gerçek upstream sürüm/lisans, kapasite, bakım, güvenlik, kurtarma, maliyet, erişilebilirlik, mahremiyet ve alternatifleri inceleyerek insan onaylı ADR'ye taşır.

Kaynak modül yetkili sürümü ve outbox kaydını atomik kaydeder. NextLedger sürümlü rastgeleleştirilmiş taahhüt, imza, asgari üstveri ve makbuz üretir; yalnız uygun kanıt zincire yazılır. Asıl kayıtlar ve nonce/eşlemeler şifreli/yetkili olarak zincir dışında kalır; tahmin edilebilir verinin düz hash'i ve kişiyle bağ kurulabilen üstveri kullanılmaz. Düzeltme bağlı yeni sürümdür, zincir dışı hukuka uygun silme mümkün kalır. Bağımsız düğümler ve ayrı yönetilen kontrol noktaları tanımlanan hata varsayımları altında geçmiş değişikliği/kesilmeyi tespit etmeyi sağlar. Endorsement politikası ve ordering consensus ayrıdır; mantıksal başlangıç üyeleri Harran Üniversitesi ve HCC; gerçek işletimsel katılım iddiası yok. NextAudit bağımsız inceler, NextSecurity test eder, NextApproval gerekli insan kararını kaydeder, NextConfig güvenli ayar/anahtar referanslarını tutar. NextVote yalnız izinli toplu veya ilişkilendirilemez oy kanıtı kullanır; gizli oy ile seçmen bağlantısı yazılmaz.

## Pilot, Acceptance & Human Benefit

Yalnız sentetik veri ve geçici test anahtarlarıyla [mimari](https://github.com/human-centered-computing/nextledger/blob/main/docs/ARCHITECTURE.md), [pilot kabul planı](https://github.com/human-centered-computing/nextledger/blob/main/docs/SYNTHETIC-PILOT.md) izlenir. Bütünlük, doğrulanabilirlik, erişilebilirlik, tehdit varsayımları, başlangıç yükü, örneklem, gecikme/kaynak maliyeti üst sınırı, kurtarma ve bağımsız inceleyici önceden tanımlanır. Basit imzalı kayıt Fabric sandbox ile karşılaştırılır. Kayıt değişikliği, eksik/kesilmiş zincir, tekrar, düzeltme, hatalı commit, anahtar rotasyonu, izolasyon, mahremiyet ve oy gizliliği test edilir. Tüm yöneticiler birlikte kötü niyetliyse dağıtık zincir de bağımsız güven sağlamaz. İnsan faydası; örneğin tartışmalı kayıt inceleme süresi, erişim ve düzeltme haklarının anlaşılması ile bağımsız değerlendirilir; işlem sayısı fayda kanıtı değildir.

Bu analiz ürün ve pilot yönünü belirler; kapsamı yetkilendirilmiş geliştirme/test NextLedger'da yapılır; gerçek veri ve canlıya geçiş için ayrı karar ve kanıt incelemesi gerekir. Çalışan zincir iddiası yoktur.

## Initial Consortium & Expansion

Kurucu kararı: Harran Üniversitesi ve Human-Centered Computing ile başlayıp diğer kurumları sürümlü, onaylı üyelik yönetişimiyle dahil etmek. [Network Topology](https://github.com/human-centered-computing/nextledger/blob/main/docs/NETWORK-TOPOLOGY.md) önerisi: kurum başına iki olmak üzere dört SmartBFT orderer, sentetik pilotta üye başına bir peer, bağımsız MSP/anahtar yönetimi ve iki kurumun endorsement'ı. Dört orderer için quorum üçtür; varsayımlar altında bir orderer hatası tolere edilir, bir kurucu kurumun bütünüyle kaybı veya ele geçirilmesi tolere edilmez. Yeni üyeler açık rol onayı, kanal geçmişi erişiminin değerlendirilmesi, MSP, geçerli konfigürasyon onayları ve senkronizasyon doğrulamasıyla katılır. Bir bağımsız kurumun kaybına dayanıklı hedef dört ayrı ordering yönetim alanıdır; gerçek bağımsızlık ayrıca doğrulanmalıdır. NextApproval üyelik/yönetişim kararlarını, NextAudit ve NextSecurity kontrol doğrulamasını, NextConfig özel ayar referanslarını yönetir. Gerçek kurum taahhüdü, anahtar, dağıtım veya gerçek veri yetkisi/iddiası yoktur.

## NLEDGER-D02 — Dört bağımsız kurumlu doğrulayıcı ağı (öneri, 30 Kasım 2026)

Kurucu yönü: dört doğrulayıcı yuvasını kurumdan bağımsız biçimde hazırlamak; aşağıdaki kurumları sonradan seçim ve ayrı onay için **aday** olarak kaydetmek.

| Yuva | Önerilen kurum | Önerilen rol |
|---|---|---|
| Doğrulayıcı 1 | Harran Üniversitesi | Pilot koordinasyon merkezi; bir bağımsız doğrulayıcı oyu |
| Doğrulayıcı 2 | Hacettepe Üniversitesi | Bir bağımsız doğrulayıcı oyu |
| Doğrulayıcı 3 | Şanlıurfa Büyükşehir Belediyesi | Bir bağımsız doğrulayıcı oyu |
| Doğrulayıcı 4 | Almanya Üniversitesi | Bir bağımsız doğrulayıcı oyu; geçici kurum etiketi |

Harran Üniversitesi'nin merkez/koordinasyon rolü tek taraflı zincir kontrolü, diğer kurumların özel anahtarlarına erişim veya kaynak verilere ayrıcalıklı erişim anlamına gelmez. Dört doğrulayıcı eşit oy ağırlığına sahiptir. Bunlar önerilen adaylardır; kesinleşmiş işbirliği veya kurum taahhüdü değildir.

### Teknik yön

- Bu sentetik pilot için CometBFT öncelikli adaydır; [NextLedger-Core aktarım önerisi](https://github.com/human-centered-computing/nextopensource/pull/5) (v0.40.0, sabit upstream sürümü) kullanılır. Fabric önceki değerlendirilmiş alternatif olarak korunur; nihai seçim mimari, lisans, güvenlik, bakım ve maliyet incelemesinden sonra yapılır.
- Her bağımsız kurum kendi özel anahtarını ve açık doğrulayıcı kimliğini yönetir. Ortak incelenmiş genesis yapılandırması açık anahtarları ve oy ağırlıklarını içerir; doğrulanmış P2P iletişimi blok önerileri ve imzalı oyları dağıtır. NextLedger, kanıt sunumu ve doğrulama API'lerini sağlar. Konsensüs sıfırdan yazılmaz, özel anahtar paylaşılmaz.
- Üçte ikiden fazla oy gücü gerekir: dört eşit doğrulayıcıdan en az üçü. Protokol varsayımları altında bir hatalı/kapalı doğrulayıcı tolere edilebilir; iki doğrulayıcı kaybında yeni kayıt kesinleşmez. Quorum azaltılmaz. Tek yöneticinin dört test süreci gerçek bağımsız kurum güveni göstermez.
- **Kurumsal işletim bağımsızlığı (kurucunun onayladığı gereksinim):** Harran Üniversitesi dâhil dört kurumdan herhangi biri cevap vermezse, bağlantısı kesilirse veya bütünüyle çökerse diğer üç kurum yeni uygun işlemleri kesinleştirmeye devam etmelidir. Harran koordinasyon merkezi olsa da zorunlu çalışma bağımlılığı değildir. Her kurum kendi doğrulayıcısını, NextLedger API/servisini, zincir veritabanını, anahtar saklama ve yerel işletim bileşenlerini yönetir. Doğrudan yedekli P2P bağlantıları ve bağımsız erişilebilir API uçları kullanılır. Uzlaşma ve normal yetkili kayıt sunma/doğrulama; tek kurumdaki merkezî veritabanına, proxy'ye, kimlik/yapılandırma servisine, DNS'e veya keşif düğümüne zorunlu biçimde bağlı olmaz. Onaylı yapılandırma önceden güvenli dağıtılır; kesintide yetkilendirme atlanmaz. Diğer üç kurum kendi hizmetlerinden uygun yeni işlemleri sunabilir ve kesinleşmiş kanıtı doğrulayabilir. Çöken kurumun yalnız kendisinde bulunan asıl kaynak verileri erişilemeyebilir; ağ bağımsızlığı gizli kaynak verilerin kopyalanması anlamına gelmez.
- **Kabul kriteri:** Harran dâhil her kurumun ağ ve hizmetleri sırayla tamamen izole edilir. Kalan üçü quorum değiştirmeden ve devre dışı kuruma erişmeden kendi API'lerinden yetkili sentetik kayıtları kesinleştirebilmeli ve geçmiş makbuzları doğrulayabilmelidir. Kurum geri geldiğinde zincire yetişmesi ve aynı kesinleşmiş geçmişi edinmesi doğrulanır. İki kurum kaybedilirse kesinleşme güvenli biçimde bekler; geri dönüşte yinelenen veya sahte kesin makbuz üretilmeden uzlaşılır.
- Önce kurumdan bağımsız dört test yuvası, sentetik veri ve geçici anahtarlarla hazırlanır; gelecekte kurum uç noktaları özel NextConfig içinde yapılandırılır. Tek düğümlü başlangıç yerel işleyişi gösterebilir, bağımsız güven sağlamaz. Gerçek kurum bağlantısı için ayrı kurumsal izin, yönetişim, güvenlik ve veri paylaşımı incelemesi gerekir.
- Uygulama kaydı uygulama ID'si üretir; NextLedger sıralı işlem ID'si ve onaylı zaman damgası atar. İçerik taahhüdü, ID'ler, zaman damgası ve izinli alanların deterministik sürümlü kodlaması ile yeni bir gizli nonce üzerinden hesaplanır. Nonce ve asıl veri kurumda zincir dışında kalır; kaynak ID ve kişisel veri zincire taşınmaz. Teknik kayıt bütünlüğü, ilk girdinin doğruluğu veya insan faydası demek değildir.
- Kabul: imza ve taahhüt doğrulama, deterministik uygulama işleme, tekrar/çakışma reddi, dörtte üç onayla kesinleşme, bir doğrulayıcı kesintisinde ilerleme, iki kesintide güvenli durma, kurtarma, zincir yakınsaması ve mahremiyet. Testten önce gecikme, maliyet ve bağımsız inceleme ölçütleri belirlenir.

Kaynak: [CometBFT uzlaşma protokolü](https://github.com/cometbft/cometbft/blob/main/spec/consensus/consensus.md) · [Ağ ve dört düğüm hata toleransı](https://github.com/cometbft/cometbft/blob/main/docs/core/using-cometbft.md).

Durum: **Öneri.** Kurumsal katılım, canlı kurulum, test, anahtar, hukuki/güvenlik kabulü iddiası yoktur. NextArchitecture, NextSecurity ve NextApproval uygulama/yayından önce inceleme yapar; NextResult insanların zamanı, hakları ve güveni üzerindeki etkileri ayrıca ölçer.

## NLEDGER-D03 — İki kurum kesintisine dayanıklılık (kurucu gereksinimi, 30 Kasım 2026)

Dört kurumlu yapı ilk sentetik pilot, dört kurum da aday olarak korunur. Nihai hedef herhangi iki bağımsız kurum çevrim dışı kaldığında ortak zincirin yeni uygun işlemleri kesinleştirmesini sürdürmesidir. CometBFT'nin üçte ikiden fazla oy gücü şartı nedeniyle iki bağımsız kurum kaybına tolerans için yedi eşit ağırlıklı bağımsız doğrulayıcı (3f+1, f=2) ve en az beş onay gerekir. Altı doğrulayıcıda kalan dört oy tam üçte iki olduğu için yeterli değildir. Dört mevcut adayın yanında üç yeni, henüz seçilmemiş kurum yuvası ayrılır. Harran koordinasyon merkezi olsa da zorunlu bağımlılık değildir. Aynı kurumun ek sunucuları ayrı kurum hata alanı sayılmaz.

Kabul: Harran dâhil her iki kurum kombinasyonu (21 çift) tamamen izole edilir; kalan beş sağlıklı, birbirine erişebilen ve dürüst kurum yetkili işlemleri kesinleştirip geçmiş makbuzları doğrulamalıdır. İki kurum geri döndüğünde zincir yakınsaması, tekrar ve çelişkili kesinleşme olmaması doğrulanır. Üç veya daha fazla kayıp garanti edilen hata bütçesini aşar. Gecikme ve kurtarma hedefleri testten önce belirlenir. Gerçek kurum katılımı, kurulum veya test sonucu yoktur. [CometBFT uzlaşma tanımı](https://github.com/cometbft/cometbft/blob/main/spec/consensus/consensus.md).

### Çevrim dışı çalışma, otomatik eşitleme ve güvenli üyelik

Geçici olarak çevrim dışı olan kurum yetkili doğrulayıcı kümesinden otomatik çıkarılmaz ve quorum hesabının paydası otomatik düşürülmez. Çevrim içi ve toplam yetkili doğrulayıcı sayısı ayrı gösterilir. Diğer kurumlar sabit yetkili oy gücü eşiği sağlandığı sürece yeni kayıtları kesinleştirmeyi sürdürür. Ağın bölünmesi ile kurumun çökmesi güvenilir biçimde ayırt edilemediğinden, anlık bağlantı durumuna göre onay eşiğini düşürmek yasaktır; aksi hâlde ağın iki tarafı çelişen geçmişleri kesinleştirebilir. Kalıcı üyelik değişikliği ancak mevcut uzlaşma politikasıyla yetkilendirilmiş, kesinleşmiş ve sürümlü bir yönetişim işlemi olur.

Kurum tekrar çevrim içi olduğunda kimliği doğrulanır; güvenilir kontrol noktasından zincir ve kesinleşme imzalarını denetler, eksik blokları veya doğrulanmış durum görüntüsünü eşitler, uygulama durumunu doğrular, çift imzalamayı önler. Yeterince eşitlenmiş ve hâlâ yetkili ise oy vermeye otomatik döner. Kesinleşmiş geçmiş yeniden yazılmaz. Geçici izolasyonda yerel olarak yetkili işlem talepleri kalıcı kuyruğa alınabilir, **beklemede** gösterilir ve bağlantı gelince idempotent biçimde yeniden sunulur; ayrı bir kesin zincir üretilmez. Elindeki eski kanıtlar güvenilir kontrol noktalarına göre doğrulanabilir. Kabul testleri bir ve iki kurum kesintisi, ağ bölünmesi, yeniden bağlantı, tekrar gönderim, eski düğümün eşitlenmesi ve quorum kaybından çelişkili kesinleşme olmadan toparlanmayı kapsar.

## NLEDGER-D04 — Dört kurum ve iki çevrim içi kurumla hizmet sürekliliği (30 Kasım 2026)

Kurucunun güncel yönü: belirlenen dört kurumla başlamak ve çevrim içi kurum sayısı ikiye düştüğünde de hizmetleri sürdürebilmek. Yedi bağımsız doğrulayıcı ileride değerlendirilebilecek seçenektir; bu pilotun başlangıç koşulu değildir. İki kurumla çalışma isteği, iki oyla güvenli biçimde yeni blok kesinleştirmekle aynı şey değildir. Dört eşit ağırlıklı CometBFT doğrulayıcısında kesinleşme eşiği sabit olarak üçtür. Dörtte iki onay, iki kurumun çökmesiyle ağın ikiye iki bölünmesini güvenilir biçimde ayırt edemez; çelişen iki ayrı geçmiş oluşabilir.

İncelemeye sunulan güvenli davranış: 4 veya 3 sağlıklı ve birbirine erişebilen doğrulayıcıda yeni bloklar kesinleşir. 2 çevrim içi kurum kaldığında erişilebilir yetkili API'ler çalışmayı sürdürür, yeni talepler kalıcı yerel kuyruğa **beklemede** olarak alınabilir ve önceki kesinleşmiş kayıtlar güvenilir durum üzerinden doğrulanabilir; quorum geri gelene kadar yeni ortak blok kesinleşmez. Her bekleyen işlem idempotency anahtarı ve açık durum bilgisi taşır; yanlış kesinleşme onayı veya otomatik quorum düşürme yapılmaz. Bağlantı geri gelince eksik geçmiş eşitlenip doğrulanır ve bekleyen işlemler tekrar sunulur. Altı farklı iki kurum kesintisi, kuyruk dayanıklılığı, tekrar/kurtarma ve çelişkili kesinleşme olmadan 2–2 ağ bölünmesi test edilir. Çevrim dışı kurumun yalnız kendisindeki asıl veriye erişim garanti edilmez.

Eğer gereksinim dört kurumdan herhangi ikisi kapalıyken **yeni blokların kesintisiz kesinleşmesi** ise mevcut dört doğrulayıcılı tasarım bunu karşılamaz. Ayrı incelenmiş farklı güven/hata modeli veya standart CometBFT'de en az yedi bağımsız eşit ağırlıklı doğrulayıcı alanı gerekir. Karşılanmayan gereksinim doğrulanmış gösterilmez. Kurulum veya test sonucu iddia edilmez.

## NLEDGER-D05 — Özel lider jetonu yerine açık kaynak önerici değişimi (30 Kasım 2026)

Kurucu yönü: ayrı jeton veya lider protokolü yazmak yerine seçilen açık kaynak CometBFT referansı izlenir. CometBFT, ağırlıklı sırayla (round-robin) blok önericisini deterministik olarak seçer; eşit oy ağırlıkları korunur. Sıradaki önerici çevrim dışıysa veya zamanında geçerli öneri sunamazsa mevcut uzlaşma turları, zaman aşımı ve imzalı oylama mekanizması quorum mevcutken sonraki önericiye geçmeyi sağlar. Önerici bloğu teklif eder ancak tek başına kesinleştiremez; dört yetkili oydan üçü gerekir. Harran zorunlu olmayan kurum koordinasyon merkezidir, sürekli konsensüs lideri değildir. Özel lider jetonu, otomatik doğrulayıcı çıkarma, özel anahtar paylaşımı ve quorum değiştirme yapılmaz. İki kurum çevrim içiyken D04'teki bekleyen kayıt ve doğrulama hizmeti sürer; önerici değişimi quorum kaybını çözmez.

Kabul: dört eşit doğrulayıcıda önerici sıralaması gözlenir; mevcut önerici (Harran test yuvası dâhil) kapatılır ve üç kalan doğrulayıcı ile sonraki tura/önericiye geçiş ve yeni blok kesinleşmesi doğrulanır. Geri dönüşte zincir eşitlemesi test edilir. İki kurum kapalıyken güvenli bekleme ve kayıt kuyruğu da doğrulanır. Ölçülen geçiş süresi ve kesin yapılandırma kaydedilir; pilot çalışmadan test sonucu gösterilmez.

Sabit upstream kaynak: [önerici seçimi](https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/spec/consensus/proposer-selection.md) · [uzlaşma turları ve zaman aşımı](https://github.com/cometbft/cometbft/blob/0880b4d378f347ab16e54ec677ff50d803f37d62/spec/consensus/consensus.md). Kaynak kod değişikliği, derleme, kurulum veya test sonucu iddia edilmez.

## Uygulama yol haritası

[NLEDGER-R01 — CometBFT açık kaynak temelli yol haritası](COMETBFT-ROADMAP.tr.md): sabit sürümün hazır yetenekleri, NextLedger'a özgü geliştirmeler, dört düğümlü pilot aşamaları ve ölçülebilir kabul şartları. Kurucu planlama yönünü onayladı; canlı kurulum onayı değildir.

## 02.12.2026 — yazılım fabrikasının tüm aşamalarında katkı bütünlüğü ve yerel pilot

Kurucu, NextContribution'ın her aşamadaki katkıyı kaydetmesini; NextLedger'ın uygun kayıt sürümlerinin blockchain üzerinden bütünlüğünü korumasını doğruladı. Katkı, atıf, inceleme, düzeltme ve itiraz kayıtlarının kaynağı NextContribution'dır. NextLedger ham kişisel kayıtlar değil, imzalı ve asgari kriptografik taahhüt/makbuzları işler. Düzeltme yeni bağlantılı sürüm ekler. Bekleyen, kesinleşen ve bağımsız doğrulanan kanıt ayrıdır; bütünlük ilk kaydın doğruluğunu veya insan faydasını ispatlamaz.

[NextLedger ana dal 39dd370](https://github.com/human-centered-computing/nextledger/commit/39dd370fcaad3c7c9bf9e21f60d84fdf5a4e35d9) ve [yerel pilot analizi](https://github.com/human-centered-computing/nextledger/blob/39dd370fcaad3c7c9bf9e21f60d84fdf5a4e35d9/docs/LOCAL-PILOT-ANALYSIS.md), tek makinede dört CometBFT düğümü, kalıcı işlem kuyruğu, imzalı işlemler ve yeniden başlatma toparlanmasını belgeliyor. [NextContribution sürüm kanıtı](https://github.com/human-centered-computing/nextcontribution/blob/5040907523dcc743dbdb5c35394b4670554cf34d/docs/RELEASE-0.2.0-rc.1.md) yerel entegrasyon testlerini bildiriyor; kurucu yerel çalışmayı doğruladı. Düğümler gerçek bağımsız kurumlar değildir; makbuzlarda proof_verified=false bildiriliyor; bağımsız ispat doğrulaması ile anahtar/kurum/yayın güvenliği açık. Önceki dört doğrulayıcı ve çoğunluk kararı korunur. Mutlak değiştirilemezlik veya yeni uçtan uca akışın doğrulanması iddia edilmez.
