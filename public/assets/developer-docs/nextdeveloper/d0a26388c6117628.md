# NextDeveloper — current state and future analysis

- Plan ID: ND-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextDeveloper) · [Personal Core](https://github.com/muratdelen/NextDeveloper-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextDeveloper) · [Existing roadmap](README.md) · [backstage/backstage](https://github.com/backstage/backstage) · [temporalio/temporal](https://github.com/temporalio/temporal)

## What and why
Human/AI software factory. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Independent HCC repo contains planning, guard tests and role contract; prior personal Core is Backstage developer portal, not factory. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Backstage (Apache-2.0) as optional portal/catalog; Java/Spring Boot native domain, GitHub first; Temporal optional after domain pilot.
- **HCC-specific work:** Task/role workflow, independent revision-specific gates, human release control, native/upstream production tracks, contribution evidence.
- **Dependencies:** NextCode, NextAI, NextProject, NextContribution, NextAudit, NextResult. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Existing ND-01 through ND-10; run synthetic Java task/role acceptance first only after authorization; measure review effort/quality, not commits. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.


## 2026-12-01 — NH-P01

The founder directed planning for ChatGPT/Codex, Gemini and a local open-model worker on the personal iMac. Coordinate as interchangeable capability-scoped resources; e.g. Codex produces, Gemini challenges technically, independent NextHuman evaluates human benefit, rights and evidence. Routine reversible work may proceed under approved policy; human scope change, material risk and release gates remain. Use each module's independent workspace and stable provider contracts; no self-approval or autonomous deployment. See [NextHuman NH-P01](../NextHuman/LOCAL-AI-PILOT.md) for components, Docker portability, CPU/GPU limits, benchmark and independence. ND-01 and prior implementation order remain intact; planning only.


## 2026-12-01 — actionable factory/oversight pilot planning

The [NH-P02 backlog](../NextHuman/IMPLEMENTATION-BACKLOG.md) defines the local lab, evidence-based NextHuman evaluation and later three-resource factory integration. Existing ND-01–ND-10 sequence and separate implementation authorizations remain intact. The independent NextHuman and NextAI product repositories already exist; no new repository needed. This is planning only.

## 2026-12-01 decision — factory first

[ND-P01](FACTORY-FIRST-PLAN.md) is the new cross-module execution priority: build the minimal independently reviewed NextDeveloper workflow from natural-language demand first; activate NextHuman and human-value modules afterward. The founder does not manually orchestrate workers or tests. Preserve previous plans and future evidence contracts; NextHuman independently reviews the factory, contribution and outcome evaluations without owning their records. ND-01 remains deferred until separately authorized.

## 2026-12-02 — project-context-driven analysis stage

Founder direction: NextVoice feedback, evaluated through the three-impact model, can be linked to a NextProject candidate. NextDeveloper then uses that project's authorized context in the analysis stage rather than developing one solution per feedback or implementing immediately. See the [system-wide stage analysis](../NextLife-Framework/ANALYSIS.md), [NextProject](../NextProject/ANALYSIS.md) and [Analyst contract](ANALYST-INTEGRATION.md).

GitHub observed baseline: [NextDeveloper main e4530ac](https://github.com/human-centered-computing/nextdeveloper/commit/e4530ac7c858b529a21e0641c721c06b447ec57e), including merge #11 (CLI bridge fixes and authenticated NextContribution envelopes); the [release evidence](https://github.com/human-centered-computing/nextdeveloper/blob/e4530ac7c858b529a21e0641c721c06b447ec57e/docs/RELEASE-0.1.0-rc.1.md) records a locally tested 0.1.0-rc.1 factory pilot. Its synthetic Git baseline and reported outstanding real-repository work remain limitations. Additional local changes are founder-reported, not accessible or validated in this analysis. Neither the release nor the feedback linkage proves that automatic project-context handoff and canonical analysis persistence work end to end.

The [role catalog](https://github.com/human-centered-computing/nextdeveloper/blob/e4530ac7c858b529a21e0641c721c06b447ec57e/README.md) identifies twelve roles: Orchestrator, Analyst, Human-Centered Transformation Architect, Architect, UX/UI Designer, Developer, Open-source Specialist, Test Specialist, Security Specialist, Auditor, DevOps, and Human Approver. These are responsibilities/workspaces, not evidence of twelve independently deployed services. Human, AI or hybrid actors may fill authorized specialist roles; the final human approver remains human-only.

Proposed first analysis workflow: the Orchestrator receives the stable project identifier and permitted, versioned source references; the Analyst reads existing decisions and authorized summaries, examines the need, root causes, alternatives (including reuse/no-build), expected human benefit, risks and acceptance; writes the scoped project analysis in NextRoadmap. Relevant specialist roles contribute within their own boundaries. No duplicate analysis directory, unauthorized data egress, unreviewed implementation, or self-approval. The request for analysis documentation does not authorize code or release. Verify context/permissions and the exact proposed analysis revision before moving to later delivery stages; independent review pending.

## 2026-12-02 — Developer implementation stage

The founder confirmed the sequence through NextOpenSource, NextArchitecture and NextDesign, followed by the Developer role. After the applicable human design/implementation authorization, the Developer consumes the exact reviewed application analysis, reuse decision, architecture and UX/UI design revisions. Implement only authorized scope in the target application's independent source repository; preserve upstream provenance/licensing and product ownership. Produce code, reproducible developer tests, documentation and a reviewable change with exact revision/evidence. Do not write competing product code into NextRoadmap or the factory repository, self-approve, merge or deploy autonomously. The Orchestrator routes the proposed change for independent verification. This records the requested design sequence, not implementation authorization or validated runtime behavior.

## 2026-12-02 — consolidated founder-confirmed role sequence and contribution continuity

**Orchestrator execution order (founder clarification, 2026-12-02):** the Orchestrator is the first role and remains active throughout the workflow. It must execute the following dependency-ordered sequence, not merely display a list of roles:

| Order | Role / workspace | Required output and next transition |
|---:|---|---|
| 1 | Orchestrator — NextDeveloper | Receive the authorized project and linked feedback context; establish application ID, scope, workflow state and permitted actor assignments; dispatch the selected Analyst. |
| 2 | Analyst — NextRoadmap | Combine project-linked NextVoice evidence and operator report into the target application's canonical analysis folder; hand off its exact revision to HCTA. |
| 3 | Human-Centered Transformation Architect — HCTA | Produce the human-centered report, expected benefits, harms and measurement criteria; submit to NextCouncil. **Gate:** independent authorized Council approval advances to NextOpenSource; correction returns to the responsible specialist; rejection stops progression. |
| 4 | Open-source Specialist — NextOpenSource | Determine reuse, adaptation or native development before architecture; hand off reviewed recommendation and constraints. |
| 5 | Architect — NextArchitecture | Produce technical architecture, interfaces, data boundaries, decisions and risks from the approved analysis and reuse recommendation. |
| 6 | UX/UI Designer — NextDesign | Produce user experience/design/prototype and required concept approval, or documented not-applicable rationale. |
| 7 | Developer — target product repository | Implement only separately authorized scope from exact approved analysis, architecture and design revisions; supply code and developer tests. |
| 8 | Independent Test Specialist — NextSecurity | Test the exact revision against requirements and relevant authorized NextLog and NextSupport evidence; return failures for correction and retesting. |
| 9 | Security Specialist — NextSecurity | Verify security, privacy, access and dependencies; return blocking risks for remediation and exact-revision retest. |
| 10 | Auditor — NextAudit | Independently verify evidence, decisions and process conformance; return deficiencies for correction. |
| 11 | DevOps — NextDevOps | Prepare reproducible release artifact, environment, monitoring, backup and rollback evidence; submit exact candidate to human approval. |
| 12 | Human Approver — NextApproval | Record authorized human decision; only a valid approval of the exact candidate permits the Orchestrator to dispatch authorized deployment to NextDevOps. |

This explicitly enumerates all twelve roles. NextCouncil is a separate governance gate within stage 3, not an extra factory role. NextContribution and NextLedger operate across all applicable stages, not after the final role. The Orchestrator must track project/stage ID, assigned actor and mode, input/output revisions, required approvals, status and evidence references at each handoff. Advance only when the current stage is complete, its output and required decision are recorded, and prerequisites of the next stage are satisfied. Waiting, failure, blocking risk, missing authority or unavailable services must not be silently marked complete. Return corrections to the responsible stage and re-run every affected downstream check; material scope or revision changes invalidate affected approvals. A non-applicable step requires recorded scope-based rationale, never an unrecorded skip. No autonomous self-approval or release. Technical implementation and runtime enforcement of this sequence remain subject to verification.

**Cross-cutting throughout:** NextContribution records human/AI effort and output attribution at every stage with evidence, no person scoring; NextLedger provides authorized tamper-evident commitment history; NextResult later evaluates observed human outcomes independently. Neither NextContribution nor NextLedger is an additional sequential specialist role. Scoped local NextContribution/NextLedger pilots and foundation interfaces have GitHub evidence ([contribution analysis](../NextContribution/ANALYSIS.md), [ledger analysis](../NextLedger/ANALYSIS.md)); the founder reports local operation. Complete end-to-end execution of this newly agreed workflow and unpublished changes remain unverified. These are analysis/design decisions, not an implementation or deployment authorization.

### Evaluation and closure criteria for the agreed workflow

The consolidated sequence above is the intended workflow, not a claim that the local pilot already enforces all of it. Before calling the full workflow verified, run an authorized synthetic end-to-end case and record exact source, configuration and evidence revisions:

- Create/link several authorized related feedback records to one project; select Analyst and supply an operator report; confirm the target application's existing NextRoadmap folder and provenance of both input types. Prevent wrong-institution access and duplicate analysis.
- Confirm HCTA report arrival at the matching NextCouncil case; require eligible independent human decision and test correction/rejection/stale report cases. Test NextOpenSource before finalized architecture; link design, reuse and architecture decisions to the authorized purpose.
- Implement only scoped product changes; exercise independent test cases sourced from sanitized NextLog and NextSupport examples. Test failure return/rework, security blocker, changed revision and independent Auditor evidence review.
- Produce versioned build/configuration and rollback evidence; test final approval rejection, missing/expired/changed approval and authorized deployment of the exact candidate only.
- Capture meaningful human/AI work in each applicable stage, verify duplicate-safe attribution and correction history; exercise NextLedger pending/committed states, outage recovery, previous-version linkage and independent cryptographic verification. No raw personal data on-chain or automatic score. Check NextResult baseline/actual benefit and harms as separate follow-up evidence.

Reconcile the founder-reported unpublished local changes with GitHub once available. The presently documented pilots are the baseline, not an authorization to implement these additional gates. The independent review and production release remain pending.

## 2026-12-02 — project-driven factory and maintenance intake

[ND-P02](PROJECT-DRIVEN-FACTORY.md) / [Türkçe](PROJECT-DRIVEN-FACTORY.tr.md) records the requested NextProject → natural-language need → Orchestrator → Analyst and remaining ordered roles → project-ID analysis file → real target product → local Docker / NextLife flow, with NextLog and NextSupport maintenance intake. The existing Java/persistent factory and local product integrations now exist; the older baseline above is historical. Live NextProject import, GitHub analysis publication, actual target checkout, durable twelve-stage orchestration and operational intake remain implementation gaps. No full pipeline delivery is claimed by this analysis.

## 2026-12-02 — portable factory execution environment

[NLF-A04](../NextLife-Framework/DOCKER-FIRST-INFRASTRUCTURE.md) records the founder's Docker-first direction. Preserve ND-P01, ND-P02 and the twelve-role order. Product-specific Docker artifacts, isolated workers with limited resources and tool permissions, and actual target-repo checkout/testing are the portable execution standard; no privileged or host Docker-socket access for agents. Desktop IDE/extensions may remain native clients. Reuse GitHub/NextCode before adding redundant self-hosted Git/CI. Models use the NextAI contract; assignment depends on measured capability and approved policy. DevOps supplies evidence of the same acceptance suite on iMac and authorized server and exact image/rollback readiness before the existing final human gate. No new factory implementation or release is authorized.


## 2026-12-03 — GitHub HEAD review and ChatGPT desktop Codex development (ND-A03)

[ND-A03 detailed review (English)](GITHUB-REVIEW-CHATGPT-DESKTOP-2026-12-03.md) · [Türkçe analiz](GITHUB-REVIEW-CHATGPT-DESKTOP-2026-12-03.tr.md).

Reconciled the previously proposed real-delivery work against NextDeveloper `main` commit [`18efb27`](https://github.com/human-centered-computing/nextdeveloper/commit/18efb27f0145fd8ceab959835fda719915e7176d) (2026-12-03). Revision-bound twelve-stage real-product delivery, independent report gates, publication and bounded Docker rollback are now implemented behind an **off-by-default** real-delivery flag. Java/repository-guard checks passed at that HEAD; detailed local tests are reported in the upstream delivery validation, but live institutional production has not been verified. The older “real checkout not implemented” statements above are retained as dated history, not current findings.

The founder designated **ChatGPT Desktop → Codex** for authorized workstation development of NextDeveloper, with scoped local Git branches and PRs, not autonomous production release or unattended NextAI API access. Current real source import supports at most 200 text files; the reviewed NextDeveloper tree contains 270 blobs. Runtime NextRoadmap persistence still uses a read-only mock, and the separate NextCouncil stage-3 governance gate and full institution/NextAI/provider acceptance require independent implementation and validation. See ND-A03 for P0/P1/P2 tasks, exact acceptance tests, and privacy/security constraints. **Analysis only; existing implementation history and human decision gates are preserved.**

## 2026-12-03 — ND-A04: project workspace repair follow-up

[Updated detailed review (English)](GITHUB-REVIEW-CHATGPT-DESKTOP-2026-12-03.md#5-nd-a04--2026-12-03-follow-up-project-workspace-repair-draft-pr) · [Güncel Türkçe analiz](GITHUB-REVIEW-CHATGPT-DESKTOP-2026-12-03.tr.md).

The merged baseline is still `18efb27`. Newly uploaded **draft** [NextDeveloper PR #14](https://github.com/human-centered-computing/nextdeveloper/pull/14) at `cd7843e2a49cd22b38e3f69c083a834f1d6cab23`, and required [NextProject PR #2](https://github.com/human-centered-computing/nextproject/pull/2) at `d1c2f74451f2667dd69ec4e22fd000ba8c4bc116`, are not merged. The draft contains authoritative project import, version/digest binding, V7 durable background jobs, scoped product source transport, CODE_ONLY generation, fixes to provider/access controls, cached NextHuman status and NextLog integration. [Java CI](https://github.com/human-centered-computing/nextdeveloper/actions/runs/47021300122) and [repository guard](https://github.com/human-centered-computing/nextdeveloper/actions/runs/47021300185) succeeded; optional Docker CI skipped. [Repair evidence](https://github.com/human-centered-computing/nextdeveloper/blob/cd7843e2a49cd22b38e3f69c083a834f1d6cab23/docs/PROJECT-WORKSPACE-REPAIR.md) reports 61 Java/33 Python/5 companion API tests and first seven stages with actual local NextAI calculator candidate and external unit test; planning/oversight fixtures remain, not a full production-delivery proof. No independent local test or deployment performed by this review.

Updated P0: review both drafts jointly, test membership and job least privilege/freshness/interruption, reproduce code-only candidate evidence, then implement canonical NextRoadmap write with revision conflict protection (ND-D04) and independent HCTA → NextCouncil decision (ND-D05), followed by real remaining quality/release gates (ND-D03). ND-D07/10 partially addressed by scoped transport and persistent jobs; larger sources, true cancellation and multi-instance resilience remain. For separately authorized staging, backup DB, deploy matching NextProject backend first, then NextDeveloper API/UI/bridge, V5–V7 and health checks. No automatic merge, deployment or institutional restart authorized. Previous analyses are preserved as dated history; detailed ND-A04 section supersedes earlier status estimates only.

## 2026-12-03 — ND-A05: joint draft source review

[English](ND-A05-JOINT-DRAFT-REVIEW-2026-12-03.md) · [Türkçe](ND-A05-JOINT-DRAFT-REVIEW-2026-12-03.tr.md).

Joint source inspection of the exact ND-A04 draft heads identifies four P0 risks: job delegation is project-wide rather than task/revision-specific; freshness checks are bypassed at job execution and some direct endpoints; interruption recovery lacks stale-owner lease fencing; module report authorization bypasses the centralized institution check for retained grants. One P1 NextProject consistency/provenance/validation finding is also documented. All have concrete acceptance/negative scenarios. Advisory CI is verified; local acceptance was not rerun. Correct and independently review these before advancing to ND-D04 (canonical analysis persistence) and ND-D05 (HCTA → Council decision). No merge, deployment or human approval is implied; past analyses remain intact.

## 2026-12-03 — ND-A06: draft implementation and exact evidence

[English](ND-A06-IMPLEMENTATION-EVIDENCE-2026-12-03.md) · [Türkçe](ND-A06-IMPLEMENTATION-EVIDENCE-2026-12-03.tr.md).

The approved development request produced draft code in NextDeveloper #14, NextProject #2 and NextCouncil #4. Security corrections and an opt-in canonical NextRoadmap proposal broker have passing CI; Council has an isolated advisory pilot with passing local tests. ND-A06 records precise SHA/test evidence and explicit remaining project membership, durable authority, real canonical review handover, actual Council gate and full institutional delivery acceptance. Previous dated findings remain historical; no merge or live deployment.


## 2026-12-03 — evidence-driven improvement of existing modules

[NSUP-A01](../NextSupport/ANALYSIS.md) records the founder's request to use NextSupport as the intake for current software evaluations across NextLife. Relevant support and voluntary experience evidence becomes an additional authorized Analyst input, distinct from NextVoice's broader institutional needs and the operator report. Group issues with justified provenance, link existing tasks/projects or propose new ones when warranted; no automatic development authority. The Test Specialist uses relevant authorized support evidence to verify the corrected user scenario. Preserve all twelve-role review/release gates. After release, comparable follow-up via NextSupport and independent NextResult outcome assessment close the improvement loop. This is analysis only; no new integration or verified benefit.

## 2026-12-04 — Delivery Orchestrator as the first factory stage

The **Delivery Orchestrator** starts the NextDeveloper software workflow, not the whole institutional project. The [NextProject Project Orchestrator](../NextProject/ANALYSIS.md) owns overall phases, calendar, priorities, accountable people and the authorized delegation of the software work package. Never create a second institutional project record.

1. **Receive and validate:** load an authoritative, versioned work-package context with institution/project ID, need, authorized boundaries, responsible human, references and constraints; reject stale/unverifiable or out-of-scope context. A synthetic or manual path is labeled and must not fabricate a NextProject authorization.
2. **Plan delivery:** select and sequence the approved specialist stages, dependencies, input/output requirements and gates for this work. Identify what is missing and who must resolve it. The Orchestrator coordinates; it does not perform the Analyst's domain analysis or approve itself.
3. **Open the Analyst step:** pass permitted context and analysis destination, then await the version-bound human/authority review required by the process before advancing. A stage being technically complete is not evidence that its decision gate was met.
4. **Return status:** send what is pending, blocked, accepted or delivered with exact references to NextProject; request a project-side decision for material scope, resources or plan changes. On retries use a stable handoff key to prevent duplicate execution and preserve history.

Proposed acceptance: a non-software project never invokes the factory; a mixed project invokes it once for the selected software work package; stale scope prevents advancement; replay creates no duplicate; a specialist cannot bypass authorized review or edit the parent project. NextFlow is optional coordination infrastructure, not a new source of business authority. Analysis only.

### Delivery Orchestrator uses NextCode for local and remote Git

The Delivery Orchestrator coordinates [NextCode](../NextCode/ANALYSIS.md) to save a versioned candidate in local institutional Git, then synchronize that exact authorized commit to the configured GitHub branch. Keep code storage and remote reconciliation in NextCode, not in NextProject. Return local/remote commit and PR references, or an explicit synchronization-pending/conflict status, to the parent software work package. Bind each permitted action to scope and revision; a push does not approve merge or deploy. Continue eligible local work during a GitHub outage without falsely reporting remote publication. Analysis only.

See the [Orchestrator role matrix](ORCHESTRATOR-ROLE.md) for the complete division of responsibilities, allowed actions, and early acceptance cases.

## Phase 1 implementation priority: Java 25 LTS migration

**Ecosystem Phase 1 — NL-JAVA25-01 (planned):** Java 25 LTS is the target standard for all Java-based NextLife modules. NextDeveloper participates as one module, not as the mandated first pilot. Non-Java dependencies and upstream components are not rewritten solely to meet this standard.

Inventory current JDK distribution/patch, compiler release, Maven toolchain, framework/plugins, CI and pinned Docker build/runtime images per target. Use a supported current Java 25 patch and align the affected references; keep a clear distinction between repository target and verified runtime. Verify compile, unit/integration tests and Docker startup and relevant workflows in isolated local/CI environments; record old and new values and rollback refs. Resolve incompatibilities on a scoped branch before adoption; coordinate execution through the ecosystem backlog and its verified module inventory. See [the framework migration priority](../NextLife-Framework/ANALYSIS.md#phase-1-ecosystem-priority-java-25-lts). No build pins or live installations were changed by this analysis.
