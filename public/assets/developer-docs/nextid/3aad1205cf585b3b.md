# NextID — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NI-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Current scoped status (2026-12-01): canonical-portal sign-in/SSO integration locally tested; broader identity lifecycle and independent review remain pending.
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextID) · [Personal Core](https://github.com/muratdelen/NextID-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextID) · [Existing roadmap](README.md) · [keycloak/keycloak](https://github.com/keycloak/keycloak) · [postgres/postgres](https://github.com/postgres/postgres)

## What and why
Identity, SSO and account lifecycle. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Existing Keycloak fork and separate NextID distribution; see detailed reference below. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Keycloak (Apache-2.0), PostgreSQL; keep existing Core, product, and upstream separate.
- **HCC-specific work:** Institution-specific realm mappings, data migration/validation, themes, localization, extensions, stable human/workload identity and revocation.
- **Dependencies:** NextRole, NextOrg, NextPerson, NextLog. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Reference implementation: upstream → Core → localized product

- Original upstream: [Keycloak](https://github.com/keycloak/keycloak).
- [muratdelen/NextID-Core](https://github.com/muratdelen/NextID-Core) is the actual Keycloak-derived source tree; [LICENSE.txt](https://github.com/muratdelen/NextID-Core/blob/main/LICENSE.txt) contains Apache-2.0. [sync-upstream.yml](https://github.com/muratdelen/NextID-Core/blob/main/.github/workflows/sync-upstream.yml) fetches upstream and prepares a regular synchronization pull request, not proof that each update is safe.
- [muratdelen/NextID](https://github.com/muratdelen/NextID) is a separate customized distribution. Its [themes](https://github.com/muratdelen/NextID/tree/main/themes/nextid) cover login, account, administration and email; [realm-config](https://github.com/muratdelen/NextID/tree/main/realm-config) contains realm/access model configuration and import tooling; [identity/nextid](https://github.com/muratdelen/NextID/tree/main/identity/nextid) includes a Dockerfile and extensions. Docker Compose combines its image, PostgreSQL and the theme. The product has a NOTICE identifying Keycloak and its Apache license; no root LICENSE was found in the product repo, so explicitly verify licensing of the product's own material before redistribution.
- Observed a documented image-name variation between README/Compose and institutional setup instructions; reconcile registry image ownership, pin a verified tag/digest and reproduce upgrades before deployment. Inspect actual fork delta, source provenance, theme accessibility, translations, configuration templates and security before migration. Do not assume real deployment, data migration or live authentication has been validated.
- This is Murat's established adaptation pattern: take a suitable open-source upstream into a separately maintained Core, retain original provenance and synchronizable history, customize via the product's data/configuration, extension and UI/localization layers, then package the product. Apply selectively; a native product need not fork anything. Reference for all adoption analyses: [Core and product policy proposal](../NextLife-Framework/CORE-PRODUCT-ANALYSIS.md).

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Successful SSO and denied expired/revoked sessions; rollback and upgrade on synthetic accounts; measure login completion time and accessibility. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## Founding product update — 2026-11-27

The human maintainer authorized an independent [NextID product repository](https://github.com/human-centered-computing/nextid), and made it and [NextOpenSource](https://github.com/human-centered-computing/nextopensource) public. The shared [NextID-Core](https://github.com/human-centered-computing/nextopensource/tree/857048365d9a5265f43c10c0f1611409c00233ee/Core/NextID-Core) is now the pinned product build source. [Product PR #1](https://github.com/human-centered-computing/nextid/pull/1) contains the bilingual product README, Docker distribution, localized theme resources and synthetic pilot configuration. Target registry: `ghcr.io/human-centered-computing/nextid`. Build and smoke-test evidence: [Actions run](https://github.com/human-centered-computing/nextid/actions/runs/45966635402). This updates the historical initial-analysis status; a reviewed foundation is in progress, not a verified service, published image, migrated identity data or production deployment. The remaining human-benefit and independent security acceptance gates are unchanged.
## 2026-11-29 status supplement — existing product, remaining readiness gates

**Scope:** Founder confirmed NextID had already been worked on and authorized reviewing that work, not restarting implementation. Preserve NI-A01, NI-01, the historical personal reference and the approved independent HCC product. The following current evidence supersedes the older baseline only where explicitly updated; no product code or deployment changes.

### Observed current product and provenance

- Independent public product: [human-centered-computing/nextid](https://github.com/human-centered-computing/nextid), main; latest returned commit [78e9998fd33628dff985004a13708468c72ee02c](https://github.com/human-centered-computing/nextid/commit/78e9998fd33628dff985004a13708468c72ee02c) (2026-11-27). Its merge message records prior candidate build and synthetic realm smoke test success. [Product README](https://github.com/human-centered-computing/nextid/blob/main/README.md) (blob `5011aef817f9e2d9d90e2e20e972fb039d1f63e7`) confirms earlier candidate checks, not current release or production verification.
- [NextOpenSource/NextID-Core](https://github.com/human-centered-computing/nextopensource/tree/main/Core/NextID-Core) README (blob `bb032093951b92f26de190b27ec55526c743265e`) documents exact upstream Keycloak source snapshot, Apache-2.0 provenance. Product [core.lock](https://github.com/human-centered-computing/nextid/blob/main/core.lock) (blob `df49c5f5661e5a36b1578df8341e3a5680b52dc1`) pins NextOpenSource revision `857048365d9a5265f43c10c0f1611409c00233ee`, source tree `6f439a9bda71c39bf725150cea5d50f149e423f6`, Keycloak 26.8.2 and upstream commit `e514445f9dcdabc5bdcf67cab56c1e49655de067`. This is the recorded product source, not the personal fork. Preserve upstream licensing/NOTICE; original additions need confirmed redistribution terms.
- [Docker Compose](https://github.com/human-centered-computing/nextid/blob/main/docker-compose.yml) (blob `9c4d1e1e50042f3f150cbcd1a44bb0efd7f9f28a`) defines PostgreSQL 16, product image `ghcr.io/human-centered-computing/nextid` with overridable tag, explicit local passwords via environment, synthetic realm import and loopback-only HTTP port. [Build notes](https://github.com/human-centered-computing/nextid/blob/main/docs/BUILD.md) (blob `99a29d6c0536d6540637fa7c4ece12415dbd3e1e`) document local source build, smoke checks and main-branch GHCR publishing workflow. This is not a production-ready configuration. Pin released image and base digests before approved deployment.
- Latest commit combined status query returned no statuses; the accessible workflow query returned no PR-triggered runs for that SHA and cannot rule out main/push workflows. No current published package digest or successful latest-revision build was verified in this review. Earlier candidate successes are historical recorded evidence only. No build, CI repair or live login was performed.
- [NextConfig](../NextConfig/ANALYSIS.md) is the private domain/module-specific configuration plan, including the founding harran.edu.tr workspace. No live institution config or secrets were inspected/imported; product remains reusable across institutions.

### Capability and readiness requirements

NextID is central identity and SSO for **configured** NextLife applications, with open-standard identity (OpenID Connect/OAuth 2.0 as design direction), separate human/workload principals, account lifecycle, session/logout/revocation, recovery, and institution-specific realm/group mappings. NextID owns identity and approved group membership; NextRole owns authorization policy and role definitions, applications enforce permission and resource scope, NextApproval owns transaction-specific approval, NextConfig holds institution-specific configuration outside public product and secrets outside Git. NextPerson/NextOrg may supply authorized organizational/person references, not duplicate credentials. NextLog/NextAudit/NextSecurity support minimal audit and verification without logging sensitive tokens. AI workloads are separate scoped identities, never impersonate people or acquire human decision rights. Federation, migration, linked accounts, MFA/recovery, credential revocation and tenant separation need evidence.

| Readiness item | Status / next evidence |
|---|---|
| Public independent product and pinned Core source | Observed repository, documentation and source lock; retain provenance and approved changes. |
| Docker packaging and isolated pilot configuration | Observed files; recorded previous candidate smoke success; verify reproducible latest build including base digests. |
| GHCR distribution | Intended image/workflow documented; current successful release and digest unverified. Inspect authorized workflow/package evidence, test pull with pinned digest. |
| SSO and lifecycle | Proposed/partly supported by underlying product; independent synthetic end-to-end SSO between two clients, logout, expired/revoked credentials, identity linking/recovery, group changes and workload separation required. Revocation behavior must be tested across client token/session types, not assumed. |
| Localization and accessibility | English/Turkish product docs and theme support documented; German and Arabic required by current HCC language policy. Verify all four selectable locales, screen-level accessibility, translation/placeholders, email and account/admin/login screens. |
| Security/production | Not verified; exact release vulnerability/license review, TLS/hostname/proxy, secret storage/rotation, admin hardening, backup/restore, upgrade/rollback, tenant isolation, least privilege and independent NextSecurity evidence. Release approval and institution deployment are distinct. |

### Human benefit and decision

Measure baseline versus separately authorized pilot: login completion and time, repeated account/password burden, failed/denied access and recovery time, accessibility and error rates across groups, administrative effort, incidents and privacy/rights harms. Track successful access only to allowed applications; a faster login with excessive privilege is not benefit. Define thresholds, comparison and sample before testing; NextResult verifies actual impact. Candidate smoke tests are technical evidence, not human benefit. No new technology choice is needed for the established Keycloak product; prioritize release evidence, client integration/security and missing localization before production readiness. Existing implementation and permissions remain untouched. Founder retains final analysis merge decision; independent review and institutional deployment authorization are pending. AI-assisted documentation.

## 2026-11-29 clarification — identity ownership and deployment options

NextID creates and manages users, groups and group membership, and distinct service/workload principals. External federation is a trusted identity source; link to a local principal by approved stable issuer/subject mapping. NextRole references NextID principals and groups to assign scoped roles; it does not create group membership. See [NextRole](../NextRole/ANALYSIS.md). Clarifies prior wording in product/config documents; future alignment is separate.

**Proposed dual topology (founder requested evaluation):**
- **Shared hosted NextID:** One operated service can host multiple institutions, using separate institution realms/identity namespaces, dedicated configuration and scoped administrators, strict tenant/data isolation and per-institution policy. Shared infrastructure increases common outage/security blast radius and requires explicit operator/data governance and verified tenant isolation.
- **Institution-owned NextID:** Each institution runs the same reviewed, pinned NextID Docker image in its own environment, with its own identity storage, domain/issuer, administrators and private NextConfig settings. Greater control/isolation, but each institution needs operations, upgrades, recovery and monitoring.
- Support both through a single product distribution; deployment mode is institution-specific configuration, not a separate code fork. Use institution/issuer-scoped identities and NextRole mappings; optionally federate trusted institutions, never automatically share identities, group membership, credentials or permissions. Authentication across an approved federation does not grant cross-institution access.
- Independently test both topologies with synthetic institutions, same usernames/group names, invalid issuer/tenant and cross-realm access, admin isolation, SSO, revocation, backup/restore, outage and recovery. Institutional decision owners choose the mode according to sensitivity, operational capacity, lawful governance and cost; prefer independently controlled installation when stronger separation is required. No actual configuration or deployment authorized.

## 2026-11-29 clarification — basic person profiles (proposed)

> Historical decision, superseded by the independent NextPerson decision (2026-11-30; reaffirmed 2026-12-01). The wording below is retained for traceability.

Following the founder's direction, NextID also owns the minimal identity-linked personal profile and its lifecycle; a separate active NextPerson identity/profile module is not planned. This clarifies historical references to NextPerson. Preserve the [previous analysis and requirements](../NextPerson/ANALYSIS.md) as historical evidence, not a second store. NextOrg owns institutional positions/relationships and NextRole scoped permissions. Domain-specific sensitive records stay with their authorized owners; neither NextID nor [NextHuman](../NextHuman/ANALYSIS.md) is a universal person dossier. Retain stable institution/issuer-scoped references, purpose limitation, self-correction and appropriate access, retention/export/deletion controls; verify both deployment modes, tenant isolation and profile correction without creating duplicate identity records. No migration or product change authorized.

## 2026-11-30 status supplement — desktop Codex integration

The founder clarified that the desktop work was performed today (30 November). This supplements the earlier analysis; it does not erase previous decisions, including NextID profile ownership and both deployment topologies. The following three coordinated pull requests are **open drafts**, not approved releases:

- [NextID #3](https://github.com/human-centered-computing/nextid/pull/3), head `6af5939190a69f77195d70bdb732a0bdfb209342`: independent product and institution-image builder; retains the exact locked NextOpenSource Keycloak 26.8.2 Core. The product's original NextLog event listener is built against that Core. The generic pilot does not enable event delivery.
- [NextConfig #2](https://github.com/human-centered-computing/nextconfig/pull/2), head `c32eac3887e7638f93032ca6aa5881adaa006176`: private Harran configuration under `harran.edu.tr/NextID` supplies realm settings, themes, roles/groups, OIDC clients/scopes and scoped service-account definitions. The assembled local institution image `nextid:harran-local` starts without realm/theme mounts; human user records and credentials are excluded and secrets stay runtime inputs. Existing local database reconciliation and backup are reported; no production user migration.
- [NextLife Framework #6](https://github.com/human-centered-computing/nextlife-framework/pull/6), head `f938eef94d19b0607af3b952e72f58a73775a9c6`: independently running NextLife, NextRole, NextLog and NextSupport Compose projects use shared NextID by URL. Central NextOpenSource replaces personal Core build links; original product code is distinguished from third-party Core. No new redistribution license is implied.

### Evidence and updated readiness

- **Independently observed GitHub CI:** [run 46348981510](https://github.com/human-centered-computing/nextid/actions/runs/46348981510) for NextID #3 completed successfully: locked Core fetch/verification, Core/product image build, product distribution verification and synthetic PostgreSQL/realm smoke test. Image transfer and publication were skipped; no released digest established.
- **Recorded desktop validation (not rerun in this review):** [private validation report](https://github.com/human-centered-computing/nextconfig/blob/c32eac3887e7638f93032ca6aa5881adaa006176/harran.edu.tr/VALIDATION.txt) reports successful institution build and fresh database import without configuration mounts; 23 access-model roles, six model clients/mappers, 17 scopes, group and service-account mappings; Authorization Code + PKCE with profile/group/role claims; NextLog delivery; cross-module SSO, authenticated APIs and anonymous denial; independent module stop/start checks; Angular production build and 13 passing unit tests. These are local/synthetic technical results, not security certification or measured human benefit. The private manual institution-build workflow has not been run; no registry publication or production-domain cutover is evidenced.

### Remaining work and review order

1. Review coordinated product/config/framework diffs, including provenance/license of original additions, private image contents, secret exclusion, least-privilege service accounts, NextID/NextRole ownership boundaries, reproducible inputs and safe database migration/rollback. Resolve or explicitly reconcile concurrent NextID documentation [#2](https://github.com/human-centered-computing/nextid/pull/2) (EN/TR/DE/AR); README translations do not prove four-language theme functionality.
2. Once reviewed, coordinate the three draft PRs without treating one merged PR as full integration. Validate the private manual workflow with reviewed pinned product/config revisions and publication disabled first; verify fresh database and end-to-end checks, then separately authorize any private registry publication and confirm exact digest/visibility. Keep institutional data/configuration outside the public product.
3. Test both shared multi-institution and institution-owned installations, tenant/issuer isolation, admin permissions, identity-linked profile correction, revocation/logout, recovery, upgrade/rollback, security, and accessibility in all four supported languages. No new NextPerson store or product fork.
4. Define a human benefit baseline and approved pilot with NextResult (login completion/time, duplicate account burden, access/recovery, privacy and harm); report technical success, observed outcomes and independently verified benefit separately.

**Scope of 30 November reconciliation:** roadmap/documentation only. No approval of product drafts, deployment, registry publication, new user migration or desktop workspace edit is implied.

## 2026-12-01 local integration update

The shared NextLife session now serves canonical module entry paths, including the in-shell `/nextid` identity page. The signed NextID issuer and native account/admin endpoints stay at the identity-service address. Real Authorization Code + PKCE/MFA, certificate validation and SSO reuse to protected module APIs were checked locally; existing users, passwords, MFA and role assignments were preserved. Exact institution scope/NextOrg role definitions are described in NORG-A01. This is not a newly verified complete identity lifecycle, recovery system or global production deployment.

See [NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) and [NORG-A01](../NextOrg/ANALYSIS.md) for source revisions, executed tests, authority boundaries and remaining review gates. The earlier analysis-only baseline is historical for this scoped local work, not authorization for broader implementation. AI-assisted update; independent review pending.

## 2026-12-01 — NextPerson responsibility boundary (current decision)

NextID owns stable identity, accounts, authentication, sessions and approved technical group mappings. Minimal account attributes may remain in NextID for identity purposes; [NextPerson](../NextPerson/ANALYSIS.md) is the independent module where all information relating to a person is brought together. The earlier proposal to omit the independent module is superseded. NextRole owns authorization policy, NextOrg owns organizational membership, and source services retain authoritative domain records. NextPerson combines authorized information through verified issuer/tenant-scoped references in both NextID deployment modes without copying credentials or allowing unauthorized cross-institution access. This clarification does not change deployed software or authorize migration.
