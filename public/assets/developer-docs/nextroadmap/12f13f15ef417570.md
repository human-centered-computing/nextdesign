# NextRoadmap

> حالة الترجمة: مسودة بمساعدة الذكاء الاصطناعي، بانتظار مراجعة لغوية بشرية.

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**وحدة التحليل وتخطيط خارطة الطريق في NextLife لمنظومة HCC بأكملها.**

## ما هو NextRoadmap؟
المرحلة الأولى للتحليل والبحث والتخطيط، تحدد ما ينبغي عمله ولماذا يفيد الإنسان وما الموجود والمفقود وما يمكن إعادة استخدامه أو تكييفه من المصدر المفتوح وما يلزم تطويره استقلالياً قبل تفويض التنفيذ. مساحة تخطيط مشتركة ومستقلة لجميع مشاريع HCC بما فيها خارج NextLife.

لكل مشروع مجلد مستقل لتحليله ومتطلباته وبدائله وتبعياته ومخاطره ومراحله وقراراته ومعايير المنفعة البشرية والقبول القابلة للقياس. README الرئيسية مدخل للتنقل وليست تحليلاً جامعاً بديلاً عن السجلات الفردية. تدرس Core وتراخيص المصدر الأصلي والتوطين وتصميم المنتج هنا.

**المرحلة الحالية: التحليل والتخطيط.** مساحة توثيق GitHub خاصة ووحدة NextLife مقترحة وليست تطبيقاً منفذاً. لا يمنح التحليل أو دمج الخطة تفويضاً للتطوير؛ يراجع إنسان مسؤول التحليل ويفوض التنفيذ صراحة.

يدير NextProject التنفيذ المعتمد وNextDeveloper تسليم البرمجيات وNextContribution التحقق من المساهمات وNextAudit الأدلة وNextResult المنفعة البشرية الفعلية. تبقى الشفرة والاختبارات والإصدارات والتشغيل في مستودع كل منتج؛ NextRoadmap لا يستبدلها وليس تبعية تشغيلية. الإنجليزية مرجعية للخطط والمتطلبات والمراحل والقرارات؛ انظر [معيار التوثيق](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md).

## معايير التحليل ومجلدات المشاريع
NextRoadmap المرجع الوحيد لتحليل المشاريع. مجلد ثابت واحد لكل مشروع/وحدة يعاد استخدامه للمراجعات. ينشأ مجلد أعلى عند تحديد مشروع مستقل جديد فعلاً؛ تحفظ الأسماء والمعرفات ويضاف رابط هنا ويستخدم [قالب التحليل](templates/ANALYSIS.md). يبقى التنفيذ في المستودع المستقل. ملفات الموضوعات والأدلة والقرارات داخل المجلد نفسه دون تكرار المشاريع.

يشمل التحليل الاحتياج البشري والمتأثرين، خط الأساس المرصود مع المصدر والإصدار والتاريخ، النطاق وما ليس هدفاً، المكونات القابلة لإعادة الاستخدام والبدائل، التكييف والتوطين، البنية والتبعيات، الأمن والخصوصية والحقوق والإتاحة والترخيص والتكلفة والصيانة، مؤشرات المنفعة والضرر القابلة للقياس، الأولويات والتسلسل واختبارات القبول، الأدلة الناقصة وعدم اليقين والمسؤول البشري والدور وحالة المراجعة. يميز بين محتوى المستودع المرصود والتقنية المقترحة والوظائف المختبرة والأثر البشري المثبت. توثق المراجع والإصدارات والفجوات والتاريخ والمساعدة الآلية وتطلب مراجعة مستقلة وتفويض تنفيذ منفصل. لا أسرار أو أدلة خاصة أو بيانات شخصية أو ثغرات غير معلنة.

## تكامل محلل NextDeveloper
يستخدم [دور المحلل](https://github.com/human-centered-computing/nextdeveloper/blob/main/agents/README.md) البشري أو الآلي أو الهجين NextRoadmap مرجعاً للمدخلات والمخرجات. يقرأ المعايير والمجلد والقرارات والمصادر المصرح بها أولاً. يحدث المجلد نفسه بفرع وطلب دمج محددي النطاق مع حفظ القرارات والأدلة السابقة. مجلد جديد لموضوع معتمد جديد فقط. لا تعديل لشفرة المنتجات أو منح صلاحيات أو اعتماد ذاتي أو دمج دون المراجعة اللازمة أو تفويض تطوير. [عقد عمل المحلل](NextDeveloper/ANALYST-INTEGRATION.md).

## خطط المشاريع
| المشروع | الخطة |
|---|---|
| NextDeveloper | [تنفيذ مصنع البرمجيات والأعمال المتبقية](NextDeveloper/README.md) · [ربط الأدوار بمساحات العمل](NextDeveloper/ROLE-WORKSPACES.md) |
| NextCode | [إدارة المصدر والإصدارات](NextCode/README.md) |
| NextAI | [تكامل الذكاء الاصطناعي المحايد للمزود](NextAI/README.md) |
| NextProject | [تنفيذ المشروع ودورة حياته](NextProject/README.md) |
| NextContribution | [التحقق من المساهمات وسلسلة الكتل](NextContribution/README.md) |
| NextAudit | [التحقق المستقل](NextAudit/README.md) |
| NextResult | [تقييم المنفعة البشرية](NextResult/README.md) |
| NextSupport | [التقييم المشترك المتمحور حول الإنسان للبرمجيات القائمة؛ NSUP-A01](NextSupport/ANALYSIS.md) |
| Human-Centered Review Council | [الحوكمة المستقلة والإشراف على المنفعة (مخطط)](Human-Centered-Review-Council/README.md) |
| NextCouncil | [سير المراجعة والقرار الرقمي (مقترح)](NextCouncil/README.md) |

## سير التخطيط
1. سجل المشكلة والمنفعة المقصودة والمسؤول والتبعيات والنطاق وما ليس هدفاً في المجلد باستخدام [قالب الخطة](templates/PLAN.md).
2. راجع البدائل والمخاطر ومعايير القبول القابلة للقياس؛ استخدم معرف خطة ثابتاً وسجل القرارات والإصدارات.
3. يفوض المسؤول البشري التنفيذ منفصلاً؛ لا يفوض دمج الخطة تلقائياً تعديل الشفرة أو النشر أو الإنفاق أو تغيير الرؤية أو الإصدار.
4. اربط المسائل وطلبات الدمج والإصدارات المختبرة من مستودع المنتج وسجل النتائج والحدود؛ ليس التوثيق إنجازاً تنفيذياً.
5. أعد تقييم الأثر بالأدلة واحفظ التاريخ دون استبدال صامت للنطاق المعتمد.

الحالات: **Proposed**, **Planned**, **Authorized**, **In progress**, **Blocked**, **Verified**, **Deferred**. Verified فقط للتسليم المحدد المختبر أو المراجع؛ دمج وثيقة البنية ليس خدمة عاملة. سجل العوائق والخطوات التالية. لا بيانات حساسة؛ الوصول إلى الخطط الخاصة مقيد.

التزم بـ [سياسات HCC](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md) و[حوكمة الذكاء الاصطناعي](https://github.com/human-centered-computing/.github/blob/main/AI-GOVERNANCE.md) و[معايير المساهمة](https://github.com/human-centered-computing/.github/blob/main/CONTRIBUTION-STANDARDS.md) والتراخيص الخاصة بالمشاريع. المستودع خاص والنشر والترخيص يحتاجان مراجعة؛ AGPL-3.0 للمواد الذاتية مع مراعاة شروط الأطراف الثالثة والوثائق.

## خطط الأساس والجاهزية
متطلبات مقترحة إضافية لمصنع البرمجيات والإشراف، لا تفويض تنفيذ.

| المشروع | الخطة |
|---|---|
| NextLife-Framework | [خطة الأساس](NextLife-Framework/README.md) |
| NextID | [خطة الأساس](NextID/README.md) |
| NextRole | [خطة الأساس](NextRole/README.md) |
| NextApproval | [خطة الأساس](NextApproval/README.md) |
| NextTask | [خطة الأساس](NextTask/README.md) |
| NextFlow | [خطة الأساس](NextFlow/README.md) |
| NextIntegration | [خطة الأساس](NextIntegration/README.md) |
| NextStorage | [خطة الأساس](NextStorage/README.md) |
| NextLog | [خطة الأساس](NextLog/README.md) |
| NextMonitor | [خطة الأساس](NextMonitor/README.md) |
| NextVoice | [خطة الأساس](NextVoice/README.md) |
| NextVote | [خطة الأساس](NextVote/README.md) |

[جاهزية التسليم في NextDeveloper](NextDeveloper/DELIVERY-READINESS.md): الأمن وتجربة المطور والأدلة والاستمرارية والإصدار.

## سجل التحليل لكل مشروع (2026-11-27)
يحفظ التحليل مستقلاً في مجلد المشروع حسب القالب وقواعد HCC. السجل للتنقل، والنتائج والمرشحات مقترحات لا تفويض. يبقى NextRoadmap خاصاً. انظر [فصل Core والمنتج](NextLife-Framework/CORE-PRODUCT-ANALYSIS.md) استناداً إلى نموذج NextID المرصود.

### المؤسسة والمشاريع المستقلة

- [Human-Centered-Computing](Human-Centered-Computing/ANALYSIS.md)
- [NextRoadmap](NextRoadmap/ANALYSIS.md)
- [NextSecurity](NextSecurity/ANALYSIS.md) — [مساحة عمل خاصة مستقلة](https://github.com/human-centered-computing/nextsecurity)
- [NextHumanCenteredTransformationArchitect](NextHumanCenteredTransformationArchitect/ANALYSIS.md) — [مساحة عمل خاصة مستقلة](https://github.com/human-centered-computing/nexthumancenteredtransformationarchitect)
- [NextArchitecture](NextArchitecture/ANALYSIS.md) — [مساحة عمل خاصة مستقلة](https://github.com/human-centered-computing/nextarchitecture)
- [NextDesign](NextDesign/ANALYSIS.md) — [مساحة عمل خاصة مستقلة](https://github.com/human-centered-computing/nextdesign)
- [NextOpenSource](NextOpenSource/ANALYSIS.md) — [مساحة عمل خاصة مستقلة](https://github.com/human-centered-computing/nextopensource)
- [NextDevOps](NextDevOps/ANALYSIS.md) — [مساحة عمل خاصة مستقلة](https://github.com/human-centered-computing/nextdevops)
- [Human-Centered-Review-Council](Human-Centered-Review-Council/ANALYSIS.md)
- [NextCouncil](NextCouncil/ANALYSIS.md)
- [Tapetum-Framework](Tapetum-Framework/ANALYSIS.md)
- [Tapetum-Sentinel](Tapetum-Sentinel/ANALYSIS.md)
- [Human-Centered-Universe](Human-Centered-Universe/ANALYSIS.md)
- [PII-Shield](PII-Shield/ANALYSIS.md)
- [NextLife-Framework](NextLife-Framework/ANALYSIS.md)

### مساحات عمل NextLife (34)

- [NextConfig](NextConfig/ANALYSIS.md) — [مساحة خاصة مستقلة لإعدادات المؤسسات](https://github.com/human-centered-computing/nextconfig)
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
- [NextPerson](NextPerson/ANALYSIS.md) — مركز مستقل يجمع جميع معلومات الشخص من المصادر المصرح بها؛ الوصول الذاتي والمنشأ والتصحيح. · [next-person](https://github.com/human-centered-computing/next-person)
- [NextReport](NextReport/ANALYSIS.md) — NextView, NextData, NextResult, NextAudit
- [NextSearch](NextSearch/ANALYSIS.md) — NextDocs, NextStorage, NextData, NextRole
- [NextView](NextView/ANALYSIS.md) — NextRole, NextData, NextReport, NextResult


جميع الخيارات تحتاج تحققاً من الإصدار والترخيص وتقييماً مستقلاً. تظل خرائط المشاريع الأصلية مرجع المراحل المعتمدة؛ التحليل يكملها دون استبدال صامت للقرارات.

## 2026-12-01

تم تحديث حالة NextOrg وNextVoice وعناوين الوحدات المشتركة. تبقى القرارات السابقة محفوظة والمراجعة المستقلة والنشر الإنتاجي قيد الانتظار.

[NextOrg](NextOrg/README.ar.md) · [NextVoice](NextVoice/README.ar.md) · [NLF-A03: canonical routing and tested local status](NextLife-Framework/MODULE-ROUTING.md)

AI-assisted translation; human language review pending.

## 2026-12-01 — analysis and code evidence

[Stage-by-stage canonical working rule](README.md#stage-by-stage-analysis-and-implementation-evidence-rule-2026-12-01): consult the existing analysis at each stage, record changed decisions and exact source/test evidence, distinguish implementation from independent acceptance/release, and improve analysis/code from the results. [NextRole evidence](NextRole/DELIVERY-EVIDENCE.md). No credentials or identifiable user-role records are included.
