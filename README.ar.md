[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **مستودع تطوير الواجهة المركزي:** صفحات التطبيقات في `platform/src` والواجهة المشتركة في `src` والأنماط في `packages` والواجهات المستقلة في `native`. [إعداد النشر](docs/FRONTEND-RELEASE.md).

<div dir="rtl">

# NextDesign — نظام السمات وقالب Angular المشترك لمنظومة NextLife

[سير العمل والخوارزمية (بالإنجليزية)](docs/WORKFLOW.md)

> **الحالة:** نموذج Angular محلي وحزمة سمات مشتركة (`@hcc/nextdesign-theme`). لم يُدمج بعد في مستودعات `human-centered-computing/nextdesign` أو `human-centered-computing/nextlife`. الوحدات المخططة المأخوذة من `NextConfig` هي هياكل توثيق وليست خدمات خلفية نشطة.

## الهدف

يوفر NextDesign أساسًا بصريًا موحدًا وقالب تطبيق Angular قابلًا لإعادة الاستخدام بحيث تعتمد جميع وحدات **NextLife** المستقلة على نفس متغيرات التصميم وإمكانية الوصول ودعم تخطيط اليمين إلى اليسار (RTL) للغة العربية.

## التشغيل المحلي

```bash
npm install
npm start
```

## التشغيل عبر Docker

```bash
docker compose up -d --build
```

## الترخيص

مرخص بموجب **GNU Affero General Public License v3.0 (AGPL-3.0)**. راجع ملف [LICENSE](LICENSE).

</div>

## تكامل NextLife — نموذج محلي

تتوفر الوحدة في واجهة NextLife المشتركة بأربع لغات عبر `/nextshield`. تتطلب طلبات المتصفح رمز NextID موقّعًا بخوارزمية RS256 للجمهور `nextshield-api` مع `institution_id` المحدد وصلاحية `nextshield.view`. اضبط `NEXTSHIELD_ISSUER` و`NEXTSHIELD_JWKS_URL` و`NEXTSHIELD_INSTITUTION_ID`. يبقى سر الخدمة لاستدعاءات NextAI الموثوقة فقط ولا يُرسل للمتصفح. ترتبط الجلسة بصاحبها المعتمد؛ لا يمكن لمستخدم آخر أو خدمة أخرى استعادة بياناتها حتى مع مفاتيح الجلسة. [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield). الكشف النصي غير مكتمل ولا يعني ذلك الموافقة على الإنتاج.

استُلهم من مراجعة PII-Shield استيراد TXT/CSV/TSV/MD والإخفاء اليدوي للنص المحدد وقاموس خاص بصاحب الجلسة ومسار من ثلاث خطوات. التنفيذ مستقل دون نسخ الكود أو الأصول. [المرجع](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709). PDF وDOCX وUDF وOCR وNER مخططة. لا يُرسل القاموس للنموذج الخارجي ولا تحفظه هذه الواجهة بشكل دائم.

## بوابة وثائق API وسياسة الخصوصية

تتوفر عقود API والأدلة ذات الإصدارات عبر `/nextdeveloper/<module-id>` مثل `/nextdeveloper/nextai`، وتعرض `/nextdeveloper/docs` وحدات المؤسسة. يربط NextRoadmap كل وحدة بوثائقها. تُعرض مراجعة المصدر واللغة الأصلية والتنزيل المحلي وغياب عقد API بوضوح. لا تُنفذ الأمثلة ولا تُمنح صلاحيات API. إخفاء NextAI الخارجي إلزامي، والإخفاء الداخلي إعداد إداري. تسري قيود الإيقاف والوصول الخارجي والحجم أيضًا على المساعدة القديمة. [دليل API بالإنجليزية](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.md).
