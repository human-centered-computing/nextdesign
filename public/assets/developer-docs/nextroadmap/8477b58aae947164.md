# NextRoadmap

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**The analysis and roadmap planning module of NextLife, serving the entire Human-Centered Computing (HCC) ecosystem.**

## What is NextRoadmap?

NextRoadmap is the first-stage analysis, research and planning module of NextLife. It is where we decide **what should be done, why it matters to people, what already exists, what is missing, which open-source components can be reused or adapted, and what must be developed independently** before authorizing implementation. It provides a shared, independently maintained planning workspace for all HCC projects, including projects outside NextLife itself.

Every project has its own directory (project submenu), with its own analysis, requirements, alternatives, dependencies, risks, milestones, decisions and measurable human-benefit and acceptance criteria. The root README is the navigation entry point, not a single combined analysis replacing individual project records. Existing Core repositories, upstream licenses, localization and product-specific design are examined at this stage.

**Current phase: analysis and planning.** NextRoadmap is initially a private GitHub documentation workspace and a proposed NextLife module, not an implemented application. Analysis or a merged plan does not authorize development. An accountable human must review the relevant project analysis and explicitly authorize implementation before work moves forward.

NextProject manages authorized project execution; NextDeveloper coordinates software delivery; NextContribution verifies attribution; NextAudit audits evidence; and NextResult evaluates actual human benefit. Implementation, source code, tests, releases and operational ownership remain in each project's independent repository. NextRoadmap does not replace these systems and is not a runtime dependency.

English is the canonical language for all plans, technical requirements, milestones and decisions. The root README and its Turkish, German and Arabic translations follow the [HCC four-language documentation standard](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md#bilingual-repository-documentation).

## Software standards

See [Software Standards](SOFTWARE-STANDARDS.md) for NextLife defaults, observed versions, upstream versions and upgrade rules.

## Analysis standards and project directories

NextRoadmap is the **single source of truth for project analysis**. Use one stable, canonical project/module directory per project; reuse it for revisions. Create a new top-level directory only when a genuinely new project or independently owned module is identified. Preserve existing names and identifiers, add a navigation link in this README, and use [the analysis template](templates/ANALYSIS.md). Keep implementation in its independently owned repository. Optional topic/evidence/decision files may be added within the same project directory, not as duplicate projects.

Every analysis must establish the human need and affected people; the observed baseline and its source revision/date; scope and non-goals; reusable Core/upstream components and alternatives; original adaptation and localization; architecture and dependent owners; security, privacy, rights, accessibility, licensing, cost and maintenance; measurable expected benefit and harm indicators; priorities, proposed sequence and acceptance tests; missing evidence/uncertainty; responsible human, role/actor and review status. Distinguish observed repository contents, proposed technology, tested functionality and demonstrated human outcomes. Use actual evidence links and exact revisions where available; record gaps honestly. Preserve history, record AI assistance, and require independent review and separate implementation authorization. Never put secrets, private evidence, personal data or undisclosed vulnerabilities in documentation.

## NextDeveloper Analyst integration

The [Analyst role](https://github.com/human-centered-computing/nextdeveloper/blob/main/agents/README.md) of the independently maintained NextDeveloper factory (human, AI or hybrid) uses NextRoadmap as its canonical input and output. Read the root standards, the existing project directory, approved decisions and authorized project sources before taking a task. Update the same project analysis via a scoped branch and reviewable PR; preserve prior decisions and evidence. Create a new project directory only for a new, authorized analysis subject. A scoped analyst cannot modify source products, grant privileges, approve its own work, merge its own proposal without required review, or authorize development. See [Analyst workspace contract](NextDeveloper/ANALYST-INTEGRATION.md).

## Project plans

| Project | Plan |
|---|---|
| NextDeveloper | [Software factory implementation and outstanding work](NextDeveloper/README.md) · [role-workspace mapping](NextDeveloper/ROLE-WORKSPACES.md) |
| NextCode | [Source and revision management](NextCode/README.md) |
| NextAI | [Provider-independent AI integration](NextAI/README.md) |
| NextShield | [Local reversible personal-data shielding and NextAI egress](NextShield/ANALYSIS.md) |
| NextProject | [Project execution and lifecycle](NextProject/README.md) |
| NextContribution | [Contribution verification and blockchain](NextContribution/README.md) |
| NextAudit | [Independent verification](NextAudit/README.md) |
| NextResult | [Human-benefit evaluation](NextResult/README.md) |
| NextSupport | [common evaluation of existing software; see NSUP-A01](NextSupport/ANALYSIS.md) |
| Human-Centered Review Council | [Independent governance and human-benefit oversight (planned)](Human-Centered-Review-Council/README.md) |
| NextCouncil | [Digital review and decision workflow (proposed)](NextCouncil/README.md) |
| NextEthics | [Ethics case and review analysis (proposed)](NextEthics/ANALYSIS.md) |

## Link analyzed decisions to ongoing discussion

Record the scoped conclusion, rationale, authority/status and what remains open in the relevant NextRoadmap analysis. Link back to the specific NextAgora discussion; that topic links forward to the canonical analysis or decision record. Discussion continues independently and may raise new evidence or objections. Revise the analysis through a reviewed, versioned update when a conclusion changes; do not overwrite history, duplicate the full debate, or publish protected discussion across audiences. An open question does not become a decision merely because it is linked.

## Planning workflow

1. Record the problem, intended benefit, responsible project, dependencies, scope and non-goals in its own directory using the [plan template](templates/PLAN.md).
2. Review alternatives, risks and measurable acceptance criteria. Use a stable plan ID and record decisions and revisions.
3. A human maintainer authorizes implementation separately; a plan or a merged planning document does not automatically authorize code changes, deployment, expenditure, visibility changes or release.
4. Link implementation work (issues, PRs, tested artifact revisions) from the relevant project repository. Record outcomes and limitations; never mark an item complete from documentation alone.
5. Reassess actual impact and revise with evidence. Maintain historical decisions; no silent overwriting of approved scope.

Status vocabulary: **Proposed**, **Planned**, **Authorized**, **In progress**, **Blocked**, **Verified**, **Deferred**. Use **Verified** only for the specifically tested or reviewed deliverable; a merged architecture document is not a working service. Record blockers and next steps. No credentials, private evidence, personal data or undisclosed vulnerabilities belong in this workspace. Access to private plans is restricted pending review.

Follow [HCC policies](https://github.com/human-centered-computing/.github/blob/main/POLICIES.md), [AI governance](https://github.com/human-centered-computing/.github/blob/main/AI-GOVERNANCE.md), [contribution standards](https://github.com/human-centered-computing/.github/blob/main/CONTRIBUTION-STANDARDS.md), and the project-specific licenses. The initial repository is private; publication and content licensing need appropriate review. The repository uses the organization default AGPL-3.0 license for its own material, subject to applicable third-party and document-specific terms.

## Shared foundation and readiness plans

The following plans are additional proposed prerequisites for the software factory and human-centered oversight. They do not authorize implementation.

| Project | Plan |
|---|---|
| NextLife-Framework | [Foundation plan](NextLife-Framework/README.md) |
| NextID | [Foundation plan](NextID/README.md) |
| NextRole | [Foundation plan](NextRole/README.md) |
| NextApproval | [Foundation plan](NextApproval/README.md) |
| NextTask | [Foundation plan](NextTask/README.md) |
| NextFlow | [Foundation plan](NextFlow/README.md) |
| NextIntegration | [Foundation plan](NextIntegration/README.md) |
| NextStorage | [Foundation plan](NextStorage/README.md) |
| NextLog | [Foundation plan](NextLog/README.md) |
| NextMonitor | [Foundation plan](NextMonitor/README.md) |
| NextVoice | [Foundation plan](NextVoice/README.md) |
| NextVote | [Foundation plan](NextVote/README.md) |

See [NextDeveloper delivery readiness](NextDeveloper/DELIVERY-READINESS.md) for cross-cutting security, human developer experience, evidence, operational continuity and release requirements.

## Project-specific analysis register (2026-11-27)

Analysis is maintained **separately in each project directory**, following the planning template and existing HCC rules. The following register is navigation only, not a combined project analysis. All findings and candidate choices are proposals, not implementation authorization. Keep NextRoadmap private. See the [Core–product adaptation reference](NextLife-Framework/CORE-PRODUCT-ANALYSIS.md), based on the observed NextID upstream/Core/product separation.

### Organization and independent projects

- [Human-Centered-Computing](Human-Centered-Computing/ANALYSIS.md)
- [NextRoadmap](NextRoadmap/ANALYSIS.md)
- [NextSecurity](NextSecurity/ANALYSIS.md) — [independent private workspace](https://github.com/human-centered-computing/nextsecurity)
- [NextHumanCenteredTransformationArchitect](NextHumanCenteredTransformationArchitect/ANALYSIS.md) — [independent private workspace](https://github.com/human-centered-computing/nexthumancenteredtransformationarchitect)
- [NextArchitecture](NextArchitecture/ANALYSIS.md) — [independent private workspace](https://github.com/human-centered-computing/nextarchitecture)
- [NextDesign](NextDesign/ANALYSIS.md) — [independent private workspace](https://github.com/human-centered-computing/nextdesign)
- [NextOpenSource](NextOpenSource/ANALYSIS.md) — [independent private workspace](https://github.com/human-centered-computing/nextopensource)
- [NextDevOps](NextDevOps/ANALYSIS.md) — [independent private workspace](https://github.com/human-centered-computing/nextdevops)
- [Human-Centered-Review-Council](Human-Centered-Review-Council/ANALYSIS.md)
- [NextCouncil](NextCouncil/ANALYSIS.md)
- [NextHuman](NextHuman/ANALYSIS.md) — independent human-centered AI structure (proposed, 2026-11-29)
- [Next Human AI](NextHumanAI/ANALYSIS.md) — proposed human-benefit oversight research (analysis only, 2026-11-29); proposed specialist research relationship to NextHuman
- [Tapetum-Framework](Tapetum-Framework/ANALYSIS.md)
- [Tapetum-Sentinel](Tapetum-Sentinel/ANALYSIS.md)
- [Human-Centered-Universe](Human-Centered-Universe/ANALYSIS.md)
- [PII-Shield](PII-Shield/ANALYSIS.md)
- [NextLife-Framework](NextLife-Framework/ANALYSIS.md)

### Proposed NextLife workspaces (34)

- [NextConfig](NextConfig/ANALYSIS.md) — [independent private institution configuration workspace](https://github.com/human-centered-computing/nextconfig)
- [NextID](NextID/ANALYSIS.md) — NextRole, NextOrg, NextPerson, NextLog
- [NextRole](NextRole/ANALYSIS.md) — NextID, NextApproval, NextAudit
- [NextApproval](NextApproval/ANALYSIS.md) — NextID, NextRole, NextFlow, NextLog
- [NextTask](NextTask/ANALYSIS.md) — NextID, NextRole, NextVoice, NextProject
- [NextFlow](NextFlow/ANALYSIS.md) — NextApproval, NextTask, NextIntegration
- [NextIntegration](NextIntegration/ANALYSIS.md) — NextID, NextRole, NextLog
- [NextStorage](NextStorage/ANALYSIS.md) — NextID, NextRole, NextArchive
- [NextLog](NextLog/ANALYSIS.md) — NextID, NextRole, NextMonitor, NextAudit
- [NextMonitor](NextMonitor/ANALYSIS.md) — NextLog, NextIntegration
- [NextAI](NextAI/ANALYSIS.md) — NextID, NextRole, NextAudit, NextDeveloper
- [NextDeveloper](NextDeveloper/ANALYSIS.md) — NextCode, NextAI, NextProject, NextContribution, NextAudit, NextResult
- [NextCode](NextCode/ANALYSIS.md) — NextDeveloper, NextID, NextRole
- [NextContribution](NextContribution/ANALYSIS.md) — NextDeveloper, NextCode, NextAudit, NextResult, NextID
- [NextAudit](NextAudit/ANALYSIS.md) — NextContribution, NextResult, NextLog, NextID, NextRole
- [NextLedger](NextLedger/ANALYSIS.md) — NextAudit, NextID, NextRole, NextConfig, NextData, NextStorage, NextApproval, NextCollect, NextContribution, NextVote, NextResult
- [NextResult](NextResult/ANALYSIS.md) — NextVoice, NextVote, NextProject, NextAudit
- [NextProject](NextProject/ANALYSIS.md) — NextVoice, NextTask, NextApproval, NextResult
- [NextVoice](NextVoice/ANALYSIS.md) — NextForm, NextTask, NextProject, NextResult
- [NextVote](NextVote/ANALYSIS.md) — NextID, NextRole, NextResult, NextForm
- [NextAgora](NextAgora/ANALYSIS.md) — Human-Centered-Universe, NextKnowledge, NextContribution
- [NextDocs](NextDocs/ANALYSIS.md) — NextStorage, NextSearch, NextApproval, NextArchive
- [NextCollect](NextCollect/ANALYSIS.md) — NextIntegration, NextData, NextStorage, NextConfig, NextRole, NextAudit
- [NextForm](NextForm/ANALYSIS.md) — NextID, NextData, NextVoice, NextVote
- [NextArchive](NextArchive/ANALYSIS.md) — NextDocs, NextStorage, NextSearch, NextAudit
- [NextData](NextData/ANALYSIS.md) — NextIntegration, NextRole, NextAudit
- [NextKnowledge](NextKnowledge/ANALYSIS.md) — NextSearch, NextDocs, NextAI
- [NextMessage](NextMessage/ANALYSIS.md) — NextID, NextRole, NextOrg, NextNotify
- [NextNotify](NextNotify/ANALYSIS.md) — NextIntegration, NextMessage, NextID
- [NextOrg](NextOrg/ANALYSIS.md) — NextID, NextRole, NextPerson
- [NextPerson](NextPerson/ANALYSIS.md) — Independent hub that brings together all person-related information from authorized sources; self-access, source provenance and correction. · [next-person](https://github.com/human-centered-computing/next-person)
- [NextReport](NextReport/ANALYSIS.md) — NextView, NextData, NextResult, NextAudit
- [NextSearch](NextSearch/ANALYSIS.md) — NextDocs, NextStorage, NextData, NextRole
- [NextView](NextView/ANALYSIS.md) — NextRole, NextData, NextReport, NextResult


All project candidates require exact version/license and independent evaluation. The original per-project roadmaps remain authoritative for approved milestones; analysis supplements them and does not silently overwrite any decision.

## 2026-12-01 authorized local delivery reconciliation

The project-specific dated records below update earlier analysis-only baselines after later explicit human authorization. They distinguish executed local technical checks from pending work, independent review, main merges, production release and demonstrated human benefit. NextRoadmap itself remains the documentation/planning workspace, not an implemented runtime dependency.

- [NextOrg institution/unit decisions, scoped CRUD and evidence](NextOrg/ANALYSIS.md).
- [NextVoice initial pilot, positive feedback, central-pool/unit-routing decisions and remaining phases](NextVoice/ANALYSIS.md).
- [NLF-A03 — shared module URL standard and independent backend boundaries](NextLife-Framework/MODULE-ROUTING.md).
- [NextConfig authorized local configuration update](NextConfig/ANALYSIS.md).

Current development evidence is in NextOrg PR #1, NextLife PR #4 and NextConfig PR #6; these are reviewable drafts, not new main merges. No private runtime reports or actual feedback/identity data are copied here. AI-assisted reconciliation; independent reviewer assignment remains open.

## Stage-by-stage analysis and implementation evidence rule (2026-12-01)

The requesting human requires NextRoadmap to be consulted at every delivery stage and updated when decisions, scope, assumptions or analysis change. This is an ongoing working rule, not a scheduled automation or automatic approval.

1. Before a stage, read the existing module analysis, prior decisions, requirement IDs and known gaps. Preserve the stable project directory and dated history.
2. When scope/design changes, record what changed, why, the human instruction or reviewed decision, authoritative owner, risks and acceptance criteria in that module's existing analysis. Analysis may be refined from observed code; distinguish an observed implementation fact from a new proposal. Do not fabricate earlier approval or pretend retrospective reconciliation preceded the code.
3. Implement in the independent product repository. Link exact source/configuration revisions and reviewable PRs to the affected requirements; keep institutional settings in NextConfig. An analysis record is not source code or a runtime dependency.
4. After validation, append actual checks, result, environment, synthetic-data cleanup and limitations to a module-local evidence record. Separate implemented, self-tested locally, independently accepted, merged and released. A planned role or repository does not mean an implemented service. Never copy credentials, bearer tokens, private runtime reports or identifiable user-role mappings here.
5. Before closing the stage, reconcile analysis, implementation and evidence; retain unresolved discrepancies and the next improvement gate. Later improve both code and analysis from the evidence, with the existing human authority/review boundaries preserved. No new privilege grants, main merges or production rollout follow automatically.

Current worked example: [NextRole analysis](NextRole/ANALYSIS.md) and [requirements-to-code/test evidence](NextRole/DELIVERY-EVIDENCE.md). AI assistance and pending independent review are disclosed in each scoped record.

## NextArticle proposal

[NextArticle](NextArticle/ANALYSIS.md) is the proposed academic manuscript workspace, separate from living analysis and institutional reporting.


## Technology upgrade roadmap and local verification candidates

[2026-12-04 — Java 25 LTS, Angular 22 and remaining migration work](NextLife-Framework/TECHNOLOGY-UPGRADE-PLAN.md) · [Exact candidate revisions](NextLife-Framework/UPGRADE-CANDIDATES.json). Local author-run checks are separated from independent acceptance, merged source and deployed versions.
