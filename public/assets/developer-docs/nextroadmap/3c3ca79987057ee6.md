# NextRoadmap — portfolio analysis
- Plan ID: NROAD-A01
- Status: Proposed / analysis only, 2026-11-27.
- Evidence: [Repository](https://github.com/human-centered-computing/nextroadmap).
- Decision owner: HCC human maintainer; accountable human and independent reviewer pending.

## What and why
Central private analysis and planning workspace.

## Verified baseline and gap
Plans organized per project with English canonical language, planning templates and prior decisions; no runtime app. Keep private as directed.

## Reuse and original scope
- Candidates: GitHub Markdown, issues/PRs and templates initially; do not introduce a runtime planning service without need.
- HCC-specific work: Per-project analysis, dependencies, decision log and acceptance; index links only, avoid single overloaded analysis document; review with human before adoption.
- Dependencies: NextProject, NextDeveloper, NextContribution.

## Future sequence and acceptance
1. Inventory versions, licenses, dependencies, risks, costs, alternatives, human need and current evidence.
2. Approve criteria, pilot scope and independent reviewer before implementation. Every project has distinct analysis, evidence, proposed scope, acceptance and review status; links verified, no unapproved implementation or visibility changes.
3. Record measured outcomes, uncertainty, adverse effects, actual tests and corrections; no claim of benefit or readiness without evidence.

## Result and next step
Source/documentation analysis only; no implementation, release, rights change, deployment or spending authorized. Review and refine this project-specific analysis; maintain historical decisions.


## Analysis / Governance — 2026-11-29

User-approved analysis directions; operational details require independent review and separate implementation authorization.

1. **Human benefit measurement:** For each feature or work item record intended people, need, expected benefit, probable harms, baseline, measurable indicators, measurement method, observed benefit and independent verification. The absence of evidence is not benefit.
2. **Human-centered AI oversight:** [Next Human AI](../NextHumanAI/ANALYSIS.md) evaluates whether human-, AI- or system-produced work is human-centered. Require a traceable report of beneficiary and benefit claims, harms and rights, sources, assumptions, uncertainty and recommendation (suitable / conditionally suitable / not suitable); preserve correction, rollback and appeal. Separate production and independent examination.
3. **Speed alignment:** automate authorized low-risk reversible preparation and parallel verification. Require qualified human review for consequential or unresolved medium/high-risk actions; set review-time targets and measure quality, backlog and tail latency without sacrificing rights or safety.
4. **Feedback loop:** collect authorized benefit/harm outcomes and affected people's feedback through NextResult/NextVoice; compare against baseline, revise metrics and record independently reviewed corrections. Never claim implementation success or human benefit from a plan alone.

Related research: [HCC-R01](../Human-Centered-Computing/HUMAN-CENTERED-AI-OVERSIGHT-RESEARCH.md); the newly named specialist is distinct from general [NextAI](../NextAI/ANALYSIS.md) model access and human [NextCouncil](../NextCouncil/ANALYSIS.md) decision authority.


## NROAD-A02 — authorized read-only portal catalog and developer navigation (2026-12-03)

**Human instruction and scope.** The requester explicitly authorized implementation of the NextRoadmap page, matching NextLife's module cards, separating every recorded stage, and providing repository and analysis links that follow the selected language. Place the menu under Developer (Geliştirici). This supersedes the earlier *analysis-only* baseline solely for this read-only portal view; the planning repository remains private and the canonical source for analyses. No independent planning API, editing workflow, privilege grant, merge, or release is authorized.

**Observed baseline and ownership.** NextDesign central frontend revision [c4cf0ca](https://github.com/human-centered-computing/nextdesign/commit/c4cf0ca199bf3d9599d1b81eff9a685e7f9263fc) declares the shared home card catalog, four-language signal, guarded module routes, and a generic NextRoadmap placeholder. NextConfig revision [9a55daa](https://github.com/human-centered-computing/nextconfig/commit/9a55daa142bb07f827565ae54da0c5dfb1501456) declares the institutional module catalog and shared gateway fallback. Reuse those sources and existing theme/access controls; do not create a second runtime registry or duplicate analyses in the frontend. Repository root trees and NextRoadmap main [10a86a7](https://github.com/human-centered-computing/nextroadmap/commit/10a86a7679b9b5202aeb535d0b06ca75ea4b8dd2), tree 01ecefad6203c736ec435b9b0352cd40c3b54ad1 were inspected for actual paths. GitHub repository access remains independently enforced.

**Stage presentation.** Each module appears exactly once in the shared portal catalog maturity group. Existing catalog classification: 11 local pilots (including NextDesign per its existing classification), 4 deployment-prepared modules, 2 linked workspaces and 29 analysis/planning entries (46 total, excluding the root NextLife portal). Display counts dynamically; do not infer production deployment, independent verification or human benefit from repository creation or navigation availability. NextRoadmap's current recorded maturity is preserved pending review/verified release. Its navigation is enabled separately with the existing `nextroadmap.view` permission; no new permission grants.

**Localization and document links.** Separate repository root, selected-language verified README, and analysis document. All 46 card mappings use existing repository roots and verified four-language README paths. NextVoiceCenter and NextVoiceResponse reuse NextVoice's repository; response uses its specific RESPONSE.md. 45 cards have existing English analysis paths, 19 have Turkish paths (including shared analysis references), no German or Arabic analysis paths were found for the displayed cards. Explicit EN fallback for unavailable translations; NextSupport links to its clearly labeled [draft analysis PR #56](https://github.com/human-centered-computing/nextroadmap/pull/56), not a nonexistent main file. After review/merge, update metadata to the approved analysis path; subsequent translations must be reviewed before adding them. Do not embed private analysis text, access tokens, or unverified links in the portal.

**Implementation and actual evidence.**
- [NextDesign PR #3](https://github.com/human-centered-computing/nextdesign/pull/3), commit [a076e6a](https://github.com/human-centered-computing/nextdesign/commit/a076e6aa0d08078f3cdbc407008b18bb8a3ed370): portal page, stage grouping, language-aware document links, existing guard, responsive shared theme, bundled navigation, unit tests.
- [NextConfig PR #15](https://github.com/human-centered-computing/nextconfig/pull/15), commit [5fac525](https://github.com/human-centered-computing/nextconfig/commit/5fac525e4d6c471e5cc27fede949b61a664c4294): institutional navigation; preserve maturity.
- Actual Node 24 local pure-model checks passed: all 46 unique modules, 184 module/language combinations, stage order, existing repository and README URLs, analysis fallback, review-only link, unknown IDs, and configuration JSON/navigation. No identifiable runtime data used. Angular compilation/UI test, authenticated role check, mobile/RTL visual verification, independent review, merge and live release not yet verified; CI/maintainer must complete them. This is implementation proposed in draft PRs, not a production availability claim.

**Acceptance and human-centered measures.** Verify desktop/mobile/RTL and keyboard navigation; every stage and count reflects the registry; a permitted user can reach the page under Developer; unauthorized requests remain blocked; link labels, chosen language, actual document language and review states agree; no private content leaks. Observe developer task success (find correct module stage and canonical analysis), time to locate source, broken-link count and language-fallback frequency; collect voluntary usability feedback via NextSupport without personal data in this repository. Independent reviewer and operational release gate remain pending. AI-assisted implementation and analysis reconciliation.

**CI verification update (2026-12-03):** [Central frontend workflow run 47201778128](https://github.com/human-centered-computing/nextdesign/actions/runs/47201778128) for PR #3 completed npm ci, npm test (including the new catalog unit tests), native tests, Angular production build, and native JavaScript syntax check successfully. Docker image and smoke checks remained in progress at this observation; authenticated live UI, independent review and release are still pending.

## Analyst completion and module-page refresh in NextLife

The NextRoadmap area in NextLife shows what each module does and its related analyses. The canonical analysis record remains in NextRoadmap; the portal is a permission-aware view, not a second editable source. On successful save of an Analyst-completed revision, update the matching module page automatically by stable module and project IDs, with status and exact revision link. Apply the same authorization to the page, links, search and cached content. Show unapproved revisions only to authorized reviewers with their review status; keep the approved view unchanged until a separate approval is recorded. Keep the module overview and prior revisions intact. See the [Analyst workspace contract](../NextDeveloper/ANALYST-INTEGRATION.md#automatic-refresh-in-the-nextlife-nextroadmap-portal) for handoff and acceptance.

## Standard module status and progress summary

Keep one UTF-8 machine-readable file, `<CanonicalModule>/STATUS.json`, beside the module analysis in NextRoadmap. Use [the standard template](../templates/STATUS.json). The existing NextLife catalog supplies canonical module IDs and permitted modules; the summary is generated from their status files, not maintained manually. Show each module’s completion percentage, scope, current stage and last assessment in the overview. Show completed and remaining work, blockers, next step and authorized evidence links on its details page. JSON keys are stable; display labels are localized by the portal. Do not make private notes or raw evidence visible to broader audiences.

Percentage is scope-based, not an estimated share of all possible future work. Each module’s maintainer defines the baseline release/milestone, measurable acceptance items and fixed positive weights (equal weights when appropriate) before scoring. An accountable reviewer confirms the assessment against evidence. On an assessed record, compute `round(100 × sum(weights of verified items) / sum(weights of all baseline items))` for the declared scope; an incomplete, documented-only or blocked acceptance item does not earn credit. Record evidence and an assessment date; changing scope or weights requires renewed review and preserving previous versions. Keep maturity stage separate from the percentage: a completed analysis is not a deployed module. If the file, reviewed baseline, valid weights, evidence or assessment is missing, show “Not yet assessed,” not 0%. Do not claim release or human impact without independent evidence.

The Analyst may propose a scoped status update in the same review path as an analysis; accepted evidence and reviewed revisions drive the summary. Acceptance: missing, malformed or duplicate records do not create a false score or duplicate cards; authorized summary and detail views use the same record and source revision. The sample records cover the NextCode sync pilot and the NextRoadmap status feature, not full-module maturity assessments.

### Future work on module detail pages

Each `STATUS.json` also has a `futureWork` list for work beyond the currently assessed scope. Record a stable ID, title, status (`proposed`, `planned` or `deferred`), dependencies and an optional target milestone; do not invent dates or present proposals as committed work. The module detail page displays “Future work” separately from incomplete current-scope items and the next immediate action. The same authorized file drives both views. Future work is excluded from the current percentage. When an item is accepted into a new or revised baseline, retain its ID and revision history, move it into the scored items exactly once, and review the baseline before showing the new score. Older status files without this list display no future work without changing their score.

## Living module analysis revisions

Use one canonical analysis per project/module scope and preserve distinct revisions for Research and Preliminary Analysis, human-centered and ethics review, development, go-live and post-launch evaluation. Show the current stage and separate approved checkpoint from later draft evidence. An approved milestone does not close the record. A mature, reviewed synthesis may support an academic article, subject to separate review and appropriate evidence and privacy safeguards. See [the Analyst milestone contract](../NextDeveloper/ANALYST-INTEGRATION.md#independent-research-and-analysis-workstream).

### Parallel research and delivery boundary

The research and analysis track is an independent, parallel workstream, not a step in the delivery workflow. The Council review remains a separate process; it receives a versioned report and returns feedback and decisions without owning or closing research. Development stages may supply or consume evidence, but do not start, pause, or close research merely by changing stage. The initial research report and later evidence are versions within the same ongoing NextRoadmap record, not delivery substages. The research track continues through post-launch evidence and academic article preparation until the analysis becomes a manuscript; external publication and its approvals are separate. Keep research and delivery status separate.

See [From Living Analysis to an Academic Manuscript](RESEARCH-TO-PAPER.md) for the parallel research workstream, evidence snapshot, manuscript review and human submission decision.


## NROAD-A03 — local technology standards implementation (2026-12-04)

The requesting human authorized repository/site inspection, a standards migration roadmap, local implementation and GitHub updates; clarified there is no live server for this work; and requested reliable current component versions. This supersedes earlier analysis-only restrictions only for the scoped local changes and review candidates in the [technology upgrade roadmap](../NextLife-Framework/TECHNOLOGY-UPGRADE-PLAN.md). Existing review and release authority remains unchanged.

The planning repository contains no Java/Angular runtime build. Actual source changes belong to the independent product repositories and central NextDesign UI. Eight Java product candidates align POM/Docker/CI on Java 25 LTS/Maven 3.10.2; Spring 3.5.16 is a compatible bridge, with latest-major work explicitly open. Local image builds/tests and isolated startup checks passed. NextDesign's official Angular 22 migration passed 102 unit and 10 native tests, production build and image smoke; localized standards/roadmap links preserve catalog/guard semantics. Exact PRs/revisions and limitations are recorded in the roadmap and candidate JSON.

This is manually prepared AI-assisted work with author-run evidence, not a completed NextDeveloper workflow run or independent approval. Preserve prior analysis and observed deployment evidence. NextID/Core, NextHuman source ownership, Spring 4.2 migration, full dependency/security inventory and database recovery remain open. No module maturity or percentage is increased by this record. Reconcile affected module analyses and independent acceptance at the next delivery gate.

NROAD-A03 follow-through: locked Core/upstream tree equality allowed a subsequent NextID Java 25 candidate (PR #5). Core/product build and synthetic identity smoke passed, with vendor tests explicitly skipped. The initial eight-product evidence remains historical; the total is now nine Java runtime candidates. NextDeveloper Python 3.15 runner tests and both product Nginx wrappers also passed. See candidate JSON for exact current heads. No maturity/approval/deployment claim follows.

## NROAD-A04 — module purpose, infrastructure and open-source details (2026-12-04)

The requesting human authorized longer descriptions on the NextRoadmap portal so a module's purpose, open-source components, infrastructure and versions can be understood in place. This authorizes curated display metadata for the existing catalog, not publication of private analysis bodies or a new planning service.

[NextDesign PR #7](https://github.com/human-centered-computing/nextdesign/pull/7), candidate `03e96c2ecb6492a46864d6435544b56b770a71cd`, adds detailed Turkish/English purposes for all 46 existing cards and native keyboard-operable details. The view lists documented source versions, local candidates and targets separately, with dated technology records, recorded open-source components, upstream observations, licenses and source/Core links. NextVoice Center/Response identify shared infrastructure. Missing inventories stay explicitly unverified; neither an empty record nor a new upstream release establishes installed provenance. German/Arabic controls and infrastructure labels are translated, with an explicit English fallback for long purposes.

NextRoadmap remains canonical; this is a dated curated display snapshot, not a live private-GitHub fetch or second runtime catalog. Refresh metadata through review when canonical evidence changes. No credentials, private analysis bodies or user data are embedded; existing route guards and maturity classification are preserved. Local pinned Node 26 Linux Docker checks passed: 109 Angular tests, 10 native tests and production build. Authenticated/mobile/RTL visual acceptance and independent review remain pending. No running service or institutional deployment pin changed. AI-assisted implementation.
