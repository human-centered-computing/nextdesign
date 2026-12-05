# NextOrg — kurum ve birim yol haritası

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

2026-12-01 · NORG-A01 · Kurum/birim API’si ve ortak NextLife yönetim ekranı yerelde test edildi. Bağımsız kabul ve üretim yayını bekliyor. NORG-A01’in önceki başlangıç durumu korunmuştur.

Kurumlar kararlı UUID ile tanımlanır; her birim kurumuna bağlıdır. Harran akademik, idari ve program verileri NextConfig içindedir: 1 kurum, 402 ağaç kaydı, 382 seçilebilir hedef. NextID/NextRole üzerinden görüntüleme, ekleme, güncelleme, pasife alma ve kalıcı silme ayrı izinlerdir. Kalıcı silme için kayıt pasif olmalı, alt kaydı bulunmamalı ve sürümü güncel olmalıdır. Kurum üyeliği otomatik yetki vermez.

Ortak ekran NextLife altında `/nextorg` adresindedir; servisler bağımsız Docker kurulumlarıdır. Sırada merkezi havuz varsayılanıyla isteğe bağlı NextVoice birim seçimi, yeniden başlatma/kurtarma, kurum ayrımı, erişilebilirlik ve bağımsız inceleme bulunuyor. Üyelik/kişi entegrasyonu ve insan faydası ölçümü tamamlanmadı.

[Canonical analysis and evidence](ANALYSIS.md) · [Shared routing / NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) · [Product PR #1](https://github.com/human-centered-computing/nextorg/pull/1) · [NextLife PR #4](https://github.com/human-centered-computing/nextlife/pull/4) · [NextConfig PR #6](https://github.com/human-centered-computing/nextconfig/pull/6)

AI-assisted translation; human language review pending. Local technical verification does not establish production readiness or measured human benefit.
