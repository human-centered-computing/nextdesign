# NextContribution — current state and future analysis

- Plan ID: NCT-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextContribution) · [Existing roadmap](README.md) · [hyperledger/fabric](https://github.com/hyperledger/fabric)

## What and why
Meaningful human and AI-assisted contribution attribution. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Existing design and NCT-03 rubric; no running service. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Native PostgreSQL registry; GitHub API evidence; Hyperledger Fabric (Apache-2.0) candidate only after off-chain pilot.
- **HCC-specific work:** Distinguish contributor/uploader/AI; six dimensions with human benefit primary; deduplication, correction, appeal, independent verification; ledger is not proof of truth.
- **Dependencies:** NextDeveloper, NextCode, NextAudit, NextResult, NextID. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
One multi-commit contribution counted once, ideas without commits captured, human/AI attribution reviewed; unknown is not zero. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## Analysis refinement — 2026-11-29: effort, contribution and human benefit

- Revision: NCT-A01 follow-up, 2026-11-29; planning and documentation only.
- Scope: organization-wide contribution records across academic research, software, digital transformation, design, maintenance and other HCC work. NextRoadmap is the canonical planning location; no product source, runtime, deployment or implementation is changed or authorized.
- Decision status: HCC founder requested documenting the three-part model discussed in the session; AI-assisted draft prepared for independent review. The previous NCT-03 rubric and milestones remain in the historical record; this refinement is proposed for the subsequent pilot, not an automatically adopted policy.

### 1. Three independent assessment areas

Effort is the input, contribution is the output, and human benefit is the outcome. Preserve a separate profile for each area rather than collapsing them into a single score or counting human benefit twice.

| Effort (input) | Contribution (output) | Human benefit (outcome) |
|---|---|---|
| Time spent | Problem-solving impact | Time saved |
| Mental and physical effort | Quality | Economic benefit |
| Task difficulty | Originality | Quality of life |
| Knowledge and expertise applied | Verifiability | Safety and human rights |
| Responsibility assumed | Sustainability and maintainability | Education and development |
| Human–AI division of work | Knowledge sharing | Accessibility and societal benefit |

Human benefit remains the primary purpose of HCC, but it is evaluated separately from contribution quality. These headings are not predetermined numerical weights; no aggregate person ranking or compensation decision is implied. Assess context and indirect benefits in research, testing, documentation and foundational work. Respect privacy and human dignity; do not infer effort, difficulty or authorship from commit counts, surveillance or AI activity alone. Record unknown and not applicable distinctly from zero.

### 2. Effort and contribution records

For each meaningful task/contribution, use a stable ID, project/task, actual contributor(s), role, work description, voluntarily declared or otherwise appropriately authorized time when available, assistance and division of human/AI work, exact evidence references, reviewer, verification status and correction history. Record contributor and uploader separately; preserve individual and shared attribution. GitHub issues, PRs, commits, reviews and test evidence can supply candidate records through NextDeveloper; capture permitted non-GitHub work (including ideas and academic research) by contributor declaration and appropriate evidence. Group related commits, avoid duplicates, and let contributors inspect, correct and contest their records. NextContribution is the proposed single attribution registry; NextAudit provides independent evidence review.

### 3. Expected versus realized human benefit

| Stage | Benefit record | Evidence and use |
|---|---|---|
| Before implementation | Expected benefit | Identify affected people, genuine need, baseline, target, proposed measurement method, uncertainty and possible harms. Use this to select and plan work; label it as an expectation. |
| During or after implementation/use | Realized (observed) benefit | Measure actual outcomes against the baseline with an appropriate comparison and record the date, population, method, limitations, adverse effects and uncertainty. Use observed evidence to assess results and update the benefit record. |
| Independent verification | Independently verified benefit | Link the independent review of the actual measurements and their provenance. Preserve both the original expectation and subsequent findings. |

Example (hypothetical, not an observed result): NextID's single sign-on pilot might target 10 minutes of daily time savings. An authorized pilot could subsequently measure 5 or 15 minutes. Record the target and observed value separately, not as two additive benefits. Missing outcome data is unknown, not zero; an uncompleted project can still have recorded and verified effort and contribution. NextResult owns outcome evidence; NextAudit supports independent verification. Fundamental rights and serious harms are safeguards that cannot be offset by aggregate positive benefits.

### 4. Follow-up and acceptance

- Record effort and contribution as work occurs; revise human benefit when outcome evidence becomes available, retaining history and expected/observed/verified status.
- In an authorized synthetic or permission-reviewed pilot, verify at least an idea without commits, a multi-commit contribution, a review/test contribution and a human–AI contribution; check deduplication, attribution and independent correction/appeal.
- Pilot the separate human-benefit record using a baseline, target, actual measurement, possible harms and independent review; select specific indicators and thresholds for each project's authorized context before implementation. Do not equate time, activity or a completed deliverable with demonstrated human benefit.
- Keep project-specific analyses and dated revisions in NextRoadmap's existing canonical project directories under its analysis standards. Review this proposal before revising the NCT-03 pilot rubric or authorizing product development.

### 5. Visibility before scoring — agreed analysis direction (2026-11-29)

The first-stage objective is to make human effort visible, not to award points. Do not assign numerical or ordinal effort, contribution or personal scores at this stage, aggregate them, rank individuals or tie them to compensation. Measured time, cost, usage and outcome indicators may be recorded in their natural units; these are evidence, not points. Describe the six effort headings in context: what was done and when, voluntarily declared duration if available, nature of the mental/physical work, complexity and obstacles, knowledge applied, responsibilities undertaken, and the actual division of work between humans and AI. Keep qualitative descriptions and traceable evidence, distinguish self-declared facts from independently verified facts, and preserve unknown/N/A separately. Similarly describe the contribution produced and the expected, observed or verified benefit, without requiring a score. A future scoring proposal, if ever necessary, would require new analysis, justification, independent review and explicit authorization. This decision refines the earlier proposed rubric for the current analysis phase without deleting its history.

### 6. Open problem register — 2026-11-29

**NCT-P01 — Measuring and automating human contribution in the AI era**

- **Research question:** In the age of artificial intelligence, how can we use AI itself to measure, make visible, and automate the evidence-based recording and evaluation of human contributions?
- **Problem context:** AI can generate substantial work from human ideas, instructions, decisions and verification. Neither output volume nor GitHub activity reliably reveals the human role or the value of that role. Contributions may also happen outside digital systems, in collaboration, or produce benefits much later.
- **Open questions:** Which evidence can AI collect and organize reliably? How can human, AI-assisted and shared contributions be distinguished fairly? Can quantitative indicators or a contextual score add useful information without misrepresenting value? How can unknowns, attribution errors, privacy, human correction and independent review be handled?
- **Success direction:** An auditable, assistive collection and evaluation process that makes meaningful human work visible, preserves evidence and uncertainty, and supports human validation and correction without presuming that a numerical score measures actual contribution.
- **Status:** Open research/design problem; no solution, scoring model, automation, evaluation outcome or implementation authorization is asserted. Initial recording remains descriptive while alternatives are investigated.

## 2026-12-01 sequencing and oversight

Under [ND-P01](../NextDeveloper/FACTORY-FIRST-PLAN.md), NextDeveloper first captures stable task/actor/evidence references; dedicated NextContribution follows working factory and independently validated NextHuman. NextContribution owns attribution, effort/contribution evidence and correction; NextHuman independently evaluates human-centeredness of the contribution process and conclusions, without assigning credit or owning authoritative records. Preserve NCT milestones; planning only.

## 2026-12-02 — all-stage factory contribution capture and current local baseline

Founder direction: NextContribution records contributions throughout every stage of NextDeveloper, not only commits or final delivery. Capture authorized actor/role, project/task/stage IDs, actual human and AI work segments, declared effort, outcome/artifact and exact revision/evidence references, attribution/review state, timestamp and correction history, including analysis, human-centered transformation, Council review, reuse, architecture, UX, implementation, tests, security, audit, DevOps and approval where applicable. Distinguish the decision maker from those preparing evidence. A stage transition or upload alone does not demonstrate contribution or benefit; unknown remains unknown; no person scoring. NextContribution owns the registry and gives eligible contributors visibility/correction/appeal; NextAudit independently reviews attribution. NextResult evaluates actual human benefit separately.

NextLedger receives eligible revision commitments/receipts for tamper-evident history, not a second copy of personal contribution records. Corrections append a linked revision rather than silently rewriting. Preserve privacy, independent verification and source-truth boundaries; see [NextLedger analysis](../NextLedger/ANALYSIS.md).

Observed GitHub baseline: [NextContribution main 5040907](https://github.com/human-centered-computing/nextcontribution/commit/5040907523dcc743dbdb5c35394b4670554cf34d) merged the local 0.2.0-rc.1 registry and ledger anchoring. Its [release evidence](https://github.com/human-centered-computing/nextcontribution/blob/5040907523dcc743dbdb5c35394b4670554cf34d/docs/RELEASE-0.2.0-rc.1.md) reports 11 registry tests, 35 NextDeveloper tests and 22 local API/NextID/MFA/ledger/SSO acceptance checks, plus authenticated dedicated factory ingestion and versioned correction/appeal. The founder confirms the system runs locally. This reconciles the earlier planning-only baseline for the scoped pilot. Project-level membership/privacy, independent cryptographic proof verification, credential lifecycle and production hardening remain open. The complete new all-role workflow and any additional unpublished local changes were not inspected or tested here.

## Automatic NextDeveloper attribution and scoped contribution view

NextDeveloper submits attributable contribution events automatically when eligible work is recorded, such as a saved analysis revision. Ingest by stable event ID; retries must not duplicate records. Retain the institution, project, actor, role at the time, action and exact output reference. NextContribution is the canonical record and the only detailed display for these links. Receive the project/person/role context from NextDeveloper or NextProject, validate the viewer's scope server-side, and show matching historical entries only. No contribution content, count or ranking is embedded in originating pages. Verify that a repeated event produces one record, the Analyst link does not show other roles or projects, and an unauthorized link grants no access.

## Institution-local contributions and cross-institution verification

Every institution owns its own NextContribution records, policy and contributor access. For an authorized shared contribution, NextContribution can pass a minimal signed proof to NextLedger, linked to the exact exportable deliverable or review revision (for example, an authorized Git commit). Keep names, raw effort records, documents and private evidence off-chain and within the owning institution. Other institutions can verify the issuer, unchanged proof and review status without gaining access to the underlying record. A ledger proof does not measure effort or human benefit and does not authorize GitHub publication. Keep NextCode/GitHub contribution delivery separate from proof exchange.

Target interoperable institutional ledgers, not one shared database or a bridge required for local work. Pilot with signed proof exchange among two authorized institutions and explicitly trusted issuer keys; prove verification, key rotation/revocation, duplicate detection, offline queuing and correction/supersession. Only evaluate connecting ledger networks after the pilot confirms a need and the trust and privacy policies are agreed. Do not expose identifiable or linkable data on a ledger merely by hashing it; approve the specific export format and scope.

## Contributions page in each institution's portal

Each institution's NextLife portal has its own **Contributions** page backed by that institution's NextContribution. An authorized curator may approve a public view (only explicitly publishable fields, approved summaries and public links) or restrict the view to authorized institutional users, groups or project roles. Default to non-public and enforce the same tenant and field-level restrictions for lists, detail links, search, exports and attachments. Viewing one institution's public page does not grant broader internal permissions. Do not expose identifiable contributor details in the public view merely because a signed proof exists; separately authorize any public attribution. Ledger verification does not grant viewing or publishing rights.

Acceptance: public visitors see only approved public fields, authorized staff see only permitted internal records, and direct links or search never reveal another institution's internal contributions. Changing or revoking visibility updates the visible page and controlled listings; the underlying record and its revision evidence stay with the owning institution.

## Ethics rules for contribution visibility

Next Ethics is the authoritative policy for whether a contribution may be displayed, to whom, and which fields or attribution may be shown. Define public, institution-internal and project-restricted views with explicit required approvals, permitted fields, necessary masking, and conditions for displaying a contributor's identity. Apply central locked rules unchanged; any local flexibility is limited to the scope and bounds approved in Next Ethics. NextContribution enforces the current effective policy, verified authorization and any required approval for lists, details, search, exports and attachments. No applicable verified rule or approval means no disclosure. A ledger proof or an internal-access grant does not itself permit public attribution. Record the applicable policy version and publication decision without exposing private evidence; apply revoked visibility to future access.

### Contributor-managed visibility

For each contribution, the person can select and later change exactly three display preferences: **Public**, **Internal to the institution**, or **Hidden**. Internal means authorized staff or project viewers under effective policy, not all employees; project restriction is a policy scope, not a fourth personal option. Default to Hidden until an explicit preference is set. Effective visibility never exceeds both the contributor's choice and Next Ethics policy, including any required approval and separate permission to disclose identity. For multiple contributors, respect each person's choice for their attribution and do not publish shared content that would reveal a hidden contributor without a safe, authorized redaction.

The contributor may narrow or withdraw visibility at any time without new approval; apply it to subsequent access, listings, search, caches and controlled exports. Broadening visibility is subject to current policy and any required review. Hidden removes the contribution from ordinary displays; the institution retains protected operational and audit records where appropriate, and non-identifying ledger evidence is not rewritten. Changing access cannot recall copies already downloaded. Record preference changes in NextLog with minimal metadata.

## Person-based contribution view across institutions

Keep each institution's Contributions page and add a separate **Person's Contributions** view that aggregates eligible records from participating institutions over authorized NextContribution APIs. Each institution owns its records, audit trail and source-of-truth visibility. Use a person-approved, verified NextID link for cross-institution identity, never name matching or silent merging. The person can unlink institutions and revise each contribution's display preference at any time.

For a public viewer, show an item only if the contributor chose Public, its cross-institution display is allowed by effective Next Ethics policy, and any required approval for the underlying fields and attribution is valid. Show internal contributions only to viewers whose permissions and source policy explicitly cover that view; never inherit access from one institution to another. Do not expose hidden items, counts, implied affiliation or private evidence. Fetch only allowed fields; use source tags and exact revision links where authorized, deduplicate by issuer plus record ID, fail closed for unavailable sources rather than using stale access, and promptly invalidate controlled views on hiding or revocation. This is a central view, not a central copy of institutional records. NextLedger proves authorized records where needed, not access.

### Opt-in searchable public contribution profile

Add a separate, default-off choice: **Show my contributions in the unified public directory**. A contribution being public on a source institution's own page does not enroll its contributor in unified public person search. Once the person opts in and verifies the relevant NextID links, the directory can search by the person's chosen public display identity and show a single profile containing only currently public, federation-eligible contributions from linked participating institutions worldwide. Disambiguate same-name people by verified profile identity; never infer private or unlinked affiliations. Show the source institution for eligible entries and do not claim completeness beyond linked participating sources.

Public opt-out removes the unified profile, its search entry and controlled cached results, without changing institution-local publication settings. Hiding a particular contribution removes it from that profile without closing it. Do not index internal or hidden records, private profile metadata, or counts that reveal them; recheck eligibility at access. Index only the opt-in public profile and approved fields necessary to find it.

## Reports produced from contribution records

See the [NextContribution report catalog in NextReport](../NextReport/NextContribution/REPORTS.md). Each institution can generate its own contribution summary; individual, project/role and opt-in unified public views have separate visibility rules. NextContribution remains the source of record, and NextReport prepares the approved report without bypassing contributor choice or Next Ethics.

## A common contribution view for modules and projects

NextContribution is the source and detail view for contribution records. The module footer passes the canonical module ID; a project link passes the canonical project ID too. Both are filters, not access. Display software and nonsoftware contributions alike, including field work, analysis, testing and other approved deliverables. Show contributions from the home institution and other participating institutions only when permitted by the source's sharing rules, contributor choices and Next Ethics, with only approved institution and contributor labels. Hide restricted entries and counts. This scoped view does not opt a person into public profile search. Show authorized, published institutional contribution reports from NextReport without storing report content in NextContribution. Treat unavailable services separately from "no visible records."
