# NextAI

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Status:** Planned.

- [Existing NextAI design](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextAI).

## NA-01 — Provider contract and registry
**What / why:** Normalize task and result, capabilities, provider-specific configuration, approved data policies and costs; support Codex, other commercial providers and local models without vendor lock-in.
**Acceptance:** Mock and two authorized distinct adapters pass the same contract. Deny unsupported capabilities, unapproved access and restricted data transfer. Provider-specific secrets remain outside Git.

## NA-02 — Local and hybrid operation (deferred)
**What / why:** Enable local models where suitable and offline human work with no external AI dependency. Collaborate with [NextDeveloper](../NextDeveloper/README.md).
**Acceptance:** Simulate provider unavailability, bounded retries, safe fallback or blocked state, human pause/approval, recorded provenance. No provider account, paid service or model install authorized.

## Shared infrastructure and Analyst conversation
See [2026-12-01 architecture supplement](ANALYSIS.md) and [ND-P01](../NextDeveloper/FACTORY-FIRST-PLAN.md): NextAI owns reusable text/voice and local inference services; independently containerized modules consume versioned APIs. The Analyst owns written and spoken requirement discussions and versioned analysis in NextDeveloper.

## 2026-12-01 — NextVoice lifecycle dependency

[Response, transformation, closure/usefulness and AI analysis](../NextVoice/LIFECYCLE-AND-BENEFIT.md) supplements this module's proposed contracts and acceptance. New integration/automation is not implemented; see the dated analysis supplement.

## 2026-12-01 — authorized local implementation

[Delivered pilot, source revisions and executed evidence](../NextVoice/LIFECYCLE-IMPLEMENTATION.md). Draft-project linkage, owner closure/usefulness and NextResult transfer are active locally. NextAI remains assistance/human review with model connection explicitly deferred by the user. Earlier analysis remains historical planning; the execution record identifies remaining stages.

## Institution-local privacy update — 2026-12-05

[NextShield / NextAI / NextEthics](../NextShield/INSTITUTION-PRIVACY.md) · [Analysis](ANALYSIS.md)
