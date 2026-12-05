# NextNotify — current state and future analysis

- Plan ID: NNOT-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P2 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextNotify) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextNotify)

## What and why
Consent-aware notifications and reminders. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Personal workspace reference; no separate Core found. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Native Spring event/outbox and approved email/push or NextMessage adapters; avoid a new broker until needed.
- **HCC-specific work:** Preferences, priority, deduplication, delivery status and opt-out; no unsolicited monitoring.
- **Dependencies:** NextIntegration, NextMessage, NextID. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Retry without repeated notices; honor opt-out; measure relevant delivery and notification fatigue. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.


## 2026-12-03 — notification-to-source navigation and read lifecycle

- Requirement ID: NNOT-A01-R01. Source: human maintainer's instruction during NextNotify analysis on 2026-12-03.
- Status: Proposed for implementation; user-directed functional requirement recorded, independent review and implementation authorization pending. AI-assisted analysis.
- Observed baseline: [live NextNotify route](https://nextlife.harran.edu.tr/nextnotify) displayed a preparation placeholder on 2026-12-03; the shared shell showed a notifications button, but source navigation and read-state behavior were not tested. The [product repository](https://github.com/human-centered-computing/nextnotify/blob/fc7ba999da241b139dc32b07735d96897c013b53/README.md) documents a scaffold rather than migrated implementation.

### Required behavior

- Every actionable notification must identify its source module and precise authorized target record (for example a NextVoice feedback item, NextApproval request or NextTask assignment), not merely a module homepage. Resolve the target using a validated internal route or approved deep-link contract.
- Selecting the notification from the header bell, inbox or supported external channel opens that target. The source module must confirm successful authorized loading; only then mark the particular recipient's notification as read (record `read_at` idempotently). Clicking alone, a failed request, missing target, authentication redirect or access denial must not silently clear the unread notification.
- After successful read-state persistence, immediately remove the notification from unread views and decrement the shared unread badge; synchronize other open views/sessions with server truth. Retain it in authorized notification history according to retention policy; do not delete the notification or mark the source task itself completed. Other recipients' states remain unchanged.
- If a target is unavailable or access is revoked, display a safe explanation without disclosing protected content; provide a separately explicit dismissal option where allowed. Recheck source authorization on every navigation; never grant access through a notification.
- The source owns its records and action state; NextNotify owns per-recipient read/dismissed status. Use NextID and NextRole for identity/authorization and NextOrg scope where applicable. Record minimal audit metadata in NextLog, without copying sensitive source content.

### Acceptance tests (proposed; not executed)

| ID | Scenario | Expected result |
|---|---|---|
| R01-T1 | Select a notification with an authorized existing target | Exact record opens; selected item leaves unread list and count decreases by one; remains in history. |
| R01-T2 | Target fails to load or user lacks access | No read transition, no protected data disclosure, clear error. |
| R01-T3 | Repeated clicks, concurrent sessions or retry | Idempotent read transition; count never decrements twice and all views converge. |
| R01-T4 | Two recipients of the same event | Opening by one recipient does not alter the other's unread state. |
| R01-T5 | User opens a notification for a pending approval/task | Notification becomes read; underlying approval/task remains pending until separately completed. |
| R01-T6 | Keyboard activation and screen reader | Destination is reachable and updated unread state is announced accessibly. |

Expected human benefit: less time searching for the relevant item and fewer stale notifications; measure successful target-open rate, navigation time, unread-count consistency and mistaken clearing during a permission-reviewed or synthetic pilot. No runtime validation, code change, release, or demonstrated human benefit is claimed by this analysis.


## 2026-12-03 — shared notification drawer and detailed notification center

- Requirement ID: NNOT-A01-R02; extends R01. Source: user instruction on 2026-12-03.
- Status: Proposed for implementation; independent review and separate implementation authorization pending. AI-assisted analysis.
- Baseline (user-reported): the existing header notification icon opens a right-side panel. Reuse that shared shell surface rather than introducing a second notification drawer. The detailed route is [NextNotify](https://nextlife.harran.edu.tr/nextnotify); observed previously as a placeholder. Drawer behavior and integration have not been tested in this analysis.

### UI responsibilities

1. **Shared header bell and right drawer (all modules using the shared shell):** badge for the current user's total unread notifications; show recent unread items with source module, concise title, safe preview, time and priority. Order by recency with clearly indicated critical priority. Open/close without navigating away. Provide an empty state (No new notifications), loading/error states, and a **View all notifications** link to `/nextnotify`. Preserve other existing panel features unless separately approved.
2. **Full NextNotify center (`/nextnotify`):** show authorized notification history including read and unread items; search/filter by status, module, date and priority; display notification details, source and read timestamp, and navigation to the exact source record. Offer a separate preferences area for channel/category choices. Delivery diagnostics and template administration belong only in permission-gated administrative views.
3. Both surfaces consume the same per-recipient server state and unread count, not separate notification stores. Opening the drawer or the center alone does not mark notifications read. Selecting an item follows R01: after authorized target load and persisted read state, it disappears from the unread drawer and unread filter, the shared count updates, and history is retained. Opening a detailed preview alone must not clear an actionable notification.
4. Respect shared NextLife theme, localization (EN canonical/default/fallback, TR/DE/AR selectable including RTL), accessibility, and shared navigation conventions. The existing NextCode-specific shell is not changed by this requirement; any integration there needs its own review. Keyboard operation, focus management, accessible badge labels and live update announcements are required. Avoid exposing sensitive detail in compact previews.

### Acceptance tests (proposed; not executed)

| ID | Scenario | Expected result |
|---|---|---|
| R02-T1 | Open the header drawer from two shared-shell modules | The same user's unread items and count are shown; opening the panel does not clear them. |
| R02-T2 | Select a drawer item and successfully load its authorized source | Item leaves the drawer, badge decreases once, and the history view retains it as read. |
| R02-T3 | Select View all notifications | Full NextNotify center opens with authorized history and filters; unread state is preserved. |
| R02-T4 | New event arrives or read state changes in another view | Drawer, badge and center converge to server state without duplicate notices. |
| R02-T5 | No unread items, service error or restricted content | Clear and accessible empty/error states; no sensitive preview or false zero count. |
| R02-T6 | Keyboard and RTL use | Drawer opening, item navigation, closing, focus restoration and detailed center remain usable. |

Expected benefit: fast access to recent information without leaving current work, with a separate detailed history for later retrieval. Measure time to relevant record, drawer-to-target success rate and count consistency in the pilot. No implementation or runtime verification is claimed.


## 2026-12-03 — human-centered outcome evaluation proposal

- Requirement ID: NNOT-A01-R03; complements R01/R02 without altering earlier decisions. User asked for a human-centered evaluation approach on 2026-12-03; the measures and thresholds below are analyst proposals, not approved results or implementation authorization. AI-assisted; accountable owner and independent reviewer pending.
- Human need: students, academic and administrative staff should receive relevant information at the right time, reach the correct record with minimal effort, avoid missing important actions, and retain control over their attention and communication preferences. Accessibility must be evaluated with affected people, not inferred from feature completion.

### Human benefit and harm indicators

| Dimension | Proposed measure | Evidence and interpretation |
|---|---|---|
| Time saved | Median time to locate the correct record from awareness; before vs. after | Comparable pilot tasks using old navigation versus the notification deep link; report change and spread, not invented savings. |
| Task success | Correct target reached / attempted notification navigations; important actions completed before deadline / eligible actions | Source confirmation via R01; source module supplies aggregated completion outcomes, not notification read status. |
| Relevance and burden | Voluntary useful/not useful feedback; optional survey of missed information and perceived interruption; duplicate notices and notifications per person/day in aggregate | NextVoice feedback plus minimal operational counters; lower volume is not automatically beneficial if important information is missed. |
| User agency | Opt-out/preference rules honored / tested rules; ease of finding and changing preferences | Synthetic tests and voluntary usability sessions; distinguish required service/security notices from optional notices and explain exceptions. |
| Inclusion and safety | Task success and accessibility defects by tested language/device/accessibility scenario; cross-user disclosure, incorrect target or premature clearing | Consent-based usability test, including TR/EN/DE/AR and RTL, keyboard and screen reader; no sensitive subgroup profiling or publication of small cells. |

### Pilot and evaluation lifecycle

1. Define the beneficiary groups, comparable scenarios, observation window, baseline and sample limitations before pilot authorization; include people with varied access needs. Example scenario: a student finds a NextVoice response or a staff member reaches an approval item. Use synthetic data first; permission-reviewed real pilot only after separate approval.
2. Technical gate (proposed): 100% of authorized synthetic target cases reach the correct record and clear only after confirmed opening; zero unauthorized disclosures, duplicate unread transitions and silently lost unread notifications; all preference and critical accessibility acceptance cases pass. These are acceptance targets, not measurements.
3. Outcome gate (proposed pilot targets for human review): at least 20% lower median navigation time compared with baseline and at least 80% of voluntary rated notices found useful, without increasing missed important actions or reported notification fatigue. A small or biased sample is inconclusive; report denominator, response rate, uncertainty and counterexamples. Do not treat opens or clicks as a proxy for benefit, or combine harms and benefits into an opaque score.
4. NextVoice gathers optional feedback (useful, unnecessary, late, missing, inaccessible, with optional comment); feedback prompts should be sparse and easily dismissed. NextNotify retains only data necessary for delivery and per-user read-state; NextLog captures minimal operational events. NextResult combines authorized aggregate indicators and user feedback into anonymized before/after results with method, date, limitations and adverse effects. NextHuman may assess evidence for human-centeredness and identify risks; NextCouncil/independent human reviewers scrutinize findings and approve revisions, not automatically authorize them.
5. Minimize collected telemetry; do not track screen activity, rank employees/students, infer productivity from read timing, or disclose identifiable behavior. Set purpose-specific retention and access controls; publish only aggregates with small-cell protection. Permit feedback refusal without disadvantage. Decide whether each optional metric is necessary before collection.
6. Review evidence to reduce duplicate or irrelevant notices, improve access and timing, and fix failed source navigation; retest. Report status as expected, observed, or independently verified human benefit. No current runtime measurement, pilot, or human-benefit result exists in this analysis.



## 2026-12-03 — person-centered notification preferences

- Requirement ID: NNOT-A01-R04; extends R02 and R03. User proposed personal customization in NextNotify on 2026-12-03. The following design is an AI-assisted proposal pending independent review and implementation authorization.
- Human need: different people have different roles, schedules, accessibility needs and preferred communication channels. Give each person understandable control over attention and information delivery without making access to essential services conditional on accepting optional notifications.

### Personal settings in the NextNotify center

- Per module and event category: immediate, periodic summary, or off for optional notifications; separate information, action-required and critical categories. First-run defaults should be conservative, comprehensible and editable.
- Per channel: in-app, email, web/mobile push or SMS where available and authorized. Separate opt-in and verified contact destination for external channels as appropriate. Do not silently fall back to a channel the person disabled.
- Time preferences: local time zone, quiet hours, selected days, digest timing and frequency. Queue routine alerts for the next appropriate delivery window; respect expiry and deadlines; avoid delivering stale notices or duplicate alerts across channels.
- Priority, language and accessible presentation: adjustable treatment of routine vs. action-required notifications, language preference with shared HCC fallback, concise previews, accessible text and non-color-only indicators.
- Preferences are easy to find, change, reset to explainable defaults and preview before saving. Explain why each notification was received. Preserve explicit user choices; offer optional suggestions only with user control, never silently infer preferences from read activity, impose behavior profiling or override settings through AI.
- Institutional minimums or essential service/security notices require a narrowly defined, independently approved policy; explain category, reason and any non-configurable delivery. No blanket critical classification; respect quiet hours wherever compatible with genuine urgency. Source tasks remain available even if optional delivery is disabled.
- NextNotify owns notification preferences and per-recipient delivery/read state; consult NextID/NextOrg/NextRole for identity and context and NextConfig for institutional policy. Do not duplicate authoritative identity or contact records. Use a single policy evaluation for drawer, center and channel dispatch; enforce preference changes at dispatch time and prevent cross-user or cross-institution access. Define migration, retention, consent and audit boundaries before implementation.

### Acceptance and human benefit (proposed)

| ID | Scenario | Expected result |
|---|---|---|
| R04-T1 | Different users choose different modules, channels and timing | Each receives only the eligible notices in their selected manner; settings do not leak across accounts. |
| R04-T2 | A routine event arrives during quiet hours or digest interval | No interruptive delivery in the blocked window; eligible notices are available or delivered as configured without duplicates. |
| R04-T3 | User disables an optional channel before a queued send | Dispatch rechecks policy and does not use the disabled channel. |
| R04-T4 | A narrowly approved essential notice cannot be disabled | UI explains the policy and uses the least disruptive authorized method appropriate to urgency. |
| R04-T5 | User changes/reset preferences or changes language | Settings persist, reset only on explicit action, remain understandable and accessibly operable; the user can correct suggestions. |

Evaluate using R03: compare perceived control, irrelevant-notice rate, avoidable interruptions, time to manage settings and missed important actions before/after a permission-reviewed pilot. Improvement must not come at the cost of inaccessible essential information or compulsory profiling. No measured outcome or runtime implementation is claimed.


## 2026-12-03 — evaluation feedback via NextSupport (clarifies R03)

- Requirement ID: NNOT-A01-R05. Source: user instruction/question on 2026-12-03 that evaluations of the existing system are collected through [NextSupport](https://nextlife.harran.edu.tr/nextsupport).
- Status: proposed, AI-assisted; independent review and separate implementation authorization pending. This dated clarification supersedes R03's proposed direct NextVoice collection route for **existing software/module evaluation**, while preserving its human-benefit measures and prior history.
- Evidence: [NextSupport product documentation](https://github.com/human-centered-computing/nextsupport/blob/main/README.md) (observed blob SHA `34feee198544d191a0999e2fc5859f86cb2846b7`) describes an independent authenticated support-ticket service, API and UI; its documented local validation is not proof of this proposed measurement integration. The current evaluation intake role is user-reported; no live intake or structured satisfaction API has been tested here.

### Ownership and flow

- NextSupport is the single intake for user evaluations of current software experience, including NextNotify usefulness, timing, missing or unnecessary notices, customization, accessibility, problems and improvement suggestions. Reuse existing categories/forms or propose a minimal module-specific category and optional short survey only after checking the existing support schema. Any feedback entry point in NextNotify should lead to or submit through the authorized NextSupport workflow, preselecting the module and optionally safe context with user consent; do not create a second feedback database.
- NextVoice retains its broader institutional feedback and human-impact data role; it does not duplicate NextSupport's software evaluation intake. Any future cross-module linkage must preserve provenance and avoid double counting.
- NextNotify supplies privacy-minimized operational aggregates (target-open success, duplicate/failed deliveries, relevant navigation measures under approved pilot conditions); opening a notification is not satisfaction or task completion. NextSupport supplies appropriately authorized evaluation aggregates and qualitative issues; differentiate self-selected support reports from representative voluntary pilot feedback.
- NextResult combines these distinct evidence streams into anonymized before/after human-benefit evaluation; include denominators, response bias, time window, accessibility and adverse effects. NextHuman may review methodology, tradeoffs and harms; NextDeveloper uses actionable findings for improvement and testing, and the responsible human/NextCouncil reviews decisions. No individual-level performance ranking or compulsory satisfaction prompts.
- For R04, include optional NextSupport questions such as: Did this alert help you reach the right information? Was it timely? Could you control when/how to receive it? Were unnecessary alerts reduced? Did you miss an important notice? Keep text feedback optional and independently accessible; no continuous individual monitoring. No raw private notifications or identity data should enter public reports.

### Acceptance criteria (proposed; not executed)

- R05-T1: A user selects feedback from NextNotify and reaches NextSupport with NextNotify selected; can submit or cancel, and no duplicate evaluation record is created.
- R05-T2: Existing software-related feedback is routed to NextSupport with module/category attribution; unrelated institutional feedback retains the appropriate NextVoice workflow.
- R05-T3: Authorized aggregated support feedback and operational evidence can be distinguished in a NextResult report without duplicating records, leaking private details, or treating complaint counts as population-wide satisfaction.
- R05-T4: A recurring problem is traceable to a reviewable improvement item; a later comparable evaluation checks whether the change actually improved people's experience.

Expected benefit: one familiar feedback channel for existing software, less reporting friction and more defensible human-impact evidence. This is a design clarification, not demonstrated integration or human benefit.


## 2026-12-03 — development roadmap

[NNOT-P01](IMPLEMENTATION-ROADMAP.md) defines the proposed sequence from inventory and reviewed architecture through persistent in-app notifications, shared drawer/center, preferences, one source integration, optional external channels and NextSupport/NextResult outcome evaluation. No implementation authorization or verified benefit.

## 2026-12-04 — Operational notifications from NextMonitor

See the [design decision and proposed acceptance checks](../NextLife-Framework/ANALYSIS-GAPS.md#1-nextmonitor--nextnotify). This update does not authorize implementation or deployment.
