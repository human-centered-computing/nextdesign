# NextArchive — current state and future analysis

- Plan ID: NARCH-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P2 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextArchive) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextArchive) · [paperless-ngx/paperless-ngx](https://github.com/paperless-ngx/paperless-ngx)

## What and why
Records retention and archival retrieval. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Personal app workspace reference; no separate Core found. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Reuse NextDocs/Paperless and NextStorage; native retention policy and metadata layer.
- **HCC-specific work:** Retention/disposition policy, legal hold, export, access control and preservation integrity.
- **Dependencies:** NextDocs, NextStorage, NextSearch, NextAudit. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Synthetic hold prevents deletion; authorized retention and restoration tested; measure retrieval and preservation. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-12-04 — First proposed records-archive scenario

See the [design decision and proposed acceptance checks](../NextLife-Framework/ANALYSIS-GAPS.md#3-first-useful-slice-for-the-preliminary-modules). This update does not authorize implementation or deployment.

## 2026-12-04 — First-release scope: archive a closed project

- **Entry point:** NextProject exposes “Archive” for an authorized archive operator after project closure and confirmation of the exact final decision and document versions. Preview them and the retention policy before confirmation. If a version cannot be preserved or verified, explain why and do not mark the archive complete. Drafts are not eligible.
- **Archive record:** Save institution, project, exact NextStorage object/version references and checksums, final decision reference, retention and access policy, operator and timestamp. Keep file bytes in NextStorage, not in a second store. Protect the referenced revision under the approved retention or hold. Repeating a request does not create a duplicate or overwrite the original; corrections create a traceable new revision.
- **Read path:** Authorized users can open an archive register, find the closed project and retrieve its exact archived version via NextStorage. Check access server-side for each request. Do not mark an unavailable artifact as available.
- **Non-goals:** No automatic permanent deletion, public sharing, bulk migration or new storage engine. No retention period is approved by this analysis.
- **Acceptance (proposed):** Archive an eligible synthetic project, reject drafts and cross-institution access, replay without duplication, amend an active document without altering the archived version, and verify retrieval after backup restore. No implementation or test execution is claimed.
