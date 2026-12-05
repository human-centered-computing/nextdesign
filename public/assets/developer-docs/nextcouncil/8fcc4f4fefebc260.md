# NextCouncil

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

- **Plan ID:** NC-01
- **Implementation workspace:** [nextcouncil](https://github.com/human-centered-computing/nextcouncil) (private, documentation only).
- **Status:** Proposed implementation / workspace established; not an active service.
- **Decision date:** 2026-11-26.
- **Decision owner:** Human-Centered Computing; accountable human approval and delegated authority must be documented before implementation or activation.
- **Governance prerequisite:** [HCRC-01](../Human-Centered-Review-Council/README.md) and the [Council founding documents](https://github.com/human-centered-computing/human-centered-review-council).

## What and why

Support efficient, independent human review of HCC projects and AI-assisted work by providing case intake, authenticated scoped decision authority, evidence links, reasoned decisions, appeals, correction and follow-up, without replacing the Human-Centered Review Council or its institutional rules. The founder selects only existing HCC members; the software cannot appoint members, approve cases, confer authority, appoint a chair, or enable AI decisions.

## NC-01A — Requirements and boundaries

Define accessible workflows, stable case IDs, exact reviewed revisions, intended beneficiaries, risks, evidence access restrictions, conflict disclosures, documented delegations and non-goals. Use NextID/NextRole for identity and access, NextResult for human-benefit evidence, NextAudit for independent evidence integrity, NextStorage for protected artifacts, NextLog for audit trails, NextProject/NextTask for remediation, NextVoice for concerns and NextVote only for separate authorized consultation. Establish provider-neutral contracts rather than duplicate services.

## NC-01B — Minimum review workflow (proposed)

1. Intake and verify case scope and exact revision.
2. Verify actual HCRC membership, human identity, consent, qualifications, delegated authority and conflicts. Identity alone is not sufficient.
3. Let an eligible member take an ordinary case asynchronously with no automatic approval or mandatory group vote.
4. Record evidence references, independent verification, uncertainty, safeguards and a reasoned human decision. Defer for insufficient evidence or authority; require documented verification of any conditions before authorized release.
5. Hold disputed decisions and serious risks pending appropriate independent scrutiny. Assign appeals to qualified independent non-conflicted members uninvolved in the original decision; defer if no qualified reviewer is available.
6. Track corrective action, safe versioned corrections and the actual follow-up outcome.

## NC-01C — Privacy, safety and verification

Before any real cases, approve access and retention rules, separate protected evidence from sanitized metadata, test redaction and safe publication, use least privilege and prevent unauthorized access. Preserve auditability without storing confidential evidence or personal data in Git history. Require authentic human decision records and fail closed on forgery, replay, stale revision, scope violation, conflicts, missing evidence or unresolved serious rights/safety risks. AI may support evidence analysis but cannot decide, sign, vote or grant membership.

## NC-01D — Synthetic pilot and activation prerequisites

Test successful single-member ordinary review, rejected self-review, out-of-scope action, conflicted reviewer, missing evidence, unverified condition, unresolved serious risk, contested evidence, independent appeal, unavailable independent reviewer, AI-only approval, unauthorized access, and safe corrections. Link exact artifacts, verification and limitations. Measure reviewer burden, accessibility and decision traceability separately from actual human benefit. Human authorization, approved institutional governance, formally selected members and verified protection are prerequisites for real activation. Any binding release gate requires its own approved and tested enforcement.

## Result and next step

The private implementation repository and this plan are founding documentation. No source application, integration, membership or operational authority is claimed. Propose the technical specification and synthetic test design for human review next; do not implement, deploy, spend, release publicly, or assign access without separate authorization.

## NC-01E — Council AI and unified reporting (2026-12-01)

[NextHuman](../NextHuman/ANALYSIS.md) is the Council's human-centered AI system, used in Council work. All of its review reports are maintained in NextCouncil and consolidated per case into one versioned evidence-linked report for authorized human reviewers, preserving findings from analysis, development and post-deployment checkpoints. The Council records its own report and reasoned human decision separately from AI findings. Approved and appropriately anonymized outcomes may be published via NextResult only when authorized. AI assistance confers no decision authority. See [NC-NH-01](ANALYSIS.md) for the authoritative report ownership and acceptance requirements.
