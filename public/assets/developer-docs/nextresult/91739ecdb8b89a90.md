# NextResult — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NR-A01 (mevcut uygulama kilometre taşlarını değiştirmez)
- Durum: Öneri — yalnız analiz, 27.11.2026; 29.11.2026 karar eki aşağıdadır.
- Önerilen öncelik: P0 (bağımlılık ve insan incelemesine göre, son tarih yok)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici belirlenecek.
- Kanıt: [Framework tasarımı](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextResult) · [Mevcut yol haritası](README.md) · [PostgreSQL](https://github.com/postgres/postgres)

## Amaç, mevcut durum ve seçenekler
Gerçek insan sonuçlarını ölçmek; faydayı müdahaleden önce tanımlamak ve sonra bağımsız incelemek. Tasarım ve algoritma önerisi mevcut, çalışan hizmet doğrulanmadı. Kişisel Core/uygulama varsa taşımadan önce kaynak sürümü ve değişiklikleri incelenir. Spring Boot/PostgreSQL sonuç kayıtları ve gerektiğinde istatistik araçları adaydır; NextView görselleştirme değerlendirme yerine geçmez. HCC'ye özgü başlangıç/takip göstergeleri, belirsizlik, nitel/nicel kanıt, zararlar ve grup dağılımı, bağımsız doğrulama. NextVoice, NextVote, NextProject, NextAudit bağımlılıkları ve bağımsız kayıt sahiplikleri korunur.

## Gelecekteki sıra (yetkilendirilmedi)
Kesin sürüm, kaynak geçmişi, lisans, bağımlılık, yama, güvenlik, bakım, maliyet ve ürün sınırları araştırılır. Adaylar özgün geliştirme veya geliştirmeden yeniden kullanımla karşılaştırılır; erişilebilirlik, gizlilik, yerelleştirme, taşınabilirlik, yükseltme/geri alma incelenir. İnsan onaylı mimari karar kaydı, sürüm, ret kriteri, sahiplik, sentetik/izinleri incelenmiş pilot, başlangıç, yararlanıcı grup, kesin kabul eşikleri ve bağımsız inceleyici uygulamadan önce belirlenir. Geliştirme ancak ayrı yetkiyle ürün deposunda yapılır. Gerçek başlangıç/takip karşılaştırılır; beklenen, gözlenen ve bağımsız doğrulanan fayda, zararlar, maliyet, belirsizlik ve eksikler ayrı kaydedilir. Çözülmemiş hak/güvenlik sorunu kabul edilmez. Klonlama, derleme, lisans görüşü, taşıma, satın alma, dağıtım yapılmış değildir.

## 29.11.2026 karar eki — gerçekleşen insan faydasının kanıtı

**Kapsam ve karar:** Kurucu, NextVoice (#19), NextTask (#20) ve NextProject (#21) sonrasında NextResult'un tüm süreçleri kapsayan insan faydası değerlendirme katmanı olarak ayrıntılandırılmasını onayladı. NR-01, mevcut algoritma ve güvenli yayın tasarımı korunur. Yalnız analiz/dokümantasyon onayıdır; geliştirme, dağıtım, gerçek kişisel veri toplama veya vaka sonucu yayımlama yetkisi değildir.

**İncelenen kanıt:** [NextResult tasarımı](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/README.md) (blob `9eb4a11e5cda0b15592e69715d8df1c101964983`); [insan–AI değerlendirme algoritması](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/EVALUATION_ALGORITHM.md) (blob `c3efe77e79fecf02f455dad3e1651845bf40bc26`); [yayın politikası](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/PUBLICATION_POLICY.md) (blob `c4e61e3eaf63a9530bf16a0ae6cd2f4cc184d4b0`); [değerlendirme şablonu](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextAgora/discussions/human-centered-impact-assessment/ASSESSMENT_TEMPLATE.md) (blob `f82a803666a9f2d334832416d943fee4573c6fca`). Bunlar öneridir; çalışan hizmet veya doğrulanmış algoritma değildir. HCC altında ayrı NextResult deposuna sorgulanan adla erişilemedi.

### Dört temel ilke
1. **İddia değil gerçekleşen etki:** Faaliyet (yapılan iş), çıktı (teslim edilen sonuç) ve insan sonucu (insanların deneyimlediği değişim) ayrılır. Beklenen fayda, gözlenen sonuç ve bağımsız doğrulanan fayda farklıdır. Tamamlanan görev/proje, AI puanı veya katkı sayısı tek başına kanıt değildir.
2. **İnsan ve haklar:** Yararlanan, etkilenen, ulaşılamayan gruplar ve zararlar belirlenir; güvenlik, onur, adalet, erişilebilirlik, gizlilik ve katılım hakları korunur. Toplam fayda puanı ciddi hak ihlalini veya azınlık zararını örtemez.
3. **Kanıt ve belirsizlik:** Soru, başlangıç, karşılaştırma yöntemi, ölçüt/birim, dönem, kaynak, örneklem/kapsama, nitel deneyim, eksik veri, alternatif açıklama ve sınırlar kaydedilir. Gözlenen ilişki nedensellik değildir; kanıt yokluğu fayda yokluğu kanıtı değildir.
4. **Bağımsız doğrulama:** İşi üreten taraf kendi faydasını onaylayamaz. Değerlendirilen işten bağımsız, yetkin insan inceleyici kanıtı, yöntemi, hakları ve belirsizliği inceler; karar, görüş ayrılığı, çıkar çatışması, değişiklik ve itiraz kaydedilir. Kurucunun nihai roadmap yetkisi, gerçek insan etkilerinin bağımsız doğrulaması yerine geçmez.

### Ölçüm aşamaları
- **Önce:** NextRoadmap/NextProject etkilenen grupları, başlangıcı, beklenen sonucu, güvenceleri ve ölçüm planını tanımlar; hedefler, birimler, örneklem ve karşılaştırma önceden belirlenir. Güvenilir başlangıç yoksa eksikliği kaydet, değer uydurma.
- **Süreçte:** NextVoice şikâyetten ayrı amaçlı bireysel deneyim verisi; NextVote uygun toplu anket/danışma ve ayrı yetkili oylama; NextTask/NextProject yürütme ve teslimat kanıtı sağlar. Zarar, engel ve değişen koşullar izlenir; ciddi risk yetkili kanala iletilir.
- **Sonra:** NextResult izinli kanıtları ilişkilendirir, başlangıç/hedefle karşılaştırır, alan bazında değişim/dağılım ve belirsizliği raporlar. NextAI çeviri, kodlama, analize; Next Human AI insan faydası/hak denetimine; NextAudit kanıt ve kaynak doğrulamasına destek verir. AI nihai onay vermez.
- **İnceleme ve takip:** Bağımsız yetkin insan incelemesi gerekçeli sonuç üretir; yetkili karar devam, düzeltme, yeniden tasarlama, yeniden değerlendirme, duraklatma veya durdurma olabilir. İzinli sonucu kaynak ve kişilere ilet; kalıcılık/tekrar için takip belirle. NextCouncil/Human-Centered Review Council önerilen üst inceleme katmanıdır, faaliyette olduğu iddia edilmez.
- **Güvenli yayın:** Korunan vaka ve kamusal özet ayrı kimlik/kayıt alanlarında tutulur; ham vaka, tanımlanabilir bağlantı veya kişisel gizli oy yayımlanmaz. Küçük grup, veri birleştirme, tekrarlanan yayın ve çıkarım risklerini incele; yalnız hukuka uygun, güvenli, ayrı insan onaylı toplu sonuç yayımla; gerekirse bastır/yayımlama. Düzeltme, geri çekme ve iz kaydı gerekir.

| Aday fayda boyutu | Örnek ölçüt (ihtiyaca göre seçilir) |
|---|---|
| Çözüm ve kalıcılık | Belirli gözlem döneminde tekrar, doğrulanmış çözüm oranı, takip. |
| Zaman ve ekonomik yük | İşlem başına dakika, kişi başına maliyet, kazanımın dağılımı. |
| Erişilebilirlik ve kapsayıcılık | İlgili grupların erişim/başarı oranı, engeller, ulaşılamayanlar. |
| Güvenlik, haklar, onur | Olumsuz olay, güvenilir hak sorunu, güvence ve nitel deneyim; ciddi çözümsüz ihlal toplam puanla telafi edilmez. |
| Yaşam kalitesi ve deneyim | İnsanlarla belirlenmiş doğrulanmış veya açıkça keşif amaçlı ölçümler, anlatılar, yanıt eksikliği ve dağılım. |
| Kurumsal kaynak ve sürdürülebilirlik | Müdahale/bakım kaynakları, fırsat maliyeti, yapılabilirlik; girdi/çıktı insan sonucundan ayrıdır. |

Karşılaştırılabilir sayısal göstergelerde gerçek başlangıç ve takip değerlerini birimleriyle, mutlak değişimi ve ancak anlamlı ve payda sıfır değilse göreli değişimi raporla; iyileşme yönü, örneklem ve belirsizlik açık olsun. Örnek (varsayımsal): ortanca hizmet süresi 40 dakikadan 25 dakikaya düşerse 15 dakika (%37,5) süre azalması gözlenir; bu otomatik olarak nedensel %37,5 insan faydası değildir. Mümkünse güvenilir karşılaştırma tasarımları kullan. Nitel kanıt ve haklar ayrı kalır; evrensel fayda yüzdesi, ağırlık veya eşik onaylanmadı.

### Kayıt ve sistem sınırları
Kararlı sonuç kimliği, müdahale/kaynak bağlantıları, etkilenenler, kapsam, sorumlu, üreten ve bağımsız inceleyici; başlangıç, beklenen sonuç, gösterge/yön, kaynak/sürüm/izin, dönem/yöntem; alan sonuçları, dağılım, zarar, belirsizlik, alternatif açıklama ve görüş ayrılığı; öneri, yetkili karar, düzeltme sorumlusu/süresi, yeniden değerlendirme; ayrı yayın kimliği/durumu ve denetim izi. Durumlar: değerlendirilmedi, planlandı, sürüyor, yetersiz kanıt, kanıtla desteklenen iyileşme, karma sonuç, desteklenen zarar, yeniden değerlendirme gerekiyor. Doğrulanmış fayda yalnız uygun bağımsız kanıt ve incelemeyle işaretlenir.

NextResult değerlendirmeyi yönetir; geri bildirim, görev, proje teslimatı, model erişimi ve kurum karar yetkisini devralmaz. NextVoice bireysel girdi; NextVote toplu veri/karar; NextTask/NextProject uygulama kanıtı; NextRoadmap analiz; NextAudit kanıt doğrulama; Next Human AI uzman denetim; NextLog denetim izi; NextReport/NextView izinli raporlama. NextContribution emek/katkıyı ayrı tutar. Kararlı bağlantılar, mükerrer güncelleme önleme, asgari yetki/saklama; tanımlanabilir deneyimle gizli oy bağlanmaz. İngilizce varsayılan; Türkçe, Almanca ve Arapça seçilebilir.

### Önerilen kabul ve doğrulama (uygulanmadı)
- Olumlu, karma, zarar, başlangıç eksikliği, seçilim yanlılığı, çelişkili deneyim ve kanıtsız sentetik vakalar: desteksiz fayda/nedensellik iddiası reddedilir, azınlık zararları görünür.
- Yanıt/görev/proje/yetkili toplu karar kanıta ve bağımsız incelenen alan sonuçlarına bağlanır; geri bildirimin üç etkisi korunur; teslim kapanışı ile fayda doğrulaması ayrılır; izinli sonuç kaynağa döner.
- Bağımsız inceleme, çıkar çatışması, kaynak, sürüm, görüş ayrılığı, itiraz ve düzeltme doğrulanır; yetkisiz erişim/yayın, yeniden kimlik tespiti ve oy bağlantısı engellenir.
- İnsan-only, deterministik kontrol ve AI destekli değerlendirme önceden belirlenen sentetik/referans vakalarda çevrimdışı karşılaştırılır; önemli hata tespiti, inceleyici uyumu, zaman/maliyet ve etkilenen grupların yorumlaması ölçülür. Eşik, örneklem, test dışı vakalar ve inceleme koşulları pilot öncesi tanımlanır. Algoritma değişikliği sürümlü test, insan onayı, geri alma gerektirir; kendiliğinden dağıtılmaz.
- Gerçek etki, doğrulanmış ölçüt, gizlilik garantisi, kesin teknoloji veya yapılmış test iddia edilmez.

**Sonraki adım:** Etkilenen insanlar ve yetkin inceleyicilerle gösterge kataloğu, kanıt gücü ölçütleri, rol matrisi, korumalı şema, entegrasyon/yayın sözleşmeleri, yöntem ve pilot eşikleri belirlenir. Spring Boot/PostgreSQL aday seçenek olarak kalır; sürüm/lisans, gizlilik/güvenlik incelenmelidir. Bağımsız inceleyici ve uygulama sahibi henüz belirlenmedi. Yapay zekâ destekli dokümantasyon; kurucu dört ilke ve roadmap değişikliklerini 29.11.2026 tarihinde onayladı.

## 01.12.2026 — NV-A02 kapatma sonrası fayda beyanı

[NextVoice NV-A02](../NextVoice/LIFECYCLE-AND-BENEFIT.tr.md), kullanıcı onaylı kapatma ile ayrı, sürümlü 1–10 tam sayı fayda beyanı önerir. Başkası adına açılmış kayıtta da hak sahibi yanıtlar; merkez, temsilci veya AI vekâleten puan veremez. Puan vermeme, değerlendirememe, bekleyen ve yanıtsız durumlar ayrıdır; 0 veya 10 olarak doldurulmaz. Kapatma onayı ile puan birbirine koşul olmaz.

Beyanın kaynağı NextVoice'tur. NextResult; amaçla sınırlı kurum/kayıt/değerlendirme/çözüm sürümü, ölçek sürümü, yöntem/zaman ve puan veya puanlamama nedenini alır. Düzeltme, geri çekme ve saklama/silme politikaları yansıtılır; gereksiz kimlik/iletişim ve iç notlar aktarılmaz. Projeler aynı değerlendirmeye referans verir; insan veya kanıt mükerrer sayılmaz. Puan öz bildirilen yarardır; nedensel veya bağımsız doğrulanmış fayda değildir. Başlangıç durumu, sorun tekrarı, gerçek sonuçlar, zarar, belirsizlik ve bağımsız incelemeyle birlikte değerlendirilir; dağılım, yanıt oranı ve eksik veri gösterilir. İnsan/AI/karma yöntem bağlamdır, kendi başarısını onaylama değildir. Bu planlanan veri sözleşmesidir; puan toplandığı veya yeni puanlama algoritması doğrulandığı iddia edilmez. NR-01 ve önceki kanıt standartları korunur.

## 01.12.2026 — yetkilendirilmiş yerel uygulama

[Uygulanan alt kapsam, kaynaklar ve gerçek testler](../NextVoice/LIFECYCLE-IMPLEMENTATION.md). Proje adayı bağlantısı, kullanıcı kapatma/fayda beyanı ve NextResult aktarımı yerel pilot olarak çalışıyor. NextAI yalnız öneri/insan onayı modunda; model bağlantısı kullanıcının kararıyla sonra yapılacak. Önceki analiz kayıtları tarihsel planları korur; ileri aşamalar uygulama kanıtında açıkça ayrılmıştır.

## 01.12.2026 öncelik ve denetim

[ND-P01](../NextDeveloper/FACTORY-FIRST-PLAN.tr.md) ile NextResult, çalışan NextDeveloper ve doğrulanmış bağımsız NextHuman sonrasında bağlanır. Gerçekleşen fayda/sonuç kanıtları NextResult'a aittir; NextHuman süreci ve sonucu, hakları, zarar ve belirsizlikleri bağımsız değerlendirir. Ölçümün veya insan kararının yerine geçmez. Önceki NR planları korunur; yalnız planlama.


## 03.12.2026 — Mevcut yazılımların değerlendirilmesi

[NSUP-A01](../NextSupport/ANALYSIS.md) kapsamında NextSupport, mevcut yazılımlara ilişkin gönüllü kullanıcı deneyimi değerlendirmesinin ortak giriş noktasıdır; NextVoice ve NextVote mevcut kurumsal/toplumsal katılım görevlerini korur. NextResult, yetkili toplulaştırılmış değerlendirmeler ile teknik ve bağımsız kanıtları ayrı tutarak önce/sonra karşılaştırması yapar. Ölçüm sürümü, yanıt sayısı/oranı, eksik yanıtlar, örneklem yanlılığı, erişilebilirlik ve zararlar belirtilir. Kayıt kapanması ya da puan tek başına insan faydası kanıtı değildir; kişisel performans sıralaması yapılmaz. NextNotify önerilen pilottur. Önceki NR planları ve NextVoice fayda beyanı ölçeği değişmez. Yapay zekâ destekli analiz; bağımsız inceleme ve uygulama yetkisi bekleniyor.


## 03.12.2026 — Değerlendirme nesnelerinin ayrımı

[NSUP-R06](../NextSupport/ANALYSIS.md) uyarınca NextSupport sistemin kullanımı için destek, yazılım deneyimi ve teknik destek deneyimini (birbirinden ayrı) değerlendirir. NextVoice ise gönderilen geri bildirime verilen ilgili cevap/çözümün faydasını değerlendirir (NV-A02 kapsamında gönüllü mevcut 1–10 beyanı; kapatma onayından bağımsız). NextResult, bu farklı ölçümleri ve bağımsız gerçek sonuç kanıtını kaynak, nesne, sürüm, ölçek, örneklem ve eksik yanıtlarıyla ayrı tutar. Puanlar tek bir skor olarak birleştirilmez; destek kaydının kapanması kurumsal geri bildirim çözümü veya doğrulanmış insan faydası anlamına gelmez. Yalnızca analiz güncellemesi.


## 03.12.2026 — Ölçüm ile anonim raporlamanın ayrımı

NextResult gerçek insan faydasını ölçen, kanıtları değerlendiren ve doğrulama durumunu kaydeden yapıdır. NextReport, yetkili ve anonimleştirme incelemesinden geçmiş sonuçları veri, grafik ve rapor olarak akademik kullanıcılara, insan merkezli kurula ve ayrı onaylanmış diğer kitlelere sunar. [NREP-A02](../NextReport/ANONYMOUS-OUTCOME-PUBLICATION.md) erişim kapsamı, amaç, yöntem/ölçek/sürüm/örneklem, belirsizlik, olumsuz sonuç, ifşa riski, yayın onayı ve düzeltme/geri çekme akışını tanımlar. NextResult korumalı değerlendirme ve kanıt kayıtlarını saklar; ham kişisel veri rapor alanına açılmaz, puan tek başına doğrulanmış fayda değildir. Kamu yayını ayrı onaya bağlıdır. Yalnızca analiz; yeni ölçüm veya yayın gerçekleştirilmedi.
