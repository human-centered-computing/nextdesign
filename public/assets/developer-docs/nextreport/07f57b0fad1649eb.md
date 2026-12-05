# NextReport — current state and future analysis

- Plan ID: NREP-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P2 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextReport) · [Personal Core](https://github.com/muratdelen/NextReport-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextReport) · [apache/superset](https://github.com/apache/superset)

## What and why
Operational and outcome reports. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core placeholder with no selected license. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** NextView/Superset for visualization where suitable; native reviewed reporting/export logic.
- **HCC-specific work:** Reproducible report definitions, versioned sources, safe aggregation, redaction and accessibility.
- **Dependencies:** NextView, NextData, NextResult, NextAudit. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Report provenance and role access; no personal-data leakage; check time to produce correct report. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.


## 2026-12-03 — anonymous outcome publication and academic/Council reporting

Founder clarified that NextResult measures actual human benefit and NextReport publishes authorized anonymized reports, visualizations, charts and datasets serving academics, the human-centered Council and other approved audiences. [NREP-A02](ANONYMOUS-OUTCOME-PUBLICATION.md) records current product evidence, exact responsibilities, role/purpose/tenant and release controls, disclosure-risk mitigation, accessible views/exports, reproducible research metadata, correction/withdrawal, proposed development sequence and acceptance tests. NextReport is not a measurement authority or raw evidence register. NextView provides reusable rendering over approved snapshots only; NextCouncil retains authoritative oversight findings and decisions. Existing NextResult publication policy remains mandatory. Source/deployment and privacy validation pending; no new implementation, data access or publication authorized.


## 2026-12-03 — transparency objective

Founder confirmed transparency as a primary purpose of NextReport. [NREP-R06](ANONYMOUS-OUTCOME-PUBLICATION.md) requires balanced reporting of positive, mixed, negative and insufficient evidence, safe publication/withholding reasons, correction history and follow-up, subject to independent review and purpose/audience-specific anonymity safeguards. No unrestricted raw-data access or automatic public release.

## Report catalog by source module

Keep one `NextReport/<CanonicalModule>/REPORTS.md` per report-producing module. Each report entry describes its purpose, authoritative source, audience, automatic or on-demand generation, output/evidence and publication rules. Catalogs document report types, not live report data. Source modules own their records; NextReport is the common presentation and publishing hub. Existing NextReport access, privacy, anonymization and scheduling rules still apply. Modules without agreed reports do not get invented catalog entries.

Initial catalogs: [NextContribution](NextContribution/REPORTS.md), [NextVote](NextVote/REPORTS.md), [NextResult](NextResult/REPORTS.md), and [NextCouncil](NextCouncil/REPORTS.md).

## NextHuman reports

See [NextHuman report types](NextHuman/REPORTS.md), including the institutional human benefit report. NextReport manages approved publication; the institution's NextHuman area presents that report.
