# NextArchitecture — specialist workspace analysis
- Plan ID: NEXTARCHITECTURE-A01
- Date: 2026-11-27
- Status: private founding documentation repository created and bilingual root README/work template recorded. Runtime implementation remains proposed.
- Independent repository: [NextArchitecture](https://github.com/human-centered-computing/nextarchitecture); accountable human: HCC maintainer; independent reviewer per authorized task.
- Related: [NextDeveloper role-to-workspace mapping](../NextDeveloper/ROLE-WORKSPACES.md), [HCC engineering standards](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md).

## 1. Human need and goal
The independent technical architecture workspace of NextLife, serving all HCC projects. Define reviewed architecture decisions, service boundaries, data and API/event contracts, interoperability, technical risks and reproducible design trade-offs. The aim is improved human benefit, traceability and independent review of specialist work without turning a documentation workspace into a runtime dependency.

## 2. Current state and gap
Root standards, bilingual README and project record template exist. No task execution engine, automated integration, deployed agent, verified pilot or production permission. Per-project authorized work is not yet initiated.

## 3. Alternatives and reuse
Evaluate reuse of existing product records, GitHub Issues/PRs and plain Markdown templates first; compare dedicated tools or native integration only after documenting real need, maintenance, cost, exact version/license, privacy, interoperability and human benefit. No third-party component selected or approved. Reuse HCC governance, project IDs and NextRoadmap analysis rather than duplicating records.

## 4. Ownership and boundaries
NextRoadmap owns needs and plans; HCTA leads human-centered transformation; NextArchitecture owns technical design records, not source code, approval or deployment. Role: Architect; authorized human/AI/hybrid actor; human approver human-only. Each project uses a stable directory in the dedicated workspace. Keep source and operational configuration in appropriate product repositories; respect restricted data and independent evidence review.

## 5. Proposed work and sequence
- Architecture decision records (ADRs), alternatives, trade-offs and versioned interface contracts.
- Domain boundaries, dependency diagrams, data ownership, resilience and compatibility; avoid premature complexity.
- Trace implementation constraints to the approved human need; coordinate with HCTA, NextDesign, NextOpenSource, NextSecurity and NextDevOps.
- Record decision rationale, evidence, exact revisions, review results and unresolved risks.
Begin with a human-authorized pilot for an existing project, baseline and explicit non-goals; independent review before claims of readiness. No development or deployment authorization is implied.

## 6. Acceptance and human benefit
Verify exact revision, scope, evidence traceability, accessible bilingual navigation, correct project directory, measurable acceptance criteria and independent reviewer decision. Evaluate reduced rework, errors and risk alongside actual affected people's needs; record adverse effects and uncertainty. NextResult and NextAudit independently evaluate outcomes/evidence when integrated.

## 7. Review
Documentation was AI-assisted. The human maintainer authorized establishing the specialist workspace; task-specific implementation and operational permissions require separate review and authorization.

## 2026-12-02 — technical design after human-centered review

As confirmed in the founder's workflow discussion, the Orchestrator advances an analysis-stage project to the Architect after its human-centered transformation report has received the relevant NextCouncil approval. The Architect consumes the reviewed application analysis in NextRoadmap, approved scope and exact HCTA/Council references, then designs how the system will work technically: software/service boundaries, data ownership and databases, interfaces/APIs/events, integration and dependency choices, security/access and resilience constraints, alternatives and trade-offs. Record diagrams, ADRs and versioned technical design in the application-specific folder of the independent NextArchitecture workspace; link the exact revision back into NextRoadmap. This is technical architecture, not UX/UI design (NextDesign), code implementation or release authorization. Any material change to the human-centered purpose or approved scope returns to the applicable review gate. Proposed workflow only, not tested integration.

### Revised dependency (2026-12-02)

The founder agreed that open-source evaluation must precede the finalized technical architecture, avoiding a design that must be rebuilt around a subsequently selected component. After the Council gate, the Orchestrator first routes to NextOpenSource, then the Architect uses its reviewed reuse/adaptation/native-development recommendation alongside the approved human-centered analysis. Architectural iteration may request further open-source research. The earlier direct handoff is superseded; other boundaries are unchanged.

## 2026-12-02 — API-first, Docker-first design constraint

The founder's portability direction is recorded in [NLF-A04](../NextLife-Framework/DOCKER-FIRST-INFRASTRUCTURE.md). Architecture must define independent containerized product services and portable API/event contracts, configurable provider endpoints, CPU default and reviewed accelerator overrides, explicit state ownership, health and security boundaries. Avoid coupling a module to local GPU or host paths. Preserve reviewed reuse-before-architecture sequencing and existing NextLife canonical module routing. No mandatory extra runtime or implementation authorization.

## Technical Architect: from verified reuse to a design brief

Take the authorized project/work-package and exact reviewed NextRoadmap and NextOpenSource revisions, including the pinned Core version or the internal-build rationale. Define system and module boundaries, data ownership and isolation, integration contracts, identity and authorization, deployment/configuration, failure and offline behavior, upgrade/rollback, and technically verifiable acceptance checks. Record architectural decisions, alternatives, tradeoffs and unresolved risks in NextArchitecture, linked to the living NextRoadmap analysis. Keep reusable upstream components in NextOpenSource Core; put product-specific interfaces, workflows and institutional integration in the independent product repository. Prefer adaptation outside upstream where practical. Record any necessary modification and its upgrade implications explicitly.

Hand the UX/UI Designer an exact design brief: user flows, interfaces, error and permission states, accessibility constraints and key decisions. The Designer proposes the experience; the Developer later builds under separate authorization. Material changes to reviewed scope, reuse direction, risks or human impact return through the existing Analyst/Council process. NextHuman remains available to Council for independent human-centered input. This role definition does not authorize implementation or release.

### Architecture delivery record: the technical plan, not workflow status

For each authorized software work package, the Technical Architect records how the approved objective can be delivered technically: proposed component boundaries and sequence, which module owns which data and behavior, interfaces and dependencies, boundary conditions and failure/recovery paths, and observable technical acceptance checks. Include exact versions of the analysis and reusable components, assumptions, alternatives and rejected options with rationale, unresolved risks, and evidence still needed. Record when a design decision needs independent review. Link the exact architecture revision from the canonical NextRoadmap analysis to avoid a competing record.

The Orchestrator reports what stage is active, who owns it, what is blocked and when the workflow may move. The Technical Architect does not take over scheduling, assign roles, override approvals, merge, or start development. Hand off the approved technical inputs and UX-relevant constraints to Designer and later to Developer; a material change gets a new version and the review required by policy. Acceptance: a reader can tell the technical plan and its verification criteria apart from current workflow status, and can reach both from the project without guessing which revision is in scope.

## Hybrid Technical Architect via NextAI

The accountable human Technical Architect and an authorized AI assistant jointly analyze the same versioned work package. Use NextAI's existing provider/model/connection registry rather than embedding a provider in NextArchitecture. Authenticate the person through NextID and authorize the workload separately through NextRole. Give the workload read access only to approved architecture, NextRoadmap, NextOpenSource/Core and source snapshots. Record the provider, model, exact source revisions and reviewer without storing secrets in logs.

AI can map modules and dependencies, propose technical alternatives, draft diagrams and architecture decision records, identify missing evidence or failure modes, and suggest validation checks. Human can interrogate and edit these drafts, verifies referenced code and contracts, decides tradeoffs, and submits the exact architecture revision for applicable independent review. AI does not select a final architecture, run deployments, merge, change approved scope or access live personal data. Treat model disagreement and unsupported citations as issues to verify, not decisions.

**Pilot profile:** prefer the registered local Qwen/Ollama connection for sensitive material only if the deployment, handling and model capability are approved. Optionally use an approved OpenAI/Codex or Gemini connection for permitted, minimized inputs: e.g., help read authorized code or independently challenge a proposal. No automatic external fallback for restricted data; keep a human-only route when a connection is unavailable or disallowed. Begin with one model plus the human reviewer, rather than requiring several models and more overhead. Use a safe worked example such as the NextCode–GitHub synchronization design to compare factual grounding, completeness, rework and reviewer time. Record the approved design in NextArchitecture and link it to the living NextRoadmap analysis; preserve Council's independent oversight and NextHuman's human-centered advisory role.
