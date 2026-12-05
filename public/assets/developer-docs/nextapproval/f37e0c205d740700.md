# NextApproval — mevcut durum ve gelecek analizi

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan kimliği: NAP-A01 (mevcut kilometre taşlarını değiştirmez)
- Durum: Öneri — yalnız analiz, 27.11.2026; 29.11.2026 ek analizi aşağıda.
- Önerilen öncelik: P0 (bağımlılık ve insan incelemesine göre)
- Karar sahibi: HCC insan sorumlusu; uygulama sahibi ve bağımsız inceleyici belirlenecek.
- Kanıt: [Framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextApproval) · [Kişisel Core](https://github.com/muratdelen/NextApproval-Core) · [Kişisel uygulama](https://github.com/muratdelen/NextLife/tree/main/apps/NextApproval) · [Yol haritası](README.md) · [Flowable](https://github.com/flowable/flowable-engine)

## Amaç, mevcut durum ve seçenekler
İzlenebilir insan yetkilendirmesi; fayda önce tanımlanır ve sonra bağımsız doğrulanır. Önceki analiz Core'u Flowable tabanlı tanımlar; test edilmiş HCC entegrasyonu değildir. Taşıma öncesi kaynak sürümü ve değişiklikler karşılaştırılır. Flowable BPMN/CMMN/DMN (Apache-2.0) adaydır; NextFlow ile ortak motor değerlendirilecektir. HCC'ye özgü: onay anlamı, güncel sürüme bağlama, bağımsız inceleyici uygunluğu ve itiraz. NextID, NextRole, NextFlow, NextLog bağımlılıkları, kararlı arayüz ve bağımsız kayıt sahipliği korunur.

## Gelecekteki sıra (yetkilendirilmedi)
Kesin sürüm, kaynak geçmişi, lisans, bağımlılık, yama, güvenlik, bakım, maliyet ve sınırlar incelenir; özgün geliştirme/geliştirmeden yeniden kullanım, erişilebilirlik, gizlilik, yerelleştirme, taşınabilirlik ve geri alma karşılaştırılır. İnsan onaylı mimari karar kaydı, sürüm, ret ölçütü, sahiplik, sentetik/izin incelenmiş pilot, başlangıç, yararlanıcı, kabul eşikleri ve bağımsız inceleyici uygulama öncesi belirlenir. Ayrı yetkiyle ürün deposunda geliştirilir. Kendi işini onaylama, zorunlu inceleme eksikliği ve eski sürümden yetki kabul edilmez; gecikme ve yeniden iş ölçülür. Beklenen, gözlenen, bağımsız doğrulanan fayda, zarar, maliyet, belirsizlik kaydedilir. Çözülmemiş hak/güvenlik sorunları kabul edilmez. Klonlama, derleme, lisans görüşü, taşıma, satın alma veya dağıtım yapılmış değildir.

## 29.11.2026 analiz eki — kurumsal onay ve yetkilendirme

**Kapsam:** Kurucu NextVote (#23) sonrasında NextApproval analizine geçilmesini onayladı. NAP-01 ve önceki analiz korunur. Bu öneri kurucu incelemesi içindir; uygulama, yetki verme veya kurumsal işlem onayı değildir.

**İncelenen kanıt:** [Framework NextApproval](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextApproval/README.md) (blob `4bc54b41d00433f47d76005b28ea3ba48b1c94d6`), [temel plan](README.md) (blob `bb6f419bf5b0d6a5a6679323d97e53bcb0491dc7`), [NextRole](../NextRole/ANALYSIS.md) (blob `5412ec85a5c2d60c8942f515bb9ba9119299c88d`), [NextFlow](../NextFlow/ANALYSIS.md) (blob `415a4a28b49f7b7784cff0d1f7bd54157f4ace3c`), [kişisel uygulama](https://github.com/muratdelen/NextLife/blob/main/apps/NextApproval/README.md) (blob `6859919b2821cf63d98ea708ecbd4c0b6a8ec719`). Kişisel NextApproval-Core mevcut, varsayılan dal main; önceki analiz Flowable türevi olarak tanımlıyor. Kaynak, lisans, çalışma doğrulanmadı; ayrı HCC ürün deposuna sorgulanan adla erişilemedi.

### İnsan ihtiyacı ve görev ayrımı
Kurumsal işlerde gerekli izni zamanında, şeffaf ve hesap verebilir almak: rutin talep, proje, kaynak, değişiklik, yayın. Kişi kimin neyi değerlendirdiğini, hangi bilginin gerektiğini ve nasıl itiraz/düzeltme yapacağını bilmelidir. Gereksiz bürokrasi azaltılır; yetki, haklar ve bağımsız doğrulama kaldırılmaz.

- **NextRole / NextID:** kimin yetkili olduğunu, yetki/devir kapsamı ve süresini belirler; rol sahibi olmak tek bir işlemi onaylamış olmak değildir.
- **NextApproval:** onay talebi, kural/sözleşme, bireysel ve toplu karar, şart, gerekçe, geçerlilik, etkin yetkilendirme ve geçmişi yönetir.
- **NextVote:** yetkili grubun görüşü, seçimi ve ortak kararını toplar. Resmî yetkili grup kararı varsa NextApproval önceden ilan edilmiş kuralı, yetkiyi ve talep kapsamını doğrulayıp onayı kaydeder. Anket/danışma yetkilendirme değildir.
- **NextFlow:** sıralı, paralel, koşullu onay adımı, bildirim ve tekrarları yürütür. NextApproval karar anlamını yönetir; rakip iş akışı motoru üretmez.
- **NextTask / NextProject:** yalnız etkin onay kapsamındaki işi yürütür. Önerilen proje veya onaylı analiz harcama/geliştirme izni değildir.
- **NextAudit / NextSecurity / Next Human AI / NextResult:** teknik kanıt ve fayda incelemesi izin yerine geçmez. Zorunlu bağımsız, yetkin insan incelemesi onaydan önce gerçekleşir; AI hazırlığa destek verir, bağlayıcı onay vermez. NextCouncil ancak kurulup usulünce yetkilendirilirse denetim yapar.

### Önerilen onay süreci

| Aşama | Kural |
|---|---|
| Talep | Yetkili talep eden işlem, kesin belge/plan sürümü, kapsam, amaç, etkilenenler, kanıt, kaynak, beklenen insan faydası ve geçerlilik süresini belirler. |
| Yönlendirme | Sürümlü kurum kuralı yetkili kişi/rol/grup, devir, risk, şart, zorunlu inceleyici, görev ayrılığı, sıralı/paralel adım, gerektiğinde NextVote ve nihai karar sahibini önceden belirler. |
| İnceleme | Yetkili kişiye NextMessage ile gerekli kanıt ve süre iletilir; bilgi eksikliği/sorun varsa düzeltme istenir. Çıkar çatışması, çekilme, üst inceleme, görüş ayrılığı ve zorunlu bağımsız inceleme kaydedilir; hassas kayıt korunur. |
| Karar | Onay, şartlı onay, ret, düzeltmeye iade, erteleme veya geçerli karar yok. Gerekçe, insan/kurul karar referansı, kapsam, sürüm, kural, şart, zaman ve son geçerlilik kaydedilir. Şartlar doğrulanmadan yetki etkinleşmez; sessizlik veya süre dolması onay değildir. |
| Doğrulama ve etkinleştirme | Gerekli adımlar, güncel yetki, grup kararı, şart ve sürüm doğrulanır; bütün koşullar varsa kapsamlı etkin yetki oluşur. Uygulayan hizmet işlem anında tekrar doğrular; iptal, süre dolumu, eski sürüm veya kapsam uyumsuzluğunda işlem engellenir. |
| Takip | Kullanım, değişiklik, geri çekme, süre, itiraz ve gerekçeli yeniden açma kaydedilir; izinli taraflar bilgilendirilir. Önemli değişiklik eski onayı geçersiz kılar ve yeniden inceleme ister. Geçmiş korunur; yetki otomatik genişlemez. |

Kurum; hangi düşük riskli işlemlerin önceden onaylı kuralla yürütülebileceğini, hangilerinin bireysel, toplu veya bağımsız insan onayı gerektirdiğini ve hukukça mümkün istisnaları belirler. Kurucunun roadmap dokümantasyonu için mevcut nihai yetkisi yalnız planlama alanıyla sınırlıdır; kurumsal genel yetki veya zorunlu bağımsız gerçek etki incelemesinden muafiyet değildir. Risk eşiği, hukuki yetki ve devir kuralları burada onaylanmadı. Aciliyet sahte onay üretmez; süre aşımı otomatik onay değildir.

### Asgari kayıt ve entegrasyon
Talep kimliği, kurum, kaynak/nesne türü ve kimliği, değişmez sürüm/kapsam özeti, amaç/beklenen fayda, talep eden, kural sürümü, gerekli adımlar, karar sahipleri/rol-grup anlık kaydı, yetki/devir, kanıt ve inceleme, çıkar çatışması; her karar/şart/gerekçe/zaman/süre; etkin yetki kimliği, izinli işlem/kaynak, kapsam, son geçerlilik/iptal; itiraz, değişiklik, kullanım denetimi. Gizli kanıt ve izinli durum ayrı; asgari yetki, saklama, NextLog/NextAudit denetim izi; kimliği doğrulanmış ve mükerrer işlem üretmeyen olaylar (talep, inceleme, iade, onay, ret, etkinlik, süre bitimi, geri çekme, yeni sürüm). Toplu onayı kanıtlamak için gizli kişisel oy açıklatılmaz. İngilizce varsayılan; Türkçe, Almanca, Arapça seçilebilir.

### Önerilen kabul ve insan faydası (uygulanmadı)
- Bireysel/sıralı/paralel/toplu onay sabit kurala ve kapsama uyar; geçersiz grup sonucu, yetkisiz kişi, süresi dolan devir, eksik zorunlu inceleme, yasak öz onay veya AI onayı etkin yetki üretemez.
- Şartlar gerektiğinde bağımsız doğrulanmadan şartlı onay etkin değildir. Yeni sürüm, geri çekme, süre aşımı, mükerrer istek, tekrar oynatma, eşzamanlılık, kesinti kapıları atlayamaz. İz, bildirim, itiraz ve yeniden talep test edilir.
- NextVote danışma sonucu onay başlatamaz; yetkili geçerli kurul kararı gizli oy açılmadan bağlanır. NextFlow akış, NextRole yetki, NextApproval işlem onayıdır.
- Anlamlı karar süresi, önlenebilir bekleme, tekrar başvuru, yeniden iş, yetkisiz/tutarsız karar, erişim, başvuru sahibi anlayışı ve zarar ölçülür; pilot öncesi başlangıç ve kapsam hedefleri belirlenir. Gerçek faydayı NextResult ölçer; hız ve onay sayısı tek başına fayda değildir.

**Sonraki iş:** Onay kuralı/rol matrisi, görev ayrılığı, grup yetkisi, sürüme bağlı onay sözleşmesi, iptal/süre sonu, denetim/itiraz ve sentetik testler. Flowable'ın kesin sürümü ve NextFlow ortak motor seçenekleri karşılaştırılır; teknoloji seçilmedi. Uygulama sahibi ve bağımsız inceleyici atanmadı. Yapay zekâ destekli analiz; çalışan motor, dağıtılmış onay kapısı, test sonucu veya yetki değişimi iddiası yoktur.

## 02.12.2026 — yazılım fabrikasının son yayın onayı

Kurucu, bağımsız denetim ve NextDevOps yayın hazırlığından sonra son İnsan Onaylayıcı aşamasını doğruladı. NextApproval; yetkili insanın kesin aday paket/yapılandırma sürümü, raporlar, riskler, kapsam ve koşullara ilişkin kararını kaydeder. Yalnız belirtilen dağıtım kapsamında onay verildikten sonra orkestratör NextDevOps'a dağıtımı iletir. Düzeltilebilir eksikler sorumlu uzmana döner; ret yayın sürecini durdurur. Bekleyen, değişmiş, koşulu sağlanmamış veya iptal edilen onayla dağıtım yapılamaz. NextCouncil'ın analiz aşaması onayı ayrı olup son yayın yetkisi değildir. Bu tasarım kararıdır; çalışan kapı veya herhangi bir yayın yetkilendirmesi iddiası yoktur.
