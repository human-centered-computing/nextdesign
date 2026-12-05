# NextVote — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

[Consolidated workflows, architecture and acceptance plan](WORKFLOWS-AND-ARCHITECTURE.md) · current design review; prior decisions are preserved below.

- Plan ID: NVT-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P2 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextVote) · [Personal Core](https://github.com/muratdelen/NextVote-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextVote) · [Existing roadmap](README.md) · [benadida/helios-server](https://github.com/benadida/helios-server) · [surveyjs/survey-library](https://github.com/surveyjs/survey-library)

## What and why
Group consultation, surveys and authorized voting. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core fork of Helios, verifiable election software. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Helios (Apache-2.0 metadata; exact revision verify) for appropriate low-risk voting, NextForm/SurveyJS for non-vote structured surveys.
- **HCC-specific work:** Explicit survey/vote mode, consent, eligibility, anonymity/privacy, auditable rules and results; do not use for high-stakes elections without separate legal/security review.
- **Dependencies:** NextID, NextRole, NextResult, NextForm. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Synthetic eligible/noneligible votes, no duplicate vote, verifiability and survey confidentiality; measure accessibility and completion. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 analysis supplement — group opinion, approval and selection

**Scope:** Founder requested reanalysis of the existing NextVote model for any defined group: asking opinions, obtaining group approval, and choosing among options. Preserve NVOTE-01 and the existing two-mode design (information/consultation versus decision/voting); the latter now explicitly distinguishes group approval from selection. This is documentation only, not authority to conduct a vote, deploy software or make a binding decision.

**Reviewed evidence:** [Framework NextVote Turkish design](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextVote/README.tr.md) (blob `09ca49f6e6b91bb9c41c55c086d7e62e27c18802`), [NextApproval](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextApproval/README.md) (blob `4bc54b41d00433f47d76005b28ea3ba48b1c94d6`), [participatory governance](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextAgora/discussions/participatory-governance) (blob `7627e3899ea08a2c3b82a00577452b024b459391`), [personal app README](https://github.com/muratdelen/NextLife/blob/main/apps/NextVote/README.md) (blob `b0d1fe84b73414607747c06c4e57f253a844d789`), and [personal NextVote-Core](https://github.com/muratdelen/NextVote-Core) (repository exists, default branch master). The Core is described in prior analysis as Helios-derived; exact revision, license, cryptographic/security properties and suitability have not been tested here. Existing documents do not prove integrated functionality.

### Three use cases within two modes

| Use case | Purpose | Examples and decision boundary |
|---|---|---|
| 1. Group opinion/information | Obtain structured or open-ended views from a defined population or authorized group; consultations, surveys, needs and before/after experience. | Survey university staff about service access, gather student opinions or suggestions. Non-binding by default; document coverage, sampling, nonresponse and limitations. |
| 2. Group approval | Ask an authorized group whether a stated proposal is approved, rejected, abstained from or requires revision under a predefined rule. | Committee approval of a project proposal or a shared plan; distinguish advisory preference and formal collective authorization. NextVote collects/verifies the collective decision; NextApproval records/enforces institutional approval authority, scope, history and downstream effects where required. |
| 3. Selection / voting | Ask eligible person(s) or group to choose between candidates, proposals, priorities or alternative solutions, using a predetermined selection/count rule. | Choose a meeting date, project priority, technical alternative or authorized representative. Can be advisory or binding only within established competence and applicable rules. |

The first case is the existing **information mode**; the second and third are distinct workflows in the existing **decision mode**. No automatic legal authority, universal voting method or requirement for consensus is implied. An opinion poll may inform a choice without ever authorizing one. NextVoice remains available for spontaneous individual feedback; NextVote is a deliberately initiated question/decision event for a defined group.

### Initiation and decision rules

1. Authorized organizer defines purpose, question/options and accessibility, target group/eligibility snapshot, invitation process and participation period. Record whether participation is voluntary, how data are protected, who can see results, and how a participant can object or seek correction. Avoid leading questions, coercion and selective exclusion.
2. For a decision, determine decision owner/authority, binding or advisory effect, applicable competence, eligibility, one-person-one-vote or other expressly lawful approved rule, quorum/participation threshold, majority/consensus or selection method, abstentions, invalid and tie handling, secrecy, verifiability, result approval and appeals **before** opening. If required quorum fails or a tie is unresolved, do not fabricate consensus or a winner; follow the declared procedure. No universal threshold or voting scheme is approved in this analysis.
3. NextID/NextRole/NextOrg provide identity and authorized group membership where needed; separate eligibility checks from secret ballots. NextMessage delivers invitations/progress without disclosing votes. NextForm or SurveyJS are candidates for survey/questionnaire forms; Helios-derived Core is a candidate for suitable scoped voting, subject to exact-version technical, rights, licensing and threat-model review. High-stakes elections require independent legal/security suitability and separate authorization; never claim Helios or any tool alone guarantees secrecy or legitimacy.
4. Collect only lawful necessary responses; support accessible multilingual interfaces (English default, Turkish, German and Arabic selectable), review before submission, correction as appropriate to the declared procedure, non-digital alternatives where feasible, duplicate prevention and independently verifiable counts/tallies. Do not silently alter rules/options after opening.
5. Report the outcome in the declared mode with participation, limitations, dissent and applicable verification: opinion distribution or themes (not a binding mandate), approval/rejection/no decision, or chosen alternative/no valid selection. Provide scope-limited result and safe audit record. AI may help translate, identify leading wording, summarize aggregate opinions or flag anomalies; cannot choose participants, cast votes, change rules, certify outcomes or make the institution's decision.
6. Return an authorized collective approval to NextApproval when required, or a reasoned selection/consultation finding to the responsible unit. NextProject/NextTask act only on separately authorized scope; a vote does not itself launch a project or create tasks. NextResult evaluates what resulting actions actually changed for people, using suitable group evidence (including before/after surveys), individual NextVoice experiences and verified institutional measures; secret individual votes must not be joined to identifiable experiences.

### Records and safeguards

Proposed event fields: stable event ID, use case and underlying mode, question/option versions, purpose, institution, organizer and decision authority, population/eligibility criteria and membership snapshot reference, binding effect, approved rules (quorum, tally, ties/abstentions, secrecy, appeal), time window, access/consent or other applicable lawful basis, verification method, result status and safe result/decision references, dispute history, release/retention controls. Separate confidential survey responses, secret ballots, eligibility credentials and authorized aggregate results; audit via NextLog/NextAudit without revealing identities/votes. Enforce least privilege, integrity, nonrepudiation as appropriate to the mode, and safe aggregation with small-group/linkage risk checks under NextResult's publication policy. No public raw responses, ballots or identifying join keys.

### Proposed acceptance and human benefit (not executed)

- Defined group can submit opinions; report coverage, nonresponse and uncertainty without treating it as a vote or claiming representativeness without evidence.
- Authorized group approval obeys frozen scope, eligibility, quorum and explicit decision rule. Below-quorum/invalid/tied cases follow published rules; unapproved proposals do not execute. NextApproval preserves accountable approval and rejects unauthorized scope.
- Selection respects a predeclared method; eligible choices are counted accurately, ineligible/duplicate votes prevented, and independent verification works without exposing secret choices. Misconfiguration, retries, outages, rule-change, cancellation, accessible participation and challenge scenarios are tested.
- No AI vote or invented consensus; no secret-ballot linkage, unauthorized disclosure, or coerced participation. Anonymity and security are evaluated, not assumed.
- Measure participation coverage, accessibility, understanding, response/decision time, unresolved appeals, perceived fairness, exclusion harms and independent tally accuracy; targets and windows set before pilot. NextResult measures actual subsequent human outcomes. Response count, turnout, majority and approval alone are not human benefit.

**Next work:** Specify event types, permission/rule matrix, neutrality and accessibility criteria, group membership/eligibility contracts, privacy/threat model, tally verification, appeal and NextApproval/NextResult integration. Compare exact Core and approved alternatives before implementation authorization. No technology choice, numeric decision thresholds, deployment, elections or tested benefits claimed. Founder retains final roadmap decision; independent reviewer and implementation owner remain unassigned. AI-assisted analysis.

## 2026-12-04 — project consultation or independent institutional consultation

**Founder decision:** When opening a NextVote consultation, choose one of two contexts. The context is independent of the already defined distinction between an advisory survey and formal voting; this update concerns advisory surveys and adds no binding decision authority.

| Context | Required reference | Purpose and follow-through |
| --- | --- | --- |
| **Project-linked** | Select an authorized NextProject record and, where relevant, its scope revision or phase. | Consult on a project direction, alternatives, delivery or follow-up. A project can have multiple rounds. Return an authorized aggregate and the resulting decision link to that project; do not silently change scope. |
| **Independent institutional decision** | Institution and responsible unit, decision subject or reference, decision stage, responsible decision-maker and documented participation purpose. **No NextProject ID is required.** | Ask affected or eligible stakeholders for input about an institutional matter, such as changing service hours. Before a decision, gather input on the options; for a decision already made, state what implementation details or follow-up can still be influenced. Return the result to the decision owner, who records what will proceed, change or be reconsidered, with reasons. Do not make a placeholder project or automatically change an official decision. |

**Common safeguards:** A versioned audience rule may select permitted groups or conditions. Validate eligibility in the correct institution on opening and submitting; a forwarded link is not permission. Source identity data stays protected. NextVote owns consultation and aggregation; NextReport owns the separately reviewed reporting path. Record the question/version, audience, limitations, disagreements and decision response. Results are advisory unless a separately authorized binding voting process is explicitly configured under the existing rules.

**Proposed acceptance:** a project-linked survey requires an accessible project and remains attached to that exact context; an independent institution survey has no project reference and produces a decision-linked result and report; the same actor cannot use project access to reach another institution's consultation; results do not change project scope or adopt a decision automatically. This is analysis only; no live survey, report release, message or code change is authorized.

## 2026-12-04 — flexible participation rules and NextReport / Vote

**Founder direction:** Both project-linked and project-independent institutional surveys use the same eligibility rule builder. Authorized creators can select an approved NextWork group, an approved NextID group, a justified verified attribute, or a combination. A person who satisfies the effective rule may proceed automatically; receiving or forwarding the link is not eligibility. NextReport generates survey results and, when public release is required and separately approved, publishes the safe aggregate in its **Vote** section.

**Rule model:** Use a bounded, versioned set of predicates with named parentheses and `ALL` / `ANY` groups instead of unrestricted queries. Examples: `NextWork group A OR NextID group B`; `woman AND youth`; `woman OR youth`; or one predicate alone. Examples describe policy choices, not automatically enabled rules. Define youth with explicit age bounds, inclusivity and reference date, with no hard-coded age range. Label the authorized authoritative source and verification semantics for each predicate; do not infer attributes from names, appearance or unrelated data. Support preview of the plain-language rule and test cases before opening a survey. No group membership is modified by selecting a group. Institution and survey scope always apply.

**Verification flow:** For a restricted link, authenticate via the approved identity path, evaluate the effective rule server-side for that survey and recheck it on submission using its declared frozen-cohort or live policy. Eligible → continue to form; not eligible → neutral explanation; missing data, provider outage or unverified attribute → unresolved, with a retry or authorized review path. Explicitly handle overlapping groups once per participant according to the survey's submission policy. A match makes the form available; it never submits a response on the person's behalf.

**e-Devlet is a proposed source path, not assumed access.** Sign-in alone is not evidence that NextLife can receive age, date of birth, or a woman-eligibility attribute. Before relying on it, confirm the institution's approved integration, permitted attributes, applicable basis, purpose and retention. Prefer an approved verifier returning only the necessary eligibility result (such as `passes_age_rule`) over sending raw identity profile data to NextVote. Keep required audit evidence scoped; don't copy identity fields, group membership lists or raw records to answers or reports. If the required attributes are not available through an approved source, do not present the rule as verified.

**Results:** NextVote provides authorized aggregates and rule/version metadata. NextReport retains an internal reviewed report, then optionally publishes a separate privacy-reviewed snapshot in **NextReport → Vote**. Show plain-language eligibility scope, response coverage and limitations where safe, dissent and decision follow-through. Do not publish respondent names, individual answers or small-group breakdowns that could identify people. Keep changes or withdrawals versioned. Report publication does not itself adopt an institutional decision.

**Proposed acceptance:** verify standalone and combined conditions, boundary dates, overlapping groups, cross-institution denial, forwarded links, missing attributes and two-stage verification. Verify a private survey report is not public, and an approved public Vote report shows safe aggregates without individual data. Analysis only: no identity integration, data access, survey, rule activation or publication.

## 2026-12-04 — formal votes and elections in a meeting workspace

**Founder direction:** distinguish non-binding consultation from a formal election or decision vote. Add a **Meetings** workflow linked to NextVote: authorized members attend a meeting, vote on the relevant agenda item, and the validated outcome is attached to the meeting's decisions. The Senate is an example; elections such as a faculty election may use the formal voting mode without requiring a Senate meeting. Start by analyzing the meeting workspace and vote boundary; no additional independent module or repository is assumed here.

| Stage | Proposed responsibilities and outputs |
| --- | --- |
| **Prepare and open meeting** | Authorized chair/secretariat create the meeting, agenda and agenda-item versions. Confirm the attending members and the eligible voting roster from authorized sources. Record attendance and relevant quorum checks separately; membership alone does not establish attendance or entitlement to vote on every item. |
| **Open and cast vote** | NextVote owns the vote linked to the exact agenda item/revision. Before opening, bind applicable authority, eligibility and conflicts, voting type and secrecy, timing, quorum/threshold, abstentions, ties, invalid votes and challenges. The authorized chair opens/closes the vote under the rules; chairing alone does not confer extra votes. No AI vote, no automatic proxy, and no direct or indirect linkage of identity to a secret ballot. |
| **Tally and validate** | Close submissions, tally under the frozen rules, record integrity/provenance and statuses such as quorum not met, unresolved tie, challenged, or validated. Provide the approved view of the aggregate only. A closed vote or a majority alone is not an adopted decision. |
| **Approve/finalize and attach** | Link the validated outcome to the agenda item and record the decision, approval or confirmation where required, responsible authority, timestamp and effective scope. NextApproval records any required formal approval; where the governing rule makes the validated collective outcome itself authoritative, record that rule rather than invent an additional approval. Close the meeting with its minutes and a versioned decision register. |
| **Follow up** | Route authorized tasks and decisions to their owning workflow, preserve supersession/challenge history, and report approved outcomes via NextReport. Neither closing a meeting nor publishing a result automatically authorizes unrelated implementation. |

**NextVote remains authoritative for ballot processing and result references;** the meeting workspace holds attendance, agenda and minutes; NextApproval holds any separate authorization. Use NextLog for safe action metadata and NextAudit for independent assurance without exposing secret ballot contents. Keep a consultation statement, official election outcome and approved meeting decision distinguishable in the UI and exports.

**Proposed acceptance:** test a synthetic Senate with changing attendance, an ineligible member, insufficient quorum, a secret ballot, an unresolved tie/challenge, a validated result, and a decision requiring separate approval. The exact agenda-item version and permitted outcome remain traceable in the meeting record. Real elections and Senate proceedings require separately verified institutional rules, competent approval and independent security/rights review. No quorum formula, election procedure, real vote or deployment is authorized here.

### Founder decision: three NextVote workflows and a shared approval handoff

NextVote exposes three top-level choices. These are user workflows, not three duplicated engines or a single survey schema with different labels.

| Choice | What people do | Authority and result |
| --- | --- | --- |
| **Consultation** | Provide collective feedback through a survey; project-linked or independent as already analyzed. | Advisory aggregate and a reasoned decision response. It cannot become a formal approval merely by relabeling the survey. |
| **Election** | Choose candidates, representatives or defined alternatives in a standalone voting process. | May have a simple survey-like ballot UI, but a formal election uses predeclared eligible voters, timing, counting, secrecy where required, validation and challenge procedures. No meeting and no duplicate confirmation by default; any authorization required by the governing rules is configured explicitly. |
| **Meeting decision** | Open a meeting, then vote to approve or reject one or more versioned agenda items. | Link each verified result to the agenda and meeting minutes. Record whether the collective decision is itself effective or whether a separate formal approval is required. |

**NextApproval from NextVote.** Where the governing workflow requires a formal approval (for example approval of the ballot before opening, or confirmation of a meeting decision afterward), show and initiate the scoped NextApproval step directly in the NextVote context. An authorized approver can complete that step without losing the vote/meeting context; NextApproval remains authoritative for the decision, acting identity, scope, conditions and history. NextVote reads the exact effective approval status and advances only where the declared policy permits. No duplicate decision record, second approval by default or UI-only authorization. A decision already authoritative under the approved collective rule needs no invented second gate. A pending, rejected, stale or revoked requirement does not become effective.

**Proposed checks:** a survey cannot trigger a binding decision; a standalone election can run without a meeting using the same accessible interface conventions but separate ballot controls; an agenda vote can request approval and remain pending until the exact required authorization becomes effective; an agenda revision cannot reuse an old approval; no duplicate approvals or secret ballot disclosures. Analysis only.

### Founder refinement: lightweight default with a configurable assurance step

Use a shared NextVote base flow and UI for the three entry choices. **A basic advisory survey defaults to no NextApproval step**; audience eligibility and ordinary sign-in still apply where required. A higher-assurance flow adds a NextApproval step explicitly in its approved configuration. A creator may not disable a step that the institution requires for that event type. A survey-like interface does not weaken formal ballot rules.

Configure the step's exact meaning before opening, and show it plainly to the participant:
- **Attendance declaration:** “I attended this meeting.” Bind it to the meeting and participant. A verified declaration does not automatically prove continuous attendance, quorum, or approval of any agenda item.
- **Participation acknowledgment:** “I participated in this survey/election.” Bind it to the event; distinguish a user's declaration from a system-verified accepted submission. It is not agreement with the result. For a secret ballot, use only a reviewed privacy-preserving participation proof that neither exposes the choice nor lets an authorized reader join identity to ballot. If that cannot be ensured, do not issue an identity-linked receipt for a secret ballot.
- **Decision approval:** “I approve this exact item/version.” Bind the approver's authority, scope, revision and required confirmation. A participation acknowledgment or successful sign-in cannot satisfy this approval.

NextApproval stores the restricted personal declaration/approval and its assurance method. Use the institution-approved verification method proportional to risk; an electronic signature is a candidate for selected formal cases, not a mandatory step for ordinary surveys or proof that self-declared content is true. NextVote receives only the minimal status/reference needed to continue. The participant can access their own receipt; separate review access is purpose-scoped and must not disclose answers. No signature or OTP attached to the content of a secret ballot.

**Acceptance:** a default survey proceeds without the optional step; an institution-mandated step cannot be removed; verified attendance cannot be accepted as decision approval; an accepted participation record does not reveal a vote; a stale or failed assurance step does not unlock the restricted process. Analysis only.

### Founder decision: binding election window and participant register

A configured **formal election** is intended to produce a binding result once the institution's applicable authority, validation and challenge requirements are met. This does not make advisory surveys binding. Before opening, freeze the eligible roster/rules, start and end date/time (with institution time zone and an explicit closing boundary), permitted assurance method, result validation and the authorized audience for the participation register. Server-side timing, not the participant's device clock, governs acceptance. After closing, no late participation counts under the same window.

During the election window, record the participant's personal **participation confirmation** in NextApproval. This states “I participated,” not “I approved the result” and never a ballot choice. If a workflow collects confirmation before balloting, label that as pending; mark effective election participation only when the process can confirm an accepted submission under the approved rules, including an explicit valid abstention only where the rules allow one. An invitation, login, started form or confirmation alone is not a cast ballot. An eligible person who did not complete participation within the window is recorded as not having participated, not as a rejection or a vote for any candidate.

NextVote shows a single deduplicated **Participants** register for the exact event, containing only authorized participant identity and participation state. Access to a named register is purpose-scoped and independently approved; public or ordinary viewers receive permitted aggregates, not the named list. For secret ballots, preserve technical separation from ballots and restrict or omit metadata that could correlate identity and choice (including per-person timing in results). If participation cannot be proven without weakening secrecy, do not expose an identity-linked register for that configuration until a suitable design is independently approved.

Proposed tests: outside-window submission denied, acknowledgment-only state not counted as completed participation, repeat submissions do not duplicate the participant row, unauthorized register access denied, a secret choice cannot be inferred from attendance/participation evidence, and insufficient quorum or unresolved challenges prevent declaring a finalized binding result. Analysis only; no election, date, participant list or approval was created.

## 2026-12-04 — build versus reuse: proposed NextVote implementation approach

**Earlier option considered: hybrid and phased (superseded for surveys by the founder decision below).** Keep the NextVote domain/backend and NextDesign experience native; reuse a narrow open-source form renderer for advisory surveys after a version-pinned trial. Do not run formal secret elections on the survey backend or build custom ballot cryptography. This is a recommendation for review, not dependency selection or authorization to code.

| Option | Fit and trade-off |
| --- | --- |
| **SurveyJS Form Library for Angular** | First advisory-survey renderer candidate: [official MIT form renderer](https://surveyjs.io/form-library/documentation/overview) displays versioned JSON definitions; NextVote/NextForm owns schema, identity, storage, server-side validation and aggregation. [Survey Creator, Dashboard and PDF Generator](https://surveyjs.io/licensing) are separate products with commercial licensing; exclude them from the free pilot. |
| **Native limited form UI** | Maintain a small authoring screen in NextVote or reuse a verified NextForm capability rather than buying a full builder. Also the renderer fallback if pinning, accessibility, privacy or four-language integration fails. Full custom form-building is not the first scope. |
| **LimeSurvey Community** | Alternative when institutions need a broader standalone survey platform. Its [RemoteControl API](https://www.limesurvey.org/manual/RemoteControl_2_API) is a candidate integration; assess separate deployment, duplicated auth/data ownership, export and licensing before adoption. Do not use it as a formal voting engine. |
| **Helios or Belenios** | Research candidates for a separately reviewed verifiable election adapter, not selected dependencies. Evaluate the exact release, hosting/metadata, eligibility and secret-ballot separation, dispute/recount evidence, independent operation, accessibility and coercion/device threats. See [Helios limitations](https://vote.heliosvoting.org/faq) and [Belenios limitations](https://www.belenios.org/faq.html). Never ship a real formal election by reusing survey submission logic. |

**Advisory MVP design:** (1) organizer chooses project-linked or independent institutional context; (2) native editor creates a versioned form with single choice, multiple choice, rating and optional free text, plus approved audience/window and optional NextApproval step; (3) publish/freeze a revision; (4) NextVote server verifies scope, timing, eligibility, version and answers independently of the Angular renderer, applies the declared duplicate-response policy and accepts only authorized requests; (5) retain responses in NextVote and generate safe question-level aggregates for NextReport and governed NextData use. Do not send responses to the renderer vendor; distinguish named, confidential and anonymous modes and never promise anonymity where metadata links the person to responses. Use existing NextForm semantics where suitable without creating two authoritative survey records.

**Order of work:** one synthetic consultation (e.g. Şanlıurfa employment priorities) in the common NextDesign shell; test Turkish/English/German/Arabic and RTL, keyboard use, mobile, rejected forwarded links, closing boundaries, duplicate submission, server validation and privacy-reviewed output. Then validate meeting agenda/NextApproval handoffs with synthetic data. Formal secret elections remain a separate gated evaluation with institutional rules, independent security/rights review, and no real elections before authorization. No build, deployment, license purchase or survey was started.

### Founder decision: native Java survey implementation

The founder chose to build the **advisory survey capability in-house with Java**, drawing on prior survey-system experience. This supersedes the earlier SurveyJS-first recommendation for surveys. SurveyJS and LimeSurvey remain evaluated alternatives, not initial dependencies. The initial question editor and respondent interface should use native NextDesign/NextLife components; no external form renderer is required. Align with the existing Java service conventions after checking the product baseline; no runtime version or dependency is selected here.

**Proposed initial implementation shape for later authorization:**
1. A Java service owns survey definitions, versioned questions/options, approved audience rule, date window, response policy, optional NextApproval reference, statuses and aggregation. Freeze the published revision; do not silently edit questions already answered.
2. A native editor and respondent UI start with single choice, multiple choice, rating and open text. Java validates eligibility, time window, response schema and duplicate policy independently of browser validation. Keep response records and any permitted identity/participation records separated by purpose; return only scoped aggregates to NextReport or NextData.
3. Use a synthetic project-linked consultation and one standalone institutional consultation for acceptance. Test both context types, forwarded links, authorization and closing boundaries, correction policy, result privacy and the four supported languages. Keep the form schema bounded; defer complex branching, visual form building and optional integrations until justified.

**Boundary retained:** the decision to build a Java survey service does not authorize inventing secret-ballot cryptography or using the survey store for binding elections. Formal elections retain their separate reviewed design. Analysis only; no code, installation or publication.
