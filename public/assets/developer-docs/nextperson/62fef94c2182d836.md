# NextPerson — current state and future analysis

- Plan ID: NPER-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, initially 2026-11-27; scope clarified 2026-12-01 (see current decision below).
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextPerson) · [Personal Core](https://github.com/muratdelen/NextPerson-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextPerson) · [postgres/postgres](https://github.com/postgres/postgres)

## Current scope (2026-12-01)

**NextPerson is the independent NextLife module where all information relating to a person is brought together.** It is the unified, person-centered access and information hub across authorized institutions, services and modules, not merely a basic profile or directory.

The founder reaffirmed the independent NextPerson boundary: “Nextperson insan ile ilgili tüm bilgilerin toplandığı yerdir.” This supersedes the 2026-11-29 consolidation proposal preserved below. See [independent product repository](https://github.com/human-centered-computing/next-person), [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextPerson), and [NLF-A02](../NextLife-Framework/MODULE-RESPONSIBILITIES.md).

## Information scope (design)

- All person-related information discoverable through authorized sources: basic profile and relationships, institutional memberships, education, employment, tasks, projects, contributions, documents, feedback and service history, and other relevant domain records. The list is extensible; no category is collected or disclosed by default.
- The person can access their own available information through one place after NextID authentication and appropriate authorization; delegated or institutional access is limited to the approved purpose and fields.
- NextPerson assembles a unified view, resolving distributed records against verified person references. Where scheduled collection or storage is needed, use approved source interfaces (including NextIntegration/NextCollect as appropriate); preserve source ownership, provenance, freshness and correction paths. Store only justified information; credentials stay with NextID, and domain records remain authoritative in their source systems.
- Support both shared multi-institution NextID and institution-owned NextID deployments; use verified issuer/tenant-scoped identifiers and mappings, not a presumed global identifier or name/email matching. Prevent cross-institution disclosure.

### Boundaries and dependencies

- NextID authenticates the requester and owns accounts, credentials, sessions, stable identity references and approved technical group mappings. NextRole defines authorization; NextPerson enforces it on each person, institution, field and operation. NextOrg owns organizational structure and memberships.
- NextPerson is the logical collection, integration and person-information access hub. NextIntegration and, where needed, NextCollect connect authorized services; source systems retain authoritative domain records. NextLog/NextAudit support minimal, auditable access evidence without duplicating sensitive content. NextHuman is separate human-centered AI, not the person-information hub.
- A data subject need not have an active NextID login; link verified source identifiers explicitly and do not silently merge ambiguous records. Identify and authorize the requester independently.

### Proposed measurable acceptance criteria

- Using synthetic records across at least two distinct sources, demonstrate a single accurately linked person view with field-level source, timestamp, verification status and clear handling of unavailable/conflicting data.
- Test self-access, scoped delegated and institutional access, revocation, denied fields, two identity deployment topologies and tenant isolation; zero unauthorized fields disclosed in the defined negative tests. Demonstrate correction requests directed to the authoritative source and auditable access without logging sensitive payloads.
- Measure baseline versus pilot task completion time, sources visited and successful information retrieval for the same authorized access tasks; record accessibility and user feedback, harms, uncertainty and independent review. These are proposed tests, not measured human benefits.
- No implementation, deployment, bulk collection, data migration or privacy-law determination is authorized by this clarification alone.

## Original analysis (2026-11-27)

## What and why
Privacy-aware person information and lifecycle. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core placeholder with no selected license. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Native Spring/PostgreSQL with NextID references; no duplicate credential store.
- **HCC-specific work:** Minimal profile, self-correction, consent/legal basis, relationship/privacy separation and data retention.
- **Dependencies:** NextID, NextOrg, NextRole. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Authorized access only and correction/export/deletion as applicable; measure profile maintenance burden. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 clarification — superseded consolidation proposal (historical analysis)

> Superseded by the founder's subsequent independent NextPerson decision (2026-11-30, reaffirmed 2026-12-01). The original wording below is preserved for historical traceability.

The founder clarified that basic person profiles belong within [NextID](../NextID/ANALYSIS.md), not a separate active NextPerson module. This prior proposal is retained as historical evidence and a requirements source; no standalone implementation is proposed by the current analysis. NextOrg owns institutional positions/relationships; NextRole owns scoped permissions; sensitive domain-specific records remain with their authorized domains. Preserve privacy, correction and retention requirements in the responsible owners' plans. [NextHuman](../NextHuman/ANALYSIS.md) is an independent human-centered AI structure, not a person directory. No repository deletion, migration or implementation is authorized. Pending roadmap review.

**Türkçe:** Temel kişi profili NextID içindedir; bağımsız etkin NextPerson modülü önerilmez. Bu analiz geçmiş gereksinim ve kanıt olarak korunur. Kurumsal konum/ilişkiler NextOrg, yetkiler NextRole kapsamındadır. Hassas alana özgü kayıtlar yetkili sahiplerinde kalır. NextHuman kişi dizini değil, bağımsız insan merkezli yapay zekâ yapısıdır. Depo silme, taşıma veya uygulama yetkisi yoktur. Yol haritası incelemesi beklenmektedir.
