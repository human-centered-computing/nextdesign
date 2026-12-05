# NextFlow — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NFLOW-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P1 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextFlow) · [Personal Core](https://github.com/muratdelen/NextFlow-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextFlow) · [Existing roadmap](README.md) · [thingsboard/thingsboard](https://github.com/thingsboard/thingsboard) · [flowable/flowable-engine](https://github.com/flowable/flowable-engine) · [temporalio/temporal](https://github.com/temporalio/temporal)

## What and why
Business process automation and durable workflow. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core derived from ThingsBoard, an IoT platform; weak fit for general human workflow. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Compare Flowable (Apache-2.0) for human/business BPMN, Temporal (MIT) for machine execution; ThingsBoard only for IoT if suitable, verify edition/license.
- **HCC-specific work:** Versioned workflow/event/state ownership, human pauses, retry/compensation and explicit connectors; do not build competing engines for Approval.
- **Dependencies:** NextApproval, NextTask, NextIntegration. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Test restart/replay/recovery and pause; measure delays and unhandled exceptions. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 analysis supplement — configurable cross-module orchestration

**Scope:** Founder authorized continuation after NextApproval (#24). Preserve NFLOW-A01, NF-01 and prior decisions. NextFlow coordinates business processes and automation across NextLife; this design proposal does not authorize code, deployment or any operational workflow.

**Evidence:** [Framework NextFlow](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextFlow/README.md) (blob `f3ed8de9efa94ae9332faf0f3f39497d8da934dc`), [NF-01](README.md) (blob `407908c7f2678885bb66ae21152d9b4f09230689`), [NextApproval](../NextApproval/ANALYSIS.md) (blob `2508b7c927b2655c18f2da39f07741bb2a9e21d8`), [NextIntegration](../NextIntegration/ANALYSIS.md) (blob `a973581700ef5790b752b72dd8fe8d55fe038aa7`), [personal app README](https://github.com/muratdelen/NextLife/blob/main/apps/NextFlow/README.md) (blob `adbbb2c3da0aa68003f7024f7b3ab95d66e6d2d2`). [Personal NextFlow-Core](https://github.com/muratdelen/NextFlow-Core) exists, default branch master; prior analysis describes a ThingsBoard-derived Core. Source/licensing/runtime suitability not verified; independent HCC NextFlow repository was not accessible by queried name. No integrated operational service established.

### Human need and ownership

Reduce handoffs, repeat data entry, waiting, lost requests and opaque processes while preserving people's ability to understand, intervene and appeal. NextFlow owns **workflow definitions, versioned execution state, transitions, waiting, recovery and coordination**, not the business decisions or authoritative records of connected modules.

| Module | Responsibility |
|---|---|
| NextVoice / NextForm / NextVote | Authorized intake, forms, typed feedback/collective information or decision events |
| NextRole / NextID | Identity, scoped access, eligibility |
| NextApproval | Binding approval and exact scope/revision/conditions; NextFlow requests and waits, never approves on its own |
| NextTask / NextProject | Operational assignments and project lifecycle; NextFlow references their authoritative states |
| NextIntegration / NextAI | External/provider-neutral connectors and AI calls under approved scope; NextFlow does not embed provider credentials or decision authority |
| NextMessage / NextLog / NextMonitor | Notifications, audit events and operational visibility without exposing protected data |
| NextResult / Next Human AI | Actual human outcomes and specialist human-benefit oversight; workflow completion is not verified benefit |

### Definition and execution lifecycle

1. **Design:** Authorized process owner maps trigger, typed inputs, beneficiaries, required outputs, steps, role permissions, branches, parallel/join rules, deadlines, escalation, human decision points and exception/compensation path. Define purpose, proportionality, privacy and outcome indicators. Consider a visual flow designer backed by versioned, validated definitions; candidate feature, not implemented.
2. **Review and activate:** Test decision paths, authorization, recovery and misuse with synthetic data. Obtain separate authorized approval for definition/version and rollout scope. Pin running instances to an approved version; migration requires explicit safe mapping and authority. A workflow definition cannot confer permissions or choose its own approvers.
3. **Trigger and run:** Accept authenticated manual, scheduled or event-based triggers (e.g. a form/feedback submitted, approved action or due date) within configured scope. Validate inputs, correlation ID and idempotency key; no duplicate task/project. Execute service steps, human tasks or AI-assisted preparation; support sequential, conditional, parallel and waiting states. No automatic consequential action without required authorization.
4. **Human checkpoints:** Request NextApproval or assigned human NextTask action; persist waiting state. Advance only after receiving and validating current effective approval bound to the exact action/revision and confirmed prerequisite state. Reject stale, revoked, missing or wrong-scope approvals. Delays lead to notices/escalation, not automatic approval.
5. **Recover and control:** Durable state/checkpoints, transactional outbox or equivalent, authenticated events, bounded retries/backoff, deduplication, ordering/version checks, timeout and dead-letter/reconciliation. Distinguish retryable failure, blocked, paused, cancelled and terminal errors. Provide authorized pause/resume/cancel, human intervention and audit, explicit safe compensation for reversible external effects; do not claim arbitrary external rollback or retry unsafe side effects. Reconcile after outages before further actions.
6. **Complete and learn:** Confirm required outcome records, send permitted status to origin and affected people, preserve trace, and request NextResult evaluation when material. Mark workflow completed only when defined steps are satisfied; keep independent outcome/benefit status. Review delays, failure and harm; revise and reapprove definitions rather than silently rewriting active instances.

**Illustrative workflow:** NextVoice feedback event → assess three impacts separately → reasoned information via NextMessage → create justified NextTask and/or NextProject candidate → when required, wait for exact NextApproval authorization → track authoritative module results → return status → eligible NextResult outcome review. No forced task/project, no fourth mandatory feedback action and no launch merely because an event was received. NextFlow coordinates, each module retains decisions and records.

### Technology assessment and boundary

Preserve the prior options: a simple Java state machine for limited initial cases; Flowable as a candidate human/business workflow engine shared with NextApproval (avoid duplicate engines); Temporal as candidate durable machine orchestration; ThingsBoard Core only where IoT/event automation is appropriate. Compare exact versions, licensing/dependencies, human modeling and intervention, durable execution semantics, portability/export, scaling, security, maintenance and cost, failure behavior and integration. No final choice or migration authorized. Workflow definitions remain provider-independent; use NextIntegration for external contracts.

### Minimum workflow records and security

Definition ID, approved immutable version and scope, owner, trigger schema, role and policy references, step/transition/rule definitions, deadlines, decision/approval references, exceptions/recovery plan. Instance ID, origin/correlation/idempotency references, definition version, current state/step sequence, authorized task/project/approval links, execution attempts and timestamps, retry/block reason, audit reference, terminal state and outcome link. Do not duplicate private source payloads; use protected references and least privilege. Validate all incoming events and authorization server-side; protect secrets, retention and logs; reject replay/out-of-order or unauthorized transitions. English default and Turkish, German, Arabic selectable.

### Proposed acceptance and human benefit (not executed)

- Model a simple feedback flow, parallel task/project case, sequential approval and conditional branch; correct ownership and no unnecessary action. An authorized version is reproducible; pending, failed, revoked and changed approvals never advance.
- Simulate crash/restart, duplicate/reordered events, transient and permanent failures, retry exhaustion, cancellation, pause/resume, unauthorized actions, data exposure and partial external effects. Recover or block with reason, without duplicate business actions or fabricated success.
- Review visual/model accessibility, error understanding, user status access, audit and human correction; confirm provider replacement does not change declared workflow semantics.
- Compare baseline to pilot on end-to-end time, time spent waiting/manual re-entry, lost or duplicate requests, blocked resolution, incorrect routing, accessibility, errors, staff burden and harm, recovery and cost. Define measurable service-specific thresholds and observation windows before testing; NextResult verifies actual benefit. Automation volume and speed are not proof of benefit.

**Next work:** Define workflow and event schema, role/permission/approval contracts, recovery and version migration policy, engine comparison ADR and synthetic cross-module pilot. No selected technology, real data, runtime or acceptance result. Founder retains final merge decision; independent reviewer and implementation owner remain pending. AI-assisted analysis.

## 2026-12-04 — orchestration of the participation, ethics and reporting handoffs

NextFlow coordinates versioned events and waits; it does not select authority, judge human benefit, decide disclosure, or become the source of truth. The following are proposed reusable patterns from the current design, not active jobs.

- **Consultation:** authorized NextVote round closes → approved aggregate finalized → NextReport drafts the exact round/version → await the required review → release only if the audience and time policy allow. A consultation close alone does not approve a report or revise a project.
- **Protected data:** NextData receives a scoped use/export request → require Next Ethics review when policy applies → resolve any formal NextApproval gate → return an auditable result to NextData for independent enforcement. Hold on missing approval, source permission, audit durability or applicable recipient scope.
- **Outcome report:** NextResult makes an authorized assessment version available, or an authorized analyst requests a descriptive report → NextReport validates the exact inputs and prepares a draft. Keep human outcome review and publication separate. A failed or out-of-date data input is not a success or a zero result.

Every event carries institution, source/revision, required decision references, correlation and deduplication keys; no raw responses or report contents in orchestration payloads. Design pause/resume, retries, visible block reasons, independent release-time authorization and rollback/withdrawal handling where applicable. Synthetic acceptance includes duplicate close events, report revision after approval, expired publication window, and data authorization revoked before delivery. Analysis only, no schedules or automation configured.
