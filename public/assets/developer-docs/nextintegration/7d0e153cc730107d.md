# NextIntegration — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NINT-A01 (önceki kilometre taşlarını değiştirmez)
- Durum: Öneri — yalnız analiz, 27.11.2026; 29.11.2026 ek analizi aşağıda.
- Önerilen öncelik: P1 (bağımlılık ve insan incelemesine göre)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici belirlenecek.
- Kanıt: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextIntegration) · [Kişisel Core](https://github.com/muratdelen/NextIntegration-Core) · [Kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextIntegration) · [Yol haritası](README.md) · [Apache Camel](https://github.com/apache/camel)

## Amaç, mevcut durum ve seçenekler
Birlikte çalışabilirlik ve dış sistem bağlantıları; insan faydasını önce tanımlamak, sonra bağımsız doğrulamak. Core yer tutucu, lisans seçilmedi; HCC belgeleri test edilmiş entegre hizmet değildir. Kaynak değişiklikleri taşımadan önce incelenir. Apache Camel (Apache-2.0), Java/Spring ve basit durumlarda doğrudan OpenAPI/olay bağdaştırıcıları adaydır. HCC'ye özgü iş: sağlayıcıdan bağımsız sözleşme, mükerrer işlem önleme, kapsamlı kimlik bilgileri, eşleme, toparlanma ve kaynak izi. NextID, NextRole, NextLog bağımlılıkları ve ayrı kayıt sahiplikleri korunur.

## Gelecekteki sıra (yetkilendirilmedi)
Kesin sürüm, geçmiş, lisans, bağımlılık, yama, bakım, güvenlik, maliyet ve sınırlar araştırılır; özgün geliştirme/geliştirmeden yeniden kullanım, erişilebilirlik, gizlilik, yerelleştirme, taşınabilirlik, yükseltme/geri alma karşılaştırılır. İnsan onaylı ADR, sürüm, ret ölçütü, sahiplik, sentetik/izinleri incelenmiş pilot, başlangıç, yararlanıcı, eşikler ve bağımsız inceleyici uygulama öncesinde belirlenir. Ayrı yetkiyle ürün deposunda geliştirilir. Sözleşme, mükerrer/tekrar hataları test edilir; entegrasyon emeği, eşzamanlama hatası, beklenen/gözlenen/bağımsız doğrulanan fayda, zarar, maliyet, belirsizlik kaydedilir. Çözülmemiş hak/güvenlik sorunu kabul edilmez. Klonlama, derleme, lisans görüşü, taşıma, satın alma veya dağıtım yapılmadı.

## 29.11.2026 analiz eki — gereksiz sistem değişikliği olmadan güvenli entegrasyon

**Kapsam:** Kurucu NextFlow (#25) sonrasında NextIntegration analizine geçilmesini onayladı. NINT-A01/NINT-01 ve önceki adaylar korunur. Kurumun mevcut ve dış sistemleri gerekçesi varsa NextLife'a bağlanır; çalışan sistemin değiştirilmesi, asıl kaydın çoğaltılması veya yetkinin atlanması zorunlu değildir. Yalnız dokümantasyon; gerçek bağlantı, veri aktarımı, taşıma, kod veya dağıtım yetkisi değildir.

**Kanıt:** [Framework NextIntegration](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextIntegration/README.md) (blob `e7e08bcc820963a663f740e32ec2ce8d411dde4c`), [NINT-01](README.md) (blob `801fc3521bbb53e8e38f594de112b3fd426525b0`), [NextConfig](../NextConfig/ANALYSIS.md) (blob `3c9f469f6784c821db3c23b12da02eaac530665e`), [NextFlow](../NextFlow/ANALYSIS.md) (blob `e8d50edbfdc01d22701b245ee892e10233994a33`), [kişisel uygulama](https://github.com/muratdelen/NextLife/blob/main/apps/NextIntegration/README.md) (blob `e4782e2e38d46a814ee3a2ab6508a090260dcb6f`). Kişisel NextIntegration-Core mevcut (main, depo üstverisi boyut 1); önceki analiz yer tutucu olarak tanımlar. Kaynak, lisans, çalışma doğrulanmadı; HCC ayrı ürün deposuna sorgulanan adla erişilemedi. Çalışan bağlantı kanıtı yoktur.

### İnsan ihtiyacı ve tasarım
Tekrar veri girişini, elle iş aktarımında beklemeyi, tutarsızlık düzeltmelerini azalt; hizmete erişim ve kurum sürekliliğini koru. NextIntegration **bağlayıcı sözleşmesi, veri eşleme, aktarım, senkronizasyon ve uzlaştırma** sahibidir; iş akışı, kimlik, yetki veya asıl kayıt sahibi değildir. Hangi verinin hangi sistemden hangi koşulla alınacağını kurum yetkilileri belirler.

- Varsayımsal örnekler: mevcut üniversite öğrenci/personel sistemindeki izinli bilginin tekrar istenmemesi; belgeyi kopyalamak yerine onaylı belge durumunun okunması; GitHub issue/proje durumunun NextDeveloper/NextProject ile taşınabilir sözleşme üzerinden eşlenmesi. Önce düşük riskli salt okuma/sentetik veri, sonra gerekirse açık yazma onayı. Harran için gerçek kimlik bilgisi, uç nokta, veri seti veya bağlantı yetkisi yoktur.
- NextID kimlik doğrular; NextRole kapsamlı yetkiyi uygular; NextConfig kurum/ortama özgü gizli olmayan tanım ve gizli bilgi referansını tutar, gizli değerleri değil. Kurumlar birbirinden ayrılır.
- NextFlow iş akışını yürütür; NextApproval gerektiğinde işlem onayını sağlar; NextIntegration yalnız yetkilendirilmiş aktarım/eşleme yapar. Dış servis ve ilgili NextTask/NextProject kayıt sahipliğini korur. NextAI model sağlayıcısı erişiminden sorumludur.
- NextLog/NextMonitor/NextAudit/NextSecurity güvenli kayıt, izleme, kaynak doğrulama, olay müdahalesi ve test; NextResult gerçek insan faydasını değerlendirir. Aktarım sayısı fayda değildir.

### Bağlayıcı yaşam döngüsü ve veri sözleşmesi
1. **Keşif:** Yetkili sahip mevcut sistem/API/olay, veri alanları, şema/sürüm, kaynak sahipliği, alıcı/amaç, hukuki dayanak/izin, limit, bağımlılık, kesinti etkisi, güvenlik/erişimi belirler. Doğrudan kullanım, salt okuma ve eşzamanlama karşılaştırılır; toplu kopya önlenir.
2. **Sözleşme:** Kararlı mantıksal kimlik, alan/işlem bazında asıl kaynak, okuma/yazma yönü, şema, birim, dil/saat dilimi, dış kimlik eşlemesi, sürüm, doğrulama, silme/saklama ve düzeltme. Çakışma, sıra, güncellik, hız limiti, kabul/tekrar/zaman aşımı, olay müdahalesi ve geri alma/uzlaştırma belirlenir. Kaynak çakışması sessizce ezilmez; eksik değer gerçek bilgiye dönüşmez.
3. **Yetki ve güvenlik:** Açık kurum/sağlayıcı/işlem/alan kapsamı, uygun gizli bilgi deposu, döndürme/iptal, şifreli aktarım, doğrulanmış kaynak, asgari yetki, izinli hedef ve dış bağlantı kontrolleri. Hatalı/yetkisiz/tekrar olay reddedilir; veri/log asgarileştirilir. Kurum/ortam ayrımı korunur; mesaj veya bağlayıcı tek başına yetki vermez.
4. **Test ve etkinleştirme:** Sentetik sahte/sağlayıcı bağdaştırıcı, sürüm/sözleşme ve hata/güvenlik testleri. Kesin sürüm, kaynak, yön, alan ve yazma için ayrı insan onayı. Aşamalı devreye alma, geri alma planı; bu analiz gerçek üretim verisi/uç nokta testi içermez.
5. **İşletme ve uzlaştırma:** Gerektiğinde eşzamanlı API veya asenkron olay; ilişkilendirme/mükerrerlik kimliği, sınırlı tekrar ve bekleme, kalıcı kuyruk veya eşdeğeri, sıra/sürüm kontrolü. Kaynak ve alınma zamanları korunur; eski veri izlenir. Desteklenmeyen sürüm, yetki hatası, güvensiz yazma veya belirsiz dış etki işlem engeli oluşturur. Belirsiz kayıt ayrı tutulur, gerekirse sorumlu insanla uzlaştırılır; geri alınamaz işlem körlemesine tekrarlanmaz. Her mesajın tam bir kez ulaşması veya tüm işlemlerin geri alınması garanti edilmez.
6. **Değişim/kaldırma:** Sürüm uyumu, taşıma/dışa aktarma/geri yükleme, onaylı eşlemeler, aşamalı değişiklik, bağlayıcı kapatma/kimlik iptali, bekleyen işlerin uzlaştırılması, denetim ve saklama. Sağlayıcı bağımsızlığı mümkün olduğunca korunur; asıl kayıt sessizce değiştirilmez.

### Teknoloji adayları ve kayıt
Apache Camel/Java/Spring, basit işler için OpenAPI/REST ve olay bağdaştırıcıları, geliştirmeden yeniden kullanım karşılaştırılır. Kesin sürüm/lisans, uyum, izleme, güvenlik, durum/tekrar özellikleri, kaynak maliyeti, bakım, taşınabilirlik ve sorumluluk araştırılır. Sözleşme/sentetik karşılaştırmadan önce seçim yoktur. NextFlow iş akışı sahibidir; genel aktarım katmanına kuruma özgü iş kuralları gömülmez.

Katalog: bağlayıcı kimliği/sürümü, kurum/ortam, sorumlu, kaynak/hedef/izinli işlem, şema/eşleme sürümü, amaç/yetki, asıl kaynak, veri sınıfı/saklama, gizli bilgi *referansı*, limit, teslim/uzlaştırma, durum/onay. Olay: kararlı kimlik/ilişki, kaynak sürümü/zamanı, izinli kaynak/hedef, şema, sonuç, alınma/deneme zamanı, gizli bilgi içermeyen hata, çakışma çözümü, denetim. Ham özel kayıt Git'e veya kamusal loga yazılmaz. İngilizce varsayılan; Türkçe, Almanca, Arapça seçilebilir.

### Önerilen kabul ve insan faydası (uygulanmadı)
- Sahte dış ve yerel bağdaştırıcı aynı sürümlü sözleşmeyi kullanır; doğru eşleme/kayıt sahipliği; okuma/yazma, şema, kurum sınırı, alan yetkisi ve kimlik bilgisi ifşası test edilir.
- Mükerrer/sırasız/tekrar olay, çökme, zaman aşımı, çevrimdışı toparlanma, çift yönlü çakışma, süre dolan kimlik, kısmi dış etki ve hız sınırı; mükerrer iş/katkı, sessiz kayıp, sahte başarı veya ezme yok. Sentetik veriyle güvenli uzlaştırma, duraklatma/iptal, dışa aktarma/geri yükleme ve denetim.
- Elle süreç başlangıcına göre kişi başına tekrar giriş süresi, bekleme, düzeltme, eşzamanlama hatası, güncellik, erişilemeyen hizmet, olay, personel yükü, maliyet ve bakım karşılaştırılır; dağılım/zarar kaydedilir. Eşik ve takip dönemi pilot öncesi belirlenir; NextResult bağımsız insan sonucunu inceler.
- Gerçek bağlayıcı, kurum sistemine erişim, motor seçimi, veri aktarımı, test edilmiş gizlilik/güvenlik veya insan faydası iddiası yoktur.

**Sonraki çalışma:** Bağlayıcı kataloğu ve sorumluluk, sürümlü sözleşme/alan kapsamı, örnek eşleme, tehdit/kurum ayrımı, izin ve gizli bilgi referansları, toparlanma/uzlaştırma, sentetik pilot ve aday ADR. Nihai birleştirme kararı kurucuya aittir; uygulama sahibi ve bağımsız inceleyici belirlenmedi. Yapay zekâ destekli dokümantasyon.
