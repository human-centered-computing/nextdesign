# NextVoice — current state and future analysis

Current delivery (2026-12-01): [COMPLETION.md](COMPLETION.md) supersedes the older pilot delivery limits below. Owner follow-up, renewed review, assessment correction/withdrawal and receiver propagation are implemented and verified locally. Original submission content remains immutable; full task/project execution and autonomous AI remain future stages.

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NV-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Current scoped status (2026-12-01): Local feedback/Center/representative support implemented; draft-project linkage, owner-confirmed closure and self-report evidence transfer have a local pilot; the AI gateway is assistance-only with model deferred. See [NV-A02](LIFECYCLE-AND-BENEFIT.md) and [implemented evidence](RESPONSE.md).
- Proposed priority: P1 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextVoice) · [Existing roadmap](README.md) · [surveyjs/survey-library](https://github.com/surveyjs/survey-library)

## What and why
Individual feedback and human outcome inputs. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Proposed individual-level input service. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** SurveyJS form library (MIT) or approved NextForm interface; native service for feedback lifecycle and confidential records.
- **HCC-specific work:** Response/task/project assessments, accessibility, consent, baseline and follow-up; separate personal feedback from group surveys.
- **Dependencies:** NextForm, NextTask, NextProject, NextResult. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Feedback has three assessed tracks; no unnecessary task/project; protect identities; measure response time and user success. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 decision supplement — feedback as an institutional trigger

**Decision / scope:** The founder confirmed the three-impact feedback model and authorized refining the criteria, responsibilities and tracking in the existing NV-A01 analysis. NextVoice is the institutional entry and trigger point for individual problems, notices, requests, wishes, complaints, ideas, objections and other feedback, not merely a collection system. This is analysis/documentation approval, not authorization to develop or deploy. The existing milestones, measurement use case and candidate choices are preserved.

**Existing evidence reviewed:** [NextVoice specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextVoice/README.md) (blob `2176c634c02cca07fc4f5d9505e7584a1a7b91da`), [NextTask specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextTask/README.md) (blob `89691ae818c8e0eb96755c02a1f03a52865be5f5`), [NextProject specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextProject/README.md) (blob `753d429bdb2c4d0df59646faba442bf758facf44`), [NextResult specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextResult/README.md) (blob `9eb4a11e5cda0b15592e69715d8df1c101964983`), and [participatory-governance research](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextAgora/article/participatory-governance-to-institutional-transformation). These establish proposed architecture, not deployed functionality or empirical results. This supplement operationalizes the already documented model rather than creating a new project.

### Three independently assessed impacts and routing criteria

| Impact | Trigger / decision criterion | Responsibility and closure |
|---|---|---|
| 1. Information / response | An informational question, notice or request can be satisfied with a meaningful factual answer; assess this track for every feedback, including when action is needed. | Responsible institutional unit records a reasoned response; NextMessage is the proposed communication channel. Close an information-only case after recorded delivery and documented no-task/no-project decisions; enable correction or reopening. |
| 2. Operational assignment | The problem needs concrete action within existing authority, processes and resources and has an identifiable responsible unit. | Responsible unit confirms the assignment; NextTask owns task ID, assignee, due date, progress, outcome and completion evidence. Return status to NextVoice; completing a task does not by itself resolve the underlying problem. |
| 3. Transformation project | Validated recurring/structural deficiency, cross-unit root cause, persistent failure after routine remedies, or need for a change to infrastructure, policy, technology or organizational process. A single serious credible structural issue may qualify; popularity or an arbitrary count must not be a gate. | Authorized institutional owner evaluates a project candidate in NextProject; requires documented need, linked source feedback, affected people, baseline, alternatives, risks, resources, owner and expected human benefit. Project launch requires separate human authorization, e.g. NextApproval; decline or defer with recorded reasons. |

All three assessments are mandatory for actual feedback, not all three actions. Task and project tracks may run in parallel; an urgent case should be escalated promptly without waiting for clustering. No artificial tasks, automatic project launches, or closure merely because feedback was forwarded. Individual outcome-measurement inputs remain separate and do not automatically create cases.

### From repeated deficiencies to project candidates

1. NextVoice registers each individual submission and provides an authorized case ID and status. Record topic, affected service/unit, reported problem, urgency, evidence references and visibility; collect only the necessary personal data.
2. Triage: a responsible unit verifies classification, redirects misrouted submissions, handles urgent safety/rights cases through competent channels and documents each impact decision. AI may suggest language support, categories and related cases via NextAI, not make consequential decisions.
3. Correlate related submissions by affected service, problem/root-cause hypothesis, location/time where justified, recurrence, severity, burden and unresolved remedies. Human validation is necessary to avoid merging unrelated problems or suppressing minority reports. Preserve each original record and its own response; expose only permitted, minimized aggregate evidence.
4. Escalate justified structural clusters to a project candidate, without a fixed universal frequency threshold. Define service-specific recurrence windows and risk/benefit thresholds with affected people and accountable owners before a pilot; record rationale even for a single severe case. Where a project already addresses the issue, link to it rather than duplicating the project; document whether additional action is needed.
5. Route operational work through NextTask, project governance through NextProject/NextApproval and communication through NextMessage; NextFlow may coordinate the authorized transitions. NextVoice retains the original feedback and links; modules remain independent systems of record.
6. Return authorized progress, reasons, assigned unit, task/project status, outcomes and appeal/reopening options to the submitter. Use NextResult to evaluate actual outcomes from individual follow-up, appropriate NextVote collective data and verified institutional evidence; Next Human AI may provide a human-benefit/rights review where warranted, without replacing institutional authority.

### Traceability, detection and safeguards

Track states such as received, under assessment, assigned, waiting for decision, response delivered, resolved, closed with reasons, and reopened; track each impact separately as pending, not needed (reason required), accepted/linked, in progress, completed, deferred or escalated as applicable. Store stable feedback/assessment/link identifiers, reasons, timestamps, responsible human/unit, references, decision/approval history and safe submitter-visible views. Prevent duplicate actions through validated linkage and idempotent integration; preserve audit events in NextLog. Access and retention rules must be defined and validated before implementation; keep identities and sensitive content protected; do not publish raw case data. Localization must support English default and Turkish, German and Arabic selectable languages.

### Proposed acceptance and human-benefit tests (not executed)

- Information-only submission: delivered answer, clearly documented task/project not needed, no fabricated work.
- Actionable one-off issue: assigned NextTask item, owner/date/evidence, status returned; no unwarranted project.
- Repeated structural issue: multiple distinct records linked to one candidate; human review verifies correlation; separate project approval before launch; immediate tasks remain possible.
- Single credible high-impact issue: promptly escalated even without repetition; no popularity bias.
- Unrelated similar wording, duplicate/spam, misclassification and challenge cases: prevent false grouping and duplicate work, preserve genuine reports and corrections.
- Confidential case and outcome-only measurement: enforce access and purpose separation; no unnecessary case creation or identifiable public disclosure.
- Completed intervention: linked baseline/follow-up and NextResult assessment of problem recurrence, response/resolution time, accessibility, affected people’s actual time/cost burden and adverse impacts. Measure classification errors, routing delay, incomplete assessments, resolution/reopening rates and user understanding; stratify where lawful and methodologically justified. Define thresholds, samples and measurement windows before testing. Counts of closed submissions, tasks and projects do not establish human benefit.

**Next work:** Specify the role matrix, event/interface contracts, data/privacy model, escalation rules and service-specific measurable decision criteria with authorized stakeholders; then obtain separate implementation authorization. AI-assisted analysis refinement; founder authorization for documentation recorded on 2026-11-29. Independent reviewer and implementation owner remain to be designated; no service, deployment or tested outcome claimed.

## 2026-12-01 authorized pilot and updated delivery sequence

**Current status:** Verified local submission/own-tracking pilot; positive-feedback and organizational routing extensions are Authorized / In progress, not deployed. This dated supplement records later explicit human authorization to implement locally and publish the scoped code/configuration. It supersedes the earlier “analysis only / not started” description only for the completed pilot scope. The three-impact model and existing plan IDs NV-A01 / NVOICE-01 are retained. Production rollout and independent acceptance are not implied.

### Phase and ownership decisions

| Phase | Scope | Current status |
|---|---|---|
| NV-P01 | Sign in through NextID; submit individual feedback; obtain a tracking number; inspect only one's own list/detail | Verified in local Docker and through canonical HTTPS; status currently `RECEIVED` |
| NV-P02 | Add appreciation and thanks as feedback kinds; optional NextOrg unit/program selection; unselected submissions go to the institution's central feedback pool | Authorized / In progress; backend draft exists locally, but these extensions are not in the deployed/pinned pilot and no end-to-end delivery is claimed |
| NV-P03 | Reasoned response and, where warranted, operational assignment through NextTask | Planned / Deferred from the current implementation scope; preserve each assessment and no-action reasons |
| NV-P04 | Validated individual or recurring structural issues become an authorized NextProject candidate; actual human benefit evaluated through NextResult | Planned / Deferred; no automatic project launch, universal count threshold or claim of institutional transformation |

**Current source and proof:** [NextVoice ff6be14](https://github.com/human-centered-computing/nextvoice/tree/ff6be1486d9a7f85ba4fea453386e00536f78c38) implements the initial Java 21/Spring/PostgreSQL API (10 initial service tests); [NextLife 034e8a8](https://github.com/human-centered-computing/nextlife/tree/034e8a899a979941335f9f2966edbc1d9ed6459d) contains the shared form and personal tracking workspace. [NextConfig f29c7c7](https://github.com/human-centered-computing/nextconfig/tree/f29c7c7402e2f36340e05845ea8bb7309949877b) pins sources, configures Docker and provides [the live synthetic check](https://github.com/human-centered-computing/nextconfig/blob/f29c7c7402e2f36340e05845ea8bb7309949877b/scripts/check-nextvoice.py). The latest shared frontend suite has 38 tests across features; do not attribute that whole count to NextVoice. Source is on development branches; no new main merge or production release is claimed.

The live test verified real NextID Authorization Code + PKCE/MFA flow, HTTPS submission, PostgreSQL persistence, duplicate-retry protection, changed-content conflict, own list/detail, another principal's denial and anonymous/wrong-audience rejection. Only synthetic submissions and a temporary identity were created and removed. English, Turkish, German and Arabic feature text exists. No manual usability/accessibility audit, response/task/project integration, submitter correction/editing, status progression beyond `RECEIVED`, representative satisfaction measurement or independent review is claimed.

### Positive experience and institutional routing requirements

- Appreciation and thanks are first-class positive feedback types, alongside problem/suggestion/request/complaint/objection/other. They provide qualitative satisfaction signals. Their count is not a satisfaction score, representative sample or demonstrated institutional benefit.
- The user may select an active, selectable NextOrg unit or program from the configured institution. No selection explicitly targets that institution's central feedback pool. Institution identity comes from trusted configuration/scope, not caller-controlled ownership fields.
- NextOrg remains the organization system of record, initialized from institution metadata in NextConfig. NextVoice must not maintain an independent hardcoded Harran unit list or grant organizational viewing/management rights to all feedback authors.
- Before deploying NV-P02, implement least-privilege service-to-service target lookup behind the authenticated NextVoice API. A defined role alone is not an implemented connector. Missing/inactive/wrong-institution targets must be rejected; a selected target must not silently become central when the catalog fails. Central submissions must remain possible when NextOrg is unavailable. Repeated idempotent submissions preserve the original target snapshot rather than creating duplicates or changing historical destinations.
- Keep a safe unit-name/type snapshot and stable target ID on feedback so later organizational changes do not erase routing context. That target never grants access to another person's feedback. Review retention and minimized aggregation before satisfaction reporting.

### Next acceptance gate

Implement NV-P02 through reviewable product/configuration commits, add positive types and optional searchable selector in all four languages, persist the destination through a forward-only database migration, and test central fallback, valid program/unit, inactive ancestor, cross-institution scope, catalog outage, retry and historical snapshots. Repeat the own-record isolation checks. Then independently review before changing the local deployed baseline. The prior three-impact assessment acceptance criteria remain proposed until NV-P03/NV-P04 are implemented; no task/project is fabricated in the pilot.

Human benefit remains expected. Define participant scope, baseline, accessibility/error measures, response burden and a review window with an accountable owner; do not equate completed software or positive submission counts with verified impact. Independent reviewer and institution operational owner remain unassigned. AI-assisted analysis and implementation are disclosed.

## Later 2026-12-01 draft publication update

The existing appreciation/thanks and optional unit-routing backend prototype is now published for review at [NextVoice draft 4b81209](https://github.com/human-centered-computing/nextvoice/tree/4b81209bf12ec6dd54057ef3820b794d8af0bbcc). Fourteen synthetic backend tests pass. This is not the institution-pinned/deployed pilot; source pin remains ff6be14. The prototype still forwards the user's token to the directory and therefore does not satisfy the planned least-privilege service-reader design for all feedback authors. Selector UI, service identity, institution settings and full end-to-end acceptance remain pending. Publishing the draft does not complete NV-P02 or authorize migration/deployment.

## NV-P02 execution stage

The requesting human asked for analysis review followed by implementation. [NV-P02 implementation record](NV-P02-IMPLEMENTATION.md) specifies the current requirements, least-privilege integration, migration and planned checks before the next code changes. Status: Authorized / In progress; prior deployed source and pending broader phases remain as recorded above.

Current delivery: NV-P02 and the authorized NextVoiceCenter slice are implemented in local Docker. See [executed evidence and scope](NV-P02-IMPLEMENTATION.md#executed-local-evidence--2026-12-01). Registered-user on-behalf creation, exact five Center permissions and owner-visible resolution history are included; task/project integrations remain pending.

NextVoiceResponse: Center-appointed unit representatives now have a scoped support workspace. See [authorization and evidence](RESPONSE.md). Final user response/closure remains in Center.

## 2026-12-01 — NV-A02 lifecycle and benefit decision

The user requested direct or unit-assisted Center response, new/existing NextProject linkage, an owner closure request with a 10-point usefulness response for NextResult, and later NextAI automation with reduced routine human work and accountable ethical oversight. [NV-A02](LIFECYCLE-AND-BENEFIT.md) defines proposed contracts, separate closure/rating states, privacy, self-report limitations and staged acceptance. This is analysis authorization; these new integrations are not implemented. Existing direct resolution is not yet owner-confirmed closure.

## 2026-12-01 — authorized local implementation

[Delivered pilot, source revisions and executed evidence](LIFECYCLE-IMPLEMENTATION.md). Draft-project linkage, owner closure/usefulness and NextResult transfer are active locally. NextAI remains assistance/human review with model connection explicitly deferred by the user. Earlier analysis remains historical planning; the execution record identifies remaining stages.

## 2026-12-02 — feedback-to-factory analysis handoff

The founder reaffirmed the three-impact feedback model and the grouping/linkage of relevant feedback in NextProject. For software-related transformation needs, the next stage uses authorized project context as the input to the NextDeveloper Analyst, whose canonical output belongs in NextRoadmap. This is not an automatic conversion of every feedback into software; original submissions, individual responses and ownership remain in NextVoice. The [system-wide analysis](../NextLife-Framework/ANALYSIS.md) and [NextProject analysis](../NextProject/ANALYSIS.md) separate the already tested linkage pilot from the founder-described factory handoff and unpublished local changes. No new implementation or independent verification is claimed.


## 2026-12-03 — software evaluation intake boundary

[NSUP-A01](../NextSupport/ANALYSIS.md) clarifies the founder's decision to collect evaluations of existing NextLife software through NextSupport. NextVoice retains broader institutional/social feedback, its three-impact assessment and its existing voluntary benefit declaration. Route software-operation/experience feedback through the appropriate support workflow using authorized source references without duplicates; do not suppress concerns or auto-transfer confidential case data. NextResult can combine distinct authorized evidence streams without double counting. No change to the existing NextVoice workflow or implementation authorization is implied.


## 2026-12-03 — feedback response evaluation versus software support

The user explicitly distinguished NextVoice feedback and evaluation of **the answer or solution received** from NextSupport's assistance using existing software and evaluation of the software/support experience. [NSUP-R06](../NextSupport/ANALYSIS.md#2026-12-03--evaluation-object-boundary-with-nextvoice-nsup-r06) defines the routing and evidence boundary. NextVoice retains the original feedback, response versions, response/task/project assessments, owner acceptance/reopening and optional 1–10 usefulness statement of the specific response/solution under [NV-A02](LIFECYCLE-AND-BENEFIT.md). A defect or usability assessment of the NextVoice application itself goes to NextSupport, not the NextVoice response-rating workflow. A mixed case uses authorized references without duplicates. Preserve the distinct scales, denominators and meaning in NextResult. No change to implementation or existing closure semantics; analysis only.


## 2026-12-03 — information, institutional process assistance and project participation

Founder clarification: [NV-A03](INSTITUTIONAL-PARTICIPATION.md) defines four use contexts: inform the person; help with institutional work processes (including actual warranted operational action through NextTask); form transformation projects from validated deficiencies; and collect individual feedback about existing projects before/during/after delivery. These are contexts, not a fourth mandatory impact. Preserve the three independent response/task/project assessments and NV-A02 owner-confirmed closure, optional response/solution usefulness and corrections. Institutional process guidance is not technical software help (NextSupport). Existing project linking is documented in the local pilot, but direct project-context intake and invitation/measurement extensions require separate verification and authorization. The supplement includes scope, requirements, acceptance tests and development sequence, preserving completed evidence.
