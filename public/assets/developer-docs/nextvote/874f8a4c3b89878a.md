# NextVote — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NVT-A01 (mevcut uygulama kilometre taşlarını değiştirmez)
- Durum: Öneri — yalnız analiz, 27.11.2026; 29.11.2026 ek analizi aşağıdadır.
- Önerilen öncelik: P2 (bağımlılık ve insan incelemesine göre, son tarih yok)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici belirlenecek.
- Kanıtlar: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextVote) · [Kişisel Core](https://github.com/muratdelen/NextVote-Core) · [Kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextVote) · [Yol haritası](README.md) · [Helios](https://github.com/benadida/helios-server) · [SurveyJS](https://github.com/surveyjs/survey-library)

## Amaç, mevcut durum ve seçenekler
Grup danışması, anket ve yetkili oylama. İnsan faydası önce tanımlanıp sonra bağımsız doğrulanır. Önceki analiz Core'u doğrulanabilir seçim yazılımı Helios'un türevi olarak tanımlar; HCC belgeleri test edilmiş entegre hizmet değildir. Taşıma öncesi gerçek sürüm ve değişiklikler incelenir. Helios (Apache-2.0 üstverisi, kesin sürüm doğrulanmalı) uygun düşük riskli oy süreçleri; NextForm/SurveyJS bağlayıcı olmayan anketler için adaydır, kesin seçim yoktur. HCC'ye özgü çalışma: açık anket/oy ayrımı, rıza, uygunluk, anonimlik/gizlilik, denetlenebilir usul ve sonuç; yüksek riskli seçim ayrı hukuk/güvenlik incelemesi gerektirir. NextID, NextRole, NextResult, NextForm bağımlılıkları ve bağımsız kayıt sahipliği korunur.

## Gelecekteki sıra (yetkilendirilmedi)
Kesin sürüm, geçmiş, lisans, bağımlılık, yama, bakım, güvenlik, maliyet, kaynak ve ürün sınırları araştırılır; özgün geliştirme veya geliştirmeden yeniden kullanımla karşılaştırılır. Erişilebilirlik, gizlilik, yerelleştirme, taşınabilirlik, yükseltme ve geri alma ele alınır. İnsan onaylı mimari karar kaydı, sürüm, ret ölçütü, sahiplik, sentetik/izinleri incelenmiş pilot, başlangıç, yararlanıcılar, kabul eşikleri ve bağımsız inceleyici belirlenir. Geliştirme ayrı yetkiyle ürün deposunda gerçekleşir. Uygun/uygun olmayan ve mükerrer oy, doğrulanabilirlik ve anket gizliliği test edilir; erişim/başarı, beklenen/gözlenen/bağımsız doğrulanan fayda, zarar, maliyet, belirsizlik kaydedilir. Çözülmemiş hak/güvenlik sorunları kabul edilmez. Klonlama, derleme, lisans görüşü, taşıma, satın alma ya da dağıtım yapıldığı iddia edilmez.

## 29.11.2026 analiz eki — grup görüşü, onayı ve seçim

**Kapsam:** Kurucu, belirli bir gruba fikir sorma, grup onayı alma ve alternatifler arasında seçim yapma işlevleri için önceki NextVote çalışmalarının yeniden analiz edilmesini istedi. NVOTE-01 ve mevcut iki mod (bilgi/danışma ve karar/oylama) korunur; karar modu açıkça onay ve seçim iş akışlarını kapsar. Yalnız analizdir; oylama başlatma, yazılım geliştirme/dağıtma veya bağlayıcı karar yetkisi değildir.

**Kanıt:** [NextVote Türkçe tasarım](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextVote/README.tr.md) (blob `09ca49f6e6b91bb9c41c55c086d7e62e27c18802`), [NextApproval](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextApproval/README.md) (blob `4bc54b41d00433f47d76005b28ea3ba48b1c94d6`), [katılımcı yönetişim](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextAgora/discussions/participatory-governance) (blob `7627e3899ea08a2c3b82a00577452b024b459391`), [kişisel uygulama](https://github.com/muratdelen/NextLife/blob/main/apps/NextVote/README.md) (blob `b0d1fe84b73414607747c06c4e57f253a844d789`), kişisel NextVote-Core deposu mevcut, varsayılan dalı master. Önceki analiz Helios türevi olarak tanımlıyor; kesin sürüm, lisans, kriptografik/güvenlik özellikleri ve uygunluk bu incelemede test edilmedi. Çalışan entegrasyon kanıtı yoktur.

### İki mod içinde üç kullanım

| Kullanım | Amaç | Örnek ve karar sınırı |
|---|---|---|
| 1. Grup görüşü / bilgi alma | Belirlenmiş kişi/grubun yapılandırılmış veya açık uçlu görüşünü, ihtiyacını, deneyimini ve önce/sonra ölçümünü toplamak. | Üniversite çalışanlarının erişim deneyimi veya öğrencilerin önerileri. Varsayılan bağlayıcı değildir; örneklem, kapsam, yanıtsızlık ve sınırlamalar belirtilir. |
| 2. Grup onayı alma | Yetkili grubun belirli öneri için önceden tanımlı kural altında onay, ret, çekimserlik veya düzeltme tercihini almak. | Kurulun proje önerisini, ortak planı onaylaması. Danışma ile resmî ortak yetkilendirme ayrılır. NextVote toplu kararı toplar/doğrular; gerektiğinde NextApproval kurumsal onay yetkisi, kapsamı, geçmişi ve etkisini yönetir. |
| 3. Seçim / oylama | Katılım hakkı olan kişi/grubun aday, öneri, öncelik veya alternatif çözümden birini ya da belirlenen sayıda alternatifi usule göre seçmesi. | Toplantı tarihi, proje önceliği, teknik alternatif veya yetkili temsilci seçimi. Danışma veya yalnız yetki ve geçerli kurallar çerçevesinde bağlayıcı olabilir. |

İlki mevcut **bilgi modu**; diğer ikisi **karar modu** içindeki ayrı akışlardır. Otomatik hukuki yetki, evrensel oy yöntemi veya uzlaşma zorunluluğu çıkarılmaz. Anket seçime bilgi sağlayabilir ama yetki vermez. NextVoice kişinin kendiliğinden ilettiği geri bildirim; NextVote belirli gruba yönelik başlatılmış soru/karar sürecidir.

### Başlatma ve karar kuralları

1. Yetkili düzenleyici amaç, soru/seçenek, erişilebilirlik, hedef grup/uygunluk anlık kaydı, davet ve katılım dönemini tanımlar. Gönüllülük, veri koruma, sonuç erişimi ve itiraz/düzeltmeyi belirler. Yönlendirici soru, baskı ve seçici dışlamadan kaçınılır.
2. Karar sürecinde yetkili kişi/kurum, danışma/bağlayıcılık, yetki kapsamı, uygunluk, kişi başına tek oy veya açıkça izinli başka kural, yeter sayı, çoğunluk/uzlaşma/seçim yöntemi, çekimserlik, geçersiz oy, eşitlik, gizlilik, doğrulanabilirlik, onay ve itiraz **başlatmadan önce** tanımlanır. Yeter sayı yoksa veya eşitlik çözülemediyse sonuç/uzlaşma uydurulmaz; açıklanmış kural uygulanır. Evrensel eşik/yöntem onaylanmamıştır.
3. NextID/NextRole/NextOrg gerektiğinde kimlik ve yetkili grup üyeliğini sağlar; gizli oy uygunluk kontrolünden ayrılır. NextMessage davet/ilerlemeyi oyları ifşa etmeden iletir. NextForm/SurveyJS anket ve Helios türevi Core uygun kapsamlı oylama adayıdır; kesin sürüm, teknik, hak, lisans ve tehdit modeli incelemesi gerekir. Yüksek riskli seçim ayrı hukuk/güvenlik uygunluğu ve yetki ister; hiçbir araç tek başına gizlilik/meşruiyet garantisi değildir.
4. Yalnız gerekli, hukuka uygun yanıtları topla; erişilebilir çok dilli arayüz (İngilizce varsayılan; Türkçe, Almanca, Arapça seçilebilir), ön izleme, kurala uygun düzeltme, mümkünse dijital dışı seçenek, mükerrer oy önleme ve bağımsız doğrulanabilir sayım. Başladıktan sonra kural/seçenekler sessizce değiştirilmez.
5. Sonuç moduna göre katılım, sınırlama, görüş ayrılığı ve doğrulamayla sunulur: görüş dağılımı/temaları (bağlayıcı yetki değil), onay/ret/karar çıkmadı veya seçilen alternatif/geçerli seçim yok. Kapsamlı ama izinli denetim kaydı korunur. AI çeviri, soru tarafsızlığı, toplu özet ve anomaliye destek verebilir; katılımcı seçemez, oy veremez, kural değiştiremez, sonucu kesinleştiremez veya kurumsal karar veremez.
6. Yetkili toplu onay gerektiğinde NextApproval'a, seçim/danışma bulgusu sorumlu birime döner. NextProject/NextTask yalnız ayrı yetkili kapsamda çalışır; oy kendiliğinden proje veya görev açmaz. NextResult uygun toplu (önce/sonra dahil) ölçümler, NextVoice bireysel deneyimi ve doğrulanmış kurum kanıtıyla insanların hayatındaki gerçek sonucu değerlendirir; gizli oy bireysel deneyimle eşleştirilmez.

### Kayıt ve güvenceler
Olay kimliği, kullanım ve mod, soru/seçenek sürümleri, amaç, kurum, düzenleyici/karar yetkisi, hedef grup/uygunluk ve üyelik anlık kayıt referansı, bağlayıcılık, onaylı kurallar (yeter sayı, sayım, eşitlik/çekimserlik, gizlilik, itiraz), dönem, erişim/rıza veya diğer uygun hukuki dayanak, doğrulama yöntemi, sonuç durumu, güvenli sonuç/karar bağlantısı, itiraz geçmişi, yayın/saklama kuralları. Gizli anket, gizli oy, uygunluk kimliği ve yetkili toplu sonuç ayrılır; NextLog/NextAudit denetimi kimlik/oy açığa çıkarmadan yapılır. Asgari yetki, bütünlük, moda uygun inkâr edilememe ve NextResult yayın ilkeleriyle küçük grup/bağlantı riskleri değerlendirilir. Ham yanıtlar, oylar, tanımlayıcı bağlantı anahtarları yayımlanmaz.

### Önerilen kabul ve insan faydası (uygulanmadı)
- Belirli grup görüş verir; kapsam, yanıtsızlık, belirsizlik raporlanır; oy veya kanıtsız temsil iddiasına dönüşmez.
- Yetkili grup onayı sabit kapsam/uygunluk/yeter sayı/karar kuralına uyar. Yeter sayı, geçersizlik, eşitlik önceden ilan edilen kurallarla çözülür; onaysız öneri yürütülmez. NextApproval yetkili onayı korur, yetkisiz kapsamı reddeder.
- Seçim önceden açıklanmış yönteme uyar; uygun oy doğru sayılır, uygunsuz/mükerrer oy engellenir; gizli oy açığa çıkmadan bağımsız doğrulama yapılır. Hatalı kural, tekrar ileti, kesinti, kural değişimi, iptal, erişilebilirlik ve itiraz senaryoları test edilir.
- AI oyu, uydurma uzlaşma, gizli oy bağlantısı, yetkisiz ifşa ve zorla katılım yoktur. Anonimlik/güvenlik varsayılmaz, değerlendirilir.
- Kapsama, erişilebilirlik, anlayış, yanıt/karar süresi, itiraz, algılanan adalet, dışlanma zararları ve bağımsız sayım doğruluğu ölçülür; hedef/süre pilot öncesi belirlenir. NextResult uygulama sonrası gerçek insan sonucunu ölçer. Yanıt, katılım, çoğunluk ve onay sayısı insan faydası değildir.

**Sonraki adım:** Olay türleri, yetki/kural matrisi, tarafsızlık/erişilebilirlik, grup/uygunluk sözleşmeleri, gizlilik/tehdit modeli, sayım doğrulaması, itiraz, NextApproval ve NextResult entegrasyonu detaylandırılacak. Kesin Core sürümü ve alternatifler geliştirme onayı öncesi karşılaştırılacak. Teknoloji, sayısal karar eşikleri, dağıtım, seçim veya test edilmiş fayda iddiası yoktur. Nihai roadmap kararı kurucuya aittir; bağımsız inceleyici ve uygulama sahibi henüz belirlenmedi. Yapay zekâ destekli analiz.
