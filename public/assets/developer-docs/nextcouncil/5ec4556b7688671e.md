# NextCouncil — portfolio analysis
- Plan ID: NCOUNCIL-A01
- Status: Proposed / analysis only, 2026-11-27.
- Evidence: [Repository](https://github.com/human-centered-computing/nextcouncil) · [Existing roadmap](README.md).
- Decision owner: HCC human maintainer; accountable human and independent reviewer pending.

## What and why
Digital case review and decision workflow.

## Verified baseline and gap
Private requirements and synthetic pilot documents; no active service.

## Reuse and original scope
- Candidates: Reuse independently reviewed identity, approval/Flowable where suitable, audit and storage contracts; native case and decision domain.
- HCC-specific work: Accessible case intake, member scope, evidence references, independent reasoned decision, escalation/appeal and protected publication.
- Dependencies: Human-Centered-Review-Council, NextID, NextRole, NextAudit, NextResult.

## Future sequence and acceptance
1. Inventory versions, licenses, dependencies, risks, costs, alternatives, human need and current evidence.
2. Approve criteria, pilot scope and independent reviewer before implementation. Pass NC-01 synthetic negative/positive cases, including AI-only decision denial; measure independent reviewer time and comprehension; no live case until authorized.
3. Record measured outcomes, uncertainty, adverse effects, actual tests and corrections; no claim of benefit or readiness without evidence.

## Result and next step
Source/documentation analysis only; no implementation, release, rights change, deployment or spending authorized. Review and refine this project-specific analysis; maintain historical decisions.

## 2026-12-01 — NC-NH-01: Council AI and unified reporting

Founder-directed architecture decision: **NextHuman is the human-centered AI system used by NextCouncil in its work**, including preparation, evidence review and follow-up. NextHuman remains an independently maintained AI module; [NextAI](../NextAI/ANALYSIS.md) remains the general technical AI layer, and [NextHumanAI](../NextHumanAI/ANALYSIS.md) supplies the specialist human-benefit evaluation method. The AI works for the human-led [Council](../Human-Centered-Review-Council/ANALYSIS.md); it does not become the Council.

All NextHuman-generated oversight reports are recorded within **NextCouncil**, the authoritative case/report workspace. For each case, findings from analysis, development and post-deployment/observed-outcome checkpoints, including specialist checks, are consolidated into one versioned, evidence-linked report for the authorized human Council reviewer(s). Earlier findings, contradictions, revisions, evidence gaps, risks, expected versus observed benefit, and independent verification status must remain traceable; a consolidated report must not hide unresolved findings. The human Council records its own reasoned review, decision and report in NextCouncil, distinguishing AI findings from human judgment. Approved, appropriately anonymized outcomes may be published through NextResult where authorized; it is not a parallel authoritative oversight-report store.

Acceptance for a future authorized pilot: all AI report sections are discoverable in the appropriate case; one consolidated report is presented to humans; evidence and versions remain traceable; unauthorized access and AI-only approval are rejected. Council members may use the AI to assist their work, but only authorized humans can decide, sign, approve or resolve an appeal. This decision updates the roadmap only; implementation, deployment and activation require separate authorization.

## 2026-12-02 — HCTA analysis-stage report intake

The founder requested that the Human-Centered Transformation Architect produce a report after the Analyst stage and notify NextCouncil. The [HCTA analysis](../NextHumanCenteredTransformationArchitect/ANALYSIS.md) defines its contents and provenance. NextCouncil receives the scoped project identifier, exact source revision and authorized assessment evidence as an analysis-stage review item. NextHuman is the Council's AI assistant under NC-NH-01 and may synthesize that specialist evidence with other checkpoints in the single case report. The producer's assessment and the Council's independent review/decision must remain distinguishable.

The Council records receipt, review status, any reasoned recommendations, corrective requests and authorized human decisions; return references/status to NextDeveloper's Orchestrator and relevant NextRoadmap analysis. Receipt alone is not approval. The existing rules on qualified independent humans, serious-risk scrutiny and separate authorization remain unchanged. No operational Council or member appointment is claimed. Until activation and validated interfaces, the private GitHub documentation workspace can record a nonbinding design review request only, not a real case, delivered notification to a human, or binding approval.

Design review report registered in [NextCouncil issue #3](https://github.com/human-centered-computing/nextcouncil/issues/3), open and unassigned. This is a recorded GitHub review request, not an operational Council decision or evidence that a human received a notification.

### Founder-confirmed transition after Council review

On 2026-12-02 the founder confirmed this stage sequence: **approve** the analysis-stage transformation report → Orchestrator advances the project to the technical Architect; **request corrections** → route to the relevant Analyst/HCTA (or other responsible specialist), preserve reasons, revise and resubmit; **reject** → stop the proposed progression and record reasons. The approval must be tied to the reviewed report/analysis revision, scope and authorized human reviewer. Pending or insufficient review is not approval. This gate is for the next design stage only; it does not grant implementation or release authorization. Operational enforcement remains proposed until the Council is formally active and the integration is tested.

### Revised sequencing confirmed by the founder (2026-12-02)

The approved human-centered report now advances through the Orchestrator to **NextOpenSource first**, then NextArchitecture and NextDesign. This supersedes only the earlier direct Council-to-Architect routing; the review, correction, rejection, scope and human authority rules above remain unchanged.

## 2026-12-03 — NC-01 synthetic decision kernel implementation draft

[NextCouncil PR #4](https://github.com/human-centered-computing/nextcouncil/pull/4), exact candidate `4d05f103801a6c365a0f0926ae977cd8e08e677b`: isolated Python/SQLite advisory kernel; eight local synthetic tests passed. See [ND-A06 evidence](../NextDeveloper/ND-A06-IMPLEMENTATION-EVIDENCE-2026-12-03.md). Real appointments, evidence, NextID/NextRole authorization, conditions, complete review and appeal workflow, multilingual UI and independent live integration remain open. No active Council or binding NextDeveloper gate; no deployment or real decisions.


## 2026-12-03 — NextReport evidence for human-centered Council review

[NREP-A02](../NextReport/ANONYMOUS-OUTCOME-PUBLICATION.md) defines authorized anonymized outcome reports, chart views and datasets produced from NextResult. Council members may cite approved release versions to compare actual benefit, harms, uncertainty and expected outcomes in reasoned review. NextCouncil retains the authoritative case/NextHuman oversight report and human decision; NextReport is the reporting/distribution layer, not a substitute or a raw-data gateway. Confidential case-level evidence remains separately authorized and restricted. No automatic approval, disclosure or new deployment.

## Next Council Report and item-level decisions

An authorized human submits a **Next Council Report** (“Next Council Raporu”) for the exact project/work-package and report revision. Link the canonical Analyst report, the Human-Centered Transformation Architect assessment, the open-source vs. internal vs. hybrid recommendation, supporting evidence, risks, and clearly numbered questions requiring Council judgment. Keep the sources in their existing modules; the Council report is the review packet, not a competing analysis.

The Council records an overall outcome (approved, returned for clarification or revision, pending discussion, or rejected) and a reasoned result for each material item. Mark items explicitly decided or still contested; include the decided direction, rationale, conditions and accountable owner where appropriate. Notify the submitter and responsible role of disputed or missing items. Where an open question needs broader discussion, link it to NextAgora; when resolved, link the final decision and rationale back to the matching NextRoadmap analysis. Preserve clear item-level decisions even if other items remain open, without treating them as overall approval. A material blocker prevents advancement; the Orchestrator advances only on a valid Council outcome for the submitted revision and applicable conditions. Material changes require renewed review.

### Correction loop and approval to advance

When NextCouncil requests a correction, issue itemized feedback against the exact submitted revision. The Orchestrator returns the work package to the **Analyst stage**, even if a specialist will help address part of the feedback, and blocks the next stage. The Analyst redoes the affected analysis, records the response to each item, and saves a new NextRoadmap revision while retaining the original and the Council feedback. Reassess the human-centered implications before an authorized human resubmits the revised Next Council Report. An earlier decision or partial acceptance cannot approve the revised report by inheritance. Only an explicit valid Council approval of the current revision unlocks the next formal stage, Open-source Specialist. Pending discussion, corrections, rejection, or silence do not advance the workflow.

### Ethics findings in the Next Council Report

NextCouncil identifies and records the ethical issues specific to the proposed project or decision. For each material point, link the applicable Next Ethics rule/version, identify who could benefit or be harmed, explain the evidence and uncertainty, and record the required safeguard, open question or correction. Review personal-data use, necessity and proportionality, accessibility and exclusion, and human oversight where relevant. Mark whether a finding blocks Council approval of the current report, needs further analysis, or requires separate Next Ethics approval.

Next Ethics remains the authority for general ethics policy, permitted exceptions and personal-data sharing approvals. NextCouncil cannot override a locked rule or substitute its report approval for a required Next Ethics decision. Return corrections to the Analyst with the specific ethical finding. Send genuinely unresolved questions to NextAgora where authorized and record finalized project decisions and their rationale in NextRoadmap. Preserve the relevant report and rule versions.

### Council joins an ongoing analysis

A Council submission starts a separate Council review of a versioned report; parallel research continues under the Analyst. The Analyst stays involved in answering questions and issuing revisions; the Human-Centered Transformation Architect and NextHuman contribute the human-centered assessment and evidence. NextHuman does not approve on behalf of the Council. Record explicit approval against the current revision only after material issues are resolved; that approval completes the review gate and allows the Open-source Specialist handoff.

### Approval is a milestone gate, not permanent closure

Council approval completes the review gate for the current pre-development revision and authorizes the next stage under the existing workflow; it does not close or freeze the living analysis record. Material changes still require renewed review. The Council-approved revision remains traceable while later stages add evidence to the [living analysis record](../NextDeveloper/ANALYST-INTEGRATION.md#independent-research-and-analysis-workstream).

### Parallel research and delivery boundary

The research and analysis track is an independent, parallel workstream, not a step in the delivery workflow. The Council review remains a separate process; it receives a versioned report and returns feedback and decisions without owning or closing research. Development stages may supply or consume evidence, but do not start, pause, or close research merely by changing stage. The initial research report and later evidence are versions within the same ongoing NextRoadmap record, not delivery substages. The research track continues through post-launch evidence and academic article preparation until the analysis becomes a manuscript; external publication and its approvals are separate. Keep research and delivery status separate.

## Council oversight throughout, supported by NextHuman

NextCouncil provides human oversight at every stage of the project, from preliminary research and analysis through reuse, architecture, design, development, verification, deployment and observed outcomes. NextHuman is the Council's human-centered AI assistant, available throughout review, not a Council member or decision maker. It can synthesize authorized evidence, flag potential benefit, harm, exclusion, accessibility and privacy issues, and point out missing or contradictory evidence. Its findings cite the exact reviewed revision, identify uncertainty, and remain distinguishable from Council decisions.

Each stage exposes its current evidence, changes and open findings to authorized Council reviewers. Provide a proportionate review for each stage without assuming a formal veto or new mandatory vote at every stage; where a gate is already required or the Council explicitly requires action under existing policy, record and enforce the human decision. The Council can request clarification or correction and records its decision independently. NextHuman never approves or rejects on the Council's behalf, acts under a scoped identity, and does not replace Next Ethics or NextAudit.

## Lightweight participation and formal decisions

At every stage, make the relevant evidence available to authorized Council members and let them choose to read, comment, ask a question or consult NextHuman. NextHuman use is optional; a member may inspect the underlying evidence and form their own judgment. Default to a short change summary with links, rather than a new report, vote, sign-off or repeat notification at every stage. Distinguish comments and voluntary expressions of support from formal decisions.

When a formal Council decision is required by an existing gate or applicable rule, use NextVote's meeting-decision workflow for authorized members and bind the outcome to the exact report revision. Apply the defined participation, quorum and decision rules; not participating is not approval, and optional participation does not waive a mandatory gate or Next Ethics requirement. Call NextApproval only when separate personal signature or formal approval is actually required; do not require a second submission by default. NextHuman never votes or approves.

## Council workspace: brief first, full analysis on demand

Council members can browse all analysis reports within their authorized institution/project remit, as well as the concise Next Council reports prepared for them. The default view shows a short summary: what changed, why it matters, the decision requested (if any), key risks or disputed points, and any earlier decision and its rationale. Provide distinct actions to ask a question, comment, flag a concern or request a correction from the relevant owner. Do not edit the source analysis from the brief, or equate an intervention with formal approval; formal decisions use NextVote as applicable.

Each summary item links directly to the relevant section and exact version of the canonical NextRoadmap analysis. Allow a separate analysis list and clearly distinguish current drafts, the last approved version, and the version the Council actually reviewed. A generated brief must identify its source revisions and indicate if newer material is available, not silently replace the reviewed material. Apply the existing access policy to the summary, linked source and underlying evidence independently, including private attachments. Acceptance: from a brief, a reviewer can locate the exact source, submit a scoped question or correction request, and return to the brief without losing their place.

## Optional NextHuman assistance inside the Council workspace

Offer NextHuman in the Council's report view as optional text/voice assistance via the authorized NextAI agent API. Let a member request a quick summary, locate the exact evidence for a concern, or ask what is missing without leaving the review. Keep the original report and underlying NextRoadmap analysis accessible and make agent output clearly distinguishable from member findings. No extra approval step is added; only authorized people make Council decisions. See [NextHuman's role](../NextHuman/ANALYSIS.md#human-centered-ai-for-nextcouncil).

## 2026-12-05 — human Council decisions and ethics enforcement

The founder confirmed that the human committee is the authorized human Council in NextCouncil. NextCouncil owns adopted decisions and their reasoned revisions; NextEthics displays those decisions, maps them to scoped rules and checks application compliance, evidence, violations and remediation. It cannot invent, automatically approve or independently amend Council decisions. Technical baseline observations are not Council decisions. Source authenticity, institution/audience, human authority, effective dates and revocation must be verified before activation. Missing source/evidence means NOT_CONNECTED or UNKNOWN/HOLD.

[Detailed decision/control contract](https://github.com/human-centered-computing/nextethics/blob/main/docs/COUNCIL-DECISIONS.md). The current workspace is read-only and the authoritative Council decision connector is not yet implemented; no real decision or approval is fabricated. This clarification supersedes wording that could imply a separate autonomous NextEthics decision authority.
