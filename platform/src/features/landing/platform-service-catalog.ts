// Public responsibility catalog from NextRoadmap and NextConfig module inventory (2026-12-05).
// Descriptions express scope, not operational readiness or access permission.
export interface CatalogService { id: string; name: string; code: string; translationKey?: string; tr?: string; en?: string; de?: string; ar?: string; }
export interface CatalogGroup { id: string; labels: Record<'tr'|'en'|'de'|'ar', string>; items: CatalogService[]; }
export const PLATFORM_SERVICE_CATALOG: CatalogGroup[] = [
  {
    "id": "group-1",
    "labels": {
      "tr": "Kimlik ve kurum",
      "en": "Identity and organization",
      "de": "Identität und Organisation",
      "ar": "الهوية والتنظيم"
    },
    "items": [
      {
        "id": "nextlife",
        "name": "NextLife",
        "code": "NL",
        "tr": "Kurumun ortak girişini, kişisel ana sayfayı ve yetkiye uygun uygulama gezinmesini sunar.",
        "en": "Presents the institutional portal, personal home and permission-aware application navigation.",
        "de": "Bietet das institutionelle Portal, die persönliche Startseite und berechtigungsabhängige Navigation.",
        "ar": "يوفر بوابة المؤسسة والصفحة الشخصية والتنقل حسب الصلاحيات."
      },
      {
        "id": "nextid",
        "name": "NextID",
        "code": "ID",
        "translationKey": "service.nextid"
      },
      {
        "id": "nextrole",
        "name": "NextRole",
        "code": "RL",
        "translationKey": "service.nextrole"
      },
      {
        "id": "nextorg",
        "name": "NextOrg",
        "code": "OR",
        "tr": "Kurumları, birimleri, üyelikleri ve kurumsal ilişkileri yönetir.",
        "en": "Manages institutions, units, memberships and organizational relationships.",
        "de": "Verwaltet Institutionen, Einheiten, Mitgliedschaften und organisatorische Beziehungen.",
        "ar": "يدير المؤسسات والوحدات والعضويات والعلاقات التنظيمية."
      },
      {
        "id": "nextperson",
        "name": "NextPerson",
        "code": "PR",
        "tr": "Kişiyle ilgili bilgileri yetkili kaynaklardan, kaynak izini ve düzeltme haklarını koruyarak bir araya getirir.",
        "en": "Brings together person-related information from authorized sources, preserving provenance and correction rights.",
        "de": "Führt personenbezogene Informationen aus autorisierten Quellen mit Herkunft und Berichtigungsrechten zusammen.",
        "ar": "يجمع معلومات الأشخاص من مصادر مخولة مع حفظ مصدر البيانات وحق التصحيح."
      }
    ]
  },
  {
    "id": "group-2",
    "labels": {
      "tr": "Veri, belge ve bilgi",
      "en": "Data, documents and knowledge",
      "de": "Daten, Dokumente und Wissen",
      "ar": "البيانات والوثائق والمعرفة"
    },
    "items": [
      {
        "id": "nextintegration",
        "name": "NextIntegration",
        "code": "IN",
        "tr": "Yetkili dış sistem bağlantılarını, veri eşlemelerini ve güvenli veri alışverişini düzenler.",
        "en": "Coordinates authorized external connections, data mappings and secure exchange.",
        "de": "Koordiniert autorisierte externe Verbindungen, Datenzuordnungen und sicheren Austausch.",
        "ar": "ينظم الاتصالات الخارجية المخولة وربط البيانات وتبادلها الآمن."
      },
      {
        "id": "nextcollect",
        "name": "NextCollect",
        "code": "CL",
        "translationKey": "service.nextcollect"
      },
      {
        "id": "nextform",
        "name": "NextForm",
        "code": "FM",
        "translationKey": "service.nextform"
      },
      {
        "id": "nextdata",
        "name": "NextData",
        "code": "DT",
        "translationKey": "service.nextdata"
      },
      {
        "id": "nextstorage",
        "name": "NextStorage",
        "code": "ST",
        "tr": "Dosya ve nesne içeriklerini erişim denetimi, sürüm ve kurtarma kurallarıyla saklar.",
        "en": "Stores file and object content with access, versioning and recovery controls.",
        "de": "Speichert Dateien und Objekte mit Zugriffs-, Versions- und Wiederherstellungsregeln.",
        "ar": "يخزن الملفات والمحتوى مع ضوابط الوصول والإصدارات والاستعادة."
      },
      {
        "id": "nextdocs",
        "name": "NextDocs",
        "code": "DC",
        "translationKey": "service.nextdocs"
      },
      {
        "id": "nextarchive",
        "name": "NextArchive",
        "code": "AR",
        "tr": "Uzun süreli koruma, saklama süreleri ve arşiv yaşam döngüsünü yönetir.",
        "en": "Manages long-term preservation, retention periods and archive lifecycles.",
        "de": "Verwaltet Langzeitbewahrung, Aufbewahrungsfristen und Archivlebenszyklen.",
        "ar": "يدير الحفظ طويل الأجل ومدد الاحتفاظ ودورة حياة الأرشيف."
      },
      {
        "id": "nextknowledge",
        "name": "NextKnowledge",
        "code": "KN",
        "tr": "Kaynağı ve doğrulama durumu izlenebilir kurumsal bilgiyi düzenler.",
        "en": "Organizes institutional knowledge with traceable sources and verification status.",
        "de": "Ordnet institutionelles Wissen mit nachvollziehbaren Quellen und Prüfstatus.",
        "ar": "ينظم المعرفة المؤسسية مع تتبع المصادر وحالة التحقق."
      },
      {
        "id": "nextsearch",
        "name": "NextSearch",
        "code": "SR",
        "translationKey": "service.nextsearch"
      },
      {
        "id": "nextview",
        "name": "NextView",
        "code": "VW",
        "translationKey": "service.nextview"
      },
      {
        "id": "nextreport",
        "name": "NextReport",
        "code": "RP",
        "tr": "Kaynak verilerden kapsamı ve hesabı izlenebilir raporlar ve çıktılar üretir.",
        "en": "Produces reports and outputs with traceable scope, calculations and source data.",
        "de": "Erstellt Berichte mit nachvollziehbarem Umfang, Berechnungen und Quelldaten.",
        "ar": "ينتج تقارير ومخرجات قابلة لتتبع النطاق والحسابات والبيانات المصدرية."
      }
    ]
  },
  {
    "id": "group-3",
    "labels": {
      "tr": "Katılım, proje ve insan faydası",
      "en": "Participation, projects and human benefit",
      "de": "Beteiligung, Projekte und menschlicher Nutzen",
      "ar": "المشاركة والمشاريع والمنفعة البشرية"
    },
    "items": [
      {
        "id": "nextagora",
        "name": "NextAgora",
        "code": "AG",
        "tr": "Belirsizliklerin, ihtiyaçların ve çözüm önerilerinin kanıt ve farklı bakış açılarıyla tartışıldığı çalışma alanıdır.",
        "en": "A workspace for discussing uncertainties, needs and solutions through evidence and different perspectives.",
        "de": "Arbeitsraum für die Diskussion von Unsicherheiten, Bedürfnissen und Lösungen anhand verschiedener Perspektiven und Belege.",
        "ar": "مساحة لمناقشة عدم اليقين والاحتياجات والحلول بالأدلة ووجهات النظر المختلفة."
      },
      {
        "id": "nextvoice",
        "name": "NextVoice",
        "code": "VC",
        "translationKey": "service.nextvoice"
      },
      {
        "id": "nextvoicecenter",
        "name": "NextVoiceCenter",
        "code": "VC",
        "tr": "NextVoice bildirimlerinin yetkili merkezde sınıflandırılması, yönlendirilmesi ve takibini destekler.",
        "en": "Supports authorized intake, classification, routing and tracking of NextVoice feedback.",
        "de": "Unterstützt autorisierte Aufnahme, Einordnung, Weiterleitung und Verfolgung von NextVoice-Rückmeldungen.",
        "ar": "يدعم استقبال ملاحظات NextVoice وتصنيفها وتوجيهها ومتابعتها في المركز المخول."
      },
      {
        "id": "nextvoiceresponse",
        "name": "NextVoiceResponse",
        "code": "VR",
        "tr": "Yetkili ekiplerin geri bildirimlere gerekçeli yanıt hazırlamasını ve çözüm sürecini izlemesini destekler.",
        "en": "Supports reasoned feedback responses and resolution tracking by authorized teams.",
        "de": "Unterstützt begründete Antworten und Lösungsverfolgung durch autorisierte Teams.",
        "ar": "يدعم إعداد الردود المبررة ومتابعة الحلول بواسطة الفرق المخولة."
      },
      {
        "id": "nextvote",
        "name": "NextVote",
        "code": "VT",
        "translationKey": "service.nextvote"
      },
      {
        "id": "nextproject",
        "name": "NextProject",
        "code": "PJ",
        "tr": "Farklı alanlardaki insan merkezli dönüşüm projelerini amaç, kaynak, aşama ve sonuçlarıyla yönetir.",
        "en": "Manages human-centered transformation projects across fields, including goals, resources, stages and outcomes.",
        "de": "Verwaltet menschenzentrierte Transformationsprojekte mit Zielen, Ressourcen, Phasen und Ergebnissen.",
        "ar": "يدير مشاريع التحول المتمحور حول الإنسان عبر المجالات وأهدافها ومواردها ومراحلها ونتائجها."
      },
      {
        "id": "nexttask",
        "name": "NextTask",
        "code": "TS",
        "translationKey": "service.nexttask"
      },
      {
        "id": "nextcontribution",
        "name": "NextContribution",
        "code": "CN",
        "tr": "İnsan ve yapay zekâ katkılarını, emek ve kaynak kanıtlarını, atıf ve doğrulama süreçlerini izler.",
        "en": "Tracks human and AI contributions, effort evidence, attribution and verification.",
        "de": "Verfolgt menschliche und KI-Beiträge, Aufwandsnachweise, Zuschreibung und Prüfung.",
        "ar": "يتتبع المساهمات البشرية والآلية وأدلة الجهد والإسناد والتحقق."
      },
      {
        "id": "nextresult",
        "name": "NextResult",
        "code": "RS",
        "tr": "Gerçekleşen insan faydasını, zararları ve hak güvencelerini başlangıç ve sonrası kanıtlarla değerlendirir.",
        "en": "Evaluates observed human benefit, harms and rights safeguards against baseline and follow-up evidence.",
        "de": "Bewertet beobachteten menschlichen Nutzen, Schäden und Rechtsschutz anhand von Ausgangs- und Folgedaten.",
        "ar": "يقيّم المنفعة البشرية والأضرار وضمانات الحقوق بأدلة قبل التدخل وبعده."
      }
    ]
  },
  {
    "id": "group-4",
    "labels": {
      "tr": "İletişim ve destek",
      "en": "Communication and support",
      "de": "Kommunikation und Unterstützung",
      "ar": "التواصل والدعم"
    },
    "items": [
      {
        "id": "nextmessage",
        "name": "NextMessage",
        "code": "MS",
        "translationKey": "service.nextmessage"
      },
      {
        "id": "nextnotify",
        "name": "NextNotify",
        "code": "NT",
        "tr": "Sistem olayları ve iş süreçleri için kapsamı belirlenmiş bildirim ve hatırlatmaları iletir.",
        "en": "Delivers scoped notifications and reminders for system events and workflows.",
        "de": "Übermittelt gezielte Benachrichtigungen und Erinnerungen zu Systemereignissen und Abläufen.",
        "ar": "يرسل إشعارات وتذكيرات محددة النطاق لأحداث النظام وسير العمل."
      },
      {
        "id": "nextsupport",
        "name": "NextSupport",
        "code": "SP",
        "tr": "Operasyonel destek taleplerini, sorumluları, yanıtları ve hizmet çözüm süreçlerini yönetir.",
        "en": "Manages operational support requests, ownership, responses and service resolution.",
        "de": "Verwaltet betriebliche Supportanfragen, Zuständigkeiten, Antworten und Lösungen.",
        "ar": "يدير طلبات الدعم التشغيلي والمسؤوليات والردود وحل مشكلات الخدمة."
      }
    ]
  },
  {
    "id": "group-5",
    "labels": {
      "tr": "Yapay zekâ, etik ve yönetişim",
      "en": "AI, ethics and governance",
      "de": "KI, Ethik und Governance",
      "ar": "الذكاء الاصطناعي والأخلاق والحوكمة"
    },
    "items": [
      {
        "id": "nextai",
        "name": "NextAI",
        "code": "AI",
        "translationKey": "service.nextai"
      },
      {
        "id": "nexthuman",
        "name": "NextHuman",
        "code": "HU",
        "tr": "İnsan ihtiyaçları, haklar, fayda ve zarar açısından bağımsız değerlendirme çalışmalarını destekler.",
        "en": "Supports independent assessments of human needs, rights, benefits and harms.",
        "de": "Unterstützt unabhängige Bewertungen menschlicher Bedürfnisse, Rechte, Nutzen und Schäden.",
        "ar": "يدعم التقييم المستقل للاحتياجات البشرية والحقوق والمنافع والأضرار."
      },
      {
        "id": "nextethics",
        "name": "Next Ethics",
        "code": "ET",
        "tr": "Etik konuların, etkilenen grupların, itirazların, güvencelerin ve izleme yükümlülüklerinin değerlendirilmesini düzenler.",
        "en": "Structures assessment of ethical concerns, affected groups, objections, safeguards and follow-up obligations.",
        "de": "Strukturiert die Bewertung ethischer Fragen, betroffener Gruppen, Einwände und Schutzmaßnahmen.",
        "ar": "ينظم تقييم القضايا الأخلاقية والفئات المتأثرة والاعتراضات والضمانات والتزامات المتابعة."
      },
      {
        "id": "nextcouncil",
        "name": "NextCouncil",
        "code": "CO",
        "tr": "Yetkili insan kurullarının vaka, rapor, görüş ve değerlendirme kayıtlarını bir araya getirir.",
        "en": "Brings together cases, reports and deliberation records for authorized human councils.",
        "de": "Bündelt Fälle, Berichte und Beratungsunterlagen autorisierter menschlicher Gremien.",
        "ar": "يجمع القضايا والتقارير وسجلات المداولات للمجالس البشرية المخولة."
      },
      {
        "id": "nextapproval",
        "name": "NextApproval",
        "code": "AP",
        "translationKey": "service.nextapproval"
      },
      {
        "id": "nextaudit",
        "name": "NextAudit",
        "code": "AU",
        "tr": "Kayıtların ve süreçlerin kanıt, hesap verebilirlik ve bağımsız denetim açısından incelenmesini destekler.",
        "en": "Supports independent review of records and processes for evidence and accountability.",
        "de": "Unterstützt unabhängige Prüfungen von Aufzeichnungen und Prozessen auf Nachweise und Verantwortlichkeit.",
        "ar": "يدعم المراجعة المستقلة للسجلات والعمليات من حيث الأدلة والمساءلة."
      },
      {
        "id": "nextledger",
        "name": "NextLedger",
        "code": "LD",
        "tr": "Kayıt sürümleri için kriptografik bütünlük kanıtları ve doğrulanabilir makbuzlar sağlar.",
        "en": "Provides cryptographic integrity evidence and verifiable receipts for record versions.",
        "de": "Liefert kryptografische Integritätsnachweise und prüfbare Belege für Datensatzversionen.",
        "ar": "يوفر أدلة سلامة تشفيرية وإيصالات قابلة للتحقق لإصدارات السجلات."
      }
    ]
  },
  {
    "id": "group-6",
    "labels": {
      "tr": "Analiz, tasarım ve geliştirme",
      "en": "Analysis, design and development",
      "de": "Analyse, Design und Entwicklung",
      "ar": "التحليل والتصميم والتطوير"
    },
    "items": [
      {
        "id": "nextroadmap",
        "name": "NextRoadmap",
        "code": "RM",
        "tr": "İhtiyaçları, analizleri, alternatifleri ve kabul ölçütlerini sürümlü bir yol haritasında tutar.",
        "en": "Maintains needs, analyses, alternatives and acceptance criteria in a versioned roadmap.",
        "de": "Hält Bedürfnisse, Analysen, Alternativen und Abnahmekriterien in einer versionierten Roadmap fest.",
        "ar": "يحفظ الاحتياجات والتحليلات والبدائل ومعايير القبول في خارطة طريق ذات إصدارات."
      },
      {
        "id": "nexthumancenteredtransformationarchitect",
        "name": "NextHumanCenteredTransformationArchitect",
        "code": "HC",
        "tr": "İnsan ihtiyaçlarını ve dönüşüm hedeflerini teknik tasarım ve uygulama kararlarıyla ilişkilendirir.",
        "en": "Connects human needs and transformation goals with technical design and implementation decisions.",
        "de": "Verbindet menschliche Bedürfnisse und Transformationsziele mit technischen Entwurfsentscheidungen.",
        "ar": "يربط الاحتياجات البشرية وأهداف التحول بقرارات التصميم والتنفيذ التقني."
      },
      {
        "id": "nextarchitecture",
        "name": "NextArchitecture",
        "code": "AC",
        "tr": "Teknik mimariyi, servis sınırlarını, sözleşmeleri ve tasarım kararlarını tanımlar.",
        "en": "Defines technical architecture, service boundaries, contracts and design decisions.",
        "de": "Definiert technische Architektur, Dienstgrenzen, Verträge und Entwurfsentscheidungen.",
        "ar": "يحدد البنية التقنية وحدود الخدمات والعقود وقرارات التصميم."
      },
      {
        "id": "nextdesign",
        "name": "NextDesign",
        "code": "DS",
        "tr": "Ortak arayüzü, kullanıcı deneyimini, erişilebilirliği ve uygulama tasarımlarını geliştirir.",
        "en": "Develops shared interfaces, user experience, accessibility and application designs.",
        "de": "Entwickelt gemeinsame Oberflächen, Nutzererfahrung, Barrierefreiheit und Anwendungsdesigns.",
        "ar": "يطور الواجهات المشتركة وتجربة المستخدم وإمكانية الوصول وتصاميم التطبيقات."
      },
      {
        "id": "nextopensource",
        "name": "NextOpenSource",
        "code": "OS",
        "tr": "Açık kaynak adaylarını lisans, sürüm, güvenlik, bakım ve yeniden kullanım açısından değerlendirir.",
        "en": "Evaluates open-source options for licensing, versions, security, maintenance and reuse.",
        "de": "Bewertet Open-Source-Optionen hinsichtlich Lizenz, Version, Sicherheit, Wartung und Wiederverwendung.",
        "ar": "يقيّم البدائل مفتوحة المصدر من حيث التراخيص والإصدارات والأمان والصيانة وإعادة الاستخدام."
      },
      {
        "id": "nextdeveloper",
        "name": "NextDeveloper",
        "code": "DV",
        "translationKey": "service.nextdeveloper"
      },
      {
        "id": "nextcode",
        "name": "NextCode",
        "code": "CD",
        "tr": "Proje kaynaklarını ve sürümlü dosyaları, depo ve değişiklik geçmişleriyle yönetir.",
        "en": "Manages project sources and versioned files with repositories and change history.",
        "de": "Verwaltet Projektquellen und versionierte Dateien mit Repository- und Änderungshistorie.",
        "ar": "يدير مصادر المشاريع والملفات ذات الإصدارات والمستودعات وسجل التغييرات."
      },
      {
        "id": "nextsecurity",
        "name": "NextSecurity",
        "code": "SC",
        "tr": "Güvenlik gereksinimlerini, tehditleri ve bağımsız teknik doğrulama çalışmalarını ele alır.",
        "en": "Addresses security requirements, threats and independent technical verification.",
        "de": "Bearbeitet Sicherheitsanforderungen, Bedrohungen und unabhängige technische Prüfungen.",
        "ar": "يعالج متطلبات الأمان والتهديدات والتحقق التقني المستقل."
      },
      {
        "id": "nextdevops",
        "name": "NextDevOps",
        "code": "DO",
        "tr": "Derleme, yayın hazırlığı, dağıtım ve geri alma süreçlerinin işletimini destekler.",
        "en": "Supports build, release preparation, deployment and rollback operations.",
        "de": "Unterstützt Build, Freigabevorbereitung, Bereitstellung und Rollback.",
        "ar": "يدعم البناء وإعداد الإصدارات والنشر وعمليات التراجع."
      }
    ]
  },
  {
    "id": "group-7",
    "labels": {
      "tr": "İşletim ve altyapı",
      "en": "Operations and infrastructure",
      "de": "Betrieb und Infrastruktur",
      "ar": "التشغيل والبنية التحتية"
    },
    "items": [
      {
        "id": "nextflow",
        "name": "NextFlow",
        "code": "FL",
        "translationKey": "service.nextflow"
      },
      {
        "id": "nextlog",
        "name": "NextLog",
        "code": "LG",
        "translationKey": "service.nextlog"
      },
      {
        "id": "nextmonitor",
        "name": "NextMonitor",
        "code": "MN",
        "tr": "Servis sağlığını, kaynak kullanımını, metrikleri ve işletim uyarılarını izler.",
        "en": "Monitors service health, resource use, metrics and operational alerts.",
        "de": "Überwacht Dienstzustand, Ressourcennutzung, Metriken und betriebliche Warnungen.",
        "ar": "يراقب صحة الخدمات واستخدام الموارد والمقاييس والتنبيهات التشغيلية."
      },
      {
        "id": "nextconfig",
        "name": "NextConfig",
        "code": "CF",
        "translationKey": "service.nextconfig"
      },
      {
        "id": "nexttenant",
        "name": "NextTenant",
        "code": "TN",
        "translationKey": "service.nexttenant"
      },
      {
        "id": "nextgateway",
        "name": "NextGateway",
        "code": "GW",
        "translationKey": "service.nextgateway"
      },
      {
        "id": "nexteventbus",
        "name": "NextEventBus",
        "code": "EV",
        "translationKey": "service.nexteventbus"
      }
    ]
  }
];
