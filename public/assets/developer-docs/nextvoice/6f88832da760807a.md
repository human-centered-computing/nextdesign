# NextVoice — mevcut durum ve gelecek analizleri

Güncel uygulama (2026-12-01): [COMPLETION.md](COMPLETION.md), aşağıdaki eski pilot sınırlarını günceller. Kullanıcı ek bilgisi, yeniden inceleme, puan düzeltme/geri çekme ve alıcıya aktarım yerel Docker üzerinde doğrulandı. İlk gönderim metni değişmez; tam görev/proje yürütme ve otonom AI sonraki aşamalardır.

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NV-A01 (analiz eki; mevcut uygulama kilometre taşlarının yerine geçmez)
- Durum: Öneri — yalnız analiz, 2026-11-27; 2026-11-29 karar eki aşağıdadır.
- Güncel kapsam (01.12.2026): Yerel gönderim/takip, merkez ve temsilci desteği uygulandı. Taslak proje bağlantısı, kullanıcı onaylı kapatma ve fayda aktarımı yerel pilotta uygulandı. AI kapısı öneri/insan onayı modundadır; model bağlantısı ertelendi. [NV-A02](LIFECYCLE-AND-BENEFIT.tr.md) · [Uygulama kanıtı](RESPONSE.md).
- Önerilen öncelik: P1 (bağımlılıklara göre, insan incelemesine tabi, son tarih yok)
- Karar sahibi: HCC insan sorumlusu; uygulamadan önce hesap verebilir sorumlu ve bağımsız inceleyici kaydedilecektir.
- Kanıtlar: [Framework tasarımı](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextVoice) · [Mevcut yol haritası](README.md) · [surveyjs/survey-library](https://github.com/surveyjs/survey-library)

## Ne ve neden?
Bireysel geri bildirim ve insan deneyimine ilişkin sonuç girdileri. İnsan faydası uygulamadan önce tanımlanmalı, sonra bağımsız olarak incelenmelidir.

## Belgelenmiş durum ve eksikler
Bireysel girdiler için önerilen hizmet. HCC çalışma alanındaki belgeler, test edilmiş ve entegre bir hizmet değildir. Kişisel Core veya uygulama varsa taşımadan önce kaynak sürümü ve değişiklikleri karşılaştırılmalıdır; bu incelemede kod kopyalanmadı.

## Yeniden kullanım, alternatifler ve özgün geliştirme
- **Adaylar, kesin seçim değil:** SurveyJS form kütüphanesi (MIT) veya onaylı NextForm arayüzü; geri bildirim yaşam döngüsü ve korumalı kayıtlar için özgün hizmet.
- **HCC'ye özgü çalışmalar:** Yanıt/görev/proje değerlendirmeleri, erişilebilirlik, rıza, başlangıç ve takip ölçümleri; kişisel geri bildirimi grup anketlerinden ayırma.
- **Bağımlılıklar:** NextForm, NextTask, NextProject, NextResult. Bağımsız sahiplik, kararlı arayüzler ve tekil kayıt sorumlulukları korunur.

## Gelecekteki sıra (yetkilendirilmedi)
1. Kesin sürümleri, üst kaynak geçmişini, lisans/sürüm/geçişli bağımlılıkları, yamaları, güncel sorunları, bakımı, güvenliği, maliyet/kaynak gereksinimlerini ve ürün sınırlarını envantere al.
2. Adayları özgün geliştirme ya da geliştirmeden yeniden kullanım seçenekleriyle karşılaştır; erişilebilirlik, gizlilik, yerelleştirme, veri taşınabilirliği, yükseltme/geri alma süreçlerini değerlendir. İnsan onaylı mimari karar kaydında (ADR) sürümleri, ret ölçütlerini ve sahipliği belirt.
3. Geliştirme yetkisi öncesinde sentetik veya izinleri incelenmiş küçük pilot, başlangıç durumu, yararlanıcı grup, kesin kabul eşikleri ve bağımsız inceleyici belirle. Yalnız ayrı yetkilendirmeden sonra ürün deposunda uygula.

## Kabul ve insan faydası
Geri bildirimin üç etkisini değerlendir; gereksiz görev/proje üretme; kimlikleri koru; yanıt süresi ve kullanıcı başarısını ölç. Başlangıç, sonuçlar, belirsizlik, zararlar, kaynak maliyeti ve sınırları kaydet; insan faydasını beklenen, gözlenen veya bağımsız doğrulanan olarak ayır. Çözülmemiş hak ve güvenlik sorunlarını kabul etme; yazılımın tamamlanmasını faydayla eşitleme.

## Sonuç ve sonraki adım
İlk kaynak/belge incelemesi ve aday değerlendirmesiyle sınırlıdır. Kaynak klonlama, derleme, çalıştırma, lisans görüşü, taşıma, satın alma veya dağıtım yapıldığı iddia edilmez. Bu dosyayı mevcut proje yol haritasıyla birlikte koru; sonraki karar, kanıt ve yetkileri ayrı kaydet.

## 29.11.2026 karar eki — kurumsal süreçleri tetikleyen geri bildirim

**Karar ve kapsam:** Kurucu, üç etki modelini doğruladı; kriterlerin, sorumlulukların ve takibin mevcut NV-A01 analizinde netleştirilmesini onayladı. NextVoice; bireysel sorun, bildirim, talep, istek, şikâyet, fikir, itiraz ve her türlü geri bildirimin kuruma iletildiği **giriş ve tetikleme noktasıdır**. Yalnız analiz ve dokümantasyon onayıdır; geliştirme veya dağıtım yetkisi değildir. Önceki kilometre taşları, ölçüm işlevi ve aday seçenekler korunur.

**İncelenen mevcut kanıtlar:** [NextVoice](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextVoice/README.md) (blob `2176c634c02cca07fc4f5d9505e7584a1a7b91da`), [NextTask](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextTask/README.md) (blob `89691ae818c8e0eb96755c02a1f03a52865be5f5`), [NextProject](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextProject/README.md) (blob `753d429bdb2c4d0df59646faba442bf758facf44`), [NextResult](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/README.md) (blob `9eb4a11e5cda0b15592e69715d8df1c101964983`) ve [katılımcı yönetişim araştırması](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextAgora/article/participatory-governance-to-institutional-transformation). Bunlar önerilen tasarımı gösterir; çalışan sistem veya deneysel sonuç kanıtı değildir. Yeni proje açılmadan mevcut model somutlaştırılmıştır.

### Bağımsız değerlendirilen üç etki ve yönlendirme kriterleri

| Etki | Tetikleme / karar ölçütü | Sorumluluk ve kapanış |
|---|---|---|
| 1. Bilgilendirme ve yanıt | Bilgi sorusu, bildirim veya talep anlamlı bir olgusal yanıtla karşılanabilir; işlem gereken durumlar dahil her geri bildirimde değerlendirilir. | Sorumlu kurum birimi gerekçeli yanıtı kaydeder; önerilen iletişim kanalı NextMessage'dır. Yalnız bilgilendirme gereken vakada iletimin ve görev/proje gerekmediği kararlarının kaydıyla kapanış yapılır; düzeltme ve yeniden açma mümkündür. |
| 2. Kurum içi görevlendirme | Mevcut yetki, süreç ve kaynaklarla somut işlem yapılabilir; sorumlu birim belirlenebilir. | Sorumlu birim görevlendirmeyi doğrular; NextTask görev kimliği, sorumlu, tarih, ilerleme, sonuç ve tamamlanma kanıtını yönetir. Durum NextVoice'a döner; görevin bitmesi tek başına sorunun giderildiğini göstermez. |
| 3. Kurumsal dönüşüm projesi | Doğrulanmış tekrarlanan/yapısal eksiklik, birden çok birimi ilgilendiren kök neden, rutin müdahalelere rağmen tekrar veya altyapı, politika, teknoloji ya da süreç değişikliği ihtiyacı. Tek ciddi ve güvenilir yapısal bildirim de yeterli olabilir; popülerlik veya keyfî adet sınırı zorunlu koşul değildir. | Yetkili kurum sorumlusu NextProject'te proje adayını değerlendirir. İhtiyaç, bağlantılı başvurular, etkilenen insanlar, başlangıç durumu, alternatifler, riskler, kaynaklar, sorumlu ve beklenen fayda kaydedilir. Proje başlangıcı için ayrı insan onayı (ör. NextApproval) gerekir; ret/erteleme gerekçelendirilir. |

Gerçek geri bildirimde üç değerlendirme zorunludur; üç işlemin birden açılması zorunlu değildir. Görev ve proje paralel ilerleyebilir; acil vakalar kümelenmeyi beklemez. Yapay görev, otomatik proje başlatma veya sırf yönlendirildiği için başvuru kapatma yoktur. Bireysel etki ölçümü ayrı bir girdi türüdür ve otomatik olarak vaka açmaz.

### Tekrarlanan eksikliklerden proje adayına

1. NextVoice her başvuruyu ayrı kaydeder; yetkili vaka kimliği ve durum görüntüleme sağlar. Konu, etkilenen hizmet/birim, sorun, aciliyet, kanıt referansları ve görünürlük kaydedilir; yalnız gerekli kişisel veriler toplanır.
2. Sorumlu birim sınıflandırmayı doğrular, yanlış yönlendirmeleri düzeltir, acil güvenlik/hak sorunlarını yetkili kanallara aktarır ve üç etkiye ilişkin kararları kaydeder. NextAI dil, sınıflandırma ve benzer vaka önerileri verebilir; sonuç doğuran kararları vermez.
3. İlgili başvuruları hizmet, sorun/kök neden varsayımı, gerektiğinde konum/zaman, tekrar, ciddiyet, yük ve çözülemeyen işlemlere göre ilişkilendir. İlgisiz sorunların birleştirilmemesi ve azınlık bildirimlerinin bastırılmaması için insan doğrulaması gerekir. Her özgün kayıt ve bireysel yanıt korunur; yalnız izinli ve asgari toplu kanıt paylaşılır.
4. Gerekçeli yapısal kümeleri proje adayına taşı. Tek bir evrensel tekrar eşiği yoktur; hizmete özgü tekrar dönemi ve risk/fayda eşikleri pilot öncesinde etkilenen insanlar ve sorumlularla belirlenir. Tek ciddi vaka da gerekçeli olarak değerlendirilebilir. Mevcut proje varsa yeni proje üretmek yerine ona bağla; ek işlem gerekip gerekmediğini kaydet.
5. Görev NextTask'ta, proje yönetimi NextProject/NextApproval'da, iletişim NextMessage'da yürütülür; NextFlow yetkili geçişleri koordine edebilir. NextVoice kaynak geri bildirimi ve bağlantıları korur; kayıt sahiplikleri ayrıdır.
6. Başvuru sahibine yetkili ilerleme, gerekçe, sorumlu birim, görev/proje durumu, sonuç, itiraz ve yeniden açma olanakları sunulur. NextResult bireysel takip, uygun NextVote toplu verileri ve doğrulanmış kurum kanıtıyla gerçek sonucu değerlendirir. Gerektiğinde Next Human AI insan faydası/hak incelemesine destek olabilir; kurum yetkisini devralmaz.

### İzlenebilirlik, tespit ve güvenceler
Alındı, değerlendirmede, görevlendirildi, karar bekliyor, yanıt iletildi, çözüldü, gerekçeyle kapatıldı, yeniden açıldı gibi durumları; her etkiyi de bekliyor, gerek yok (gerekçeli), kabul edildi/bağlandı, sürüyor, tamamlandı, ertelendi veya üst incelemeye taşındı olarak ayrı izle. Kararlı kimlikler, gerekçeler, zamanlar, sorumlu insan/birim, bağlantılar, karar/onay geçmişi ve güvenli başvuru sahibi görünümünü kaydet. Doğrulanmış ilişkilendirme ve tekrarlanan iletilerde aynı işlemin ikinci kez açılmasını önleyen entegrasyon kullan; NextLog denetim izini korur. Erişim ve saklama kuralları uygulama öncesi tanımlanır ve doğrulanır; hassas içerik korunur, ham vaka verileri yayımlanmaz. İngilizce varsayılan, Türkçe, Almanca, Arapça seçilebilir diller olmalıdır.

### Önerilen kabul ve insan faydası testleri (uygulanmadı)
- Salt bilgi: yanıt iletilir, görev/proje gerekmediği belgelenir, yapay iş açılmaz.
- Tek seferlik somut sorun: NextTask görevi, sorumlu/tarih/kanıt ve geri dönen durum; gereksiz proje yok.
- Tekrarlanan yapısal sorun: farklı kayıtlar tek adayla ilişkilendirilir, insan doğrular, ayrı proje onayı alınır; acil görev de açılabilir.
- Tek ciddi, güvenilir sorun: tekrar beklenmeden değerlendirilir; popülerlik yanlılığı yok.
- Benzer ifadeli ilgisiz vakalar, mükerrer/spam, hatalı sınıflandırma ve itiraz: hatalı kümeleri/tekrarlı işleri önle, gerçek başvuruları ve düzeltmeleri koru.
- Gizli vaka ve yalnız etki ölçümü: erişim/amaç ayrımı; gereksiz vaka veya kimlik ifşası yok.
- Tamamlanan müdahale: NextResult ile başlangıç/takip, sorunun tekrar etmesi, yanıt/çözüm süresi, erişilebilirlik, insanların fiilî zaman/maliyet yükü ve zararlar. Sınıflandırma hatası, yönlendirme gecikmesi, eksik değerlendirme, çözüm/yeniden açılma ve kullanıcı anlayışı ölçülür; hukuka ve yönteme uygun grup ayrımları yapılır. Eşikler, örneklem ve süreler testten önce belirlenir. Kapanan kayıt/görev/proje sayısı tek başına insan faydası değildir.

**Sonraki çalışma:** Yetkili paydaşlarla rol matrisi, olay/arayüz sözleşmeleri, veri/gizlilik modeli, üst inceleme ve hizmete özgü ölçülebilir kriterler tanımlanacak; ayrı geliştirme yetkisi alınacak. Analiz yapay zekâ desteğiyle yazılmış, kurucu dokümantasyon onayı 29.11.2026 tarihinde verilmiştir. Bağımsız inceleyici ve uygulama sorumlusu henüz belirlenmedi; çalışan hizmet, dağıtım veya test sonucu iddiası yoktur.

## 01.12.2026 — yetkilendirilmiş yerel pilot ve güncel sıra

Önceki “yalnız analiz / başlanmadı” kayıtları tarihlendirilmiş başlangıç durumudur. Kullanıcı daha sonra ilk uygulamayı, yerel Docker çalıştırmayı, ortak NextLife arayüzünü ve GitHub’a yüklemeyi açıkça istedi. Aşağıdaki durum yalnız bu kapsam içindir; bağımsız kabul, üretim yayını veya yeni `main` birleştirmesi değildir.

| Aşama | Kapsam | Güncel durum |
|---|---|---|
| NV-P01 | NextID ile giriş, geri bildirim gönderme, takip numarası, yalnız kendi kayıtlarını listeleme/ayrıntı | Yerelde teknik olarak test edildi; mevcut durum `RECEIVED` |
| NV-P02 | Takdir ve teşekkür türleri; NextOrg birim/program seçimi; seçim yoksa kurumun merkezi geri bildirim havuzu | Yetkilendirildi / devam ediyor; henüz yayımlanan pilotta yok |
| NV-P03 | Gerekçeli yanıt, gerektiğinde NextTask üzerinden görev | Planlandı / mevcut geliştirme kapsamından sonraya bırakıldı |
| NV-P04 | Doğrulanmış yapısal sorunlardan NextProject proje adayı, NextResult ile gerçek sonuç ölçümü | Planlandı / mevcut pilotta yok; otomatik proje başlatılmaz |

Üç etki değerlendirilir; her geri bildirim için üç işlem zorunlu değildir. Takdir/teşekkür nitel memnuniyet verisidir; sayıları tek başına memnuniyet puanı ya da temsilî kurum başarısı sayılmaz. Birim seçimi yetki vermez ve başkasının geri bildirimini açmaz. NextOrg, kurum/birim kayıtlarının tek kaynağıdır; Harran listesi NextConfig’te tutulur. Seçim yapılmadığında kuruma ait merkezi havuz kullanılır. Seçilen birim pasif/yanlış kuruma aitse reddedilir; katalog arızası seçilmiş hedefi sessizce merkeze çevirmemelidir. NextVoice’a açık birim hedeflerini vermek için dar kapsamlı servis kimliği hazırlanmalıdır; herkese NextOrg görüntüleme yetkisi verilmez.

Mevcut canlı test gerçek NextID/PKCE/MFA, HTTPS gönderim, PostgreSQL kalıcılığı, tekrarda kopya oluşturmama, değiştirilmiş tekrarın reddi, sahiplik ve anonim/yanlış hedefli belirteç reddini doğruladı. Test kimliği ve sentetik kayıt temizlendi. Güncel 38 arayüz testi ortak uygulamaya aittir; hepsi NextVoice testi değildir. Kullanıcının kaydı düzeltmesi, yanıt/görev/proje akışı, tam durum geçişleri ve memnuniyet ölçümü henüz tamamlanmadı.

[İngilizce güncel analiz, sabit kaynak sürümleri ve test kanıtları](ANALYSIS.md#2026-12-01-authorized-pilot-and-updated-delivery-sequence) · [Ortak adres kararı NLF-A03](../NextLife-Framework/MODULE-ROUTING.md). Kurum işletim sorumlusu ve bağımsız inceleyici atanmadı. Yapay zekâ destekli güncelleme; insan faydası ölçülmüş sayılmadı.

## 01.12.2026 — NV-A02 yaşam döngüsü ve fayda kararı

Kullanıcı; doğrudan/birim desteğiyle yanıt, yeni veya mevcut NextProject dönüşüm projesine bağlama, hak sahibine kapatma isteği ve 10 üzerinden fayda puanı, NextResult aktarımı ve ileride sorumlu insan gözetiminde NextAI otomasyonu istedi. [Ayrıntılı analiz](LIFECYCLE-AND-BENEFIT.tr.md); sözleşme taslağı, ayrı kapatma/değerlendirme durumları, mahremiyet, öz bildirim sınırları ve teslimat kabul planını içerir. Bu ek analiz yetkisidir; yeni entegrasyonlar uygulanmış sayılmaz. Mevcut doğrudan çözme işlemi kullanıcı onaylı kapatma akışının yerine geçmez.

## 01.12.2026 — yetkilendirilmiş yerel uygulama

[Uygulanan alt kapsam, kaynaklar ve gerçek testler](LIFECYCLE-IMPLEMENTATION.md). Proje adayı bağlantısı, kullanıcı kapatma/fayda beyanı ve NextResult aktarımı yerel pilot olarak çalışıyor. NextAI yalnız öneri/insan onayı modunda; model bağlantısı kullanıcının kararıyla sonra yapılacak. Önceki analiz kayıtları tarihsel planları korur; ileri aşamalar uygulama kanıtında açıkça ayrılmıştır.

## 02.12.2026 — geri bildirimden yazılım fabrikası analizine

Kurucu üç etki modelini ve ilgili geri bildirimlerin NextProject projesinde ilişkilendirilmesini yeniden ifade etti. Yazılımla ilgili dönüşüm ihtiyacında sonraki aşamada yetkili proje bağlamı NextDeveloper Analist rolüne girdi olur; kalıcı analiz NextRoadmap'te tutulur. Her geri bildirim otomatik olarak bir yazılım işi değildir; özgün kayıtlar, bireysel yanıtlar ve kayıt sahipliği NextVoice'ta korunur. [Genel sistem analizi](../NextLife-Framework/ANALYSIS.md) ve [NextProject analizi](../NextProject/ANALYSIS.tr.md), test edilmiş proje bağlantısı pilotunu kurucunun tarif ettiği fabrika aktarımından ve henüz yayımlanmamış yerel değişikliklerden ayırır. Yeni uygulama ya da bağımsız doğrulama iddiası yoktur.


## 03.12.2026 — Bilgilendirme, kurumsal süreç desteği ve projelere katılım (NV-A03)

[Ayrıntılı analiz](INSTITUTIONAL-PARTICIPATION.md): NextVoice dört kullanım bağlamını kapsar: (1) kişiyi doğru ve gerekçeli bilgiyle bilgilendirmek, (2) kurumun iş süreçlerinde yol göstermek ve gerekli gerçek iş için NextTask üzerinden yetkili işlem/görev bağlantısı kurmak, (3) kurumsal eksikliklerden doğrulanmış dönüşüm projesi adayı oluşturmak veya uygun mevcut projeye bağlamak, (4) mevcut projeye ilişkin kişisel deneyim, öneri, sorun, itiraz ve olumlu geri bildirimleri proje öncesi/sırası/sonrasında toplamak. Bunlar dört zorunlu etki değildir; yanıt, operasyonel görev ve dönüşüm projesi şeklindeki üç bağımsız değerlendirme korunur. Birim desteği tek başına görev değildir. Yazılım kullanımı/teknik desteği ve yazılım değerlendirmesi NextSupport'a; kurumsal ihtiyaca verilen cevap/çözümün gönüllü 1–10 fayda beyanı NextVoice'a aittir. Kullanıcı onaylı kapatma, yeniden inceleme, düzeltme ve geri çekme korunur. NextResult farklı kanıt nesnelerini, gerçek sonuçları ve zararları ayrı değerlendirir. Mevcut yerel pilot yeni/mevcut proje bağlantısını içerir; doğrudan proje bağlamlı giriş/davet ve tam kurumsal süreç entegrasyonu ayrıca incelenip yetkilendirilecektir. Yalnızca analiz; yeni test, geliştirme veya yayın yapılmadı.
