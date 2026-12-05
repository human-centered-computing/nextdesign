# NextIntegration — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NINT-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P1 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextIntegration) · [Personal Core](https://github.com/muratdelen/NextIntegration-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextIntegration) · [Existing roadmap](README.md) · [apache/camel](https://github.com/apache/camel)

## What and why
Interoperability and external connectors. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core placeholder; no selected license. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Apache Camel (Apache-2.0) with Java/Spring; compare native OpenAPI/event adapters for simple cases.
- **HCC-specific work:** Provider-neutral contracts, idempotency, scoped credentials, mapping, error recovery and provenance.
- **Dependencies:** NextID, NextRole, NextLog. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Contract tests and duplicate/replay failure cases; measure integration effort and synchronization errors. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 analysis supplement — secure interoperability without unnecessary replacement

**Scope:** Founder authorized the NextIntegration analysis after NextFlow (#25). Preserve NINT-A01/NINT-01 and prior candidate choices. Connect existing institutional and external systems to NextLife where justified; do not require replacement of a functioning system, duplicate its authoritative records or bypass its authority. Documentation only, not permission for a real connection, data transfer, migration, code or deployment.

**Evidence:** [Framework NextIntegration](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextIntegration/README.md) (blob `e7e08bcc820963a663f740e32ec2ce8d411dde4c`), [NINT-01](README.md) (blob `801fc3521bbb53e8e38f594de112b3fd426525b0`), [NextConfig](../NextConfig/ANALYSIS.md) (blob `3c9f469f6784c821db3c23b12da02eaac530665e`), [NextFlow](../NextFlow/ANALYSIS.md) (blob `e8d50edbfdc01d22701b245ee892e10233994a33`), [personal app README](https://github.com/muratdelen/NextLife/blob/main/apps/NextIntegration/README.md) (blob `e4782e2e38d46a814ee3a2ab6508a090260dcb6f`). [Personal NextIntegration-Core](https://github.com/muratdelen/NextIntegration-Core) exists (main, repository metadata size 1); prior analysis identifies a placeholder. No source/license/runtime verification, independent HCC product repository access or established connector functionality.

### Human need and design

Reduce time wasted entering the same information, waiting for manual handoffs and correcting inconsistencies; preserve access and institutional continuity. NextIntegration owns **connector contracts, data mappings, transport, synchronization and reconciliation**, not the business workflow, identity or authoritative record. Institutional owners decide whether data can be exchanged and which system is authoritative for each field/operation.

- Examples (hypothetical, not activated): authorized student/personnel data from an existing university system to a permitted service without re-entry; read an approved document status from a document system rather than copying the document; synchronize authorized GitHub issues/project status with NextDeveloper/NextProject through a portable contract. Start with least-risk read-only/synthetic data, then explicitly approve write scope where justified. No actual Harran credentials, endpoints, dataset, or connection authorized.
- NextID authenticates services/people; NextRole enforces scoped authorization; NextConfig holds non-secret institution/environment-specific connector definitions and secret references, not secret values. Keep institutions isolated.
- NextFlow orchestrates business steps and waits on outcomes; NextApproval supplies transaction-specific permission where required; NextIntegration executes only authorized transport/mapping operations. NextTask/NextProject and the external service remain owners of their records. NextAI handles model-provider access; no competing integration logic for model selection.
- NextLog/NextMonitor/NextAudit/NextSecurity support redacted audit, health, provenance, incident response and tests; NextResult evaluates actual human benefit. Neither message delivery nor sync counts establish benefit.

### Connector lifecycle and data agreement

1. **Discover:** Authorized owner inventories systems, documented APIs/events, data fields, schema/version, data ownership, intended recipients/purpose, lawful basis/permissions, constraints, service limits, dependencies, outage impact, security and accessibility. Compare direct authorized use, read-only reference and synchronization; avoid bulk replication.
2. **Define contract:** Stable logical IDs; source-of-truth per field/action; read/write direction; request/event schema, units, locale/timezone, external/logical ID mapping, versions, semantic validation, deletion/retention and correction. Define conflict handling, ordering, freshness/watermarks, rate limits, acknowledgment, retry, timeout, incident and rollback/reconciliation. Never silently overwrite a conflicting source or transform a missing value into a fact.
3. **Authorize and secure:** Explicit institution/provider/operation/field scope; approved credentials kept in an appropriate secret store, rotation/revocation, encrypted transport and authenticated origin, least privilege, destination allowlists and egress controls. Validate schemas, reject malformed/unauthorized/replayed events; minimize data and redact logs. Separate environments and tenant IDs; never derive authority from a connector or a message alone.
4. **Test and activate:** Synthetic mock/provider adapters, version/contract tests and fault/security tests; explicit human approval of exact version, source, direction, fields and write permissions before runtime activation. Stage rollout and document rollback; no production data or real endpoint testing from this analysis.
5. **Operate and reconcile:** Asynchronous events and/or synchronous calls as needed, correlation/idempotency keys, bounded retries with backoff, durable queue/outbox or equivalent, deduplication and version/order checks. Preserve actual event and receipt timestamps; monitor stale data; fail closed for unsupported versions, authority failure, unsafe write or unknown side-effect state. Quarantine failed/ambiguous records; consult source and resolve with accountable human where needed before repeating irreversible operations. Do not claim exactly-once transport or magical rollback.
6. **Change/retire:** Version compatibility and migration/export/restore plans; approved mapping revisions, staged changes, disable/revoke connector, reconcile outstanding operations, preserve audit evidence and enforce retention. Maintain provider independence where feasible; never silently replace authorized records.

### Technology candidates and minimum record

Compare Apache Camel with Java/Spring (prior candidate), direct typed OpenAPI/REST and event adapters for simpler cases, and no-build options. Assess exact versions/licenses, connector compatibility, observability, security, state/retry semantics, resource cost, maintainability, portability and operational ownership. Do not choose technology before contract and synthetic comparison. Keep business-process orchestration in NextFlow; do not embed institution-specific application rules in generic transports.

Registry: connector ID/version, institution/environment, responsible owner, source/destination and approved operations; schema/mapping versions, purpose/permissions, source authority, data classification and retention, credential *reference*, limits, delivery/reconciliation rules, status and approval references. Event: stable ID and correlation, actual source revision/timestamp, permitted origin/destination, schema, result, receipt and attempt time, redacted error, conflict resolution and audit link. Protect payloads; no private evidence in public logs or Git. English default with Turkish, German and Arabic selectable.

### Proposed acceptance and human benefit (not executed)

- Mock external and local adapters exchange the same versioned contract; correct mappings and authoritative ownership; validate read/write scope and schema; no unsupported version, cross-institution access, unauthorized fields or credential leakage.
- Duplicate/reordered/replayed messages, crashes, timeouts, offline recovery, conflicting bidirectional revisions, expired credentials, partial side effects and rate limits: no duplicate tasks/work/attribution, silent data loss, fabricated success or overwrite. Safe reconciliation, controlled pause/revoke, export/restore and audit verified with synthetic fixtures.
- Compare a baseline manual handoff with authorized pilot: repeated input time per person, wait, corrections, synchronization error, freshness, inaccessible service episodes, incidents, operator burden, cost and maintenance; record distribution and harms. Set thresholds and observation windows in advance. NextResult independently reviews actual human outcome.
- No real connector, network access to institutional systems, selected engine, data exchange, tested privacy/security or human benefit is claimed.

**Next work:** establish connector catalog and ownership, versioned contracts and field scopes, reference mappings, threat/tenant model, consent/authority and secret references, recovery/reconciliation, synthetic pilot and candidate comparison ADR. Founder retains final merge decision; implementation owner and independent reviewer remain unassigned. AI-assisted documentation.

## 2026-12-04 — external dataset connectors for NextData and eligibility proofs

NextIntegration maintains approved connectors and transport contracts; [NextData](../NextData/ANALYSIS.md) owns the governed catalog/access surface, and the external source remains authoritative. Connectivity never grants business access. Use distinct workload identity per connector and source-approved authorization. Register data purpose, dataset or attribute versions, minimal fields, refresh/freshness, source owner, replay and outage semantics. Do not expose connector credentials or give applications raw connection access.

Where an approved external identity integration can verify a restricted NextVote or NextReport condition, prefer a minimal verified assertion instead of copying birth dates, identity profiles or answers. e-Devlet sign-in does not prove that those attributes are available. Missing, unverified or stale data must remain unresolved; do not silently permit or deny a person based on a connector outage. Proposed tests: unauthorized scope denied, a replay cannot duplicate a dataset refresh, source corrections reach permitted snapshots, timeouts remain distinguishable from absence, audit metadata is routed to NextLog without records or secrets. Analysis only, no external connection or data access.
