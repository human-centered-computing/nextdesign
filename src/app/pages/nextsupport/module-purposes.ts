/** Public-facing purpose summaries only. Based on the 66 reviewed NextDesign views; not a service/permission inventory. */
export interface ModulePurpose { readonly id: string; readonly name: string; readonly family: string; readonly description: string; }

export const MODULE_PURPOSES: readonly ModulePurpose[] = [
  {
    "id": "nextagora",
    "name": "NextAgora",
    "family": "transformation-and-delivery",
    "description": "Görüşleri, gerekçeleri ve itirazları bir araya getirir; tartışma tek başına karar değildir."
  },
  {
    "id": "nextagro",
    "name": "NextAgro",
    "family": "domain-applications",
    "description": "Saha ölçümlerinden tarımsal seçenekler üretir ve uzmana sunar."
  },
  {
    "id": "nextai",
    "name": "NextAI",
    "family": "ai-and-governance",
    "description": "Onaylı model ve ajanları bağlar; analiz ve taslak üretimine altyapı sağlar."
  },
  {
    "id": "nextapi",
    "name": "NextAPI",
    "family": "data-and-knowledge",
    "description": "API sözleşmelerini ve örnek sonuçları gösterir; sorunları ilgili servis sahibine yönlendirir."
  },
  {
    "id": "nextapproval",
    "name": "NextApproval",
    "family": "ai-and-governance",
    "description": "Yetkili insanın hangi sürümü neden onayladığını veya reddettiğini belgeler."
  },
  {
    "id": "nextarchitecture",
    "name": "NextArchitecture",
    "family": "ai-and-governance",
    "description": "Mimari seçenekleri, bağımlılıkları ve güvenli geçiş planlarını değerlendirir."
  },
  {
    "id": "nextarchive",
    "name": "NextArchive",
    "family": "data-and-knowledge",
    "description": "Kayıtların ne kadar saklanacağını ve nasıl geri çağrılacağını yönetir."
  },
  {
    "id": "nextarticle",
    "name": "NextArticle",
    "family": "evidence-impact-and-publication",
    "description": "Makalenin sürümlerini, kanıta dayalı incelemesini ve insan onaylı yayınını yönetir."
  },
  {
    "id": "nextaudit",
    "name": "NextAudit",
    "family": "evidence-impact-and-publication",
    "description": "Kararları ve işlemleri bağımsız olarak inceler ve bulguları takibe alır."
  },
  {
    "id": "nextcatalog",
    "name": "NextCatalog",
    "family": "identity-and-control",
    "description": "Hangi modülün ne yapabildiğini, sahibini ve bağımlılıklarını listeler."
  },
  {
    "id": "nextcity",
    "name": "NextCity",
    "family": "domain-applications",
    "description": "Kentsel ihtiyacı yetkili kuruma yönlendirir ve sonucun yurttaşa bildirilmesini izler."
  },
  {
    "id": "nextcode",
    "name": "NextCode",
    "family": "transformation-and-delivery",
    "description": "Kod değişikliğini, incelemeyi ve gerektiğinde geri alınabilir sürümü yönetir."
  },
  {
    "id": "nextcollect",
    "name": "NextCollect",
    "family": "data-and-knowledge",
    "description": "İzinli API akışlarından yeni veriyi belirlenen aralıklarla NextData’ya aktarır."
  },
  {
    "id": "nextconfig",
    "name": "NextConfig",
    "family": "identity-and-control",
    "description": "Kurum ve ortam ayarlarını sürümler, gerektiğinde önceki ayara dönmeyi sağlar."
  },
  {
    "id": "nextcontribution",
    "name": "NextContribution",
    "family": "evidence-impact-and-publication",
    "description": "Kişinin katkısını beyan etmesini, atfını ve görünürlük tercihini yönetmesini sağlar."
  },
  {
    "id": "nextcouncil",
    "name": "NextCouncil",
    "family": "ai-and-governance",
    "description": "İtirazları bağımsız değerlendirir ve gerekçeli kararın izini tutar."
  },
  {
    "id": "nextdata",
    "name": "NextData",
    "family": "data-and-knowledge",
    "description": "Verinin kaynağını, birimini ve kalitesini kaydeder; paylaşılabilecek veriyi ayırır."
  },
  {
    "id": "nextdesign",
    "name": "NextDesign",
    "family": "workspace",
    "description": "Çalışma alanının dilini, görünümünü ve düzenini kişiselleştirir; yetkileri değiştirmez."
  },
  {
    "id": "nextdeveloper",
    "name": "NextDeveloper",
    "family": "transformation-and-delivery",
    "description": "Bir ihtiyacın yazılımlı ve yazılımsız çözüm yollarını karşılaştırır."
  },
  {
    "id": "nextdevops",
    "name": "NextDevOps",
    "family": "transformation-and-delivery",
    "description": "Dağıtımı, işletim kanıtlarını ve önceki sürüme dönme yolunu yönetir."
  },
  {
    "id": "nextdocs",
    "name": "NextDocs",
    "family": "data-and-knowledge",
    "description": "Belgelerin taslağını, sürümlerini ve inceleme sürecini yönetir."
  },
  {
    "id": "nextenergy",
    "name": "NextEnergy",
    "family": "domain-applications",
    "description": "Enerji üretimini ve tüketimini karşılaştırır; tahmini gerçek ölçümden ayırır."
  },
  {
    "id": "nextethics",
    "name": "NextEthics",
    "family": "ai-and-governance",
    "description": "Etik ilkeleri ve istisna sınırlarını tanımlar; temel korumaların aşılmasını önler."
  },
  {
    "id": "nextevidence",
    "name": "NextEvidence",
    "family": "evidence-impact-and-publication",
    "description": "Kanıtın türünü, kaynağını ve sürümünü kaydeder; paylaşımı izinle sınırlar."
  },
  {
    "id": "nextflow",
    "name": "NextFlow",
    "family": "transformation-and-delivery",
    "description": "Bir işin hangi adımda ve hangi koşulla ilerleyeceğini yönetir."
  },
  {
    "id": "nextform",
    "name": "NextForm",
    "family": "human-entry-and-participation",
    "description": "Erişilebilir formlar sunar ve doğrulama sırasında kişinin taslağını korur."
  },
  {
    "id": "nextgeo",
    "name": "NextGeo",
    "family": "domain-applications",
    "description": "Mekânsal katmanları kaynaklarıyla gösterir; mülkiyet hakkı belirlemez."
  },
  {
    "id": "nexthuman",
    "name": "NextHuman",
    "family": "ai-and-governance",
    "description": "Çözümün kime yarar sağladığını, kime ek yük getirdiğini inceler."
  },
  {
    "id": "nexthumanai",
    "name": "NextHumanAI",
    "family": "ai-and-governance",
    "description": "Yetkili ajanlarla analiz ve taslak hazırlar; kararı insan verir."
  },
  {
    "id": "nexthumancenteredtransformationarchitect",
    "name": "NextHumanCenteredTransformationArchitect",
    "family": "transformation-and-delivery",
    "description": "İnsan ihtiyacını tanımlar, seçenekleri tartıştırır ve elde edilen faydayı sorgular."
  },
  {
    "id": "nextid",
    "name": "NextID",
    "family": "identity-and-control",
    "description": "Tek girişle yetkili hesaplar arasında geçişi ve oturumu yönetir."
  },
  {
    "id": "nextintegration",
    "name": "NextIntegration",
    "family": "data-and-knowledge",
    "description": "Sistemlerin alanlarını eşler ve aktarımın alıcı tarafından kabulünü izler."
  },
  {
    "id": "nextiot",
    "name": "NextIoT",
    "family": "domain-applications",
    "description": "Cihazlardan gelen ölçümleri zaman ve birim bilgisiyle kaydeder."
  },
  {
    "id": "nextknowledge",
    "name": "NextKnowledge",
    "family": "data-and-knowledge",
    "description": "Bilginin neye dayandığını gösterir ve eski ya da çelişen bilgiyi incelemeye açar."
  },
  {
    "id": "nextlawyer",
    "name": "NextLawyer",
    "family": "ai-and-governance",
    "description": "Hukuki konuyu uzman incelemesine hazırlar; uzman kararı yerine geçmez."
  },
  {
    "id": "nextledger",
    "name": "NextLedger",
    "family": "evidence-impact-and-publication",
    "description": "Kişisel içeriği eklemeden kayıt özetinin sonradan doğrulanabilmesini sağlar."
  },
  {
    "id": "nextlife-framework",
    "name": "NextLife-Framework",
    "family": "workspace",
    "description": "Modüllerin ortak sözleşmelerini ve sürümler arası uyumluluğu tanımlar."
  },
  {
    "id": "nextlife",
    "name": "NextLife",
    "family": "workspace",
    "description": "Yetkili modülleri tek çalışma alanında açar; iş kayıtları kendi modüllerinde kalır."
  },
  {
    "id": "nextlifecoin",
    "name": "NextLifeCoin",
    "family": "evidence-impact-and-publication",
    "description": "Her NextID için bir cüzdan hesabı aç; bakiyeyi NextLife’ta gör ve aktarımları oradan onayla. Yerel eğitimde yalnızca deneme birimleri kullanılır."
  },
  {
    "id": "nextlog",
    "name": "NextLog",
    "family": "evidence-impact-and-publication",
    "description": "İşlemlerin ne zaman ve hangi yetkiyle yapıldığını denetim için kaydeder."
  },
  {
    "id": "nextmessage",
    "name": "NextMessage",
    "family": "human-entry-and-participation",
    "description": "Yetkili kişiler arasında iş bağlamındaki mesajları taşır ve teslimi izler."
  },
  {
    "id": "nextmonitor",
    "name": "NextMonitor",
    "family": "evidence-impact-and-publication",
    "description": "Servislerin sağlığını, bağımlılıklarını ve kesinti sonrası toparlanmasını izler."
  },
  {
    "id": "nextnotify",
    "name": "NextNotify",
    "family": "human-entry-and-participation",
    "description": "Güncellemeleri seçilen kanala bildirir ve teslim durumunu gösterir."
  },
  {
    "id": "nextopensource",
    "name": "NextOpenSource",
    "family": "transformation-and-delivery",
    "description": "Açık kaynak bileşenlerinin lisansını, kaynağını ve sürümünü inceler."
  },
  {
    "id": "nextorg",
    "name": "NextOrg",
    "family": "identity-and-control",
    "description": "Kurumun birimlerini listeler ve işi doğru sorumlu birime yönlendirir."
  },
  {
    "id": "nextperson",
    "name": "NextPerson",
    "family": "identity-and-control",
    "description": "Kişinin profilini ve tercihlerini yönetir; erişim yetkisi vermez."
  },
  {
    "id": "nextproject",
    "name": "NextProject",
    "family": "transformation-and-delivery",
    "description": "Projenin kapsamını, sorumlusunu, aşamalarını ve teslim planını yönetir."
  },
  {
    "id": "nextreport",
    "name": "NextReport",
    "family": "evidence-impact-and-publication",
    "description": "Planı, yapılan işi ve ölçülen etkiyi kaynaklarıyla ayrı ayrı raporlar."
  },
  {
    "id": "nextresult",
    "name": "NextResult",
    "family": "evidence-impact-and-publication",
    "description": "Teslimden ayrı olarak, çözümün insanlar üzerindeki etkisini değerlendirir."
  },
  {
    "id": "nextroadmap",
    "name": "NextRoadmap",
    "family": "transformation-and-delivery",
    "description": "Analizi, öncelikleri, dayanakları ve kabul ölçütlerini tek yerde tutar."
  },
  {
    "id": "nextrole",
    "name": "NextRole",
    "family": "identity-and-control",
    "description": "Kimin, hangi kurumda, hangi işlemi yapabileceğini belirler."
  },
  {
    "id": "nextsearch",
    "name": "NextSearch",
    "family": "data-and-knowledge",
    "description": "Yalnızca erişim yetkisi olan sonuçları kaynağı ve sürümüyle bulur."
  },
  {
    "id": "nextsecurity",
    "name": "NextSecurity",
    "family": "ai-and-governance",
    "description": "Savunma risklerini, yetkili düzeltmeleri ve kalan riski izler."
  },
  {
    "id": "nextsetup",
    "name": "NextSetup",
    "family": "identity-and-control",
    "description": "Modüllerin kurulumunu, sağlık kontrolünü ve geri alma planını yönetir."
  },
  {
    "id": "nextshield",
    "name": "NextShield",
    "family": "ai-and-governance",
    "description": "Hassas veriyi filtreler veya maskeler; koruma yoksa aktarımı durdurur."
  },
  {
    "id": "nextstorage",
    "name": "NextStorage",
    "family": "data-and-knowledge",
    "description": "Dosyaları sürümleriyle saklar ve yalnızca yetkili erişime açar."
  },
  {
    "id": "nextsupport",
    "name": "NextSupport",
    "family": "human-entry-and-participation",
    "description": "Uygulama kullanımına yardım eder; yazılım hatalarını ayrı destek kaydında izler."
  },
  {
    "id": "nexttask",
    "name": "NextTask",
    "family": "transformation-and-delivery",
    "description": "Atanan işi sorumlusu, teslim ölçütü ve yeniden açma yoluyla izler."
  },
  {
    "id": "nextteach",
    "name": "NextTeach",
    "family": "domain-applications",
    "description": "Kişinin bilgi açığına göre öğrenme yolu sunar ve öğrenilenleri teyit eder."
  },
  {
    "id": "nextview",
    "name": "NextView",
    "family": "workspace",
    "description": "NextData’dan gelen yetkili veriyi görselleştirir; ham veriyi değiştirmez."
  },
  {
    "id": "nextvision",
    "name": "NextVision",
    "family": "domain-applications",
    "description": "Görüntüden incelenebilir bulgular çıkarır ve belirsizliği insan doğrulamasına bırakır."
  },
  {
    "id": "nextvoice",
    "name": "NextVoice",
    "family": "human-entry-and-participation",
    "description": "İhtiyacı veya geri bildirimi kişinin kendi sözleriyle kaydeder; otomatik proje açmaz."
  },
  {
    "id": "nextvoicecenter",
    "name": "NextVoiceCenter",
    "family": "human-entry-and-participation",
    "description": "Bildirimleri inceler ve gerekçesiyle doğru birime yönlendirir."
  },
  {
    "id": "nextvoiceresponse",
    "name": "NextVoiceResponse",
    "family": "human-entry-and-participation",
    "description": "Kişinin yanıtı görmesini, düzeltme istemesini veya kaydı yeniden açmasını sağlar."
  },
  {
    "id": "nextvote",
    "name": "NextVote",
    "family": "human-entry-and-participation",
    "description": "Yetkili topluluk onayını, seçimi ve görüş toplama amaçlı anketi birbirinden ayırır."
  },
  {
    "id": "nextwater",
    "name": "NextWater",
    "family": "domain-applications",
    "description": "Su miktarını ve sulama dengesini değerlendirir; cihazlara komut vermez."
  }
];

export const MODULE_PURPOSE_BY_ID = new Map(MODULE_PURPOSES.map(item => [item.id, item]));
