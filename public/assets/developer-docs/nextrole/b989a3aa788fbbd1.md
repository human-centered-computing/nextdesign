# NextRole — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NROLE-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Current scoped status (2026-12-01): all 45 declared modules / 229 permission contracts locally verified; independent review and broader enforcement/delegation/approval/expiry scope remain pending.
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextRole) · [Personal Core](https://github.com/muratdelen/NextRole-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextRole) · [Existing roadmap](README.md) · [open-policy-agent/opa](https://github.com/open-policy-agent/opa)

## What and why
Least-privilege role and permission decisions. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core placeholder; no selected license. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Keycloak authorization capabilities; Open Policy Agent (Apache-2.0) as optional external policy engine.
- **HCC-specific work:** HCC role/delegation model, explicit scope/expiry, service-level enforcement and separation of duties.
- **Dependencies:** NextID, NextApproval, NextAudit. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Reject self-grant, out-of-scope and expired permissions; compare administrative burden and access errors. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 analysis supplement — who, where and what role

**Scope:** Founder clarified that NextID answers **who / which group**, and NextRole answers **where / which role**. Users and groups are created and maintained in NextID, not duplicated in NextRole. Users and groups can both receive roles. Service accounts (including authorized applications, automation and AI workloads) are separate non-human principals. Federated identity providers authenticate external identities which must be safely linked to an accepted NextID principal; the provider itself is not a human or group role subject. This is a documentation proposal and does not create accounts, groups, roles, or access grants.

**Baseline:** [Current NextID analysis](../NextID/ANALYSIS.md); [NextRole foundation plan](README.md) (blob `0711807f2ffecf32dc52d5baf8364a7dd208650c`); [Framework NextRole](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextRole/README.md) (blob `9df99f896ecc22a02ee1b135a86bca4f5dfedea1`); [personal app README](https://github.com/muratdelen/NextLife/blob/main/apps/NextRole/README.md) (blob `d2610f6af795bc160bbc33dbede58551436342fd`); personal NextRole-Core exists (main, size 1 per repository metadata; earlier analysis describes a placeholder). [Harran NextRole configuration](https://github.com/human-centered-computing/nextconfig/blob/main/harran.edu.tr/NextRole/README.md) (blob `6a5ba0245cff90a563a137aa413d0267b7d48b60`) is a documentation-only configuration. Its wording about group definitions is clarified by this decision: NextID owns groups and membership; NextRole owns role-to-group policies. Product/config specifications require future alignment; this PR changes NextRoadmap analysis only. An independent HCC NextRole product was not accessible by queried name; no implemented authorization service established.

### Identity, group and role ownership
| Question | Module and authority |
|---|---|
| Who is the actor? | NextID: human user identity or separate service/workload principal; authentication, account lifecycle and revocation. |
| Which group? | NextID: create groups, manage membership and group identifiers; an approved membership is not itself a grant to act everywhere. |
| Where? | NextRole: explicit institution/tenant, organizational unit when applicable, application and optional resource/project scope. Never assume identity in one institution grants rights in another. |
| Which role / actions? | NextRole: define role and its permissions, assign to NextID user/group/workload with scope, conditions, delegation, effective period and revocation. Group membership can confer the assigned scoped role; permitted direct grants are distinct. |
| Is this particular action approved? | NextApproval: transaction-specific decision and exact version/scope gates; NextFlow orchestrates. Applications enforce authorization server-side. |

Proposed grant: `(trusted issuer, identity type, stable NextID subject/group ID, institution, application, resource scope, role, policy version, validity)`. Include approval rationale and granter, audit/revocation history. Federated user linking requires explicit issuer + stable subject mapping, not matching email alone. For shared and independent NextID installations, use issuer/tenant-scoped identifiers; do not conflate equal usernames/group names or reuse another institution's role bindings. A group membership change or revocation must remove inherited privileges within a tested, bounded propagation policy. Resolve conflicts conservatively using explicitly approved rules; default deny missing scope, invalid issuer, conflicts with mandatory rights restrictions, unavailable authoritative permission or stale permission as appropriate. AI/service accounts have restricted, separate auditable scopes; no human-only approvals merely by role naming.

### Proposed dual deployment support
Support both NextID topologies described in [NextID analysis](../NextID/ANALYSIS.md): a shared hosted installation with isolated institution realms, and an institution-owned separate installation using the same product image. NextRole must work with either through trusted issuer/realm and institution-aware policy mappings. No cross-tenant grant by default; federation is optional with explicit institutional trust and role mapping. NextConfig maintains private per-institution configuration and references without credentials or actual user assignments.

### Readiness, human benefit and proposed tests
Preserve Keycloak authorization and optional OPA evaluation; choose no duplicate policy authority. Define role catalog, resource/action model, group inheritance/conflict resolution, delegation and revocation, role management approval, enforcement contracts, institution boundaries and audit. Test direct/group/workload grants, membership removal, issuer collision, same group names across institutions, wrong application/resource, expired/revoked access, role escalation, prohibited self-grant, human/workload separation and required independent review. Verify identical semantics in both proposed deployment modes with synthetic identities; check server-side enforcement, caching/revocation and outage behavior. Measure access setup and recovery time, administrative work, legitimate access failures, inappropriate access, accessibility and rights harms versus baseline; NextResult independently evaluates actual human benefit. No technology choice, runtime, deployment or tested result claimed. Founder retains final merge decision; independent reviewer and implementation owner pending. AI-assisted analysis.

## 2026-12-01 local integration update

The NextRole workspace is reached at the canonical `/nextrole` path through the shared NextLife session; protected API access was verified locally. NextOrg uses separate view/create/update/deactivate/delete permissions and institution scope from signed NextID tokens. Defining roles does not automatically grant them, and hierarchy membership or general administrator aliases do not grant NextOrg rights. Broad delegation, expiry, approval and independent authorization assurance remain outside this pilot.

See [NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) and [NORG-A01](../NextOrg/ANALYSIS.md) for source revisions, executed tests, authority boundaries and remaining review gates. The earlier analysis-only baseline is historical for this scoped local work, not authorization for broader implementation. AI-assisted update; independent review pending.

## 2026-12-01 NROLE-A02 — complete declared module catalog and scoped mappings

**Authorization:** The requesting human confirmed that NextRole must cover all agreed modules and their role/permission definitions, be activated through local Docker, publish all related changes to HCC GitHub, and keep analysis/evidence synchronized at each stage. Account-specific permission changes require separate explicit authorization and are not exported as configuration. This record does not grant a global administrator shortcut, approve its own work, merge main or authorize production hosting.

**Current scoped result:** Verified local catalog integration for 36 approved Framework products plus nine supporting workspaces: **45 modules / 229 declared permissions**. Five standard operation contracts per module plus explicit NextOrg scope/routing and NextRole assignment/revocation contracts are registered; existing NextID roles remain available. Planned contracts are labeled PLANNED rather than implemented operations. This does not mean 45 services or 229 business operations are operational. Runtime scope and each product's actual checks remain authoritative.

The institution-owned non-secret catalog is in NextConfig and mounted read-only. Missing definitions are created idempotently in NextID; initial-user/service-client assignment settings remain unchanged, and registration does not automatically grant users/groups anything. Legacy uppercase realm roles and web/OIDC aliases are mapped to canonical module IDs without losing actual client/role IDs. Corrected defects: misclassification under NextID, duplicate web-client application entries, cross-client role-name collisions on revoke, wrong-module assignment and universal portal-role substitution in maps. Assign and revoke checks are separate; delete/global scope are not low-risk operations.

**Validation:** 11 synthetic service regressions, 41 shared frontend tests and production UI build passed. The pinned local Docker API is healthy. Real NextID PKCE/MFA/SSO and TLS-verified API checks confirm declared module/permission coverage, grouping, planned/implemented labels and temporary-user assignment/revocation; the temporary user is removed. [The source/requirement/test matrix](DELIVERY-EVIDENCE.md) contains exact revisions and limitations. The named human's separately approved NextOrg access correction remains private identity state, not a Git user mapping or automatic superadmin exception.

**Remaining gates:** independent review; complete per-product operation/scope enforcement; institution/tenant management policy; composite-role semantics and explicit inherited grants; delegation, expiry and independent approval workflow; localization/usability and backup/rollback evidence. The current map displays assignment metadata, not a complete substitute for authoritative runtime authorization. Refine the analysis from this code evidence before the next implementation stage. No production release, main merge or measured human benefit is claimed.

## 2026-12-04 — NextApproval delegation administration scope

Define a proposed **Delegation Administrator** role for explicitly scoped institution/application assignment and revocation on another person's behalf in [NextApproval](../NextApproval/ANALYSIS.md). The principal may also appoint their own delegate for their existing delegable actions, without the administration role. Administration does not confer the underlying operational approval, unrestricted authority, self-grant, personal-data access or a Next Ethics delegation. NextRole is responsible for policy and role assignments; NextApproval maintains and enforces the effective delegation record. No role or user grant was applied.

## 2026-12-04 — Module Operator role

Define **Module Operator** (TR: **Modül Operatörü**) as a separately assignable role for [module availability](../NextLife-Framework/PORTAL-AND-NAVIGATION.md), scoped to an institution, environment and explicit module set. Model activate, enter maintenance, end maintenance and deactivate as distinct actions which can be granted only as needed. An ordinary developer does not receive these rights automatically; the role does not imply super-admin, release approval, data access, service shutdown or self-grant. Review assignment/expiry/revocation and log actions. Test that an operator scoped to one module cannot change another module or another institution, and that a disabled or unpublished module cannot be reactivated on an unauthorized artifact. No live role or permission was created.

## Monitoring roles for NextMonitor

Define **Monitoring Viewer**, **Monitoring Responder** and **Monitoring Policy Administrator** as separate NextRole bundles, scoped by institution, environment and explicit modules. Viewer reads allowed health views; Responder handles and escalates assigned alerts; Policy Administrator configures approved checks, thresholds, routing and limited silences. Define independent privileges for read, acknowledge/escalate, configure and suppress. **Service Owner** is a designated responsibility, not a blanket grant. Reuse the separate **Module Operator** and **Independent Auditor** roles for operational transitions and evidence review respectively. Monitoring collectors use limited workload identities with no admin or operator authority. See the [NextMonitor preliminary report](../NextMonitor/PRELIMINARY-ANALYSIS.md). Test separation, revocation and cross-module/institution denial; no live role was created or assigned.

## NextVote — scoped participation and operations roles

Record the [NextVote role matrix](../NextVote/WORKFLOWS-AND-ARCHITECTURE.md#10-business-roles-and-separation-of-responsibilities) as proposed bundles: **Event Organizer**, **Questionnaire Editor**, **Survey Participant**, **Eligible Voter**, **Meeting Chair**, **Meeting Secretary**, **Election/Tally Officer**, **Result Authority**, **Objection Reviewer**, and **Report Analyst**. Reuse **Independent Auditor** under NextAudit's authority. Keep actions distinct: draft editing, event opening, submitting a response/ballot, attendance/minutes, tally operations, independent result confirmation, objection review and aggregate reporting. Limit by institution, workflow, exact event, effective dates and declared confidentiality.

NextID identifies people and group membership; NextRole defines permissions; NextVote validates the event's eligibility, timing and policy. A title, organizer assignment or report role does not automatically confer voting eligibility, access to raw responses, the ability to publish or permission to approve a formal decision. Preserve Next Ethics, NextApproval and NextReport ownership of their decisions. Deny conflicts where mandatory, delegated Next Ethics decisions, revoked and cross-event rights; no role reveals identity-to-secret-ballot mappings. No live role or grant was assigned.

## Project Orchestrator and Orchestrator role definitions

| NextRole role | Scope | Allowed responsibilities when assigned |
| --- | --- | --- |
| **Project Orchestrator** (Project Orkestratör) | NextProject, authorized institution and project | Coordinate the overall project plan, phases, owners and handoffs; send an authorized software work package to NextDeveloper and track status. |
| **Orchestrator** (Orkestratör) | NextDeveloper, authorized institution, project/work package and workflow instance | Coordinate the software stages beginning with Analyst; apply the approved input/version/gate checks, pause and resume within policy, and request authorized local/GitHub Git actions through NextCode. Return status and evidence. |

Use two distinct grants, scoped and revocable; neither inherits the other. No authority to approve one's own work, change approved scope/budget, provision permissions, bypass quality gates, merge or deploy by default. A person may receive both only if independently assigned and policy permits; separate actual human decisions from workload actions. Check separation of duties against the same work item even if a person holds multiple roles. See the [Orchestrator role matrix](../NextDeveloper/ORCHESTRATOR-ROLE.md). Analysis only; no live role created or assigned.

## NextDeveloper Analyst role

Define **Analyst** as a separate role scoped to the institution, approved software work package and allowed source revisions. It can read permitted inputs, request clarification and propose revisions in the matching NextRoadmap analysis. It does not confer broad repository access, authority to change approved scope, merge, develop, release or approve the same analysis. Human and AI/workload identities remain distinguishable; authorize any workload narrowly and retain human-only decision gates. See [Analyst workflow](../NextDeveloper/ANALYST-INTEGRATION.md). No live assignment.

### Hybrid Analyst permissions

The human and AI collaborator are distinct NextID principals. The human Analyst can edit and confirm submission of the scoped draft; the AI workload, when independently authorized, can read only permitted sources and propose edits in that work package through NextDeveloper and the approved NextAI connection. Neither mode changes authorization. The workload does not impersonate the human, submit as them or independently approve the analysis. See [Hybrid Analyst workspace](../NextDeveloper/ANALYST-INTEGRATION.md#hybrid-analyst-workspace-nextid-text-and-voice).
