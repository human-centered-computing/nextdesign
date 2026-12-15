import { AppLanguage } from '@platform/core/i18n/i18n.service';

interface LandingCopy {
  nav: string[];
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  explore: string;
  principles: string[];
  diagramLabel: string;
  diagram: string[];
  diagramNote: string;
  facts: string[];
  audienceKicker: string;
  audienceTitle: string;
  audienceLead: string;
  audiences: { title: string; text: string }[];
  searchLabel: string;
  searchPlaceholder: string;
  filterLabel: string;
  filters: string[];
  visibleLabel: string;
  noResults: string;
  visionKicker: string;
  visionTitle: string;
  vision: string;
  framework: string;
  workspacesTitle: string;
  workspacesLead: string;
  workspaces: string[];
  read: string;
  research: string;
  video: string;
  impactKicker: string;
  impactTitle: string;
  impactLead: string;
  steps: { title: string; text: string }[];
  resultTitle: string;
  result: string;
  impactNote: string;
  catalogKicker: string;
  catalogTitle: string;
  catalogLead: string;
  documentation: string;
  status: string;
  statusText: string;
  coreTitle: string;
  coreText: string;
  coreRead: string;
  access: string;
  ctaTitle: string;
  ctaText: string;
  frameworkLink: string;
  founder: string;
  contributors: string;
}

// Source: human-centered-computing/nextlife-framework README and Core catalog,
// reviewed 2026-10-28. Module documentation does not imply deployed functionality.
export const FRAMEWORK_URL = 'https://github.com/human-centered-computing/nextlife-framework';
export const MODULES = [
  'NextAI', 'NextApproval', 'NextArchive', 'NextAudit', 'NextData', 'NextDeveloper',
  'NextDocs', 'NextFlow', 'NextForm', 'NextID', 'NextIntegration', 'NextKnowledge',
  'NextLog', 'NextMessage', 'NextMonitor', 'NextNotify', 'NextOrg', 'NextPerson',
  'NextProject', 'NextReport', 'NextResult', 'NextRole', 'NextSearch', 'NextStorage',
  'NextTask', 'NextView', 'NextVoice', 'NextVote',
  'NextAgora', 'NextCode', 'NextCollect', 'NextConfig', 'NextContribution', 'NextCouncil',
  'NextDesign', 'NextDevOps', 'NextHuman', 'NextHumanCenteredTransformationArchitect',
  'NextLedger', 'NextOpenSource', 'NextRoadmap', 'NextSecurity', 'NextSupport'
] as const;

const BASE_LANDING_COPY: Record<'tr' | 'en' | 'ar', LandingCopy> = {
  tr: {
    nav: ['Vizyon', 'Çalışma alanları', 'Etki modeli', 'Ekosistem'],
    eyebrow: 'İNSAN MERKEZLİ DÖNÜŞÜM',
    title: 'Yapay zekâ çağında', accent: 'insan merkezli dönüşüm.',
    lead: 'İnsanları, kurumları ve araştırmayı bir araya getiriyoruz. Birlikte düşünmek, sorumlu biçimde geliştirmek ve gerçek yaşamda fayda üretmek için.',
    explore: 'Yaklaşımımızı keşfet',
    principles: ['Katılım', 'Hesap verebilirlik', 'İnsan hakları'],
    diagramLabel: 'FİKİRDEN GERÇEK YAŞAMA',
    diagram: ['Birlikte düşün', 'Katılımla geliştir', 'Sorumlu biçimde uygula', 'İnsana etkisini değerlendir'],
    diagramNote: 'Her adımda insan. Her kararda sorumluluk.',
    facts: ['ortak çalışma alanı', 'modül tanımı', 'paylaşılan mimari'],
    audienceKicker: 'NEXTLIFE İLE BAŞLAYIN',
    audienceTitle: 'Size uygun yolu seçin.',
    audienceLead: 'İhtiyacınıza göre doğru alana ulaşın. Tüm modülleri tek tek incelemek zorunda değilsiniz.',
    audiences: [
      { title: 'Katılın ve geri bildirim verin', text: 'Görüşlerin, ihtiyaçların ve önerilerin nasıl değerlendirildiğini keşfedin.' },
      { title: 'Kurumsal platformu keşfedin', text: 'Kimlik, süreç, veri ve kurumsal hizmetlerin ortak mimarisini görün.' },
      { title: 'Birlikte geliştirin', text: 'Yazılım geliştirme, katkı kayıtları ve insan denetimli yapay zekâ yaklaşımını inceleyin.' }
    ],
    searchLabel: 'Modül ara',
    searchPlaceholder: 'Örn. NextID, belge, NextAI...',
    filterLabel: 'Modül kategorileri',
    filters: ['Tümü', 'Kimlik ve güvenlik', 'Katılım ve etki', 'İş akışları', 'Veri ve altyapı'],
    visibleLabel: 'modül gösteriliyor',
    noResults: 'Aramanıza uygun modül bulunamadı. Aramayı veya kategori seçimini değiştirin.',
    visionKicker: '01 / VİZYON',
    visionTitle: 'Teknolojiyi insanın yaşamıyla birlikte düşünmek.',
    vision: 'NextLife: İnsan merkezli dönüşüm için geliştirilmiş açık kaynaklı bir platformdur. İnsan merkezli bilişimle insanların ihtiyaçlarına yanıt veren ve yaşamlarını iyileştiren çözümler geliştiriyoruz.',
    framework: 'NextLife Framework, bu vizyonun ortak mimarisini, modül tanımlarını, entegrasyon kurallarını ve araştırmadan uygulamaya geçiş çalışmalarını barındırır.',
    workspacesTitle: 'Düşünceden ortak üretime.',
    workspacesLead: 'Farklı alanlardaki problemler için belirsizlikleri birlikte tartışıyor, olası çözümleri kurgulayıp sınıyor ve kanıta dayalı projelerle hayata geçiriyoruz. Ortak amacımız insan merkezli dönüşüm.',
    workspaces: [
      'Belirsizlikleri, ihtiyaçları ve problemleri birlikte tartışır; farklı bakış açılarını, varsayımları ve mevcut kanıtları değerlendiririz.',
      'Olası çözümleri senaryolar ve düşünce deneyleriyle kurgular; varsayımları, sonuçları ve insana etkilerini sınarız.',
      'Kanıtlarla geliştirilen çözüm önerilerini projelere dönüştürür, uygular ve gerçek yaşamda ortaya çıkan faydayı ve etkileri değerlendiririz.'
    ],
    read: 'Çalışma alanını incele',
    research: 'Bu döngü eğitimden sağlığa, çevreden kurumsal süreçlere kadar farklı alanlarda insan merkezli dönüşümü destekler. Senaryolarda ortaya çıkan soruları araştırma ve gerçek yaşam kanıtlarıyla değerlendirir, öğrendiklerimizi yeniden tartışmaya ve iyileştirmeye taşırız.',
    video: 'NextLife tanıtım videosunu izle',
    impactKicker: '02 / GERİ BİLDİRİMDEN ETKİYE',
    impactTitle: 'Dinlemekle başlar. Etkisini anlamakla devam eder.',
    impactLead: 'NextVoice ile bireysel geri bildirim ve deneyim verileri; NextVote ile toplu bilgi ve yetkili karar süreçleri tasarlanıyor. Her geri bildirim için üç olasılık değerlendirilir:',
    steps: [
      { title: 'Gerekçeli yanıt', text: 'İhtiyaç anlaşılır, değerlendirme ve verilen yanıt kayıt altına alınır.' },
      { title: 'Gerektiğinde görev', text: 'Operasyonel bir adım gerekiyorsa NextTask üzerinden kurum içi görev ele alınır.' },
      { title: 'Onayla dönüşüm projesi', text: 'Yapısal değişim gerektiğinde ve yetkili onayladığında NextProject ile proje planlanır.' }
    ],
    resultTitle: 'Peki, insanların yaşamında ne değişti?',
    result: 'NextResult; faydayı, hak güvencelerini ve olası zararları kanıtla değerlendirmek için önerilen ortak modüldür. Yapay zekâ destekli değerlendirme insan onayı gerektirir.',
    impactNote: 'Bu model tasarım aşamasındadır. Çalışan bir etki servisi veya doğrulanmış sonuç algoritması henüz bulunmuyor. Görev veya proje açılmamasının gerekçesi de kaydedilir.',
    catalogKicker: '03 / MODÜLER EKOSİSTEM',
    catalogTitle: 'Ortak bir yaklaşım. Birbirini tamamlayan modüller.',
    catalogLead: 'Kimlikten katılıma, belgelerden kurumsal dönüşüme uzanan 28 uygulama modülünün tanımlarını keşfedin.',
    documentation: 'Modül belgeleri',
    status: 'Tasarım ve belgelendirme aşamasında',
    statusText: 'Framework içindeki bu modül klasörleri belge iskeletleridir. Uygulama kodları ve kuruma özel yapılandırmalar henüz bu depoya taşınmadı; bu liste hizmetlerin kullanıma hazır olduğu anlamına gelmez.',
    coreTitle: 'Ortak çekirdek, izlenebilir entegrasyon.',
    coreText: 'NextID-Core, NextRole-Core ve NextLog-Core, kaynak sürümleri sabitlenmiş bir entegrasyon kataloğunda bir araya gelir. Her bileşenin gelişim ve lisans durumu ayrıdır; kataloğa eklenmesi üretime alındığı anlamına gelmez.',
    coreRead: 'Core kataloğunu incele',
    access: 'Framework deposu şu anda özeldir. Belge bağlantıları için yetkili bir GitHub hesabı gerekir.',
    ctaTitle: 'Birlikte düşünelim. Birlikte geliştirelim.',
    ctaText: 'Vizyonu, mimariyi ve katkı kayıtlarını inceleyin; kurumunuzda sunulan uygulamalara NextID ile erişin.',
    frameworkLink: 'NextLife Framework',
    founder: 'Kurucu fikir ve tasarım yönü:',
    contributors: 'Katkı ve atıf kayıtları'
  },
  en: {
    nav: ['Vision', 'Workspaces', 'Impact model', 'Ecosystem'],
    eyebrow: 'HUMAN-CENTERED TRANSFORMATION',
    title: 'In the age of AI', accent: 'human-centered transformation.',
    lead: 'Connecting people, organizations and research. To think together, develop responsibly and create value in everyday life.',
    explore: 'Explore our approach',
    principles: ['Participation', 'Accountability', 'Human rights'],
    diagramLabel: 'FROM IDEAS TO EVERYDAY LIFE',
    diagram: ['Think together', 'Develop through participation', 'Put ideas into practice responsibly', 'Evaluate human outcomes'],
    diagramNote: 'People at every step. Responsibility in every decision.',
    facts: ['shared workspaces', 'module specifications', 'shared architecture'],
    audienceKicker: 'START WITH NEXTLIFE',
    audienceTitle: 'Find your way in.',
    audienceLead: 'Start with what you need, without navigating the entire platform catalog.',
    audiences: [
      { title: 'Participate and share feedback', text: 'Explore how needs, suggestions and feedback can become accountable actions.' },
      { title: 'Explore the institutional platform', text: 'Understand the shared architecture for identity, workflows, data and services.' },
      { title: 'Build together', text: 'Discover software development, contribution records and human-supervised AI.' }
    ],
    searchLabel: 'Search modules',
    searchPlaceholder: 'e.g. NextID, NextAI, NextDocs...',
    filterLabel: 'Module categories',
    filters: ['All', 'Identity and security', 'Participation and impact', 'Workflows', 'Data and infrastructure'],
    visibleLabel: 'modules shown',
    noResults: 'No modules match your search. Try another term or category.',
    visionKicker: '01 / VISION',
    visionTitle: 'Thinking about technology through human experience.',
    vision: 'NextLife: An open-source platform built for human-centered transformation. Through human-centered computing, we develop solutions that respond to people’s needs and improve their lives.',
    framework: 'NextLife Framework brings together the shared architecture, module specifications, integration conventions and research-to-practice work behind this vision.',
    workspacesTitle: 'From ideas to shared creation.',
    workspacesLead: 'Across different fields, we discuss uncertainties together, build and test possible solutions, and put them into practice through evidence-based projects. Our shared purpose is human-centered transformation.',
    workspaces: [
      'We discuss uncertainties, needs and problems together, examining different perspectives, assumptions and available evidence.',
      'We explore possible solutions through scenarios and thought experiments, testing assumptions, consequences and their effects on people.',
      'We turn evidence-informed solutions into projects, put them into practice and evaluate their benefits and effects in real life.'
    ],
    read: 'Explore the workspace',
    research: 'This cycle supports human-centered transformation across education, health, the environment and institutional processes. We examine questions raised by scenarios through research and real-world evidence, then bring what we learn back into discussion and improvement.',
    video: 'Watch the NextLife introduction',
    impactKicker: '02 / FROM FEEDBACK TO IMPACT',
    impactTitle: 'Start by listening. Keep learning from the outcomes.',
    impactLead: 'NextVoice is designed for individual feedback and experience data; NextVote for collective information and authorized decisions. Every feedback is assessed for three possible responses:',
    steps: [
      { title: 'A reasoned response', text: 'Understand the need and record the assessment and response.' },
      { title: 'A task when needed', text: 'Consider an internal task through NextTask when operational action is required.' },
      { title: 'An authorized transformation project', text: 'Plan a project through NextProject when structural change is justified and approved.' }
    ],
    resultTitle: 'What actually changed in people’s lives?',
    result: 'NextResult is a proposed shared module for evaluating benefits, rights safeguards and potential harms with evidence. AI-assisted evaluation requires human approval.',
    impactNote: 'This model is at the design stage. No impact service or validated outcome algorithm has been implemented. Reasons for not creating a task or project are also recorded.',
    catalogKicker: '03 / MODULAR ECOSYSTEM',
    catalogTitle: 'A shared approach. Complementary modules.',
    catalogLead: 'Explore specifications for 28 application modules, from identity and participation to documents and institutional transformation.',
    documentation: 'Module documentation',
    status: 'Design and documentation stage',
    statusText: 'These module folders in the Framework are documentation scaffolds. Application code and institution-specific configuration have not yet been migrated into this repository; this catalog does not indicate service availability.',
    coreTitle: 'A shared core with traceable integration.',
    coreText: 'NextID-Core, NextRole-Core and NextLog-Core are linked through an integration catalog with pinned source versions. Each component has its own development and licensing status; inclusion does not mean production deployment.',
    coreRead: 'Explore the Core catalog',
    access: 'The Framework repository is currently private. Documentation links require an authorized GitHub account.',
    ctaTitle: 'Think together. Build together.',
    ctaText: 'Explore the vision, architecture and contribution records, or access your institution’s available applications with NextID.',
    frameworkLink: 'NextLife Framework',
    founder: 'Founding concept and design direction:',
    contributors: 'Contribution and attribution records'
  },
  ar: {
    nav: ['الرؤية', 'مساحات العمل', 'نموذج الأثر', 'المنظومة'],
    eyebrow: 'التحول المتمحور حول الإنسان',
    title: 'في عصر الذكاء الاصطناعي', accent: 'تحول متمحور حول الإنسان.',
    lead: 'نجمع الأفراد والمؤسسات والبحث العلمي للتفكير معاً والتطوير بمسؤولية وتحقيق فائدة في الحياة اليومية.',
    explore: 'اكتشف نهجنا',
    principles: ['المشاركة', 'المساءلة', 'حقوق الإنسان'],
    diagramLabel: 'من الأفكار إلى الحياة اليومية',
    diagram: ['نفكر معاً', 'نطور بالمشاركة', 'نطبق بمسؤولية', 'نقيّم الأثر على الإنسان'],
    diagramNote: 'الإنسان في كل خطوة. والمسؤولية في كل قرار.',
    facts: ['مساحات عمل مشتركة', 'تعريفاً للوحدات', 'بنية مشتركة'],
    audienceKicker: 'ابدأ مع NEXTLIFE',
    audienceTitle: 'اختر المسار المناسب لك.',
    audienceLead: 'ابدأ بما تحتاجه دون تصفح قائمة الوحدات بأكملها.',
    audiences: [
      { title: 'شارك وأرسل الملاحظات', text: 'تعرف على كيفية تحويل الاحتياجات والاقتراحات إلى إجراءات قابلة للمساءلة.' },
      { title: 'اكتشف المنصة المؤسسية', text: 'تعرف على البنية المشتركة للهوية وسير العمل والبيانات والخدمات.' },
      { title: 'طوّر معنا', text: 'استكشف تطوير البرمجيات وسجلات المساهمة والذكاء الاصطناعي الخاضع للإشراف البشري.' }
    ],
    searchLabel: 'ابحث عن وحدة',
    searchPlaceholder: 'مثال: NextID أو NextAI أو NextDocs...',
    filterLabel: 'فئات الوحدات',
    filters: ['الكل', 'الهوية والأمن', 'المشاركة والأثر', 'سير العمل', 'البيانات والبنية التحتية'],
    visibleLabel: 'وحدة معروضة',
    noResults: 'لا توجد وحدات تطابق بحثك. جرب عبارة أو فئة أخرى.',
    visionKicker: '01 / الرؤية',
    visionTitle: 'نفهم التكنولوجيا من خلال التجربة الإنسانية.',
    vision: 'NextLife: منصة مفتوحة المصدر طُوّرت من أجل التحول المتمحور حول الإنسان. نستخدم الحوسبة المتمحورة حول الإنسان لتطوير حلول تستجيب لاحتياجات الناس وتحسّن حياتهم.',
    framework: 'يجمع NextLife Framework البنية المشتركة وتعريفات الوحدات وقواعد التكامل ومساحات الانتقال من البحث إلى التطبيق التي تدعم هذه الرؤية.',
    workspacesTitle: 'من الأفكار إلى الإنتاج المشترك.',
    workspacesLead: 'نناقش معًا أوجه عدم اليقين في مشكلات من مجالات مختلفة، ونصوغ الحلول المحتملة ونختبرها، ثم نطبقها عبر مشاريع قائمة على الأدلة. هدفنا المشترك هو التحول المتمحور حول الإنسان.',
    workspaces: [
      'نناقش أوجه عدم اليقين والاحتياجات والمشكلات، ونقيّم وجهات النظر والافتراضات والأدلة المتاحة.',
      'نستكشف الحلول المحتملة عبر السيناريوهات والتجارب الفكرية، ونختبر الافتراضات والنتائج وتأثيرها على الناس.',
      'نحوّل الحلول المطورة بالأدلة إلى مشاريع ونطبقها ونقيّم فوائدها وتأثيرها في الحياة الواقعية.'
    ],
    read: 'استكشف مساحة العمل',
    research: 'تدعم هذه الدورة التحول المتمحور حول الإنسان في التعليم والصحة والبيئة والعمليات المؤسسية. ندرس الأسئلة الناتجة عن السيناريوهات بالبحث والأدلة الواقعية، ونعيد ما نتعلمه إلى النقاش والتحسين.',
    video: 'شاهد الفيديو التعريفي لـ NextLife',
    impactKicker: '02 / من الملاحظات إلى الأثر',
    impactTitle: 'نبدأ بالاستماع. ونتعلم من النتائج.',
    impactLead: 'يُصمم NextVoice للملاحظات الفردية وبيانات التجربة، وNextVote للمعلومات الجماعية والقرارات المخولة. تُقيّم كل ملاحظة وفق ثلاثة احتمالات:',
    steps: [
      { title: 'رد مبرر', text: 'فهم الحاجة وتوثيق التقييم والرد.' },
      { title: 'مهمة عند الحاجة', text: 'دراسة مهمة داخلية عبر NextTask عندما يلزم إجراء تشغيلي.' },
      { title: 'مشروع تحول معتمد', text: 'تخطيط مشروع عبر NextProject عندما يكون التغيير الهيكلي مبرراً ومعتمداً.' }
    ],
    resultTitle: 'ما الذي تغير فعلاً في حياة الناس؟',
    result: 'NextResult وحدة مشتركة مقترحة لتقييم الفوائد وضمانات الحقوق والأضرار المحتملة بالأدلة. يتطلب التقييم المدعوم بالذكاء الاصطناعي موافقة بشرية.',
    impactNote: 'هذا النموذج في مرحلة التصميم. لم تُنفذ خدمة أثر أو خوارزمية نتائج معتمدة بعد. تُسجل أيضاً أسباب عدم إنشاء مهمة أو مشروع.',
    catalogKicker: '03 / منظومة الوحدات',
    catalogTitle: 'نهج مشترك. ووحدات متكاملة.',
    catalogLead: 'اكتشف تعريفات 28 وحدة تطبيق، من الهوية والمشاركة إلى الوثائق والتحول المؤسسي.',
    documentation: 'وثائق الوحدات',
    status: 'في مرحلة التصميم والتوثيق',
    statusText: 'مجلدات هذه الوحدات في Framework هي هياكل توثيقية. لم تُنقل شيفرة التطبيقات وإعدادات المؤسسات إلى هذا المستودع بعد؛ ولا يعني هذا الكتالوج أن الخدمات جاهزة للاستخدام.',
    coreTitle: 'نواة مشتركة وتكامل قابل للتتبع.',
    coreText: 'يربط كتالوج التكامل NextID-Core وNextRole-Core وNextLog-Core بإصدارات مصدر محددة. لكل مكون حالة تطوير وترخيص خاصة؛ ولا تعني إضافته نشره للإنتاج.',
    coreRead: 'استكشف كتالوج Core',
    access: 'مستودع Framework خاص حالياً. تتطلب روابط الوثائق حساب GitHub مخولاً.',
    ctaTitle: 'نفكر معاً. ونطور معاً.',
    ctaText: 'استكشف الرؤية والبنية وسجلات المساهمات، أو ادخل إلى تطبيقات مؤسستك المتاحة عبر NextID.',
    frameworkLink: 'NextLife Framework',
    founder: 'الفكرة التأسيسية والتوجه التصميمي:',
    contributors: 'سجلات المساهمات والإسناد'
  }
};

// Untranslated German long-form content retains canonical English fallback.
export const LANDING_COPY: Record<AppLanguage, LandingCopy> = { ...BASE_LANDING_COPY, ku: { ...BASE_LANDING_COPY.en, vision: 'NextLife: Platformeke çavkaniya vekirî ye ji bo veguhertina mirov-navendî. Bi bilişîna mirov-navendî em çareseriyên ku bersiva pêdiviyên mirovan didin û jiyana wan baştir dikin pêş dixin.' }, es: { ...BASE_LANDING_COPY.en, vision: 'NextLife: Una plataforma de código abierto para la transformación centrada en las personas. Mediante la informática centrada en las personas, desarrollamos soluciones que responden a sus necesidades y mejoran sus vidas.' }, 'zh-CN': { ...BASE_LANDING_COPY.en, vision: 'NextLife: 一个为以人为中心的转型而开发的开源平台。我们通过以人为中心的计算，开发回应人们需求、改善人们生活的解决方案。' }, ja: { ...BASE_LANDING_COPY.en, vision: 'NextLife: 人間中心の変革のために開発されたオープンソースのプラットフォームです。人間中心のコンピューティングを通じて、人々のニーズに応え、暮らしをより良くする解決策を開発します。' }, de: {
  ...BASE_LANDING_COPY.en,
  vision: 'NextLife: Eine Open-Source-Plattform für menschenzentrierte Transformation. Mit menschenzentrierter Informatik entwickeln wir Lösungen, die auf die Bedürfnisse der Menschen eingehen und ihr Leben verbessern.',
  workspacesTitle: 'Von Ideen zur gemeinsamen Umsetzung.',
  workspacesLead: 'Wir diskutieren Unsicherheiten in unterschiedlichen Bereichen, entwerfen und prüfen mögliche Lösungen und setzen sie in evidenzbasierten Projekten um. Unser gemeinsames Ziel ist eine menschenzentrierte Transformation.',
  workspaces: [
    'Wir diskutieren Unsicherheiten, Bedürfnisse und Probleme und prüfen unterschiedliche Perspektiven, Annahmen und vorhandene Belege.',
    'Wir erkunden mögliche Lösungen in Szenarien und Gedankenexperimenten und prüfen Annahmen, Folgen und Auswirkungen auf Menschen.',
    'Wir entwickeln aus evidenzgestützten Lösungen Projekte, setzen sie um und bewerten ihren Nutzen und ihre Auswirkungen im Alltag.'
  ],
  research: 'Dieser Kreislauf unterstützt menschenzentrierte Transformation in Bildung, Gesundheit, Umwelt und institutionellen Prozessen. Fragen aus Szenarien prüfen wir durch Forschung und reale Belege; Erkenntnisse fließen in Diskussion und Verbesserung zurück.'
} };
