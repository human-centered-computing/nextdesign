# NextAudit — current state and future analysis

- Plan ID: NUA-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextAudit) · [Personal Core](https://github.com/muratdelen/NextAudit-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextAudit) · [Existing roadmap](README.md) · [open-policy-agent/opa](https://github.com/open-policy-agent/opa)

## What and why
Independent verification of evidence and controls. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core placeholder without chosen license; NUA-01 design. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Native independent audit records; OPA optional policy checks, NextLog as evidence source, not approval authority.
- **HCC-specific work:** Evidence provenance, exact artifact revision, conflict checks and independent review/correction.
- **Dependencies:** NextContribution, NextResult, NextLog, NextID, NextRole. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Reject forged/replayed evidence, stale approval and self-review; measure review accuracy and burden. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-12-02 — independent Auditor stage in the factory

The founder confirmed the Auditor stage after the Test and Security specialists. NextAudit independently reviews the traceable analysis, human-centered Council decision, reuse, architecture, design, implementation, tests and security evidence for the exact proposed revision. Check conformance to approved requirements, policy, attribution, reviewer independence and evidence integrity; distinguish verified facts, untested claims and unresolved findings. Record the independent conclusion and correction requests in the existing application's audit workspace. The Orchestrator returns deficiencies to the responsible stage; material revision changes invalidate affected checks and require re-review. Audit does not replace specialist tests, the Council's human-centered oversight or human release authorization; no self-approval, deployment or verified runtime integration is implied.

## 2026-12-04 — independent assurance of data, ethics, participation and publication

NextLog records activity; NextAudit independently checks whether the authorized process and evidence support the action. Use scoped references to exact policy/record versions, documented decisions and bounded event metadata; do not copy raw datasets, named respondents or secret ballots into audit records. NextAudit does not replace Next Ethics judgment, NextApproval decisions or NextResult outcome evaluation.

| Review target | Proposed evidence |
| --- | --- |
| NextData protected read or export | Approved purpose, grantee, versioned policy, enforced scope, matching allowed/denied NextLog event; separate review if needed. |
| Next Ethics decision | Qualified reviewer, conflict/recusal handling, approved fields/recipients/window, follow-up and whether source modules enforced conditions. |
| NextVote and NextReport | Correct round and eligibility/coverage rules, report version, approved audience/time/protection level, and equivalent rules across pages, downloads and APIs. No audit access reveals individual secret answers. |
| NextResult | Provenance and correction/withdrawal handling; confirm evidence exists without claiming that assurance alone proves human benefit. |

Classify missing evidence, exception, unresolved harm and confirmed control failure separately. Refer findings to authorized owners, link remediation and verify it independently; do not silently change source records or approve your own work. Proposed synthetic tests include expired access, missing event, report-version drift and incomplete outcome evidence. Analysis only.

## 2026-12-04 — independent evidence-based audit case lifecycle

**Purpose:** determine whether a scoped action or process can be substantiated and whether it followed the applicable, versioned rules. `Audit` denotes independent examination; it is not another event log. NextLog events are one source. Compare them with authoritative records, approved scope/versions, technical evidence or qualified testimony as appropriate. A missing or conflicting record narrows the conclusion; a producer's claim or a single successful event is not conclusive by itself.

1. **Define the audit case:** select institution, process/action, period, applicable control version, evidence needed, reviewer, independence/conflicts and approval for access. State whether the review covers all records or an explicit sample; no conclusion about unreviewed items.
2. **Collect and corroborate:** obtain purpose-scoped evidence references from NextLog and the authoritative module. Check provenance, integrity, timing, version consistency and gaps. Avoid raw personal and secret-ballot material; record access and evidence coverage separately.
3. **Issue a finding:** state **compliance supported**, **exception found**, **noncompliance supported** or **insufficient evidence**, with examined scope, reasoning, uncertainty and applicable rule. Do not convert insufficient evidence into a pass, infer intent from logs, or automatically penalize individuals.
4. **Correct and independently recheck:** assign the relevant owner to respond or remediate by an approved date. Preserve objections and before/after evidence. A different qualified reviewer must be used where a conflict exists. Close only after the authorized review verifies remediation or records residual risk with reasons. NextAudit records assurance and may refer concerns; it does not rewrite logs, grant permission, validate human benefit or publish the report.

**Worked example:** Compare a NextVoice delegate's NextLog action with the originating NextApproval delegation (scope, dates and revocation), NextRole authorization and NextVoice decision record. If the approval was a Next Ethics decision, a delegation cannot authorize it. If evidence is delayed or incomplete, record that limit rather than asserting a violation or compliance. Use synthetic cases for expired authority, forged/missing evidence, rights restrictions, an unauthorized reviewer and verified remediation. Analysis only; no audit was performed against a live institution.

### Founder decision: automatic and manual audit modes

| Mode | Initiation and execution | Result |
| --- | --- | --- |
| **Automatic audit** | Run an institution-approved, versioned and testable rule on a scheduled or approved event trigger. Record scope, evidence coverage, source revision, rule version and run ID. Examples: delegated NextVoice action outside its authorized period, attempted Next Ethics approval through delegation, or a report outside its approved visibility window. | Record a passed specific control, flagged exception or insufficient evidence (including unavailable logs). Deduplicate recurring findings and send actionable exceptions to an authorized reviewer. Do not infer blanket compliance, intent or guilt, impose sanctions or edit source records automatically. |
| **Manual audit** | An authorized independent auditor selects a process, action, sample or time period, cites applicable rules and accesses approved evidence. Can start from a referral, a complaint or an automatic finding. Require independence and a documented reason where the audit policy calls for them. | Record a reasoned finding, supporting evidence and limitations, remediation owner, and follow-up. Use another qualified reviewer if a conflict exists. |

Both modes share the same case/evidence model and access rules; label the origin and distinguish automated check results from independently validated conclusions. Keep prior automated results so reviewers can explain overrides or false positives. Manual follow-up does not generate a duplicate case when reviewing the same automatic finding. Test valid and expired delegation, missing evidence, duplicate triggers, wrong institution, rule-version changes, review escalation and correction. Proposed design only: no rule or schedule activated and no live audit performed.

### NextVote objections and proposed cancellations

When an authorized NextVote workflow refers a challenged or potentially invalid event, independently examine the exact rules and event version, scoped eligibility/open-close evidence, tally verification or permitted aggregate, and any conflicting or missing NextLog evidence. Do not infer from an absent event alone, identify secret votes, alter participation or approve cancellation. Report supported finding or insufficient evidence to the competent NextVote decision authority; a decision to correct, recount, cancel or rerun is separately recorded and traced. Close audit follow-up only when the authorized disposition and its effects have been verified. Analysis only.

## Release workflow Auditor: verify the evidence and decisions

After independent testing and security review, NextAudit evaluates the proposed release candidate and the exact source commit/artifact to which the evidence relates. The Auditor does not rerun all tests or assume a log proves compliance. Independently verify that the approved acceptance criteria, relevant Next Ethics rules and exceptions, required sign-offs, test and security evidence, and any unresolved risks are traceable to the same candidate. Use NextLog for attributable events, NextApproval/NextCouncil for applicable decisions, and source records to corroborate them. Check reviewer independence and identify missing, stale or contradictory evidence.

Use automatic checks for presence, revision matching and rule-version consistency; use manual review for sufficiency, applicable exceptions and judgment. An optional Auditor-AI from NextAI can summarize authorized evidence but cannot certify compliance, accept risk, approve or deploy. In NextAudit, record the audited revision, evidence, limitations and an outcome of `sufficient`, `deficiency`, or `insufficient evidence`. The Orchestrator returns blocking deficiencies to the responsible role and requests follow-up on the corrected candidate. If the evidence is sufficient, hand the candidate and audit result to NextDevOps for release preparation. A successful audit is not release approval.
