# NextTask — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NTASK-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P1 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextTask) · [Personal Core](https://github.com/muratdelen/NextTask-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextTask) · [Existing roadmap](README.md) · [opf/openproject](https://github.com/opf/openproject)

## What and why
Operational tasks and accountable completion. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core derived from OpenProject. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** OpenProject community edition (GPL-3.0); GitHub Issues initially for factory work.
- **HCC-specific work:** Feedback-to-task rationale, assignment and completion evidence; preserve operational vs transformation task boundary.
- **Dependencies:** NextID, NextRole, NextVoice, NextProject. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Synthetic assignment and overdue escalation; prevent dummy tasks; measure resolution time and recurrence. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 analysis supplement — accountable task lifecycle

**Scope:** Following the approved NextVoice analysis ([NV-A01](../NextVoice/ANALYSIS.md), PR #19), the founder authorized continuing the NextTask analysis. The following is a proposed design refinement, not implementation or deployment authorization. Preserve NT-01 and the existing candidate choices.

**Human need:** People need actionable institutional work to reach a responsible person, be executed on time, and demonstrably address the underlying need. Employees need clear expectations, adequate authority and resources, fair workloads and a way to report blockers. Task volume and speed alone are not human benefit.

**Observed evidence:** [Framework NextTask specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextTask/README.md) (blob `89691ae818c8e0eb96755c02a1f03a52865be5f5`); [personal app README](https://github.com/muratdelen/NextLife/blob/main/apps/NextTask/README.md) (blob `8e6cf5f49b71efd5c8d191e72e7b34e5b641dce7`); [personal NextTask-Core](https://github.com/muratdelen/NextTask-Core) exists, default branch `dev`; its actual source, license compliance, security and compatibility have not been evaluated in this review. An independent HCC NextTask repository was not accessible under the queried name. The current evidence establishes design and a personal Core/app reference, not integrated functionality.

### Sources and boundaries

- **NextVoice:** when the operational-action assessment is justified, create/link a task with the original feedback identifier, decision rationale and permitted evidence; do not create a task just to reply. Related submissions may link to one verified task without losing individual records.
- **NextProject:** authorized projects create related implementation tasks within approved scope and resources. Structural changes require NextProject governance, not a disguised routine task.
- **Institutional work:** authorized managers or workflows (NextFlow) may initiate tasks under their competence; record origin, authority, purpose and assignment. Direct and project tasks have the same accountability controls.
- **NextDeveloper:** remains the software factory; for software work link GitHub issue/PR and authorized delivery records rather than duplicating execution logs. NextTask tracks accountable assignments, not commit count.
- NextID/NextRole govern identity, least privilege and delegation; NextApproval governs approvals where required; NextMessage delivers notices; NextLog preserves audit events; NextResult evaluates material actual outcomes. NextContribution may use verified effort/contribution evidence, not automatically attribute value from task counts.

### Proposed lifecycle and responsibilities

| Stage | Required action |
|---|---|
| Requested / assessed | Record source, human need, expected result, scope, urgency, risk and feasibility; decline or redirect with reasons if outside authority or no actionable work. |
| Assigned / accepted | Competent assigner designates accountable owner and unit, priority, agreed deadline, resources, dependencies and completion criteria; owner acknowledges or raises capacity/authority blockers. |
| In progress / blocked | Owner records meaningful progress and blockers; send proportionate reminders and escalate overdue or critical work to authorized management. Do not assign blame solely from elapsed time. Reassignment preserves history and requires an accountable successor. |
| Submitted for verification | Owner records what was done, actual result, evidence, outstanding work and dependencies. A reported completion is not automatically verified completion or proof of benefit. |
| Verified / closed | Authorized verifier confirms agreed output and evidence, or returns for correction; separate output acceptance from outcome review. For material interventions route evidence and baseline/follow-up to NextResult, return permitted status and results to NextVoice/NextProject. |
| Cancelled / reopened | Record responsible decision, reason, history and unresolved need; reopen on credible evidence of failed resolution, recurrence or justified challenge; evaluate structural recurrence for NextProject. |

Prioritize safety, rights, urgency and affected people, then severity, duration, dependencies, resource capacity and expected human benefit; never use popularity alone. Critical hazards must reach competent emergency channels without waiting for a routine task. A proposed deadline policy includes due dates, actual time, pauses with reason and transparent escalations; thresholds and escalation roles are set by each institution. AI may assist drafting, categorization, dependency and workload suggestions, but accountable humans verify assignments and consequential prioritization/closure. Keep appeals, accessibility and corrections.

### Minimum record and integration contract (proposal)

Stable task ID; source type/ID and approved scope; linked feedback/project/parent tasks; issue and expected benefit; authorized requester, assigner, responsible unit/owner and verifier; priority/risk rationale; acceptance criteria and evidence references; creation, acknowledgment and due/completion timestamps; resources, dependencies and blockers; controlled status transitions, notices, amendments, reassignment/closure/reopening reasons and audit trail. Separate restricted operational evidence from submitter-visible summaries. Define retention, access and evidence minimization. Use stable IDs, idempotent source linking and events for assignment, progress, block, submitted, verified, cancelled and reopened; test retries, authorization failures and consistency. Do not expose personnel or sensitive data unnecessarily. English default with Turkish, German and Arabic selectable localization.

### Proposed acceptance and human-benefit measures (not executed)

- Information-only feedback produces no dummy task; one justified assignment is traceable to its source; duplicates do not create duplicate work.
- Authorized assignment, acknowledgment, deadline, evidence and verification work; unauthorized assignment/view/closure is rejected; blocked or overdue tasks escalate appropriately and can be reassigned with history.
- Rejected verification returns the task for correction; reopened or recurring issues retain links and reach project assessment when structural; approved project tasks remain within authorized scope.
- Outcome review records before/after evidence, affected people, recurrence, time/cost burden, access, harms and uncertainty; distinguish expected, observed and independently verified benefit. Measure assignment delay, verified resolution time, overdue/blocker handling, rework, recurrence, workload fairness and user comprehension; set exact thresholds, cases and observation windows before a pilot. Raw completion counts do not establish human benefit or individual contribution.
- Verify integrations with synthetic data and failure scenarios; investigate OpenProject Core/app version, modifications, licensing, accessibility, security, migration and portability before selecting an implementation approach.

**Next work:** Define the role matrix, permitted transitions, priority/escalation rules, event schemas and pilot acceptance thresholds. Founder retains the final analysis/merge decision; AI-assisted drafting. Responsible implementation owner and independent reviewer remain to be assigned. No deployed service, source migration or real-world outcome is claimed.


## 2026-12-03 — institutional process assistance boundary

[NV-A03](../NextVoice/INSTITUTIONAL-PARTICIPATION.md): a person's institutional-process question may need guidance alone, scoped unit support or actual operational action. Generate/link NextTask only if justified and authorized; authoritative institutional systems retain transaction and decision ownership, NextVoice retains feedback and beneficiary-visible response. Return permitted progress/evidence and assess whether the person could complete the process, not task counts. Technical help using software remains NextSupport. Full NextTask integration is proposed, not verified or authorized here.

## 2026-12-04 — operational and corrective work across participation and results

NextTask owns an executable assignment with an accountable assignee, scope, deadline, acceptance evidence and verified completion. Reuse it where a NextVoice case genuinely needs operational action, an authorized project work package needs an assignment, or a reviewed NextResult/Next Ethics finding requires corrective action. A submitted response, survey result, ethics condition, or suggested action does not automatically become a task; require the designated human or approved bounded rule. Preserve the originating record and revision with a safe reason and reference.

The case owner can follow permitted progress without learning confidential details. If OpenProject is used for planning, distinguish schedule/work-package metadata from the authoritative assignment; do not sync the same editable task in both directions. Project approval, data-use permission, formal ethics decisions and independently measured benefit remain outside task completion. Proposed tests: identical handoff creates one assignment, canceled or revised source is not silently executed, a work-package status does not self-certify task completion, and only authorized evidence is returned. Analysis only; no assignment or runtime change.
