# NextFlow — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NFLOW-A01 (mevcut kilometre taşlarını değiştirmez)
- Durum: Öneri — yalnız analiz, 27.11.2026; 29.11.2026 ek analizi aşağıdadır.
- Önerilen öncelik: P1 (bağımlılık ve insan incelemesine göre)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici belirlenecek.
- Kanıt: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextFlow) · [Kişisel Core](https://github.com/muratdelen/NextFlow-Core) · [Kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextFlow) · [Yol haritası](README.md) · [ThingsBoard](https://github.com/thingsboard/thingsboard) · [Flowable](https://github.com/flowable/flowable-engine) · [Temporal](https://github.com/temporalio/temporal)

## Amaç, durum ve seçenekler
İş süreçlerini otomatikleştirmek ve kesintiye dayanıklı iş akışları sağlamak; faydayı önce tanımlayıp sonra bağımsız doğrulamak. Önceki analiz ThingsBoard tabanlı Core'u genel insan iş akışlarına zayıf aday olarak tanımlar; kaynak değişiklikleri taşımadan önce incelenir. Flowable (Apache-2.0) insan/kurum BPMN akışları, Temporal (MIT) makine yürütme, ThingsBoard uygun IoT süreçleri için adaydır; kesin sürüm/lisans doğrulanır. HCC'ye özgü çalışma: sürümlü iş akışı/olay/durum, insan bekleme noktası, tekrar/telafi ve bağlantılar. NextApproval için rakip motor yapılmaz. NextApproval, NextTask, NextIntegration bağımlılıkları ve bağımsız kayıt sahipliği korunur.

## Gelecekteki sıra (yetkilendirilmedi)
Kesin kaynak sürümü, geçmiş, lisans, bağımlılık, yama, bakım, güvenlik, maliyet ve sınırlar incelenir; adaylar özgün geliştirme/geliştirmeden yeniden kullanımla karşılaştırılır. Erişilebilirlik, gizlilik, yerelleştirme, taşınabilirlik, yükseltme/geri alma; insan onaylı ADR, sürüm, ret ölçütü, sahiplik, sentetik/izinleri incelenmiş pilot, başlangıç, yararlanıcı, eşikler ve bağımsız inceleyici uygulama öncesi belirlenir. Geliştirme ayrı yetkiyle ürün deposunda yapılır. Yeniden başlatma, tekrar, toparlanma ve duraklatma test edilir; gecikme, ele alınmamış hata, beklenen/gözlenen/bağımsız doğrulanan fayda, zarar ve maliyet kaydedilir. Çözülmemiş hak/güvenlik sorunu kabul edilmez. Klonlama, derleme, lisans görüşü, taşıma, satın alma veya dağıtım yapılmış değildir.

## 29.11.2026 analiz eki — modüller arası yapılandırılabilir iş akışı

**Kapsam:** Kurucu NextApproval (#24) sonrasında NextFlow analizine geçilmesini onayladı. NFLOW-A01, NF-01 ve önceki kararlar korunur. NextFlow NextLife modülleri arası süreç/otomasyonu koordine eder; tasarım önerisi kod, dağıtım veya gerçek süreç yürütme onayı değildir.

**Kanıtlar:** [Framework NextFlow](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextFlow/README.md) (blob `f3ed8de9efa94ae9332faf0f3f39497d8da934dc`), [NF-01](README.md) (blob `407908c7f2678885bb66ae21152d9b4f09230689`), [NextApproval](../NextApproval/ANALYSIS.md) (blob `2508b7c927b2655c18f2da39f07741bb2a9e21d8`), [NextIntegration](../NextIntegration/ANALYSIS.md) (blob `a973581700ef5790b752b72dd8fe8d55fe038aa7`), [kişisel uygulama](https://github.com/muratdelen/NextLife/blob/main/apps/NextFlow/README.md) (blob `adbbb2c3da0aa68003f7024f7b3ab95d66e6d2d2`). Kişisel NextFlow-Core mevcut, varsayılan dal master; önceki analiz ThingsBoard türevi olarak tanımlıyor. Kaynak/lisans/çalışma uygunluğu doğrulanmadı; ayrı HCC NextFlow deposuna sorgulanan adla erişilemedi. Çalışan entegre hizmet doğrulanmadı.

### İnsan ihtiyacı ve sorumluluk
İş aktarımı, tekrar veri girişi, bekleme, kaybolan talep ve belirsiz süreçler azaltılır; insanın anlama, müdahale ve itiraz hakkı korunur. NextFlow **iş akışı tanımı, sürümlü yürütme durumu, geçiş, bekleme, hata toparlanması ve koordinasyonu** yönetir; diğer modüllerin karar ve kayıtlarını üstlenmez.

| Modül | Sorumluluk |
|---|---|
| NextVoice / NextForm / NextVote | Yetkili giriş, form, geri bildirim, toplu bilgi/karar olayı |
| NextRole / NextID | Kimlik, kapsamlı yetki ve uygunluk |
| NextApproval | Bağlayıcı onay, kesin kapsam/sürüm/şart; NextFlow talep eder ve bekler, kendisi onay vermez |
| NextTask / NextProject | Operasyonel görev ve proje yaşam döngüsü; NextFlow asıl durumları bağlantılar |
| NextIntegration / NextAI | Yetkili harici/sağlayıcıdan bağımsız bağlantı ve AI çağrısı; NextFlow sağlayıcı kimlik bilgisini veya karar yetkisini devralmaz |
| NextMessage / NextLog / NextMonitor | Bildirim, denetim izi, gizliliği koruyarak izleme |
| NextResult / Next Human AI | Gerçek insan sonuçları ve uzman fayda denetimi; akışın tamamlanması fayda doğrulaması değildir |

### Tanım ve yürütme aşamaları
1. **Tasarım:** Yetkili süreç sahibi tetikleyici, girdiler, etkilenenler, çıktı, adım, rol/yetki, koşul, paralel/birleşme, süre, üst inceleme, insan karar noktası ve hata/telafi yolunu tanımlar. Amaç, ölçülülük, gizlilik ve sonuç ölçütleri belirlenir. Sürümlü ve doğrulanan tanımlara dayalı görsel akış tasarımcısı aday özelliktir, yapılmış değildir.
2. **İnceleme ve etkinleştirme:** Karar yolları, yetki, hata ve kötüye kullanım sentetik veriyle test edilir. Tanım/sürüm/kapsam için ayrı yetkili onay alınır. Çalışan örnek onaylı sürüme bağlı kalır; taşıma açık güvenli eşleme ve yetki ister. Akış kendine yetki vermez, onaycı seçmez.
3. **Tetikleme ve yürütme:** Kimliği doğrulanmış elle, zamanlı veya olay temelli tetikleyici (form/geri bildirim, onaylı işlem, son tarih) izinli kapsamda alınır. Girdi, ilişkilendirme ve mükerrerliği önleyen kimlik doğrulanır. Servis adımı, insan görevi, AI hazırlığı; sıralı, koşullu, paralel ve bekleyen yürütme. Gerekli onay olmadan sonuç doğuran otomatik eylem yoktur.
4. **İnsan kontrolü:** NextApproval veya atanmış NextTask insan adımı talep edilir; bekleme kalıcı kaydedilir. Güncel, etkin, kesin işlem/sürüme bağlı onay ve önkoşul doğrulanmadan ilerlenmez. Eksik, eski, iptal veya yanlış kapsamlı onay reddedilir; gecikmede bildirim/üst inceleme, otomatik onay değil.
5. **Toparlanma ve kontrol:** Kalıcı durum/kontrol noktası, işlemle tutarlı olay kuyruğu veya eşdeğeri, doğrulanmış olay, sınırlı tekrar ve bekleme, mükerrerlik/sıra/sürüm kontrolü, zaman aşımı ve başarısız olay uzlaştırması. Hata, engel, duraklatma, iptal ve kalıcı hata ayrılır. Yetkili duraklatma/devam/iptal ve insan müdahalesi; geri alınabilir harici etkiler için açık güvenli telafi. Her harici etkiyi geri alma iddiası veya güvensiz tekrar yoktur. Kesinti sonrası yeni işlemden önce uzlaştır.
6. **Tamamlama ve öğrenme:** Gerekli kayıtları doğrula, izinli durumu kaynağa/kişilere dön, izi koru, önemli müdahalede NextResult değerlendirmesi iste. Tanımlı adımlar tamamlandığında akış biter; insan faydası ayrı durumdur. Gecikme, hata, zarar incelenir; aktif örneği sessizce değiştirmek yerine yeni tanım onaylanır.

**Örnek akış:** NextVoice bildirimi → üç etkiyi ayrı değerlendir → NextMessage gerekçeli yanıt → gerekiyorsa NextTask ve/veya NextProject adayı → gerekiyorsa NextApproval kesin yetki bekle → asıl modül sonuçlarını izle → durum bildir → uygun NextResult ölçümü. Her başvuru görev/proje üretmez; dördüncü zorunlu etki yoktur ve olay alınması proje başlatmaz. Her modül kendi kararı ve kaydına sahiptir.

### Teknoloji analizi
Önceki seçenekler korunur: sınırlı ilk örnekte Java durum makinesi, NextApproval ile ortak insan/kurum akışı motoru olarak Flowable (iki ayrı rakip motor yok), dayanıklı makine yürütme için Temporal, uygun IoT otomasyonu için ThingsBoard. Kesin sürüm ve lisans/bağımlılık, insan modelleme/müdahale, dayanıklı yürütme, taşınabilirlik, ölçek, güvenlik, bakım ve maliyet, hata ve entegrasyon karşılaştırılır. Kesin seçim/taşıma yoktur. Tanımlar sağlayıcıdan bağımsız; harici sözleşmeler NextIntegration üzerinden.

### Asgari kayıt ve güvenlik
Tanım kimliği, değişmez onaylı sürüm/kapsam, sahip, tetikleyici şeması, rol/kural, adım/geçiş/koşul, süre, karar/onay, hata/telafi. Örnek kimliği, kaynak/ilişki/mükerrerlik kimliği, tanım sürümü, durum/adım sırası, yetkili görev/proje/onay bağlantıları, deneme/zaman, tekrar/engel gerekçesi, denetim, son durum ve sonuç. Özel kaynak içerikleri kopyalanmaz; korunan bağlantı, asgari yetki, sunucuda olay/yetki doğrulama, gizli bilgi/saklama/log koruması; tekrar oynatma, sırasız/yetkisiz geçiş reddedilir. İngilizce varsayılan; Türkçe, Almanca, Arapça seçilebilir.

### Önerilen kabul ve insan faydası (uygulanmadı)
- Basit geri bildirim, paralel görev/proje, sıralı onay ve koşullu dal modellenir; gereksiz eylem yok; onaylı sürüm yeniden üretilebilir. Bekleyen, başarısız, iptal/eski onay ilerletemez.
- Çökme/yeniden başlama, mükerrer/sırasız olay, geçici/kalıcı hata, tekrar sınırı, iptal, duraklatma/devam, yetkisiz eylem, veri ifşası ve kısmi dış işlem senaryoları. Mükerrer iş veya sahte başarı olmadan toparlanır ya da gerekçeli engellenir.
- Model/arayüz erişilebilirliği, hatanın anlaşılması, durum erişimi, denetim, insan düzeltmesi; sağlayıcı değişimi akış anlamını değiştirmez.
- Uçtan uca süre, bekleme/tekrar veri girişi, kayıp/mükerrer talep, engel çözümü, yanlış yönlendirme, erişim, hata, personel yükü, zarar, toparlanma ve maliyet başlangıçla karşılaştırılır. Pilot öncesi hizmete özgü eşik ve dönem; NextResult gerçek faydayı doğrular. Otomasyon sayısı/hızı tek başına fayda değildir.

**Sonraki iş:** Akış/olay şeması, rol/yetki/onay sözleşmesi, hata toparlanması ve sürüm taşıma, motor karşılaştırma ADR'si, sentetik modüller arası pilot. Teknoloji, gerçek veri, çalışan uygulama veya test sonucu iddia edilmez. Nihai birleştirme kararı kurucuya aittir; bağımsız inceleyici ve uygulama sahibi henüz belirlenmedi. Yapay zekâ destekli analiz.
