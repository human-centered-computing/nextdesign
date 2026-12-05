# NextTask — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NTASK-A01 (mevcut uygulama kilometre taşlarını değiştirmez)
- Durum: Öneri — yalnız analiz, 27.11.2026; 29.11.2026 analiz eki aşağıdadır.
- Öncelik: P1 (bağımlılıklara ve insan incelemesine göre)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici uygulamadan önce belirlenecek.
- Kanıt: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextTask) · [Kişisel Core](https://github.com/muratdelen/NextTask-Core) · [Kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextTask) · [Mevcut yol haritası](README.md) · [OpenProject](https://github.com/opf/openproject)

## Amaç, mevcut durum ve seçenekler
Operasyonel görevleri ve hesap verebilir tamamlanmayı yönetmek; insan faydasını önce tanımlayıp sonra bağımsız incelemek. Core OpenProject'ten türetilmiştir; mevcut HCC belgeleri test edilmiş entegre hizmet kanıtı değildir. Kişisel kaynakların sürümleri ve değişiklikleri taşımadan önce incelenmelidir. OpenProject Community (GPL-3.0) ve yazılım fabrikasında ilk aşama GitHub Issues adaydır, kesin seçim değildir. HCC'ye özgü iş: geri bildirimden göreve gerekçe, atama ve tamamlanma kanıtı, operasyonel görev ve dönüşüm projesi ayrımı. NextID, NextRole, NextVoice, NextProject bağımlılıkları ve bağımsız kayıt sahiplikleri korunur.

## Gelecek sırası (yetkilendirilmedi)
Kesin sürümler, kaynak geçmişi, lisanslar, bağımlılıklar, yamalar, güvenlik, bakım, maliyet, kaynak gereksinimleri ve ürün sınırları araştırılır. Adaylar özgün geliştirme veya geliştirmeden yeniden kullanım ile karşılaştırılır; erişilebilirlik, gizlilik, yerelleştirme, taşınabilirlik ve geri alma incelenir. İnsan onaylı ADR, sürüm, ret ölçütleri, sorumluluk, sentetik/izinleri incelenmiş pilot, başlangıç, yararlanıcılar, kesin kabul eşikleri ve bağımsız inceleyici uygulama öncesinde belirlenir. Geliştirme ancak ayrı yetkiyle ürün deposunda gerçekleşir. Yapay görev oluşturma, çözümsüz hak/güvenlik sorunları kabul edilmez; atama, süre aşımı, çözülme ve tekrar test edilir. Beklenen, gözlenen ve bağımsız doğrulanan fayda; zarar, kaynak maliyeti, belirsizlik ve kısıtlar ayrı kaydedilir. Klonlama, derleme, lisans görüşü, taşıma veya dağıtım yapıldığı iddia edilmez.

## 29.11.2026 analiz eki — hesap verebilir görev yaşam döngüsü

**Kapsam:** Kurucu, [NextVoice NV-A01](../NextVoice/ANALYSIS.md) (PR #19) sonrasında NextTask analizine geçilmesini onayladı. Bu tasarım önerisidir; geliştirme/dağıtım yetkisi değildir. NT-01 ve mevcut adaylar korunur.

**İnsan ihtiyacı:** Sorun çözüm gerektiriyorsa yetkili sorumluya ulaşmalı, zamanında yapılmalı ve ihtiyacı giderdiği gösterilmelidir. Çalışanların görevi, yetkisi, kaynakları ve iş yükü açık ve adil olmalı; engel bildirebilmelidir. Görev sayısı veya hız tek başına insan faydası değildir.

**İncelenen kanıt:** [Framework NextTask](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextTask/README.md) (blob `89691ae818c8e0eb96755c02a1f03a52865be5f5`); [kişisel uygulama README](https://github.com/muratdelen/NextLife/blob/main/apps/NextTask/README.md) (blob `8e6cf5f49b71efd5c8d191e72e7b34e5b641dce7`); kişisel NextTask-Core deposu mevcut, varsayılan dalı `dev`. Kaynağı, lisans uyumu, güvenlik ve uyumluluk bu incelemede doğrulanmadı. HCC altında ayrı NextTask deposuna sorgulanan adla erişilemedi. Kanıtlar tasarım ve kişisel Core/uygulama referansıdır; entegre hizmeti doğrulamaz.

### Kaynaklar ve iş bölümü
- **NextVoice:** işlem gerektiren geri bildirimden gerekçe, özgün kimlik ve izinli kanıtıyla görev açılır/bağlanır; salt yanıt için görev açılmaz. İlgili kayıtlar bireysel geçmiş kaybolmadan aynı doğrulanmış göreve bağlanabilir.
- **NextProject:** onaylı proje kapsamı ve kaynakları içinde uygulama görevleri oluşturur. Yapısal değişim proje yönetimini gerektirir.
- **Kurum içi iş:** yetkili yönetici veya NextFlow süreci görev başlatabilir; kaynak, yetki, amaç ve atama kaydedilir.
- **NextDeveloper:** yazılım fabrikası görevleri GitHub issue/PR ve teslimat kayıtlarıyla ilişkilendirilir; çalışma kayıtları çoğaltılmaz.
- NextID/NextRole kimlik, asgari yetki ve devir; NextApproval gerektiğinde onay; NextMessage iletişim; NextLog denetim izi; NextResult gerçek sonuç değerlendirmesi. NextContribution doğrulanmış emek/katkı kanıtını kullanabilir; görev sayısından otomatik fayda/katkı çıkarılmaz.

### Önerilen yaşam döngüsü

| Aşama | Zorunlu işlem |
|---|---|
| Talep / değerlendirme | Kaynak, insan ihtiyacı, hedef, kapsam, aciliyet, risk ve yapılabilirlik; yetki dışı veya somut iş olmayan talebi gerekçeli reddet/yönlendir. |
| Atama / kabul | Yetkili atayan; sorumlu kişi/birim, öncelik, süre, kaynak, bağımlılık, kabul ölçütleri belirler. Sorumlu kabul eder veya yetki/kapasite engeli bildirir. |
| Yürütme / engel | İlerleme ve engeller kaydedilir; uygun hatırlatma, süre aşımı ve kritik durumlarda yetkili yöneticiye bildirim yapılır. Yalnız süreye bakılarak kişiye kusur yüklenmez; devir geçmişi korunur. |
| Doğrulamaya sunma | Ne yapıldığı, gerçek çıktı, kanıt ve açık işler kaydedilir. Tamamlandı bildirimi, doğrulanmış çıktı veya fayda değildir. |
| Doğrulama / kapanış | Yetkili doğrulayıcı kabul ölçütleri ve kanıtı kontrol eder veya düzeltmeye iade eder. Çıktı kabulüyle fayda değerlendirmesi ayrıdır. Önemli müdahalelerin başlangıç/takip kanıtı NextResult'a, izinli durum ve sonuç NextVoice/NextProject'e döner. |
| İptal / yeniden açma | Sorumlu karar, gerekçe, geçmiş ve çözülmemiş ihtiyaç saklanır; başarısız çözüm, tekrar veya gerekçeli itirazda yeniden açılır. Yapısal tekrar NextProject açısından değerlendirilir. |

Öncelik güvenlik, hak, aciliyet, etkilenen kişiler, ciddiyet, süre, bağımlılık, kapasite ve beklenen faydaya göre verilir; popülerliğe dayanmaz. Kritik tehlike rutin görev beklemeden yetkili acil kanala yönlendirilir. Kuruma özgü süre/escalation eşikleri ve roller belirlenir; duraklatma gerekçeli, hatırlatma ve üst inceleme ölçülü olmalıdır. Yapay zekâ taslak, sınıflandırma, bağımlılık ve iş yükü önerileri sunabilir; sonuç doğuran atama/öncelik/kapanış kararında yetkili insan sorumludur. İtiraz, erişilebilirlik ve düzeltme korunur.

### Asgari kayıt / entegrasyon sözleşmesi (öneri)
Kararlı görev kimliği, kaynak türü/kimliği, onaylı kapsam; bağlantılı geri bildirim/proje/üst görev; insan ihtiyacı/beklenen fayda; yetkili talep eden, atayan, sorumlu birim/kişi, doğrulayan; öncelik/risk gerekçesi; kabul kriteri/kanıt; açılış, kabul, son tarih ve tamamlanma zamanları; kaynak, bağımlılık, engel; kontrollü durum geçişleri, bildirim, değişiklik, devir, kapatma/yeniden açma ve denetim izi. Korunan kurum içi kanıt ile başvuru sahibine gösterilen özet ayrılır. Erişim, saklama ve asgari kanıt tanımlanır. Atama, ilerleme, engel, sunma, doğrulama, iptal, yeniden açma olayları ve tekrar iletinde iş çoğalmasını engelleyen kimlikler önerilir; yeniden deneme, yetki hatası ve tutarlılık test edilir. Gereksiz kişisel/hassas veri paylaşılmaz. İngilizce varsayılan; Türkçe, Almanca ve Arapça seçilebilir.

### Önerilen kabul ve insan faydası testleri (uygulanmadı)
- Salt bilgiye yapay görev yok; gerekçeli görev kaynağa bağlı; mükerrer iş önlenir.
- Yetkili atama/kabul/süre/kanıt/doğrulama çalışır; yetkisiz erişim/atama/kapanış reddedilir. Engelli/geciken görev ölçülü biçimde üst incelemeye taşınır, geçmişle devredilir.
- Doğrulama reddi düzeltmeye döner; yeniden açma ve yapısal tekrar proje değerlendirmesine bağlanır; proje görevi onaylı kapsamı aşmaz.
- Önce/sonra kanıtları, etkilenenler, tekrar, zaman/maliyet yükü, erişim, zarar ve belirsizlik kaydedilir. Beklenen, gözlenen, bağımsız doğrulanan fayda ayrılır. Atama gecikmesi, doğrulanmış çözüm süresi, engel/süre aşımı yönetimi, yeniden iş, tekrar, iş yükü adaleti ve kullanıcı anlayışı ölçülür; kesin eşikler ve gözlem süreleri pilot öncesi belirlenir. Ham tamamlanma sayısı insan faydası veya katkı kanıtı değildir.
- Sentetik veri ve hata senaryolarıyla entegrasyonlar doğrulanır; OpenProject Core/uygulama sürümü, değişiklikleri, lisans, erişilebilirlik, güvenlik, taşıma ve taşınabilirlik incelenmeden teknoloji seçilmez.

**Sonraki adım:** Rol matrisi, izinli geçişler, öncelik/üst inceleme ilkeleri, olay şemaları ve pilot kabul eşikleri tanımlanacak. Nihai analiz/birleştirme kararı kurucuya aittir; yapay zekâ destekli taslak. Uygulama sahibi ve bağımsız inceleyici henüz belirlenmedi. Çalışan hizmet, kaynak taşıma veya gerçek sonuç iddiası yoktur.
