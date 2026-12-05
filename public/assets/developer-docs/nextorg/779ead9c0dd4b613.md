# NextOrg — current state and future analysis

- Plan ID: NORG-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Current scoped status (2026-12-01): Verified local institution/unit pilot; independent review and broader membership scope pending. See dated supplement below.
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextOrg) · [Personal Core](https://github.com/muratdelen/NextOrg-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextOrg) · [postgres/postgres](https://github.com/postgres/postgres)

## What and why
Organizations, units and membership lifecycle. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core placeholder with no selected license. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Native PostgreSQL/Spring domain, identity federation through NextID.
- **HCC-specific work:** Versioned membership and org structure, scoped authority, tenant relationships; avoid copying Keycloak identity records.
- **Dependencies:** NextID, NextRole, NextPerson. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Cross-organization access denied, changes/revocation traceable; measure onboarding time. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-12-01 decision and implementation supplement — scoped institution directory

**Status:** Verified for the specifically executed local pilot checks below; broader membership/history features remain Planned. The 2026-11-27 analysis baseline above is historical, not the current implementation state. The requesting human separately authorized NextOrg implementation, local Docker activation, NextLife integration and GitHub publication in the development conversation. This record documents that scope; it does not authorize production rollout, additional privilege grants or self-approval. Accountable institutional owner and independent reviewer remain to be assigned. AI-assisted implementation and analysis; independent acceptance pending.

### Confirmed design decisions

- Institutions are first-class PostgreSQL records with stable UUIDs; every unit belongs to an institution through a foreign key. Parent units must belong to the same institution. This supports additional institutions without hardcoding Harran into product source.
- Harran seed data belongs to private NextConfig, not NextOrg source: [schema-2 catalog and provenance](https://github.com/human-centered-computing/nextconfig/tree/f29c7c7402e2f36340e05845ea8bb7309949877b/harran.edu.tr/NextOrg/bootstrap). The official [university quick-menu section](https://www.harran.edu.tr/) supplies academic, administrative and program lists. The catalog contains one institution, 402 hierarchy entries and 382 selectable units/programs; category nodes are not selectable. Exact duplicate source entries are documented, not counted twice. Do not infer faculty/program relationships absent from the source.
- NextOrg owns the organizational hierarchy, not authentication, technical login groups, permission grants or feedback contents. NextID supplies verified identity; NextRole/NextID supply exact `nextorg.view`, `nextorg.create`, `nextorg.update`, `nextorg.deactivate` and `nextorg.delete` permissions plus institution scope. A general administrator alias or membership alone grants no NextOrg operation. Optional `nextorg.global` widens scope only and still requires the operation role. Role definitions do not automatically assign privileges to existing users.
- Listing, creation, metadata updates, deactivation/reactivation and restricted permanent deletion are implemented. State changes use the deactivation permission, independently of metadata updates. Real deletion requires its own permission, an inactive record, matching revision and no dependent units. Revisions reject stale writes; cycles and cross-institution parents are rejected. Minimal change records retain actor subject, operation, target, revision and time. This is not a complete membership-history or independent NextAudit integration.
- Inactive institutions or ancestors remove descendants from the routing directory. Bootstrap preserves existing records/manual edits and deletion markers by implementation; restore, drift reconciliation and complete restart scenarios still require further acceptance evidence. Do not treat seed startup as authoritative permission assignment.
- NextOrg is independently deployable in Docker with persistent PostgreSQL; its management UI is in the common NextLife shell at `/nextorg`. The menu is health-driven and requires `nextorg.view`; each mutation checks its own permission in UI and API. The logo returns to the central home. Institution Docker commands and pinned GitHub source are documented in NextConfig.

### Evidence and actual verification

| Deliverable | Evidence / result | Limit |
|---|---|---|
| Institution/unit API | [NextOrg source 1e55c43](https://github.com/human-centered-computing/nextorg/tree/1e55c433b0ac7b9521877f9cd9f49321b5d79e5c), [PR #1](https://github.com/human-centered-computing/nextorg/pull/1); 18 automated tests pass | Draft PR; not merged to main; no independent review claimed |
| Shared management UI and exact permissions | [NextLife source 034e8a8](https://github.com/human-centered-computing/nextlife/tree/034e8a899a979941335f9f2966edbc1d9ed6459d), [PR #4](https://github.com/human-centered-computing/nextlife/pull/4); shared frontend suite: 38 tests pass; production build passes | Suite count spans the shared UI, not 38 NextOrg-specific tests; no manual browser/accessibility audit claimed |
| Local Docker and same-origin HTTPS | [Reproducible check](https://github.com/human-centered-computing/nextconfig/blob/f29c7c7402e2f36340e05845ea8bb7309949877b/scripts/check-nextorg.py), [configuration PR #6](https://github.com/human-centered-computing/nextconfig/pull/6) | Local machine deployment; temporary real NextID test identity and synthetic records only; no public production deployment |

Live checks verified healthy API/PostgreSQL, correct Harran counts, real signed NextID access, missing-role rejection, view-only mutation rejection, create/update/deactivate/delete, active-delete rejection and stale-update rejection through the NextLife HTTPS proxy. Temporary identity and synthetic units were removed. Existing users, passwords, MFA and role assignments were preserved. Executed tests are implementation evidence, not independent assurance or demonstrated human benefit.

### Remaining sequence and acceptance

1. Complete the NextVoice unit-selector integration described in [NV-A01](../NextVoice/ANALYSIS.md): optional selection, narrow service-to-service access and central institutional pool when unselected. A unit ID is a routing target, never permission to read feedback. Preserve historical target snapshots.
2. Extend negative and restart/restore tests: another institution cannot read/write/link parents; a passive ancestor removes routing eligibility; deleting referenced organizational structures cannot break existing feedback snapshots; manual edits/deletions survive seed refresh; validate recovery without resetting real volumes.
3. Independently review accessibility, localization, concurrency, scope/role assignment, retention and operational recovery before a broader release. Membership/person integration, role delegation and automated permission assignment are not delivered by this pilot.
4. Establish a baseline and review window for time/error rate when finding or maintaining units, misrouting and accessibility burden. Positive experience and reduced effort remain expected benefits, not measured outcomes.
