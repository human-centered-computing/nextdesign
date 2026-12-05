# NextApproval — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NAP-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextApproval) · [Personal Core](https://github.com/muratdelen/NextApproval-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextApproval) · [Existing roadmap](README.md) · [flowable/flowable-engine](https://github.com/flowable/flowable-engine)

## What and why
Traceable human authorization. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core based on Flowable. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Flowable BPMN/CMMN/DMN (Apache-2.0); evaluate shared engine with NextFlow.
- **HCC-specific work:** Approval semantics, fresh revision binding, independent reviewer eligibility and appeals.
- **Dependencies:** NextID, NextRole, NextFlow, NextLog. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Reject self-approval, missing required human review, stale revision; measure approval delay and rework. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 analysis supplement — institutional approval and authorization

**Scope:** Founder authorized continuing NextApproval analysis after NextVote (#23). Preserve NAP-01 and earlier analysis. This is a proposed design for founder review, not implementation permission, a grant of authority or approval of any institutional action.

**Reviewed evidence:** [Framework NextApproval](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextApproval/README.md) (blob `4bc54b41d00433f47d76005b28ea3ba48b1c94d6`), [foundation plan](README.md) (blob `bb6f419bf5b0d6a5a6679323d97e53bcb0491dc7`), [NextRole analysis](../NextRole/ANALYSIS.md) (blob `5412ec85a5c2d60c8942f515bb9ba9119299c88d`), [NextFlow analysis](../NextFlow/ANALYSIS.md) (blob `415a4a28b49f7b7784cff0d1f7bd54157f4ace3c`), [personal app README](https://github.com/muratdelen/NextLife/blob/main/apps/NextApproval/README.md) (blob `6859919b2821cf63d98ea708ecbd4c0b6a8ec719`). Personal [NextApproval-Core](https://github.com/muratdelen/NextApproval-Core) exists, default branch main; prior analysis describes it as Flowable-derived. No source-level, licensing or runtime verification occurred, and an independent HCC product repository was not accessible by the queried name.

### Human need and function

Provide timely, transparent, accountable authorization when institutional work requires permission, from routine requests to projects, resource commitments, changes and publication. People should know who must decide, what is being decided, which information is needed, and how to correct or contest an outcome. Reduce unnecessary bureaucracy without removing authority, rights or independent verification.

- **NextRole / NextID:** establish and enforce eligibility, delegated competence, scope and expiry; holding a role does not approve a particular transaction.
- **NextApproval:** owns approval requests, approval policies/contracts, individual and collective decision records, conditions, rationale, validity, effective authorization and history.
- **NextVote:** collects an eligible group's opinion, selection or collective decision. When the group has formal authority, NextApproval verifies the decision against the predeclared rules, applicable delegation and exact request scope and records the effective approval. A survey or advisory vote is not authorization.
- **NextFlow:** orchestrates sequential, parallel or conditional approval steps and notifications/retries. NextApproval owns decision semantics; no competing workflow engines.
- **NextTask / NextProject:** execute only actions within the effective authorized scope; a proposed project or approved analysis is not implementation/spending authorization.
- **NextAudit / NextSecurity / Next Human AI / NextResult:** technical evidence and impact review remain distinct from permission. Where mandated, independent qualified human review must precede authorization; AI can assist preparation, not give binding approval. NextCouncil may provide human oversight if duly established and delegated, not by default.

### Proposed lifecycle

| Phase | Rule |
|---|---|
| Request | Authorized requester identifies action, exact artifact/plan revision, scope, purpose, affected people, supporting evidence, resources, expected human benefit and requested validity. |
| Determine route | Versioned institutional rules specify authorized individual/role/group, delegation, risk, conditions, mandatory reviewers, separation of duties, sequence/parallel participation, optional collective NextVote and final decision owner before review. |
| Review | Eligible humans receive relevant evidence and deadline via NextMessage; request missing information or return for correction. Record conflict/recusal, escalation, dissent and independent review where needed; protect sensitive records. |
| Decide | Approved, conditionally approved, rejected, returned for revision, deferred, or no valid decision; record reason, human identity/authorized group decision reference, exact scope, revision, policy version, conditions, time and expiry. Conditions must be verified before activation; silence or expiration is not approval. |
| Verify and activate | Validate all mandatory steps, current competence, group result, conditions and revision; issue scoped effective authorization only if all gates pass. Receiving service checks at execution time and fails closed if revoked, expired, superseded or mismatched. |
| Follow-up | Record use, amendments, revocation, expiry, appeal, and reasoned reopening; notify affected authorized parties. Material changes invalidate old approval and require new review. Preserve versioned audit history and avoid automatic authority expansion. |

The institution determines which routine low-risk actions may follow preapproved policies, what requires individual human approval, what requires collective decision or independent review, and which exceptions are legally permitted. The founder's current final authority for internal roadmap documentation is scoped to this planning workspace; do not infer blanket institutional powers or waive mandated independent review. No risk thresholds, legal authority or delegation rules are approved by this supplement. Urgent routing must not create fabricated approval. Escalation does not make a missed deadline an automatic approval.

### Minimum records and integration

Request ID, institution, source/subject type and stable ID, immutable requested revision/scope digest, purpose and expected outcome; requester, applicable policy version, required steps and decision owners (role/group snapshot), privilege/delegation reference, evidence and review references, conflict handling; each decision/condition/reason/time/expiry; effective authorization ID, permitted action/resource, scope, expiry/revocation; appeals, amendments and use audit. Separate confidential evidence from appropriate status summaries; least privilege, retention, tamper-evident NextLog/NextAudit history and authenticated idempotent events (requested, reviewed, returned, approved, rejected, active, expired, revoked, superseded). Never require a participant to reveal a secret vote to prove collective approval. English default with Turkish, German and Arabic selectable.

### Proposed acceptance and human benefit (not executed)

- Individual, sequential, parallel and collective approval cases obey frozen policy and authorization scope; invalid group result, out-of-scope actor, expired delegation, missing mandatory review, self-approval where prohibited and AI approval cannot activate an action.
- Conditioned approval remains inactive until conditions are independently checked as required; revised artifact, revoke, timeout, duplicate delivery, replay, concurrency and service outage cannot bypass gates. Verify audit trail, notification, appeal and re-submission.
- A NextVote advisory result cannot activate an approval; a valid authorized group decision is linked without exposing secret ballots. NextFlow remains orchestration, NextRole permission, NextApproval binding decision record.
- Measure time to meaningful decision, avoidable waiting, repeated submissions, rework, unauthorized or inconsistent decisions, accessibility, requester comprehension and harms; compare with baseline and set scope-specific targets before pilot. NextResult examines actual subsequent outcomes; faster approval and higher approval counts are not human benefit by themselves.

**Next work:** Define approval policy/role matrix, separation-of-duties rules, group authority and version-bound authorization contracts, revocation/expiry, audit and appeal schema, synthetic test scenarios. Compare exact Flowable versions and shared NextFlow engine versus alternatives before selecting technology. Implementation owner and independent reviewer remain to be designated. AI-assisted analysis; no operational approval engine, deployed gate, tested result or rights change is claimed.

## 2026-12-02 — factory release authorization

The founder confirmed the final Human Approver stage after independent audit and NextDevOps release preparation. NextApproval records an authorized human decision on the exact candidate artifact/configuration revision, reviewed reports, risks, scope and conditions. Approve only within the stated deployment scope; then Orchestrator dispatches authorized deployment to NextDevOps. Correctable deficiencies return to the relevant specialist; rejection stops the proposed release. Pending review, changed revision, unfulfilled conditions and revoked approvals cannot activate deployment. The earlier NextCouncil analysis-stage approval is distinct and does not substitute for final release authority. This is a design clarification, not active enforcement or authorization of any particular release.

## 2026-12-04 — ethics decisions, data access and report release

[Next Ethics](../NextEthics/ANALYSIS.md) is the business workspace where designated people review personal-data sharing and other ethics cases. NextApproval supplies the common version-bound decision record where required, without a duplicate review screen or an automatic grant. A scoped NextData grant/export and a [NextReport release](../NextReport/ANONYMOUS-OUTCOME-PUBLICATION.md) are distinct objects: approval for one does not approve the other.

| Object | Bind the approval to | Enforced by |
| --- | --- | --- |
| Data access or export | Institution, dataset/source version or applicable policy, requester and recipient, operation, approved purpose, minimum rows/fields, destination where applicable and expiry. Preserve required ethics/privacy review. | NextRole applies the approved grant; NextData checks it and any source restrictions at request and export delivery. |
| Report publication or distribution | Exact report revision, protection level, audience rule and publication window. Content changes requiring review invalidate the old decision for the new revision. | NextReport enforces approved audience and time across page, download and API. |
| Project/consultation | A formal decision needs a separately authorized scope. NextVote consultation aggregates inform it but never grant project launch, expenditure or publication. | Authoritative business module, with NextFlow coordinating only authorized steps. |

Proposed tests: deny self-approval where independence is required; hold on expired, revoked or revised decisions and unmet conditions; one protected audit link per decision without raw personal values; a valid report approval cannot open the source dataset. Analysis only; no live decision or permission.

## 2026-12-04 — approval inbox and NextNotify handoff

**Founder direction:** When a valid request is submitted for someone's approval, it appears immediately in that authorized approver's NextApproval inbox. NextNotify also sends a notification. The inbox is the authoritative work list; notification delivery or reading is not required to see or decide the request and never counts as a decision.

| View | Proposed behavior |
| --- | --- |
| **Pending my approval** | Show only actionable requests for the current authenticated person or their legitimately assigned role/group; apply institution and scope. In a sequential workflow show it as actionable only when the person's step opens; in a parallel step expose it to the authorized assigned reviewers simultaneously. Separate pending and overdue; never auto-approve on a deadline. |
| **Requests I submitted** | Show permitted status, due date if defined, pending step, decision reason or requested correction and permitted source link. Do not disclose confidential review notes or a secret vote. |
| **Decision history** | Show authorized past decisions, conditions, timestamps, affected version and reasons. Read, dismissed or delivered notification states are not approval states. |

The canonical request stores a stable ID, exact object/revision, purpose, requester, authorized approver/step, relevant evidence, status and decision history. Starting a step persists the actionable request and a reliable event together; [NextNotify](../NextNotify/ANALYSIS.md) consumes the event idempotently and sends a minimal notice with a secure deep link to that request. On opening, NextApproval rechecks current assignment and access. Retrying or missing a notice cannot duplicate the request or leave an unauthorized person able to decide. Reassignment, revocation and completion invalidate stale actions and update the inbox; retain history and notify only still-authorized recipients. Explicitly authorized reviews may approve, return for correction or reject, always against the exact scope and version.

**Example:** A data-sharing request initiated in Next Ethics appears in the assigned reviewer's NextApproval list and opens the matching review context. A notice must not include identities, protected evidence or raw data. NextApproval records the binding decision when the policy requires it; NextData acts only on an effective approval. NextFlow may coordinate ordered steps but does not create authority.

**Proposed acceptance:** after a successful request creation an authorized reviewer can see it without receiving a notice; a NextNotify outage queues a retry without losing the request; duplicate events generate one notice per recipient and event; a notice copied to an unauthorized person cannot open or approve the request; stale/expired/reassigned links cannot authorize a decision. Analysis only: no active approval, notification or permission change.

## 2026-12-04 — approval ordering, deadlines and delegation

**Recommendation:** use the simplest route that satisfies independent review and authority. Store the route, voting rule, mandatory reviewers, deadlines and handling of exceptions as an approved version. A request binds the exact scope and version being considered and the applicable route; NextFlow coordinates, NextApproval owns the effective decision, and NextNotify informs the right people without disclosing protected details.

| Pattern | Use it when | Completion rule |
| --- | --- | --- |
| **Single step** | One designated person holds the required authority and no independent review is necessary. | That person decides. Opening or acknowledging the request does not count. |
| **Sequential** | A later decision depends on a prior decision, or evidence is required before final authorization. | Open each step only after the required earlier step is resolved positively. A request for correction stops advancement and returns reasons; material scope/version changes invalidate affected approvals. |
| **Parallel** | Independent reviews can start from the same frozen request version (for example finance, technical feasibility and privacy). | Wait for every mandatory review by default. Use a quorum only where the institution explicitly approved it; never use a numerical majority to bypass a mandatory independent check or unresolved protection condition. Record dissents and blockers. |
| **Hybrid** | Several independent reviews inform one final decision. | Open the final decision only after the required parallel inputs are complete and conditions are satisfied. Example: privacy/necessity and data-owner review run concurrently; the designated authorized person then decides on the exact data-sharing scope in the Next Ethics workspace. |

**Time and escalation.** Set a due date per step or per request under approved institutional policy; define the working calendar/time zone and rules for pauses, holidays and extensions. Do not assume a universal response time or substitute an internal deadline for a statutory one. Send a reminder before due date, mark the open step overdue at deadline and escalate idempotently to a designated coordinator or authorized alternate. An expired or overdue request is not approved. Pause, extend, reassign or expire only under the explicit policy; record actor, reason and timestamps, show the status to permitted parties, and distinguish waiting for correction from waiting for a reviewer.

**Delegation.** Use formally recorded, time-bounded delegation: original role/grant, named delegate, institution, eligible action, risk/scope limits, start/end, approving authority and exclusions. Prefer a previously designated alternate over ad hoc forwarding. Check the delegate's eligibility and conflicts when routing and deciding; a forwarded notification is not authority. Neither self-approval, onward delegation nor bypassing separation of duties is allowed by default. Keep one effective decision per slot; reassign atomically when needed, prevent stale links from acting, and record who actually decided and under which delegation. If no eligible alternate exists, hold and escalate rather than choose somebody automatically.

**Policy defaults for first synthetic trial:** no automatic approval on silence; no implicit quorum or delegation; one owner for escalation; independent review for higher-risk requests according to policy. Test a parallel mandatory reviewer returning a correction, revocation during review, a late decision after reassignment, duplicate reminders and a changed scope submitted after a review. No institution-specific deadlines, delegation authority, real request, notification or implementation is established here.

### Founder clarification: create time-bound delegation in NextApproval

Provide a **Delegations** workspace in NextApproval. An eligible principal can nominate an eligible NextID person and specify the institution, permitted approval categories, and required start and end date/time. Show who can act, for which actions, and the effective period; store the accountable issuer and required institutional authorization. Activate the scoped authority only during the approved window. The delegate signs in as themselves, never as the principal. Show delegated items clearly, record both the actual actor and represented role, and notify the relevant parties through NextNotify without sensitive details. Upcoming, active, expired and revoked states must be visible; allow authorized early revocation and recheck scope at decision time. No implicit onward delegation or permanent grant.

**Non-delegable personal data:** A delegation does not transfer the principal's account, profile, private records or access to any person's personal data. It does not authorize a delegate to view, edit, export, share or decide on the sharing of personal data by virtue of the delegation. Do not route a request to the delegate if action requires non-delegable access or authority; keep it pending or route to another independently authorized officer under the approved policy. A separately and directly authorized person may act only in their own capacity, with a distinct decision record, not using the delegated authority. Do not expose protected information through the inbox, notification, linked evidence, search or download.

Proposed acceptance: ordinary scoped approvals work only during the defined window; early revocation and expiry stop subsequent decisions; a delegate cannot see the principal's private records, use delegated authority for personal-data sharing, or act through a stale link; audit shows who decided and in which capacity. Product policy analysis only, not a legal determination or an actual designation.

### Founder decision: application-scoped delegation, with Next Ethics excluded

NextApproval centrally manages separate delegation entries per application: principal, delegate, institution, application, permitted process actions, and exact effective window. The principal may choose different eligible people for different applications. For example, a NextVoice delegate may handle the specifically delegated NextVoice work items during the active dates, not unrelated notices, inboxes or another application's tasks. Route actionable NextNotify notices only for active, authorized delegated process items and recheck authority when opened or acted on. A delegate never signs in as the assigning person and does not inherit private records or personal-data authority. If several entries overlap, the approved routing must specify an unambiguous responsible decision slot; forwarding or duplicate routing cannot create an additional vote or approval.

**All Next Ethics approvals are non-delegable**, including cases without personal data. Only the person directly authorized and assigned to that decision may approve in their own capacity. This exception is stricter than the general non-delegable personal-data rule. NextApproval and Next Ethics must reject a delegated identity/capacity for the decision; NextNotify must not route the approval to a delegate. If the directly assigned person is unavailable, leave the approval pending or use a separate formally authorized reassignment of the decision owner, if permitted by policy, never an automatic substitute through delegation. A central group/role grant alone does not turn a delegated action into a direct approval.

Proposed tests: different NextVoice and other-application delegates cannot act across scopes; effective dates and early revocation are enforced; only actionable scoped notices route to the delegate; Next Ethics rejects delegation even if the active delegation is broad or the case is not identifiable. Analysis only: no person, application grant or delegation was configured.

### Founder decision: self-service and authorized administrator appointment

In the NextApproval Delegations workspace, support two appointment paths:

1. **Self-service:** an authenticated person may appoint an eligible delegate for their own explicitly delegable actions, within the institution, application, time and scope limits that already apply to that person. Self-service does not let anyone grant rights they do not hold or appoint on behalf of another person.
2. **Authorized appointment:** a scoped **Delegation Administrator** role may register or revoke a delegation on another person's behalf within its assigned institution and application scope, with the governing policy and required authorization. Record the reason and notify the principal and delegate. This role administers appointments only; it does not grant business approval permissions to the administrator, bypass the principal's limits, or permit assigning themselves as delegate through their administrative ability.

Keep appointing actor, represented principal, delegate, scope, dates, authority source, reason and revocation history separate. Enforce both the personal-data exclusion and the full Next Ethics exclusion for both paths. Proposed tests: self-service cannot target another principal; an administrator cannot cross their scope, self-grant or appoint someone ineligible; authorized appointments and early revocations are traceable and time-bound. Role definition only, not assigned in a live system.

### Formal collective decisions from a NextVote meeting

A [NextVote meeting and formal vote](../NextVote/ANALYSIS.md) may supply a validated outcome linked to the agenda item and meeting decision record. Where the applicable institutional rule requires subsequent formal approval or confirmation, create the corresponding NextApproval step against the exact meeting, agenda and result revisions. Where the authorized collective decision is itself effective, record its authority and do not fabricate a duplicate approval. A consultation, missing quorum, unresolved challenge or unvalidated tally does not confer authority. Use permitted aggregate/result references, never individual secret ballots. Analysis only.

### NextVote integration: personal confirmations separate from approvals

Support a restricted participant-facing record for attendance declarations and participation acknowledgments as distinct confirmation types, alongside scope-and-version-bound decision approval. The record identifies the signer and assurance method but an identity check or signature does not change the statement's meaning. A genuine survey/election submission is confirmed only through its authorized source status and privacy-preserving proof where applicable, not an unsupported personal assertion. Store only what is necessary; never disclose a secret ballot or give auditors a link between identity and choice. Use optional or mandatory assurance according to the approved NextVote policy. No specific signature method, legal effect or deployment is established by this analysis.

## 2026-12-04 — trustworthy individual approvals: e-signature and optional ledger evidence

**Founder request:** compare electronic signatures and blockchain for reliable person-by-person authorization; continue the open [NextAgora discussion: person-by-person approvals](https://github.com/human-centered-computing/nextagora/blob/main/discussions/next-ethics/README.md#open-question-can-blockchain-support-person-by-person-approvals) ([discussion PR](https://github.com/human-centered-computing/nextagora/pull/1)). Do not conflate **identity**, **expressed intent on an exact version**, **institutional authority**, and **later evidence integrity**.

| Approach | Provides | Does not provide by itself |
| --- | --- | --- |
| Authenticated NextID confirmation with risk-appropriate step-up and protected audit record | A scoped accepted interaction by an authenticated account against a clearly displayed action/version; suitable only where approved by the institution. | The legal effects of a secure electronic signature, assurance against every account compromise, or independent public proof. |
| Secure e-signature and appropriate timestamping, where required/approved | A way to validate signer and signed content using the applicable certificate chain, status and time evidence. The signature is bound to the explicit declaration, not just a login. | Proof that the signer has institutional authority, that factual claims are true, or that every class of proceeding accepts this method. See [BTK guidance and exceptions](https://www.btk.gov.tr/e-imza-ile-ilgili-sikca-sorulan-sorular); review the applicable institutional rules before real use. |
| Permissioned NextLedger integrity evidence | An independently checkable tamper-evident commitment under reviewed consensus and governance assumptions. [NIST overview](https://csrc.nist.gov/pubs/ir/8202/final). | Real-world identity, willingness, legal signature, valid delegation, or truth of the evidence. A service posting a receipt is not the individual signing it; several validators on one host do not establish independent institutional assurance. |

**Recommended order:** make the NextApproval evidence record authoritative and test signed/version-bound decisions using the institution's approved identity and assurance method. Use a validated secure e-signature where justified and applicable. Compare a signed, restricted append-only audit trail with optional NextLedger anchoring; add the ledger only if independently administered verification provides measurable additional trust. The [existing NextLedger pilot boundary](../NextLedger/ANALYSIS.md) is reusable research evidence, not approval to deploy or a guarantee of availability.

**Candidate hybrid flow:** (1) display and freeze the exact statement (attendance, participation or decision approval), object/version, institution, authority and intended scope; (2) authenticate the actual person, verify current role and conditions, and obtain the appropriate explicit confirmation/signature; (3) retain the restricted document, signer and validation evidence off-chain with integrity, retention and correction controls; (4) if eligible, anchor only a privacy-reviewed, non-linkable commitment to that evidence, preferably batched where useful, and verify inclusion independently. Never put names, certificate contents, identifiers, ballots, protected material or easily guessable per-person document hashes on-chain. For a secret ballot, do not anchor person-linked vote/participation artifacts or timing patterns that enable correlation. Keep public-decision integrity and secret-ballot assurance as separate designs.

Record business validity and ledger evidence separately: pending, committed and independently verified are distinct; ledger unavailability does not create finality or silently bypass any mandatory assurance. Corrections and revocations use linked superseding records without treating the historical entry as current authority. All Next Ethics approvals remain directly authorized and non-delegable. NextLog records safe operation/validation metadata, and NextAudit independently checks evidence and authority. Do not leak protected material in the verification interface.

**Proposed synthetic comparison:** changed version, expired/revoked certificate or role, replay, impersonating service, unavailable timestamp/ledger, superseded approval, confidentiality and secret-ballot linkage. Compare failure detection, independently verifiable evidence, user access burden, cost and recovery against the signed-log baseline. Leave legal suitability, exact providers, cryptographic format and rollout to separate review. Analysis only; no pilot, approval, transaction or processing of real personal data.

## Next analysis review checklist — approval, formal voting and evidence

Do not treat items below as selected technology, signed policy, or implementation tasks. Resume this checklist at the next analysis review; retain unresolved assumptions and assign accountable owners before a pilot.

| Order | Decision or analysis to complete | Evidence or output for the next review |
| --- | --- | --- |
| 1 | **Map each decision type.** Distinguish sign-in, attendance declaration, verified participation, advisory response, formal election, meeting decision, and approval of an exact decision/version. Set the responsible institution/role and which assurances, if any, are required for each. Keep every Next Ethics approval non-delegable. | One matrix showing authoritative module, accountable actor, basis of authority, binding point, required evidence and what the action does not mean. |
| 2 | **Specify formal election and meeting rules.** Define membership, eligibility changes, quorum, secret/open ballot, opening/closing window and time zone, valid abstentions, invalid votes/ties, partial failure, result validation, finality and governance for setup changes. | Testable rules for a synthetic Senate decision and a standalone faculty election. No universal threshold or real election procedure assumed. |
| 3 | **Design challenges, recount and corrections.** Decide who may challenge what, filing/review windows, independent reviewer/recusal, whether publication or finality is paused, allowed recount evidence, re-run rules, outcome notification and superseding records. | State diagram from provisional result through resolved challenge and finalized result, without exposing ballot identity. Distinguish withdrawal, correction, invalidation and rerun. |
| 4 | **Compare personal assurance methods.** Decide when authenticated confirmation is enough and when secure e-signature/time evidence is required. Review institution/legal suitability, certificate validation and revocation, long-term verification, exact content/version and accessibility alternatives. | Reviewed method matrix and synthetic fixtures for a valid signature, changed content, expired/revoked credential or authority and missing time evidence. No provider choice yet. |
| 5 | **Analyze blockchain's native checks separately.** Compare transaction signing, validator consensus and application-level rejection rules with personal approval. Ask whether a ledger can verify an attestation and what additional trust exists beyond a restricted signed audit log and timestamping. | Comparison of signed-log baseline versus optional NextLedger anchoring: actual key-to-person and role binding, independent operators, visibility, cost, finality, outages/replay and recovery. Validator consensus accepts ledger transactions; it does not replace the person's consent or the institution's authorization. Maintain the open [NextAgora discussion](https://github.com/human-centered-computing/nextagora/pull/1). |
| 6 | **Protect secret ballots and personal data.** Keep identity/eligibility/participation separate from ballot and tally. Determine whether a personal receipt can safely demonstrate participation without revealing choice or allowing timing/linkage. Define authorized roster, evidence/export access, minimal off-chain custody, retention and correction, report publication and Next Ethics review. | Threat and privacy review of a synthetic case; exclude names, certificates, ballot material and linkable per-person data or commitments from the chain. Defer any assurance flow that cannot protect secrecy. |
| 7 | **Trace the whole chain without duplicate approvals.** Confirm NextVote/meeting references, NextApproval identity and approval evidence, NextLog safe event trace, NextAudit independent review, NextReport authorized snapshots and NextNotify scoped notices. Separate workflow/event states from approved legal effect or business authority. | One end-to-end synthetic scenario plus failure cases: late submission, delegated Next Ethics attempt, incomplete evidence, revoked access, unavailable ledger and failed report approval. Record gaps rather than claiming production readiness. |

**Suggested first decision next time:** settle the election and meeting binding point and challenge path before selecting a signature or ledger implementation. Link review outcomes to [NextVote](../NextVote/ANALYSIS.md), [NextLedger](../NextLedger/ANALYSIS.md), and [NextEthics](../NextEthics/ANALYSIS.md) when their boundaries change. No deployment, technology selection or follow-up schedule is created through this list.

## Human Approver: exact release authorization

The final NextDeveloper role is an authorized human approver in NextApproval, separate from the author of the change. DevOps submits the exact NextCode commit, Docker artifact digest, NextConfig revision, target institution and environment, intended operation, release window, independent test/security/audit evidence, and rollback conditions. The approver sees a concise release brief and can inspect its protected source evidence. Earlier Council decisions may inform the review but are not a substitute for this exact release authorization.

Record one reasoned outcome: approve the exact release scope (including explicit conditions if applicable), return for correction or evidence, or reject. Missing required evidence, unresolved blockers, silence or an expired decision never authorizes execution. An altered artifact, material configuration or different target requires renewed approval. Verify the decision is still valid and any required conditions are met before the Orchestrator dispatches the authorized action to NextDevOps. Send the result or required correction via NextNotify and log the attributable decision and execution references in NextLog. A decision is not proof of a successful deployment or realized human benefit; require post-deployment evidence and separate NextResult measurement. AI may summarize evidence but cannot approve or substitute for the human.
