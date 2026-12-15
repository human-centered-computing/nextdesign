interface StoryCopy {
  developer: string;
  developerLead: string;
  steps: string[];
  foundation: string;
  principles: [string, string][];
  catalog: string;
}

export const STORY_COPY: Record<'tr'|'en'|'de'|'ar'|'ku'|'es'|'zh-CN'|'ja', StoryCopy> = {
  tr: {
    developer: 'Birlikte dönüştürelim.',
    developerLead: 'Bir fikirden gerçek bir çözüme geçelim. Next Developer’da insanlar ve yapay zekâ ihtiyaçları inceler, çözümü tasarlar ve sınar. Ne yapılacağına insanlar karar verir.',
    steps: ['İhtiyacı ve kimin etkilendiğini anla', 'Bir çözüm geliştir ve dene', 'İnsanların yaşamında ne değiştiğini ölç'],
    foundation: 'Kurumsal yaşamın temelleri.',
    principles: [['Yetkinlik', 'İşi, onu yapabilecek insanlarla buluştururuz.'], ['İnsan merkezi', 'Kararı, insanların ihtiyacı ve hakları yönlendirir.'], ['Yetki', 'Kim neyi görebilir ve kim karar verebilir, açıkça belirlenir.'], ['İzlenebilirlik', 'Kararın gerekçesi ve sonucu sonradan görülebilir.'], ['Bütünleşik servisler', 'Modüller birbiriyle çalışır; insanlar aynı işi baştan yapmak zorunda kalmaz.']],
    catalog: 'Hangi modül ne işe yarar? Arayın, kategorileri keşfedin ve doğrudan modüle gidin. Kullanılabilirlik kuruluma ve erişim yetkisine bağlıdır.',
  },
  en: {
    developer: 'Let’s make change together.',
    developerLead: 'Turn an idea into a real solution. In Next Developer, people and AI examine the need, design a solution and test it. People decide what goes ahead.',
    steps: ['Understand the need and who is affected', 'Build and test a solution', 'Measure what changed in people’s lives'],
    foundation: 'The foundations of institutional life.',
    principles: [['Capability', 'Match the work with people who can do it.'], ['Human center', 'People’s needs and rights guide decisions.'], ['Authority', 'Make clear who can see what and who can decide.'], ['Traceability', 'Keep decisions, reasons and outcomes reviewable.'], ['Connected services', 'Modules work together so people don’t repeat the same work.']],
    catalog: 'What does each module do? Search, explore by category and open the module directly. Availability depends on installation and access rights.',
  },
  de: {
    developer: 'Gemeinsam Veränderung gestalten.',
    developerLead: 'Aus einer Idee wird eine Lösung. In Next Developer untersuchen Menschen und KI den Bedarf, entwickeln eine Lösung und erproben sie. Menschen entscheiden, was umgesetzt wird.',
    steps: ['Bedarf und betroffene Menschen verstehen', 'Eine Lösung entwickeln und erproben', 'Messen, was sich im Alltag verändert hat'],
    foundation: 'Grundlagen der Zusammenarbeit in Institutionen.',
    principles: [['Kompetenz', 'Aufgaben kommen zu den Menschen, die sie bewältigen können.'], ['Mensch im Mittelpunkt', 'Bedürfnisse und Rechte leiten Entscheidungen.'], ['Befugnisse', 'Es ist klar, wer was sehen und entscheiden darf.'], ['Nachvollziehbarkeit', 'Entscheidungen, Gründe und Ergebnisse bleiben prüfbar.'], ['Verbundene Dienste', 'Module arbeiten zusammen. Niemand muss dieselbe Arbeit wiederholen.']],
    catalog: 'Was leistet jedes Modul? Suche, filtere und öffne das Modul direkt. Die Verfügbarkeit hängt von Installation und Zugriffsrechten ab.',
  },
  ar: {
    developer: 'لنصنع التغيير معًا.',
    developerLead: 'لنحوّل الفكرة إلى حل حقيقي. في Next Developer يدرس البشر والذكاء الاصطناعي الحاجة ويصمّمون الحل ويختبرونه. والبشر يقرّرون ما يُنفَّذ.',
    steps: ['افهم الحاجة ومن يتأثر بها', 'طوّر حلًا واختبره', 'قس ما تغيّر في حياة الناس'],
    foundation: 'أسس العمل المؤسسي.',
    principles: [['الكفاءة', 'نسند العمل إلى من يستطيع القيام به.'], ['الإنسان في المركز', 'احتياجات الناس وحقوقهم توجّه القرارات.'], ['الصلاحيات', 'نوضح من يطّلع ومن يقرّر.'], ['إمكانية التتبّع', 'تبقى أسباب القرارات ونتائجها قابلة للمراجعة.'], ['خدمات مترابطة', 'تعمل الوحدات معًا لتجنّب تكرار العمل.']],
    catalog: 'ما وظيفة كل وحدة؟ ابحث واستكشف الفئات وافتح الوحدة مباشرة. يعتمد توفرها على التثبيت وصلاحيات الوصول.',
  },
  ku: {
    developer: 'Werin bi hev re biguherînin.',
    developerLead: 'Fikrê bikin çareseriyeke rastîn. Li Next Developer, mirov û hişa çêkirî pêdiviyê lêkolîn dikin, çareseriyê çêdikin û diceribînin. Mirov biryar didin.',
    steps: ['Pêdivî û mirovên bandorlêbûyî nas bike', 'Çareseriyekê çêke û biceribîne', 'Bipîve di jiyana mirovan de çi guherî'],
    foundation: 'Bingehên jiyana sazî.',
    principles: [['Jêhatîbûn', 'Kar bi kesên ku dikarin bikin re dighînin.'], ['Mirov di navendê de', 'Pêdivî û mafên mirovan biryaran rêberî dikin.'], ['Desthilat', 'Diyar e kî dikare bibîne û biryar bide.'], ['Şopandin', 'Sedem û encamên biryaran dikarin bên vekolîn.'], ['Xizmetên girêdayî', 'Modul bi hev re dixebitin, kar dubare nabe.']],
    catalog: 'Her modul çi dike? Bigere, kategoriyan vekole û modulê veke. Berdestbûn bi sazkirin û destûran ve girêdayî ye.',
  },
  es: {
    developer: 'Transformemos juntos.',
    developerLead: 'Convierte una idea en una solución real. En Next Developer, personas e IA estudian la necesidad, diseñan una solución y la ponen a prueba. Las personas deciden qué se lleva a cabo.',
    steps: ['Entiende la necesidad y a quién afecta', 'Desarrolla una solución y pruébala', 'Mide qué cambió en la vida de las personas'],
    foundation: 'Los fundamentos de la vida institucional.',
    principles: [['Capacidad', 'Conectamos cada tarea con quienes pueden realizarla.'], ['Personas en el centro', 'Sus necesidades y derechos guían las decisiones.'], ['Autoridad', 'Queda claro quién puede ver y quién puede decidir.'], ['Trazabilidad', 'Se pueden revisar las decisiones, sus motivos y sus resultados.'], ['Servicios conectados', 'Los módulos colaboran para no repetir el trabajo.']],
    catalog: '¿Para qué sirve cada módulo? Busca, explora por categorías y ábrelo directamente. La disponibilidad depende de la instalación y de los permisos.',
  },
  'zh-CN': {
    developer: '一起推动变革。',
    developerLead: '让想法变成真实的解决方案。在 Next Developer 中，人与 AI 一起了解需求、设计并检验方案。由人决定是否实施。',
    steps: ['了解需求与受影响的人', '开发并验证解决方案', '衡量人们生活中的变化'],
    foundation: '机构协作的基础。',
    principles: [['能力', '让有能力的人承担合适的工作。'], ['以人为中心', '人的需求与权利引导决策。'], ['权限', '明确谁可以查看、谁可以决定。'], ['可追溯性', '决策、理由及结果可供查验。'], ['互联服务', '模块协同，避免重复劳动。']],
    catalog: '各模块有什么用途？搜索、按类别浏览并直接打开模块。可用性取决于安装情况和访问权限。',
  },
  ja: {
    developer: '一緒に変革を形にしよう。',
    developerLead: 'アイデアを実際の解決策に。Next Developer では、人とAIが課題を調べ、解決策を設計して試します。実行するかを決めるのは人です。',
    steps: ['課題と影響を受ける人を理解する', '解決策をつくり、試す', '人の暮らしに起きた変化を測る'],
    foundation: '組織を支える土台。',
    principles: [['能力', '仕事と、それを担える人をつなぎます。'], ['人が中心', '人のニーズと権利を軸に判断します。'], ['権限', '誰が何を見て、何を決められるかを明確にします。'], ['追跡可能性', '判断の理由と結果を後から確認できます。'], ['連携するサービス', 'モジュールが連携し、同じ作業の繰り返しを減らします。']],
    catalog: '各モジュールにはどんな役割があるのでしょうか。検索や分類から直接開けます。利用可否は導入状況と権限によります。',
  },
};
