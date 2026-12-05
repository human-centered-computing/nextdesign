# NextRoadmap

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Human-Centered Computing (HCC) ekosisteminin tamamına hizmet veren NextLife analiz ve yol haritası planlama modülü.**

## NextRoadmap nedir?

NextRoadmap, NextLife'ın ilk aşamadaki analiz, araştırma ve planlama modülüdür. Uygulama yetkilendirilmeden önce **ne yapılacağını, insanlar için neden önemli olduğunu, mevcut durumu, eksikleri, yeniden kullanılabilecek veya uyarlanabilecek açık kaynak bileşenlerini ve özgün geliştirilmesi gereken parçaları** belirler. NextLife dışındaki projeler dahil tüm HCC projeleri için ortak, bağımsız yönetilen planlama alanıdır.

Her projenin kendi klasörü (alt menüsü), analizi, gereksinimleri, alternatifleri, bağımlılıkları, riskleri, kilometre taşları, kararları, ölçülebilir insan faydası ve kabul ölçütleri bulunur. Kök README gezinme noktasıdır; proje kayıtlarını tek bir analizle değiştirmez. Mevcut Core depoları, üst kaynak lisansları, yerelleştirme ve ürüne özgü tasarım bu aşamada incelenir.

**Mevcut aşama: analiz ve planlama.** NextRoadmap özel bir GitHub dokümantasyon alanı ve önerilen NextLife modülüdür; çalışan uygulama değildir. Analiz veya birleştirilmiş plan geliştirmeyi yetkilendirmez. Sorumlu insan ilgili analizi incelemeli ve uygulamayı ayrıca açıkça yetkilendirmelidir.

NextProject yetkili proje yürütümünü, NextDeveloper yazılım teslimat koordinasyonunu, NextContribution katkı doğrulamasını, NextAudit bağımsız denetimi, NextResult gerçek insan faydası değerlendirmesini yönetir. Uygulama, kaynak kod, testler, yayınlar ve operasyon sorumluluğu her projenin bağımsız deposundadır. NextRoadmap bunların yerine geçmez ve çalışma zamanı bağımlılığı değildir.

Planlar, teknik gereksinimler, kilometre taşları ve kararlar için İngilizce esas dildir. Kök README ve Türkçe sürümü [HCC dört dilli dokümantasyon standardına](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md#bilingual-repository-documentation) uyar.

## Analiz standartları ve proje klasörleri

NextRoadmap **proje analizinin tek esas kaynağıdır**. Her proje/modül için sabit isimli tek klasör kullanılır, güncellemeler aynı klasörde yapılır. Yeni bir proje veya bağımsız sahipli modül tanımlandığında yeni kök klasör oluşturulur. Mevcut isim ve kimlikler korunur, bu README'ye bağlantı eklenir, [analiz şablonu](templates/ANALYSIS.md) kullanılır. Uygulama bağımsız ürün deposunda kalır. Konu/kanıt/karar dosyaları aynı proje klasörünün altında tutulabilir; yinelenen proje oluşturulmaz.

Her analiz insan ihtiyacını ve etkilenen kişileri; gözlemlenen başlangıç durumu ile kesin kaynak sürüm/tarihini; kapsam ve kapsam dışını; yeniden kullanılabilir Core/üst kaynak bileşenleri ve alternatifleri; özgün uyarlama ve yerelleştirmeyi; mimariyi ve bağımlı sorumluları; güvenlik, mahremiyet, haklar, erişilebilirlik, lisanslama, maliyet ve bakımı; ölçülebilir beklenen fayda ve zarar göstergelerini; öncelik, iş sırası ve kabul testlerini; eksik kanıtları/belirsizliği; sorumlu insan, rol/aktör ve inceleme durumunu tanımlar. Depoda gözlemlenen içerik, önerilen teknoloji, test edilmiş işlev ve kanıtlanmış insan etkisi ayrılır. Gerçek kanıt bağlantıları ve mevcut kesin sürümler kullanılır, boşluklar açıkça belirtilir. Geçmiş korunur, yapay zekâ desteği kaydedilir, bağımsız inceleme ve ayrı uygulama yetkisi istenir. Gizli bilgiler, özel kanıt, kişisel veri veya açıklanmamış güvenlik açıkları dokümantasyona yazılmaz.

## NextDeveloper Analist entegrasyonu

Bağımsız NextDeveloper fabrikasının [Analist rolü](https://github.com/human-centered-computing/nextdeveloper/blob/main/agents/README.md) (insan, yapay zekâ veya hibrit) NextRoadmap'i esas girdi ve çıktı alanı olarak kullanır. Görevden önce kök standartları, mevcut proje klasörünü, onaylı kararları ve yetkili kaynakları okur. Aynı proje analizini kapsamı belirli dal ve incelenebilir PR ile günceller; önceki karar ve kanıtı korur. Yalnızca yeni yetkili analiz konusu için yeni proje klasörü oluşturur. Analist ürün kaynak kodunu değiştiremez, yetki veremez, kendi çalışmasını onaylayamaz, gerekli inceleme olmadan önerisini birleştiremez veya geliştirmeyi yetkilendiremez. Bkz. [Analist çalışma alanı sözleşmesi](NextDeveloper/ANALYST-INTEGRATION.md).

## Proje planları

| Proje | Plan |
|---|---|
| NextDeveloper | [Yazılım fabrikası uygulama planı ve eksikler](NextDeveloper/README.md) · [rol-çalışma alanı eşlemesi](NextDeveloper/ROLE-WORKSPACES.md) |
| NextCode | [Kaynak ve sürüm yönetimi](NextCode/README.md) |
| NextAI | [Sağlayıcıdan bağımsız yapay zekâ entegrasyonu](NextAI/README.md) |
| NextProject | [Proje yürütümü ve yaşam döngüsü](NextProject/README.md) |
| NextContribution | [Katkı doğrulaması ve blokzinciri](NextContribution/README.md) |
| NextAudit | [Bağımsız doğrulama](NextAudit/README.md) |
| NextResult | [İnsan faydası değerlendirmesi](NextResult/README.md) |
| NextSupport | [mevcut yazılımların ortak insan merkezli değerlendirmesi; NSUP-A01](NextSupport/ANALYSIS.md) |
| Human-Centered Review Council | [Bağımsız yönetişim ve insan faydası gözetimi (planlanan)](Human-Centered-Review-Council/README.md) |
| NextCouncil | [Dijital inceleme ve karar iş akışı (önerilen)](NextCouncil/README.md) |

## Planlama iş akışı

1. Sorun, amaçlanan fayda, sorumlu proje, bağımlılıklar, kapsam ve kapsam dışını [plan şablonuyla](templates/PLAN.md) kendi klasörüne kaydet.
2. Alternatifleri, riskleri ve ölçülebilir kabul kriterlerini incele. Sabit plan kimliği kullan; karar ve sürümleri kaydet.
3. Sorumlu insan uygulamayı ayrıca yetkilendirir; plan veya birleştirilmiş planlama dokümanı kod değişikliği, dağıtım, harcama, görünürlük değişikliği veya yayın yetkisi vermez.
4. İlgili proje deposundaki uygulamaya (issue, PR, test edilmiş kesin sürümler) bağlantı ver. Sonuç ve kısıtları kaydet, yalnızca dokümantasyonla görevi tamamlandı işaretleme.
5. Gerçek etkiyi kanıtlarla yeniden değerlendir. Geçmiş kararları koru, onaylı kapsamı sessizce değiştirme.

Durum sözlüğü: **Proposed** (Önerilen), **Planned** (Planlanan), **Authorized** (Yetkilendirilmiş), **In progress** (Devam ediyor), **Blocked** (Engelli), **Verified** (Doğrulanmış), **Deferred** (Ertelenmiş). Verified yalnızca özel olarak test/incelenmiş çıktı içindir; birleştirilmiş mimari dokümanı çalışan servis değildir. Engelleri ve sonraki adımları kaydet. Kimlik bilgileri, özel kanıt, kişisel veriler ve açıklanmamış açıklar bu alana girmez; özel planların erişimi incelemeye kadar kısıtlıdır.

[HCC politikaları](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md), [yapay zekâ yönetişimi](https://github.com/human-centered-computing/.github/blob/main/AI-GOVERNANCE.md), [katkı standartları](https://github.com/human-centered-computing/.github/blob/main/CONTRIBUTION-STANDARDS.md) ve projeye özgü lisanslar izlenir. İlk depo özeldir, yayın ve içerik lisansı uygun inceleme gerektirir. Kuruluşun kendi materyali için varsayılan AGPL-3.0 uygulanır; üçüncü taraf ve dokümana özgü şartlar korunur.

## Ortak temel ve hazırlık planları

Aşağıdaki ek planlar yazılım fabrikası ve insan merkezli gözetim için önerilen önkoşullardır. Uygulama yetkisi vermezler.

| Proje | Plan |
|---|---|
| NextLife-Framework | [Temel plan](NextLife-Framework/README.md) |
| NextID | [Temel plan](NextID/README.md) |
| NextRole | [Temel plan](NextRole/README.md) |
| NextApproval | [Temel plan](NextApproval/README.md) |
| NextTask | [Temel plan](NextTask/README.md) |
| NextFlow | [Temel plan](NextFlow/README.md) |
| NextIntegration | [Temel plan](NextIntegration/README.md) |
| NextStorage | [Temel plan](NextStorage/README.md) |
| NextLog | [Temel plan](NextLog/README.md) |
| NextMonitor | [Temel plan](NextMonitor/README.md) |
| NextVoice | [Temel plan](NextVoice/README.md) |
| NextVote | [Temel plan](NextVote/README.md) |

Güvenlik, insan geliştirici deneyimi, kanıt, operasyonel süreklilik ve yayın gereksinimleri için [NextDeveloper teslimat hazırlığına](NextDeveloper/DELIVERY-READINESS.md) bakın.

## Proje bazlı analiz dizini (2026-11-27)

Analiz, planlama şablonu ve mevcut HCC kurallarıyla **her projenin ayrı klasöründe** tutulur. Bu liste yalnızca gezinme içindir. Tüm bulgular ve aday tercihler öneridir; uygulama yetkisi değildir. NextRoadmap özel kalır. Gözlemlenen NextID üst kaynak/Core/ürün ayrımına dayanan [Core–ürün uyarlama referansına](NextLife-Framework/CORE-PRODUCT-ANALYSIS.md) bakın.

### Kuruluş ve bağımsız projeler

- [Human-Centered-Computing](Human-Centered-Computing/ANALYSIS.md)
- [NextRoadmap](NextRoadmap/ANALYSIS.md)
- [NextSecurity](NextSecurity/ANALYSIS.md) — [bağımsız özel çalışma alanı](https://github.com/human-centered-computing/nextsecurity)
- [NextHumanCenteredTransformationArchitect](NextHumanCenteredTransformationArchitect/ANALYSIS.md) — [bağımsız özel çalışma alanı](https://github.com/human-centered-computing/nexthumancenteredtransformationarchitect)
- [NextArchitecture](NextArchitecture/ANALYSIS.md) — [bağımsız özel çalışma alanı](https://github.com/human-centered-computing/nextarchitecture)
- [NextDesign](NextDesign/ANALYSIS.md) — [bağımsız özel çalışma alanı](https://github.com/human-centered-computing/nextdesign)
- [NextOpenSource](NextOpenSource/ANALYSIS.md) — [bağımsız özel çalışma alanı](https://github.com/human-centered-computing/nextopensource)
- [NextDevOps](NextDevOps/ANALYSIS.md) — [bağımsız özel çalışma alanı](https://github.com/human-centered-computing/nextdevops)
- [Human-Centered-Review-Council](Human-Centered-Review-Council/ANALYSIS.md)
- [NextCouncil](NextCouncil/ANALYSIS.md)
- [NextHuman](NextHuman/ANALYSIS.tr.md) — bağımsız insan merkezli yapay zekâ yapısı (öneri, 29.11.2026)
- [Next Human AI](NextHumanAI/ANALYSIS.tr.md) — insan faydası denetimi araştırması önerisi (yalnızca analiz, 29.11.2026); NextHuman ile önerilen uzman araştırma ilişkisi
- [Tapetum-Framework](Tapetum-Framework/ANALYSIS.md)
- [Tapetum-Sentinel](Tapetum-Sentinel/ANALYSIS.md)
- [Human-Centered-Universe](Human-Centered-Universe/ANALYSIS.md)
- [PII-Shield](PII-Shield/ANALYSIS.md)
- [NextLife-Framework](NextLife-Framework/ANALYSIS.md)

### Önerilen NextLife çalışma alanları (34)

- [NextConfig](NextConfig/ANALYSIS.md) — [bağımsız gizli kurum yapılandırma alanı](https://github.com/human-centered-computing/nextconfig)
- [NextID](NextID/ANALYSIS.md) — NextRole, NextOrg, NextPerson, NextLog
- [NextRole](NextRole/ANALYSIS.md) — NextID, NextApproval, NextAudit
- [NextApproval](NextApproval/ANALYSIS.md) — NextID, NextRole, NextFlow, NextLog
- [NextTask](NextTask/ANALYSIS.md) — NextID, NextRole, NextVoice, NextProject
- [NextFlow](NextFlow/ANALYSIS.md) — NextApproval, NextTask, NextIntegration
- [NextIntegration](NextIntegration/ANALYSIS.md) — NextID, NextRole, NextLog
- [NextStorage](NextStorage/ANALYSIS.md) — NextID, NextRole, NextArchive
- [NextLog](NextLog/ANALYSIS.md) — NextID, NextRole, NextMonitor, NextAudit
- [NextMonitor](NextMonitor/ANALYSIS.md) — NextLog, NextIntegration
- [NextAI](NextAI/ANALYSIS.md) — NextID, NextRole, NextAudit, NextDeveloper
- [NextDeveloper](NextDeveloper/ANALYSIS.md) — NextCode, NextAI, NextProject, NextContribution, NextAudit, NextResult
- [NextCode](NextCode/ANALYSIS.md) — NextDeveloper, NextID, NextRole
- [NextContribution](NextContribution/ANALYSIS.md) — NextDeveloper, NextCode, NextAudit, NextResult, NextID
- [NextAudit](NextAudit/ANALYSIS.md) — NextContribution, NextResult, NextLog, NextID, NextRole
- [NextLedger](NextLedger/ANALYSIS.md) — NextAudit, NextID, NextRole, NextConfig, NextData, NextStorage, NextApproval, NextCollect, NextContribution, NextVote, NextResult
- [NextResult](NextResult/ANALYSIS.md) — NextVoice, NextVote, NextProject, NextAudit
- [NextProject](NextProject/ANALYSIS.md) — NextVoice, NextTask, NextApproval, NextResult
- [NextVoice](NextVoice/ANALYSIS.md) — NextForm, NextTask, NextProject, NextResult
- [NextVote](NextVote/ANALYSIS.md) — NextID, NextRole, NextResult, NextForm
- [NextAgora](NextAgora/ANALYSIS.md) — Human-Centered-Universe, NextKnowledge, NextContribution
- [NextDocs](NextDocs/ANALYSIS.md) — NextStorage, NextSearch, NextApproval, NextArchive
- [NextCollect](NextCollect/ANALYSIS.md) — NextIntegration, NextData, NextStorage, NextConfig, NextRole, NextAudit
- [NextForm](NextForm/ANALYSIS.md) — NextID, NextData, NextVoice, NextVote
- [NextArchive](NextArchive/ANALYSIS.md) — NextDocs, NextStorage, NextSearch, NextAudit
- [NextData](NextData/ANALYSIS.md) — NextIntegration, NextRole, NextAudit
- [NextKnowledge](NextKnowledge/ANALYSIS.md) — NextSearch, NextDocs, NextAI
- [NextMessage](NextMessage/ANALYSIS.md) — NextID, NextRole, NextOrg, NextNotify
- [NextNotify](NextNotify/ANALYSIS.md) — NextIntegration, NextMessage, NextID
- [NextOrg](NextOrg/ANALYSIS.md) — NextID, NextRole, NextPerson
- [NextPerson](NextPerson/ANALYSIS.md) — İnsanla ilgili tüm bilgileri yetkili kaynaklardan tek noktada birleştiren bağımsız merkez; kişinin kendi bilgilerine erişimi, kaynak ve düzeltme. · [next-person](https://github.com/human-centered-computing/next-person)
- [NextReport](NextReport/ANALYSIS.md) — NextView, NextData, NextResult, NextAudit
- [NextSearch](NextSearch/ANALYSIS.md) — NextDocs, NextStorage, NextData, NextRole
- [NextView](NextView/ANALYSIS.md) — NextRole, NextData, NextReport, NextResult


Tüm proje adayları kesin sürüm/lisans ve bağımsız değerlendirme gerektirir. Mevcut proje yol haritaları onaylanmış kilometre taşları için geçerlidir; analiz bunları tamamlar, kararları sessizce değiştirmez.

## 01.12.2026 güncellemesi

Sonraki açık yetki kapsamında yerelde test edilen NextOrg yönetimi, NextVoice ilk pilotu ve ortak modül adresleri kaydedildi. Takdir/teşekkür, birim seçimi ve yanıt/görev/proje aşamalarının durumu ayrıca ayrıldı. Eski kararlar korunur; bağımsız kabul ve üretim yayını bekliyor.

[NextOrg](NextOrg/README.tr.md) · [NextVoice](NextVoice/README.tr.md) · [NLF-A03: canonical routing and tested local status](NextLife-Framework/MODULE-ROUTING.md)

AI-assisted translation; human language review pending.

## Her aşamada analiz ve geliştirme kanıtı kuralı — 01.12.2026

Kullanıcının sürekli çalışma talebi: Her aşamada mevcut NextRoadmap analizini oku; karar, kapsam, varsayım veya analiz değiştiğinde aynı modül kaydını güncelle. Kararın nedenini ve yetki kaynağını, sabit kod/yapılandırma sürümlerini, ilgili testleri, gerçek sonucu ve kalan işleri ilişkilendir. Koddan öğrenilenlerle analiz ve sonraki kod iyileştirmelerini geliştir; geriye dönük kaydı önceden verilmiş onay gibi gösterme. Planlanan, uygulanmış, yerelde test edilmiş, bağımsız kabul edilmiş, birleştirilmiş ve yayımlanmış durumları ayır. Parola, belirteç, gerçek kullanıcı ataması ve özel çalışma raporu bu depoya girmez. Bu süreç otomatik yetki, main birleştirmesi ya da üretim yayını anlamına gelmez.

[NextRole analiz/geliştirme kanıtı örneği](NextRole/DELIVERY-EVIDENCE.md) · [Kanonik çalışma kuralı](README.md#stage-by-stage-analysis-and-implementation-evidence-rule-2026-12-01).


## Teknoloji güncelleme yol haritası ve yerel doğrulama adayları

[2026-12-04 — Java 25 LTS, Angular 22 and remaining migration work](NextLife-Framework/TECHNOLOGY-UPGRADE-PLAN.md) · [Exact candidate revisions](NextLife-Framework/UPGRADE-CANDIDATES.json). Local author-run checks are separated from independent acceptance, merged source and deployed versions.
