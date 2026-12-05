# NextOrg — خطة المؤسسات والوحدات

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

2026-12-01 · NORG-A01 · اختُبرت واجهة المؤسسات وإدارة NextLife محلياً. المراجعة المستقلة والنشر الإنتاجي لم يكتملا بعد.

لكل مؤسسة UUID ثابت ولكل وحدة مؤسسة أم. بيانات حران في NextConfig: مؤسسة واحدة، 402 سجلات و 382 هدفاً قابلاً للاختيار. تتطلب عمليات العرض والإضافة والتحديث والتعطيل والحذف صلاحيات منفصلة عبر NextID/NextRole. لا تمنح العضوية صلاحية تلقائية.

الواجهة المشتركة في `/nextorg` وتبقى الخدمات Docker مستقلة. يلي ذلك اختيار وحدة NextVoice والحوض المركزي الافتراضي، ثم اختبارات الاستعادة والعزل والمراجعة المستقلة.

[Canonical analysis and evidence](ANALYSIS.md) · [Shared routing / NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) · [Product PR #1](https://github.com/human-centered-computing/nextorg/pull/1) · [NextLife PR #4](https://github.com/human-centered-computing/nextlife/pull/4) · [NextConfig PR #6](https://github.com/human-centered-computing/nextconfig/pull/6)

AI-assisted translation; human language review pending. Local technical verification does not establish production readiness or measured human benefit.
