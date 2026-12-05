# NextSupport — human-centered software evaluation and continuous improvement

- Analysis ID: NSUP-A01, revision 2026-12-03; Proposed — analysis only.
- Product and route: [NextSupport](https://github.com/human-centered-computing/nextsupport), [Harran module](https://nextlife.harran.edu.tr/nextsupport).
- Decision source: founder requested a system-wide analysis and NextRoadmap update after clarifying NextNotify evaluations belong in NextSupport. AI-assisted analyst proposal; accountable product owner and independent reviewer to be assigned. No development, release, real-person data collection or publication authorized by this record.
- Related: [NextLife analysis](../NextLife-Framework/ANALYSIS.md), [NextResult](../NextResult/ANALYSIS.md), [NextVoice](../NextVoice/ANALYSIS.md), [NextDeveloper](../NextDeveloper/ANALYSIS.md), [NextNotify](../NextNotify/ANALYSIS.md) and [pending NextNotify R01–R05 review](https://github.com/human-centered-computing/nextroadmap/pull/55).

## 1. Human need and goal

People using institutional software need to report usability problems, accessibility barriers, missing features, positive experiences and actual benefit through one familiar channel. A software system should learn from the people it serves rather than assume technical delivery or ticket closure equals human benefit. Scope: evaluation of existing NextLife software and its usability, including NextNotify; no replacement of broader institutional participation, voting, governance, or outcome evaluation. Preserve support and incident handling as urgent operational functions, separate from optional evaluation.

## 2. Observed baseline (2026-12-03) and gaps

- [NextSupport main 08e0e197](https://github.com/human-centered-computing/nextsupport/commit/08e0e19780b1e53a7ed8994376c0dc0a7cea5b75), [README at revision](https://github.com/human-centered-computing/nextsupport/blob/08e0e19780b1e53a7ed8994376c0dc0a7cea5b75/README.md): independent Python API/UI/Docker and PostgreSQL, shared NextID authentication; documentation reports local checks on 2026-11-30, not production verification by this review.
- [service/server.py at exact revision](https://github.com/human-centered-computing/nextsupport/blob/08e0e19780b1e53a7ed8994376c0dc0a7cea5b75/service/server.py) (blob `47c290420e835a2e97aca0ff1d3e2ba28378cc99`): tickets with category, service, priority, requester, status and timestamps; SLA, comments, assignments, status history, audit, log links, outbox; role-gated support dashboard aggregating status/priority. Configurable category/service/team seed preserves existing definitions ([fcae48ad](https://github.com/human-centered-computing/nextsupport/commit/fcae48ad27a57e9da013bec40dfd1de91eaf182d)). Default category/service arrays do not contain an explicit product evaluation category or NextNotify; actual institution NextConfig catalog may differ. No structured voluntary evaluation instrument, rating model or NextResult export is evident in reviewed server file/API paths. These are source observations, not runtime tests.
- Founder reports current-system evaluations are collected from NextSupport. Live UI, actual institution catalog, current access matrix, database schema in deployment, and evaluation workflows remain unverified here; do not infer absence from code alone or claim new measures already operate.

## 3. Alternatives and reuse

Preferred: extend existing NextSupport intake and stable service/category catalog with a narrowly scoped evaluation workflow; reuse support identifiers, routing, shared shell, localization and existing auth/configuration where appropriate. Keep ordinary incident/ticket lifecycle independent of optional survey response. Alternative: free-text ticket category only (quick, but weak comparability and selection bias); standalone evaluation platform (duplicated identity/intake, extra cost, no demonstrated need); no-build pilot using approved existing intake and manually aggregated evidence (reasonable first validation). Compare actual schema and versioned API, dependencies, licenses and maintenance before code; no new external package selected or license opinion claimed. Do not add a new broker or database service without need. Prefer minimal additive/migration-compatible design with export/rollback and operational testing.

## 4. Common module intake and evidence ownership

| Domain | Owner and boundary |
|---|---|
| Existing software experience (defect, accessibility, suggestion, appreciation, usefulness, personalization) | NextSupport — authoritative intake, response, routing and voluntary module experience evaluation. |
| Institutional/social issues, suggestions, participation and non-software transformation feedback | NextVoice — original record and three-impact assessment; links to other modules without copying or double counting. |
| Collective consultation/authorized vote | NextVote — its established scope; not replaced. |
| Technical activity/error/availability | Source service, NextLog/NextMonitor — minimal operational aggregate evidence, not a satisfaction score. |
| Actual human outcomes | NextResult — compare baseline and follow-up; correlate provenance-linked authorized aggregates, report uncertainty/distribution and adverse effects. |
| Human-centered scrutiny and review | NextHuman/HCTA assist; NextAudit independently verifies; NextCouncil and authorized humans review decisions. |
| Improvement delivery | NextProject/NextTask own authorized work; NextDeveloper orchestrates scoped analysis in NextRoadmap and independent testing with relevant NextSupport/NextLog evidence. Source product owns code; separate approvals and deployment gates remain. |
| Feedback status communication | NextNotify may notify the submitter of relevant changes under their preferences, with secure deep link to the support record; no duplicate intake. |

### NSUP-R01 — Shared entry point
Each interactive NextLife module should offer a discoverable "Evaluate this module / Report a problem" action using the existing shared shell where available. Send users to NextSupport with the stable module/service identifier preselected; allow correction, cancellation, voluntary feedback without forced login beyond approved access policy, and access through NextSupport itself. For modules with separate shell (e.g. NextCode) review an equivalent integration without redesigning that shell. Distinguish urgent support and optional evaluation; neither approval nor a rating is a condition for receiving support. Minimize optional context (module, function, release/version, category); never auto-send screen contents, URLs containing secrets, source content or personal data. Verify authorization for any linked record.

### NSUP-R02 — Common and module-specific evaluation questions
Propose short, versioned, voluntary evaluation instruments: (1) did the software help you achieve the intended task? (2) was it easy to use and accessible? (3) did it save time or reduce effort? (4) did it respect your preferences and control? (5) any harm, difficulty, missed information, suggestion or positive experience? Optional response scale 1–5 with anchored labels (not applicable / prefer not to answer distinct from numeric score), optional comment, and module-specific questions. Do not change established NextVoice voluntary 1–10 benefit declaration. NextNotify examples: relevant/timely alerts, correct record access, fewer unwanted notifications, usable preferences, missed critical information. NextID: access success/effort; NextVoice: submission/status clarity; NextDocs: document access; NextDeveloper: review effort, quality and human control. Use English canonical/default/fallback and selectable Turkish, German and Arabic with RTL and keyboard/screen-reader operation. No forced pop-ups or repeated reminders. Discuss questions with beneficiaries before adoption.

### NSUP-R03 — Evidence and data contract (proposed)
Use versioned service/module ID and optional feature ID, feedback/evaluation ID, institution scope, instrument/question version, collection window, release revision when known, response or missing/not-applicable reason, provenance, and consent/access/retention metadata as appropriate. Support cases remain in existing support store; optional evaluation records may link to a case without requiring one or exposing it to other recipients. No raw ticket notes or attachments in public/outcome reporting. Define aggregate contract with counts, denominators, population/sampling method, missing responses, distribution, metric definition/window, source and release revision, and suppression status. NextResult receives authorized aggregates, not individual employee/student scores. Use NextID/NextRole and relevant institutional scope, NextConfig for institution policy/catalogs, and NextLog for necessary audit metadata. Validate tenant/role isolation, access/deletion/correction and purpose-limited retention; minimize personal identifiers, avoid screen tracking, no employee ranking or hidden behavioral profiling. Suppress small cells and unauthorized joins; protect sensitive security reports through their appropriate handling route.

### NSUP-R04 — Closed-loop improvement
1. Receive and categorize software feedback in NextSupport, acknowledge and preserve provenance. Triage using human review; route urgent incidents immediately, never wait for repeated reports.
2. Group correlated issues with justified linkage; preserve each person's record and response. Route to existing change/task/project where relevant; recurring or high-impact issues may justify a new proposal. Positive feedback and negative feedback both matter.
3. Analyst reads authorized summaries and evidence in NextRoadmap; assess root causes, alternatives including no-build, expected benefit, harms, accessibility and acceptance. HCTA/NextHuman and independent review at existing gates.
4. NextDeveloper/owners implement only separately authorized changes. Test against the original user need and support evidence; preserve traceability, independent test, review and release procedure.
5. After release, notify appropriately, invite optional follow-up through NextSupport, compare before/after in NextResult; publish anonymized results only after required review. A closed case or fixed bug is not verified benefit. Reopen/revise where human outcomes do not improve.

## 5. Measurement methodology (NSUP-R05)

| Dimension | Proposed indicator | Evidence and caveat |
|---|---|---|
| Effectiveness | Successfully completed intended tasks / attempted eligible tasks | Comparable consent-reviewed usability scenarios and source aggregates; read/click does not imply completion. |
| Time/effort | Median task completion/navigation duration, steps and perceived effort before/after | Equivalent scenarios, release/window and denominators; use controlled or voluntary tests rather than continuous screen monitoring. |
| Satisfaction and agency | Distribution of optional usefulness, ease, control and accessibility responses; response rate | NextSupport instrument/version, report missing/declined and sampling bias; no claims from unrepresentative support complaints alone. |
| Accessibility/equity | Completion and failures in supported languages, device/assistive scenarios; unresolved severe barriers | Voluntary accessibility testing and support reports; avoid sensitive profiling and small cells. |
| Harm | Missed important tasks, unnecessary interruption, errors, complaint themes and recurrence | Relevant source evidence plus voluntary reports; lower complaint counts alone may mean worse reporting access. |
| Support quality | First-response/resolution times, reopen rate, perceived resolution | Operational service indicators distinct from actual product benefit; preserve unresolved cases. |

Use baseline prior to change, comparable follow-up, same instrument/units/eligibility where feasible. Sample representative groups (students, academic/administrative staff and relevant non-users) through permission-reviewed voluntary methods; report sample size, coverage, response rate, missing data, confounding and adverse effects. Anonymized aggregate reports link to exact product revisions and evaluation method. No opaque single human-benefit score or compensation of rights violations by average satisfaction. Distinguish expected, observed and independently verified benefit. Concrete pilot thresholds proposed for review: all synthetic authorization, routing, optional-response and duplicate prevention tests pass; zero unauthorized disclosures; for NextNotify pilot, aim at least 20% lower median navigation time and 80% useful among voluntary rated notices without increase in missed important actions or notification fatigue; these are proposed targets, not observed results/mandatory cross-module thresholds. Other modules set their own baseline and target before pilot; no-go if serious rights/accessibility harms remain.

## 6. Implementation sequence and acceptance (not authorized)

- P0: Confirm existing live catalog/forms and access boundaries with maintainers; define the shared feedback taxonomy, stable module registry, privacy/retention and versioned instrument. Approve pilot, accountable owner, independent reviewer and evidence collection scope.
- P1: Extend intake using existing NextSupport rather than duplicate product database; add common link, optional instrument and reviewable synthetic tests. NextNotify as initial candidate (pending its separate implementation); a working module can also provide a small approved comparison baseline. Use no-build pilot if sufficient initially.
- P1: Define minimal aggregate NextResult handoff and closed-loop work references, test replays/idempotency and independent review; preserve all existing support cases and catalog customizations.
- P2: Expand to all modules after pilot evidence, accessibility and privacy review; periodically reassess burden. Costs: existing deployment reuse is preferred; additional support triage, analysis and testing hours, storage and report maintenance must be estimated by owners; no budget or schedule approved.

| Test | Expected |
|---|---|
| NSUP-T01 | Two modules open NextSupport with correct preselection; user may cancel; no duplicate record on retry. |
| NSUP-T02 | Support and voluntary evaluation coexist; no forced scoring, declined/no-response distinct from zero, normal ticket and SLA unaffected. |
| NSUP-T03 | Wrong institution/role denied, references validated, sensitive attachments and raw personal data absent from export, small cells suppressed. |
| NSUP-T04 | Four languages, RTL, keyboard/screen-reader and accessible cancellation work; no unexplained critical barriers in approved cases. |
| NSUP-T05 | Group related support items without losing origins, route only approved improvements, maintain traceable analysis/test/release references; no automatic project or approval. |
| NSUP-T06 | Exact-version before/after report combines distinct aggregates, shows missing responses/limitations and harm; no double count or verified benefit solely from a rating. |
| NSUP-T07 | Repeated evaluation and preference changes honored; existing support tickets/config data preserved through migration/rollback. |

## 7. Review status

Documentation analysis only, all proposed tests unexecuted. Live NextSupport workflow and institution catalog are gaps; actual operational baseline and benefit are not measured. Independent human review, role/owner assignment, approved privacy and accessibility review, exact interface decisions and explicit implementation authorization required. NextRoadmap stays private; no raw case data, credentials or protected records included.


## 2026-12-03 — evaluation-object boundary with NextVoice (NSUP-R06)

User clarified: **NextSupport is for help using the system and evaluating the system itself; NextVoice is for submitting feedback and evaluating the response to that feedback.** This supplements R01–R05 without redefining NextVoice's existing 1–10 response/solution benefit statement. The key distinction is the object of evaluation, not whether both applications accept comments or scores.

| Dimension | NextSupport | NextVoice |
|---|---|---|
| Human intent | Obtain system-use assistance, report a software defect/barrier, request guidance or improve/evaluate an existing application. | Express an institutional/social need, problem, proposal, request, appreciation or other feedback; receive a substantive response. |
| Object assessed | Existing module/feature/release and, separately where relevant, the quality of technical assistance (clarity, resolution, timeliness). | The actual response or solution to the specific feedback; whether it met the person's need and whether any linked intervention helped. |
| Trigger | User chooses help or module evaluation at any point in use; a support resolution assessment may follow a support case. A voluntary system evaluation does not require a ticket. | User submits feedback; after the relevant Center response/solution, the owner may confirm/reject closure and separately declare usefulness. |
| Ownership | NextSupport support case, optional module-experience instrument and support-service assessment, each with distinct purpose and identifiers. | NextVoice feedback, response/solution revision, owner closure decision and optional 1–10 benefit assessment; NextTask/NextProject own actual delivery where justified. |
| Meaning of score | Software usability/usefulness or support experience; optional proposed anchored 1–5 instrument; no equivalent to resolution or verified benefit. | Existing optional 1–10 self-reported usefulness of the feedback response/solution; distinct from closure confirmation, software usability or verified benefit. |
| NextResult evidence | Authorized module-level experience and support-quality aggregates, separate from technical metrics and each other. | Provenance-linked response/solution assessment and independent evidence of the actual intervention's outcome, following the existing contract. |

Examples: "How do I set quiet hours in NextNotify?" is NextSupport assistance; "NextNotify sends too many unnecessary alerts" is NextSupport software evaluation; "I cannot submit my NextVoice feedback due to a login error" is NextSupport, even though the affected module is NextVoice. "Our campus accessibility needs improvement" is NextVoice feedback, and "the response or implemented ramp met/did not meet my need" is assessment of the NextVoice response/solution. A poor response to a NextVoice submission belongs to NextVoice's review/reopen path, not a software support ticket unless a distinct software malfunction or support need is present.

Route mixed cases by intended outcome, with a human-confirmed reference to the other workflow when necessary; do not automatically copy confidential content or require users to resubmit. If a recurring support issue justifies a transformation project, link it through authorized NextProject/NextDeveloper workflows; it does not retroactively become a NextVoice record. If a NextVoice case reveals a software issue, keep the substantive response assessment with NextVoice and link a scoped technical support record only if needed. Provide clear localized labels distinguishing "Help using the system / Evaluate this module" from "Submit feedback / Evaluate the response".

Acceptance (proposed, not executed): classify the above examples correctly; independently submit a module assessment without ticket; rate technical support separately from module quality; only feedback owner rates specific response/solution revision under NV-A02; closure and rating remain independent; mixed-case links do not duplicate evidence; NextResult never blends the two instruments or recasts software satisfaction as feedback-response benefit. No implementation change or new score scale approved.


## 2026-12-03 — development roadmap

[NSUP-P01](IMPLEMENTATION-ROADMAP.md) defines the proposed dependency-ordered development stages for system-use assistance, distinct module/assistance evaluations, NextVoice boundary regression, authorized NextResult evidence integration and a measured improvement pilot. Existing requirements and evidence remain unchanged; no implementation authorized.


## 2026-12-03 — institutional process help is distinct from software support

[NV-A03](../NextVoice/INSTITUTIONAL-PARTICIPATION.md) clarifies that helping a person navigate an institutional service, explain a required procedure, or route an actual institutional action is NextVoice's substantive response context; help operating NextLife software and technical assistance remains NextSupport. A digital service may raise both, e.g. inaccessible login versus delayed institutional decision; handle via distinct authorized linked records without duplicating content. Existing NextSupport and NextVoice separate evaluation objects remain unchanged.
