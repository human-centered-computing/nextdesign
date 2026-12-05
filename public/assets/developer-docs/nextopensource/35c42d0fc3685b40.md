# NextOpenSource — specialist workspace analysis
- Plan ID: NEXTOPENSOURCE-A01
- Date: 2026-11-27
- Status: private founding documentation repository created and bilingual root README/work template recorded. Runtime implementation remains proposed.
- Independent repository: [NextOpenSource](https://github.com/human-centered-computing/nextopensource); accountable human: HCC maintainer; independent reviewer per authorized task.
- Related: [NextDeveloper role-to-workspace mapping](../NextDeveloper/ROLE-WORKSPACES.md), [HCC engineering standards](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md).

## 1. Human need and goal
The independent upstream and open-source adaptation workspace of NextLife, serving all HCC projects. Compare reusable software, Core repositories and native development; document provenance, license compatibility, maintenance, security and adaptation boundaries. The aim is improved human benefit, traceability and independent review of specialist work without turning a documentation workspace into a runtime dependency.

## 2. Current state and gap
Root standards, bilingual README and project record template exist. No task execution engine, automated integration, deployed agent, verified pilot or production permission. Per-project authorized work is not yet initiated.

## 3. Alternatives and reuse
Evaluate reuse of existing product records, GitHub Issues/PRs and plain Markdown templates first; compare dedicated tools or native integration only after documenting real need, maintenance, cost, exact version/license, privacy, interoperability and human benefit. No third-party component selected or approved. Reuse HCC governance, project IDs and NextRoadmap analysis rather than duplicating records.

## 4. Ownership and boundaries
NextRoadmap owns approved project analysis; NextOpenSource owns detailed upstream evaluations and provenance records. Product/Core repositories own adapted source. No fork, release, license grant or integration is automatically authorized. Role: Open-source specialist; authorized human/AI/hybrid actor; human approver human-only. Each project uses a stable directory in the dedicated workspace. Keep source and operational configuration in appropriate product repositories; respect restricted data and independent evidence review.

## 5. Proposed work and sequence
- Record upstream URL, pinned commit/tag, exact license and notices, maintenance status and dependency evidence.
- Compare existing Core, upstream alternatives, extension/adapters and native development; evaluate cost and human benefit.
- Preserve upstream history, attribution and licenses; distinguish Core changes from localized data, presentation and original product value.
- Document patch inventory, update strategy, contracts, license and security limitations; route independent verification to NextSecurity.
Begin with a human-authorized pilot for an existing project, baseline and explicit non-goals; independent review before claims of readiness. No development or deployment authorization is implied.

## 6. Acceptance and human benefit
Verify exact revision, scope, evidence traceability, accessible bilingual navigation, correct project directory, measurable acceptance criteria and independent reviewer decision. Evaluate reduced rework, errors and risk alongside actual affected people's needs; record adverse effects and uncertainty. NextResult and NextAudit independently evaluate outcomes/evidence when integrated.

## 7. Review
Documentation was AI-assisted. The human maintainer authorized establishing the specialist workspace; task-specific implementation and operational permissions require separate review and authorization.

## 2026-12-02 — confirmed pre-architecture open-source evaluation

The founder agreed on the sequence Analyst → HCTA → NextCouncil review/approval → NextOpenSource → NextArchitecture → NextDesign. The Open-source Specialist evaluates the approved need before technical architecture is finalized: is an appropriate open-source solution available, is it preferable to reuse/adapt it, or is native development justified? Compare already registered Core, upstream alternatives, and native/no-build options against functional fit, human benefit, accessibility, license, exact version/provenance, security, maintenance, interoperability, costs and risks. Record reasoned use/partial-use/no-use recommendation and adaptation boundaries in the target application's existing NextOpenSource project folder, with links in NextRoadmap. Preserve existing independent review and human authority requirements. The Architect consumes the reviewed recommendation; material changes to the approved purpose/scope return to the applicable review gate. This is confirmed sequencing for the proposed workflow, not a runtime integration or selected dependency.

## 2026-12-02 — portable infrastructure candidate review

Refer to [NLF-A04 component/model register](../NextLife-Framework/DOCKER-FIRST-INFRASTRUCTURE.md). Screen existing Core and no-build reuse first; compare overlapping runtimes, retrieval stores, UI and Git/CI alternatives rather than install all. Distinguish open-source engine, open-core/branding-restricted edition, open model weights and Docker Desktop terms. Explicitly review Open WebUI branding, Qwen2.5-Coder-3B Research License, exact model and dependency provenance, native platform support, image architecture, security and maintenance. Candidates are not authorized dependencies; exact versions/license decisions remain pending.

## Open-source specialist: verify the approved direction

After the applicable Council gate, take the exact Analyst recommendation and project scope. Check NextOpenSource Core for an already registered and compatible component first; then compare official upstream candidates against it and against native or hybrid alternatives when relevant. Verify the exact version and source provenance, license and redistribution obligations, current security and maintenance evidence, accessibility and relevant functional fit, Docker/institutional integration, data boundaries and exit costs. Prove critical unknowns with a scoped disposable test only when authorized; do not install into live environments.

Record the evidence and recommendation in NextOpenSource and link the exact revision to NextRoadmap. State **reuse as-is, adapt, build internally, or defer pending evidence**, which components belong in reusable Core and which adaptations stay in the product repository, and any integration and exit conditions. The Orchestrator passes reviewed constraints to the Technical Architect. Return material changes in direction, risk or scope to the Analyst and appropriate Council review before proceeding. A recommendation alone does not authorize installation, a dependency upgrade, merge or release.

## Default review, conditional research and Next Core setup

For every project, the Open-source Specialist records two independent findings by default: (1) whether the product or specific outputs are appropriate for open-source release, including what must remain private; and (2) whether a suitable open-source component should be reused. Neither finding automatically authorizes public release. If none is selected, record the rationale and hand off without component setup.

When a component is selected and the applicable authorization is in place, the specialist produces a research and development report: sources and alternatives, exact upstream version/provenance, reuse versus adaptation, license obligations, configuration and tests, known limits, and reproducible setup/upgrade/rollback steps. Register or reuse the pinned component in **Next Core** (the reusable Core in NextOpenSource), set it up in an isolated Core environment and verify that it builds or runs as applicable. Record exact artifacts and test evidence, and link the report and Core revision from NextRoadmap. Reuse the existing Core entry where suitable; keep product-specific changes in the product repository. Core setup does not by itself publish a product or deploy changes to a live institution.

## Reference pattern: NextCode

Use the founder's NextCode example as the reuse pattern: register and verify the upstream reusable component in NextOpenSource Core; keep the NextLife interface and integration adaptations in the independent NextCode product repository. The Open-source Specialist documents the intended adaptations and may validate authorized Core setup or an isolated integration proof. The Technical Architect defines the boundary, Designer handles the user experience, and authorized product development delivers the adaptations. Retain the upstream version and traceability so the product can upgrade without losing its local changes.

## Map Core selections back to module technology records

NextOpenSource is authoritative for upstream provenance and reviewed Core snapshots. The [NextRoadmap module technology index](../TECHNOLOGY-VERSIONS.md) records what each product actually consumes, along with its observed version, latest verified upstream release, license, Core link and proposed next action. A newer upstream release does not authorize swapping a product's pinned source or publishing a Core update.
