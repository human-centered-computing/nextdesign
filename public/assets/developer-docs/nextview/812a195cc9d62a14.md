# NextView — current state and future analysis

- Plan ID: NVIEW-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P2 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextView) · [Personal Core](https://github.com/muratdelen/NextView-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextView) · [apache/superset](https://github.com/apache/superset) · [valkey-io/valkey](https://github.com/valkey-io/valkey)

## What and why
Accessible shared visualizations and product-specific views. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core extends Apache Superset image with PostgreSQL/Redis drivers. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Apache Superset (Apache-2.0) for analytics; native Angular product views; Valkey (BSD-3-Clause) candidate cache only if compatible.
- **HCC-specific work:** Role-aware dashboards, localization, distinct product UI, accessible chart descriptions, versioned queries.
- **Dependencies:** NextRole, NextData, NextReport, NextResult. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Verify row-level authorization, keyboard access, data correctness; measure comprehension and decision latency. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.


## 2026-12-03 — rendering boundary for NextReport

[NREP-A02](../NextReport/ANONYMOUS-OUTCOME-PUBLICATION.md) defines NextReport's authorized anonymous report/dataset release and academic/Council workspace. NextView supplies reusable accessible chart/table rendering from already approved audience-specific snapshots and safe filter combinations; it must not bypass release policy, expose protected tooltip/metadata or create unreviewed raw queries or exports. NextResult owns measurement, NextReport owns report definitions/access/releases, NextView owns presentation components. Candidate reuse and exact version/license/security review remain proposed; no new integration or release.
