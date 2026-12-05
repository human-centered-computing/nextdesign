# NextHuman — human-centered AI architecture analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Analysis ID: NH-A01, revision 1 — 2026-11-29.
- Status: Proposed — analysis only; independent structure requested by the founder, detailed boundaries pending review.
- Workspace: private NextRoadmap/NextHuman. No implementation repository, model, deployment, budget or appointment authorized.
- Accountable human: HCC decision owner; implementation owner, affected-person representatives and independent reviewer to be designated.
- Attribution: founder-originated direction; AI-assisted architecture proposal. Previous research remains authoritative for its own scope.

## 1. Human need and goal

Build an independent human-centered AI structure for the whole HCC ecosystem: put genuine human needs, dignity, agency, rights, accessibility and demonstrated benefit ahead of automation or model performance. Support people in defining problems, comparing alternatives, understanding recommendations and checking effects before and after decisions. Apply the same principles to work by people, AI, automated systems and hybrid teams. Do not create a person-scoring service, duplicate the identity directory, infer sensitive personal traits, or replace human decision authority.

## 2. Observed baseline and gaps

The 2026-11-29 conversation establishes two directions: NextHuman is separate from NextAI; a separate NextPerson module is not needed for basic person profiles. The exact relationship between NextHuman and the existing NextHumanAI analysis is a proposed interpretation for review: NextHuman is the independent human-centered AI structure, and NextHumanAI is its existing specialist human-benefit evaluation research/function, not a second competing evaluation implementation. Preserve its directory and decisions.

Documentary evidence (private NextRoadmap; observed files, not runtime evidence):
- [Next Human AI, NHAI-A01](../NextHumanAI/ANALYSIS.md), blob 9bf8acaa93c1133f7d8b67cc8f7a31e0e3a74483, and [HCC-R01 research](../Human-Centered-Computing/HUMAN-CENTERED-AI-OVERSIGHT-RESEARCH.md), blob 208fb7d7c72107e4f5fb4496229f934253e93980.
- [NextAI](../NextAI/ANALYSIS.md), merged roadmap revision 3ab6128ac28e502c473bf39f7a6236189f10cf86: shared AI/provider-neutral infrastructure.
- [NextID](../NextID/ANALYSIS.md), blob 67fa9be3d73ae7f607121057ab0e5a2624208235; [historical NextPerson proposal](../NextPerson/ANALYSIS.md), blob 158e13574f9cda3dbd762b3c8aa2bd03ae7e6e65.
- [NextCouncil](../NextCouncil/ANALYSIS.md), blob 46af8e94224716aba490632ef37d8406a2718d7a; [Human-Centered Review Council](../Human-Centered-Review-Council/ANALYSIS.md), blob 525e4be03983e0872c1239a9891856870b4f8d0b.

There is no verified NextHuman service, trained model, measured impact, approved operating policy or benchmark result in this analysis. Inventory any historical NextHuman materials and clarify naming before implementation.

## 3. Alternatives and reuse

Compare (a) manual participatory review with existing HCC workflows, (b) deterministic checklists/rules, (c) an independent human-centered AI structure using NextAI's existing interfaces and the NextHumanAI evaluation method, and (d) custom models only if evidence demonstrates a genuine gap. Option (c) is the proposed architectural direction, not a model choice; (a) and (b) are necessary baselines and fallbacks. Reuse authorized domain interfaces rather than duplicating identity, evidence or provider services. Verify exact upstream versions, licenses, provenance, dependency security, maintenance, resource costs and data-use terms before adopting a component. No new Core fork, model training or provider contract is assumed.

## 4. Product and architecture

| Owner | Boundary |
|---|---|
| NextHuman | Human-centered AI principles, participatory needs/benefit context, case-level guidance and orchestration of specialist evaluation; independent policy/versioning and escalation. |
| NextHumanAI | Existing specialist methodology: evaluate human benefit, evidence, harms, uncertainty and recommendation; retain NHAI-A01 as its canonical research record. |
| NextAI | Common model/provider access, routing and technical governance; no automatic authority over human-benefit findings. |
| NextID / NextOrg / NextRole | NextID identifies people, accounts, groups and workload principals; NextOrg owns institutional relationships; NextRole owns scoped authorization. No standalone NextPerson identity store, duplicate credentials or universal personal dossier. |
| NextHumanCenteredTransformationArchitect | Human needs, participatory transformation design and alternatives; NextHuman supports and evaluates, not replaces, that work. |
| NextVoice / NextVote / NextResult | Authorized participation, collective input and measured outcomes; do not treat votes or model outputs as proof of benefit. |
| NextAudit / NextSecurity | Independent evidence, technical/security verification and findings. |
| NextCouncil / Human-Centered Review Council / NextApproval | Qualified human review, escalation, appeal and applicable authorized approval; AI cannot vote, sign, approve, activate a council or deploy. |

Conceptual flow: authorized need/context and affected groups → accessible alternatives and expected benefits → evidence-linked NextHumanAI review → independent checks and appropriate human decision → observed outcomes from NextResult and participant feedback → correction, appeal and reassessment.

A case references its purpose, authorized actor/institution, affected groups, alternatives, criteria/policy version, evidence revisions, predicted and observed benefits, harms/uncertainty, reviewer, decision and appeal status. Retain pointers to authoritative data instead of copying private profiles. Require purpose-bound scoped access, institution isolation (shared and institution-owned NextID modes), minimization, correction, access/retention rules, redaction, and protection against manipulated inputs, leakage, automation bias and conflicts of interest. Treat unverified evidence as unknown; never optimize aggregate benefit at the expense of serious rights/safety violations. Separate producer and reviewer, provide manual fallback, and allow affected people to contest or correct findings. Design accessible multilingual explanations (English/Turkish, and German/Arabic to be evaluated per HCC requirements). Maintain auditable versions without exposing sensitive evidence in Git.

## 5. Proposed sequence (no implementation authorization)

1. Confirm hierarchy/naming, responsibilities and independent review; inventory existing work and establish representative affected-person participation.
2. Define human-centered criteria, risk taxonomy, case/evidence contracts and role boundaries with NextAI, NextHumanAI, NextID, NextResult and NextCouncil. Predeclare blocked, deferred, conditional and suitable recommendation criteria.
3. Analyze synthetic and permission-reviewed scenarios against manual/deterministic baselines under HCC-R01; include hidden harms, contested needs, misleading claims, missing evidence, accessibility barriers, and cross-institution misuse.
4. Only after separate authorization, evaluate a minimal reversible pilot using pinned, reviewed components and independent review. Record operational, localization, governance and cost evidence; no autonomous consequential decision.
5. Compare observed benefit and harm with baseline, record failures/uncertainty and revise; consider further work only after human review.

## 6. Acceptance and impact

Before any pilot, agree on beneficiaries, sample, time window, meaningful metrics and thresholds. Compare task success, burden, comprehension, accessibility, meaningful participation, ability to correct/appeal, distribution of benefit and harm, consequential-error detection and review time/cost. Require all seeded critical blockers to be detected/escalated, no unsupported verified-benefit claims, no unauthorized/cross-tenant data access, no duplicate identity record, no AI-only consequential approval and reproducible revision-linked human decisions on agreed fixtures. Test non-inferiority of consequential-error detection against manual review with a predeclared margin; HCC-R01's exploratory reviewer-time target is a hypothesis, not proof of benefit. Independently confirm real human outcome using NextResult and audit evidence. Expected, observed and independently verified outcomes remain distinct.

## 7. Review and decision

The founder requested independent NextHuman and basic person profiles within NextID. The separation of the NextHuman structure from its existing NextHumanAI specialist research is proposed for confirmation, not a silent rename or duplication. Keep historical NextPerson evidence; revisit dependent plans in a separately scoped review if necessary. No products, repositories, identities, permissions, human appointments, training, deployment or implementation are changed by this analysis. Review/merge decision and any future implementation approval are separate.


## 2026-12-01 — NH-P01

Founder-directed planning: NextHuman will be deployable as a Docker Compose module, first on the iMac and later on a server using the same versioned configuration contract and appropriate hardware profiles. Select llama.cpp as the initial replaceable inference engine, Qwen3-8B-GGUF Q4_K_M as the initial evaluation model and optional AnythingLLM for retrieval/UI. Preserve provider independence, NextAI integration and the NextHumanAI specialist methodology. See [NH-P01 local AI pilot](LOCAL-AI-PILOT.md) for the three-provider workflow (ChatGPT/Codex, Gemini and local worker), GPU limitations, safety, migration and measured acceptance. Starting technology decision, not a permanent model choice or deployment authorization.

## 2026-12-01 — NC-NH-01: NextCouncil's AI system

Founder clarified that NextHuman is the human-centered AI system used in NextCouncil's work. Its independently maintained architecture and specialist NextHumanAI method remain distinct from the shared NextAI infrastructure. All generated oversight reports belong in NextCouncil cases, where analysis, development and post-deployment findings are consolidated into one versioned evidence-linked report for authorized Council humans. The Council's own final report and decision are recorded separately from AI findings in the same workspace. No AI approval authority; preserve existing report-only starting scope, independent verification and separate implementation authorization. See [NC-NH-01](../NextCouncil/ANALYSIS.md).

## NextHuman throughout research and delivery

NextHuman stays involved across the parallel research track and every delivery stage rather than closing after initial Council review or counting as a new sequential stage. In research it checks intended human benefit, affected groups and baseline evidence. In reuse, architecture, design and development it checks changes affecting accessibility, inclusion, privacy, usability and potential harm. In testing, release and operation it reviews actual evidence, remaining risks and follow-up needs, including measured outcomes from NextResult and authorized feedback. Check each stage proportionately: reuse prior findings when still valid and reassess when scope, evidence or risk changes.

Record findings against the exact project, stage and revision; route them to the responsible person and the living NextRoadmap analysis. Where a finding triggers an existing review or policy gate, surface it to the Orchestrator and the appropriate authority. NextHuman advises and flags risk; it does not replace Council approval, Next Ethics decisions, NextAudit independent verification or NextResult outcome measurement. Keep findings open until addressed or explicitly deferred with a reason.

## Council oversight throughout, supported by NextHuman

NextCouncil provides human oversight at every stage of the project, from preliminary research and analysis through reuse, architecture, design, development, verification, deployment and observed outcomes. NextHuman is the Council's human-centered AI assistant, available throughout review, not a Council member or decision maker. It can synthesize authorized evidence, flag potential benefit, harm, exclusion, accessibility and privacy issues, and point out missing or contradictory evidence. Its findings cite the exact reviewed revision, identify uncertainty, and remain distinguishable from Council decisions.

Each stage exposes its current evidence, changes and open findings to authorized Council reviewers. Provide a proportionate review for each stage without assuming a formal veto or new mandatory vote at every stage; where a gate is already required or the Council explicitly requires action under existing policy, record and enforce the human decision. The Council can request clarification or correction and records its decision independently. NextHuman never approves or rejects on the Council's behalf, acts under a scoped identity, and does not replace Next Ethics or NextAudit.

## Lightweight participation and formal decisions

At every stage, make the relevant evidence available to authorized Council members and let them choose to read, comment, ask a question or consult NextHuman. NextHuman use is optional; a member may inspect the underlying evidence and form their own judgment. Default to a short change summary with links, rather than a new report, vote, sign-off or repeat notification at every stage. Distinguish comments and voluntary expressions of support from formal decisions.

When a formal Council decision is required by an existing gate or applicable rule, use NextVote's meeting-decision workflow for authorized members and bind the outcome to the exact report revision. Apply the defined participation, quorum and decision rules; not participating is not approval, and optional participation does not waive a mandatory gate or Next Ethics requirement. Call NextApproval only when separate personal signature or formal approval is actually required; do not require a second submission by default. NextHuman never votes or approves.

## NextHuman as an agent developed in NextAI

NextHuman's executable instructions, tools, models, tests, runtime behavior and activation are developed and managed in NextAI. The NextHuman domain design provides the human-centered purpose, review criteria and expected outputs; NextCouncil accesses the enabled capability as an authorized API client and retains decision authority. There is no second agent configuration or execution infrastructure in the consumer. See [the NextAI agent platform](../NextAI/ANALYSIS.md#nextai-as-the-agent-development-and-execution-platform).

## Human-centered AI for NextCouncil

Build NextHuman as a purpose-specific agent on NextAI, not as a separate model provider or agent platform. Its purpose is to make Council review faster and easier: distill the submitted report, flag who benefits or might be excluded or harmed, point to evidence behind each finding and suggest questions for missing evidence. Members may ask follow-ups by text or voice using the same approved context. Findings distinguish evidence, inference and uncertainty; the agent cannot vote or sign. Pilot with authorized synthetic reports and compare reviewer time to locate evidence and material omissions with and without assistance. A faster review is not a success if it overlooks material concerns.

## Council first, reusable across NextLife

NextHuman's first use case is to make NextCouncil review faster and easier while preserving oversight quality. Council is the first client, not a deployment or runtime dependency of NextHuman. Other authorized NextLife workflows can use the same NextAI-managed agent for human-centered assessment: for example, NextDeveloper can examine a design for accessibility and potential exclusion; NextProject can examine a proposed intervention for intended benefit and foreseeable harm. Each consumer provides its own scoped context, receives attributable findings, and retains its human decision authority. Do not carry Council-only data, prompts containing private cases, or decision permissions across clients. Assess success by reduced review effort and evidence-finding time without increasing missed material issues.

## Institutional human benefit reporting

See the [NextHuman report catalog](../NextReport/NextHuman/REPORTS.md). NextHuman prepares a human-reviewed narrative about measured outcomes for people, using verified NextResult evidence; approved reports appear in the institution's NextHuman section through NextReport. Distinguish a contribution count from actual impact.
