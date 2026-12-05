# NextProject — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NP-A01 (mevcut uygulama kilometre taşlarını değiştirmez)
- Durum: Öneri — yalnız analiz, 27.11.2026; 29.11.2026 ek analizi aşağıdadır.
- Önerilen öncelik: P1 (bağımlılıklara ve insan incelemesine göre)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici belirlenecek.
- Kanıtlar: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextProject) · [Yol haritası](README.md) · [OpenProject](https://github.com/opf/openproject)

## Amaç, mevcut durum ve seçenekler
Yetkilendirilmiş kurumsal dönüşüm projeleri. İnsan faydası önceden tanımlanır, sonrasında bağımsız incelenir. Yalnız tasarım belgeleri görülmüştür, bağımsız çalışan HCC hizmeti doğrulanmamıştır. Kişisel Core/uygulama varsa taşımadan önce kaynak sürümü ve değişiklikleri incelenir. OpenProject (GPL-3.0) arka uç ve ilk aşama GitHub Projects yazılım fabrikası seçenekleridir; kesin teknoloji kararı değildir. HCC'ye özgü tasarım: geri bildirimin üç etkisi, kapsam/değişiklik onayı, fayda hedefleri, kilometre taşları, bağımlılık, sorumlu ve düzeltme. NextVoice, NextTask, NextApproval, NextResult bağımlılıkları ve bağımsız kayıt sahiplikleri korunur.

## Gelecekteki sıra (yetkilendirilmedi)
Kesin sürüm, kaynak geçmişi, lisans, bağımlılık, yama, güvenlik, bakım, maliyet, ürün sınırları ve kaynak gereksinimlerini araştır. Adayları özgün geliştirme veya geliştirmeksizin yeniden kullanımla karşılaştır; erişilebilirlik, gizlilik, yerelleştirme, veri taşınabilirliği, yükseltme ve geri alma seçeneklerini değerlendir. İnsan onaylı mimari karar kaydında sürümler, ret kriterleri ve sahiplik belirlenir. Sentetik/izinleri incelenmiş pilot, başlangıç durumu, yararlanıcılar, karşılaştırma kriterleri ve bağımsız inceleyici uygulama öncesi tanımlanır. Geliştirme ayrı yetkiyle ürün deposunda gerçekleşir. Geri bildirimden yanıt/görev/projeye kadar gerekçe ve izlenebilirlik gerekir. Beklenen, gözlenen ve bağımsız doğrulanan fayda, zarar, kaynak maliyeti, belirsizlik ayrıdır. Çözülmemiş hak/güvenlik sorunu kabul edilmez. Klonlama, derleme, lisans görüşü, taşıma, satın alma veya dağıtım yapıldığı iddia edilmez.

## 29.11.2026 analiz eki — doğrulanmış ihtiyaçtan kalıcı dönüşüme

**Kapsam ve karar:** Kurucunun onayladığı NextVoice (PR #19) ve NextTask (PR #20) analizlerinden sonra NextProject incelemesine geçildi. NP-01/NP-02 ve önceki kararlar korunur. Bu tasarım önerisinin incelemesidir; proje başlatma, harcama, yazılım geliştirme veya dağıtma yetkisi değildir. Nihai analiz kararı kurucudadır; uygulama yetkisi kuruma özgüdür.

**İnsan ihtiyacı:** Sürekli tekrarlanan veya yapısal sorunlar insanların zamanını ve kurum kaynaklarını tüketmek yerine kökten çözülmelidir. NextProject dönüşüm projesinin yaşam döngüsünü yönetir; proje insan faydasının aracıdır, başlı başına amaç değildir.

**İncelenen kanıt:** [Framework NextProject](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextProject/README.md) (blob `753d429bdb2c4d0df59646faba442bf758facf44`); [NV-A01](../NextVoice/ANALYSIS.md) (blob `35ada49acfe48dc12ea6ad3bdf5b0aa18f4a239f`); [NTASK-A01](../NextTask/ANALYSIS.md) (blob `5d691035a13e58b2cb38994b79f01fb7ee414740`); [NP-01/NP-02](README.md) (blob `7a791304aeb009043c7cc53c848065bfbc629873`). Bunlar önerilen tasarımdır. HCC altında ayrı NextProject deposuna sorgulanan adla erişilemedi; çalışan hizmet, pilot sonucu veya kaynak taşıma doğrulanmadı.

### Proje adayının oluşması ve öncelik
- Kaynaklar: NextVoice yapısal/tekrarlanan geri bildirim kümeleri (tek bir ciddi yapısal vaka da yeterli olabilir), NextTask tekrarı veya çözülemeyen kök neden, yetkili kurumsal ihtiyaçlar ve onaylı NextRoadmap planları. NextVote danışma yoluyla seçenek ve önceliğe katkı verir; kurum yetkisini ve hakları geçersiz kılamaz. NextAgora araştırma önerileri bağlantılanabilir, onaylı proje sayılmaz.
- Her özgün kayıt, yanıt ve görev bağlantısını koru; ortak nedeni doğrula, korunan kişisel kayıtları değil mükerrer adayları birleştir. Uygun mevcut projeye bağla; acil görevler paralel sürdürülebilir.
- Hiç müdahale etmeme, daha basit görev ve mevcut çözümü yeniden kullanma dahil alternatifleri etkilenenlerle değerlendir. Başlangıç, beklenen fayda/zarar, kalıcılık, kanıt, yapılabilirlik, kaynak ve dağılımı kaydet.
- Önerilen öncelik boyutları: ciddiyet, aciliyet, hak/güvenlik/erişilebilirlik, etkilenenler ve azınlık ihtiyaçları, tekrar/süre, beklenen faydanın büyüklüğü ve kalıcılığı, yapılabilirlik, maliyet/kapasite, bağımlılık ve belirsizlik. Ciddi hak/güvenlik riski üst inceleme ve güvence gerektirir. Popülerlik, proje boyutu veya toplam puan hak ihlalini ve dışlamayı haklı çıkarmaz. Evrensel sayısal formül/ağırlık onaylanmadı; öncelik, seçim, ret, erteleme ve değişiklik gerekçelendirilir; düzeltme/itiraz korunur.

### Yaşam döngüsü ve karar kapıları

| Aşama | Çıktı ve hesap verebilir karar |
|---|---|
| Aday | Kararlı kimlik, doğrulanmış ihtiyaç, kaynak, etkilenenler, kök neden varsayımı; görev, proje adayı, mevcut projeye bağlantı veya gerekçeli proje gerekmiyor kararı. |
| Analiz / alternatifler | NextRoadmap analiz, seçenek, risk, başlangıç ve insan faydası kriterlerini tutar; teknik, kurumsal, hukuki yapılabilirlik, erişilebilirlik, gizlilik, maliyet, kaynak, alternatifler incelenir. |
| Onay ve planlama | Yetkili kurum sorumlusu amaç, kapsam/dahil olmayanlar, sponsor/yönetici, teslimatlar, kilometre taşları, bütçe/ekip, bağımlılık, süre, risk ve sonuç planını NextApproval ile onaylar. Belgelenmiş aday yürütme yetkisi değildir. |
| Yürütme ve izleme | NextProject onaylı kapsam, kilometre taşı, kaynak, ilerleme, risk ve değişikliği; NextTask atama ve görev doğrulamasını yönetir. NextFlow yetkili akışı koordine edebilir. Önemli kapsam/kaynak değişimi önceden onaylanır; engel ve sapmalar kaydedilir. |
| Teslim doğrulaması | Teslimat ve kabul kanıtı doğrulanır; eksik, kusur, devir ve bakım kaydedilir. Gerektiğinde NextAudit/NextSecurity inceler. Teslim edilmiş çıktı insan faydası değildir. |
| İnsan sonucu değerlendirmesi | NextResult başlangıç ve hedefle gerçekleşen sonuçları, NextVoice takibini, uygun NextVote ölçümlerini ve kurum kanıtını karşılaştırır. Tekrar, zarar, fırsat maliyeti, kapsayıcılık ve belirsizlik değerlendirilir. Next Human AI destekler; sorumlu insan incelemesi devam eder. |
| Kapanış / öğrenme | Yetkili sahip teslimi kabul eder veya düzeltme/durdurma/yeniden açmayı kaydeder. Sonuç durumu ayrı tutulur (değerlendirilmedi, yetersiz kanıt, iyileşme, karma sonuç veya zarar vb.). Gerekçe, bakım sorumlusu, takip süresi, düzeltme ve kaynak başvurulara izinli bildirim kaydedilir. Teslim kapanışı doğrulanmış fayda iddiası değildir. |

### Entegrasyon ve asgari kayıt
NextRoadmap analiz ve plan bağlantılarını; NextProject aday/proje, yetkili yürütme ve değişikliği; NextTask görevleri; NextVoice geri bildirim/bireysel ölçümü; NextResult insan sonucu kanıtını yönetir. NextID/NextRole kimlik/yetki, NextApproval kurum onayı, NextMessage bildirim, NextLog denetim izi, NextReport uygun rapor, NextContribution doğrulanmış emek/katkı ile gerçekleşen fayda ayrımı. NextDeveloper yazılım fabrikasıdır; ilk aşamada GitHub Projects/Issues bağlantı ve taşınabilir üstveriyle kullanılabilir, ayrı kurumsal proje kaydı çoğaltılmaz. OpenProject arka uç ve özgün/sağlayıcıdan bağımsız alternatiflerin sürüm, lisans, güvenlik, erişilebilirlik, taşınabilirlik ve maliyeti incelenmelidir; kesin seçim yoktur.

Asgari alanlar: aday/proje kimliği, kurum, kaynaklar, sponsor/yönetici/inceleyici, insan ihtiyacı, etkilenen gruplar, başlangıç/kanıt, alternatif, öncelik/risk gerekçesi, beklenen sonuç ve zarar, onaylı kapsam, kilometre taşı, kaynak/bütçe/süre, yetki referansı, görev bağlantıları, durum/değişiklik, engel/risk, teslim kabulü, ayrı sonuç durumu, takip dönemi, bakım sorumlusu, karar ve gerekçe. Ham korunan geri bildirim yerine izinli bağlantı ve denetim izi; asgari erişim, saklama, güvenli özet. Tekrar iletisinde mükerrer proje/görev açmayan olay sözleşmesi; onay, değişiklik, engel, teslim, sonuç inceleme, kapanış, yeniden açma olayları. İngilizce varsayılan; Türkçe, Almanca ve Arapça seçilebilir.

### Önerilen doğrulama ve insan faydası ölçütleri (uygulanmadı)
1. Aynı nedenli bildirimler özgün geçmişleri korunarak tek adaya bağlanır; ilgisiz vakalar birleştirilmez. Tek ciddi vaka keyfî sayı eşiği beklemez; rutin iş yapay projeye dönüşmez.
2. Onaysız/yetkisiz aday harcamalı yürütme başlatamaz; kapsam, sahip, kaynak, risk, başlangıç, teslim ve sonuç planı izlenebilir. Önemli değişiklik onaylı; ret gerekçeli ve kaynağa bağlı.
3. Görev/kilometre taşı kanıtı mükerrer kayıt üretmez; engel, gecikme ve değişiklik hesap verebilir. Erişim, tekrar iletme, dışa aktarma ve geri yükleme geçmişi korur.
4. Teslim edilip fayda sağlamayan proje yanlış başarı iddiasıyla kapatılmaz. NextResult olumlu, karma, olumsuz, yetersiz kanıt durumlarını kaydeder ve düzeltmeyi tetikleyebilir; başvuran izinli ilerleme/sonucu görür; erişilebilirlik ve itiraz test edilir.
5. Doğrulanmış ihtiyaçtan karara ve uygulamaya süre, sorunun tekrarında azalma, erişim, insanın zaman/maliyet yükü, sonuç dağılımı, zarar, bakım maliyeti ve kalıcılık ölçülür. Hizmete özgü gösterge, başlangıç, karşılaştırma, örneklem, hedef ve gözlem süresi pilot öncesi belirlenir. Beklenen, gözlenen, bağımsız doğrulanan fayda ayrıdır; proje sayısı, harcama ve tamamlanma yüzdesi fayda ölçüsü değildir.

**Sonraki çalışma:** Yetkili paydaşlarla rol matrisi, aday/onay/kapanış geçişleri, proje/olay şemaları, kapsam/bütçe değişimi, kaynak bağlantıları ve pilot testleri belirlenir. Teknoloji, kurumsal karar sahipleri ve bağımsız inceleyici henüz onaylanmadı. Yapay zekâ destekli dokümantasyon; uygulama veya doğrulanmış gerçek iyileşme iddiası yoktur.

## 01.12.2026 — NV-A02 geri bildirimden projeye sözleşme taslağı

[NextVoice NV-A02](../NextVoice/LIFECYCLE-AND-BENEFIT.tr.md), merkezden yeni dönüşüm projesi adayı oluşturma ve mevcut yetkili projeye geri bildirim eklemeyi ayrı işlemler olarak tanımlar. NextProject aday/proje kaydının sahibidir. Aynı kurum, hedefi görme ve bağlama yetkileri doğrulanır; iç temsilci notları yerine gerekli özet ve kaynak referansları aktarılır. Çoklu bağlantılar, gerekçe, aktör/kaynak sürümü ve beklemede/doğrulanmış durumları korunur; kesinti/tekrar/düzeltme sürümlü ve idempotent sözleşmeyle yönetilir. Aday açılması proje onayı, başlangıcı veya bütçe yetkisi değildir. Yetkili durum bilgisi NextVoice'a döner; bireysel kapatma ayrıdır. Tek beyan projeler arasında mükerrer insan faydası sayılmaz. Bu arayüz taslağı uygulanmış entegrasyon veya proje başlangıcı değildir; NP-01/NP-02 ve onay kapıları korunur.

## 01.12.2026 — yetkilendirilmiş yerel uygulama

[Uygulanan alt kapsam, kaynaklar ve gerçek testler](../NextVoice/LIFECYCLE-IMPLEMENTATION.md). Proje adayı bağlantısı, kullanıcı kapatma/fayda beyanı ve NextResult aktarımı yerel pilot olarak çalışıyor. NextAI yalnız öneri/insan onayı modunda; model bağlantısı kullanıcının kararıyla sonra yapılacak. Önceki analiz kayıtları tarihsel planları korur; ileri aşamalar uygulama kanıtında açıkça ayrılmıştır.

## 02.12.2026 — NextDeveloper analizine proje bağlamı

Kurucunun tarif ettiği sonraki aşamada ilgili NextVoice geri bildirimleri NextProject'teki aday projeye bağlanır; NextDeveloper yetkili proje bağlamını analiz aşamasında kullanır. Proje/adaya ait kayıtlar ve kaynak bağlantıları NextProject'te, özgün korumalı geri bildirimler NextVoice'ta, analiz NextRoadmap'te kalır. [Genel sistem analizi](../NextLife-Framework/ANALYSIS.md) geçişi ve kanıt sınırlarını kaydeder. [NextProject c2d1bd0](https://github.com/human-centered-computing/nextproject/commit/c2d1bd042175e9dc1edcd9ecfbbeffbd1b3c9a80) ana dalda doğrulandı; yayımlanmamış yerel değişiklikler ve NextDeveloper'a uçtan uca aktarım burada doğrulanmadı. Taslak proje analize girdi olabilir; yürütme, bütçe ve geliştirme yetkisi vermez. Önceki onay ve kapatma kuralları korunur.
