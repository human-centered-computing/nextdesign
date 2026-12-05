# NextContribution

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Status:** Planned; design exists, no working contribution service or blockchain deployment.

- [Existing NextContribution design](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextContribution).
- [NextDeveloper integration](https://github.com/human-centered-computing/nextdeveloper/blob/main/contribution/BLOCKCHAIN.md).
- [HCC contribution standards](https://github.com/human-centered-computing/.github/blob/main/CONTRIBUTION-STANDARDS.md).

## NCT-01 — Evidence and attribution
**What / why:** Recognize human and human–AI contributions across ideas, research, writing, code, design, documentation, translation, testing, review, mentorship and maintenance. Record the actual contributor separately from uploader, AI assistance and initial founder role. Review claims against evidence; permit correction and appeal.
**Acceptance:** Stable IDs, authenticated claims, independent verification, duplicate prevention, access-limited evidence, correction/revocation history. No automatic ranking or inference of legal rights or human benefit from activity.

## NCT-02 — Internal blockchain integrity component (deferred)
**What / why:** NextContribution owns the only contribution ledger. A permissioned blockchain candidate anchors privacy-reviewed cryptographic commitments to verified records; retain personal data, private evidence and mappings off-chain. No separate product, cryptocurrency or paid chain. Select open-source technology by governance, privacy, trust, cost and testability.
**Acceptance:** Separate validator control and reviewer keys, tamper-evidence and proof verification under stated trust assumptions, append-only corrections, explicit pending/disputed status, replay protection, outage/recovery, and privacy review. First use synthetic off-chain signed evidence; then a separately authorized Docker pilot. Do not claim that an immutable receipt establishes truthful attribution.

## NCT-03 — Evidence-based contribution evaluation pilot

**Status:** Proposed; planning only. Implementation requires separate human authorization.

**Goal:** Recognize actual contributions, including contributions made with AI assistance, with human benefit as the primary purpose, without turning GitHub activity volume into a score or ranking people.

### Evaluation unit and collection

- Evaluate a meaningful contribution to a defined project/task (idea, requirement, architecture, code, research, design, documentation, translation, test, review, mentorship or maintenance), not every commit.
- NextDeveloper collects candidate evidence from GitHub issues, pull requests, commit revisions, reviews, discussion/decision records and test results. GitHub metadata is a signal, not proof of authorship, value or human benefit.
- Group related commits and other artifacts into one identifiable contribution record; deduplicate overlapping evidence and track revisions. One PR may contain several distinct contributions or several actors; one contribution may span several PRs. Record relevant non-GitHub evidence with appropriate permission.
- Record actual contributors, uploaders, roles, human/AI/hybrid assistance declarations, evidence links and exact revisions, claimed contribution scope, review status, reviewer and correction history. Do not infer attribution or AI involvement solely from GitHub accounts or metadata.

### Proposed pilot rubric

Evaluate each contribution in the context of its type and intended problem; retain a six-dimensional profile rather than an automated person-level ranking. Proposed scale: 0–5 individually per applicable criterion, with 0 meaning evidence of no demonstrated value in that criterion, 1–4 increasing supported value, and 5 strong demonstrated value. Missing evidence is **unknown**, and inapplicable criteria are **N/A**, not zero. Define and calibrate type-specific anchors and weights (if needed) before evaluation.

| Criterion | Evidence sought |
|---|---|
| Human benefit (primary criterion) | Identified beneficiaries and genuine human needs; expected or demonstrated improvements in dignity, well-being, safety, accessibility, agency, learning, time or public benefit; direct or indirect effects, potential harms, and supporting evidence. Link validated outcomes from NextResult when available. |
| Problem-solving impact | Relevant requirement, decision, resolved issue or demonstrated improvement |
| Technical or task-appropriate quality | Review findings, correctness, quality checks or evaluation appropriate to the contribution type |
| Originality | Evidence of distinct insight or adaptation, with prior work and other contributors credited; routine maintenance remains eligible |
| Verifiability | Traceable provenance, reproducible tests, supporting artifacts or independently inspectable rationale |
| Sustainability and maintainability | Reusability, clarity, accessibility, documentation, maintainability or continuing project value |

Human benefit is the primary criterion, distinct from technical problem-solving impact. Record who is expected to benefit, how, with what evidence, and what harms or rights risks could arise. For enabling work such as maintenance, testing or documentation, trace indirect benefits rather than assuming that absence of direct user contact means absence of benefit. Distinguish expected benefit from observed and independently validated benefit; missing outcome evidence is unknown, not zero or demonstrated benefit. NextResult separately assesses actual human outcomes against a baseline and provides evidence that NextContribution can reference. Technical merit must not cancel unresolved rights or safety concerns.

A score is a contextual assessment of a contribution, not a person's worth, entitlement, productivity total, or independent proof of measured human benefit. A valuable idea can outweigh activity volume, but no automatic leaderboard, compensation decision or aggregate individual score follows from this pilot.

### Pilot workflow

1. In the HCC organization, select a small, representative and authorized set of synthetic or permission-reviewed contributions: one idea, one multi-commit code change, one test/review contribution and one human–AI collaboration.
2. NextDeveloper prepares candidate evidence records; NextContribution deduplicates, records claims and presents suggested rubric assessments with evidence and uncertainty.
3. Actual contributors inspect and correct their attribution; an authorized independent human reviewer verifies the exact revision and rubric assessment. Disputed claims stay pending; conflicts require recusal and independent appeal.
4. NextAudit checks provenance, duplicate handling, consistency, privacy and reviewer independence; preserve corrections without overwriting history. Calibrate the rubric using disagreements before any wider rollout.
5. Start with off-chain records and receipts; NCT-02 blockchain remains deferred until its separately authorized pilot. No private evidence or personal data in public or immutable records.

### Acceptance criteria

- One contribution with many commits is not scored repeatedly; a single PR with multiple meaningful contributions preserves their separate attribution.
- Ideas, documentation, reviews and tests without commits can be recorded; human, AI and hybrid roles are distinguished without conflating uploader with author.
- Rubric evidence, unknowns, applicability, reviewer reasoning and exact revision are inspectable; missing evidence cannot silently become a low score.
- Human benefit is explicitly assessed, with direct and indirect beneficiaries, expected versus observed outcomes, evidence and potential harms distinguished; GitHub activity alone cannot demonstrate human benefit.
- Independent review, corrections, disputes and appeals are demonstrated; no automatic ranking or inference of legal rights or human benefit from activity.
- A pilot evaluation report documents agreement, limitations and any rubric revisions. A merged plan is not an implemented or validated service.
