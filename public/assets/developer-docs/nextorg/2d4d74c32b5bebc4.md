# NextOrg — institution and unit roadmap

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

2026-12-01 · NORG-A01 · Verified local institution/unit API and common NextLife management workspace; independent acceptance and production release remain pending. The earlier NORG-A01 baseline is preserved.

Institutions have stable UUIDs and units reference their institution. Harran academic, administrative and program metadata belongs to NextConfig (one institution, 402 hierarchy entries, 382 selectable targets). Separate NextID/NextRole permissions control viewing, creation, updates, deactivation and real deletion. Inactive records with no dependent units may be permanently deleted only with the dedicated permission and current revision. No automatic permission grant follows from organizational membership.

The local workspace is `/nextorg` on the NextLife portal; backends remain independent Docker services. Next work is the optional NextVoice selector with an institutional central-pool default, followed by restart/restore, isolation, accessibility and independent-review evidence. Membership/person integration and human-benefit measurement are not complete.

[Canonical analysis and evidence](ANALYSIS.md) · [Shared routing / NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) · [Product PR #1](https://github.com/human-centered-computing/nextorg/pull/1) · [NextLife PR #4](https://github.com/human-centered-computing/nextlife/pull/4) · [NextConfig PR #6](https://github.com/human-centered-computing/nextconfig/pull/6)

AI-assisted translation; human language review pending. Local technical verification does not establish production readiness or measured human benefit.
