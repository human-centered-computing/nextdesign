# NextDesign — specialist workspace analysis
- Plan ID: NEXTDESIGN-A01
- Date: 2026-11-27
- Status: private founding documentation repository created and bilingual root README/work template recorded. Runtime implementation remains proposed.
- Independent repository: [NextDesign](https://github.com/human-centered-computing/nextdesign); accountable human: HCC maintainer; independent reviewer per authorized task.
- Related: [NextDeveloper role-to-workspace mapping](../NextDeveloper/ROLE-WORKSPACES.md), [HCC engineering standards](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md).

## 1. Human need and goal
The independent user experience, interface design and accessibility workspace of NextLife, serving all HCC projects. Research human needs and tasks, design original interfaces, and evaluate usability, inclusion and localization. The aim is improved human benefit, traceability and independent review of specialist work without turning a documentation workspace into a runtime dependency.

## 2. Current state and gap
Root standards, bilingual README and project record template exist. No task execution engine, automated integration, deployed agent, verified pilot or production permission. Per-project authorized work is not yet initiated.

## 3. Alternatives and reuse
Evaluate reuse of existing product records, GitHub Issues/PRs and plain Markdown templates first; compare dedicated tools or native integration only after documenting real need, maintenance, cost, exact version/license, privacy, interoperability and human benefit. No third-party component selected or approved. Reuse HCC governance, project IDs and NextRoadmap analysis rather than duplicating records.

## 4. Ownership and boundaries
NextRoadmap owns requirements; NextDesign owns UX/UI design work and evidence. Product repositories own assets and implementation; NextSecurity independently verifies acceptance. Do not copy proprietary interfaces. Role: UX/UI designer; authorized human/AI/hybrid actor; human approver human-only. Each project uses a stable directory in the dedicated workspace. Keep source and operational configuration in appropriate product repositories; respect restricted data and independent evidence review.

## 5. Proposed work and sequence
- Authorized user research, task flows, information architecture and design alternatives.
- Product-specific design identity, components, accessibility, responsive behavior, keyboard operation and language/localization requirements.
- Prototype and usability evaluation records with consent and minimized personal data; link evidence and design versions.
- Human approval of design concept; coordinate with HCTA, Architect and NextSecurity for independent acceptance tests.
Begin with a human-authorized pilot for an existing project, baseline and explicit non-goals; independent review before claims of readiness. No development or deployment authorization is implied.

## 6. Acceptance and human benefit
Verify exact revision, scope, evidence traceability, accessible bilingual navigation, correct project directory, measurable acceptance criteria and independent reviewer decision. Evaluate reduced rework, errors and risk alongside actual affected people's needs; record adverse effects and uncertainty. NextResult and NextAudit independently evaluate outcomes/evidence when integrated.

## 7. Review
Documentation was AI-assisted. The human maintainer authorized establishing the specialist workspace; task-specific implementation and operational permissions require separate review and authorization.

## 2026-12-02 — UX/UI design stage

The founder confirmed the stage after the technical Architect: the NextDesign specialist consumes the reviewed human-centered requirements, Council decision and technical design references, and designs the user-facing experience, screens, navigation, interactions, responsive behavior, accessibility and localized flows. Record original wireframes/prototypes, alternatives, design rationale and usability/acceptance criteria under the application's existing NextDesign workspace directory, with revision links to NextRoadmap. A non-UI project may document why this work is not applicable. The human design-concept review and existing authorization boundaries remain; no product code implementation is implied. An open-source specialist should assess reusable alternatives before coding (and may inform analysis/architecture/design earlier); this sequencing recommendation is pending further founder discussion. No runtime integration is established.

### Confirmed sequencing refinement (2026-12-02)

The founder confirmed that NextOpenSource precedes the technical Architect, and NextDesign follows that technical design; the earlier pending sequencing recommendation is resolved. Preserve the design-concept review and implementation authorization gates.


## Accepted frontend ownership change — 2026-12-03

The user designated NextDesign as the frontend implementation repository for NextLife and its applications. NextDesign now owns the shared shell, design tokens, application screens, service adapters and retained native frontends. Product repositories continue to own backend contracts and business logic; NextConfig owns institution runtime settings and image selection. This supersedes the earlier statement that all frontend implementation must remain in individual product repositories.

Implementation moves the existing Angular 21 operational screens into `nextdesign/platform/src` and combines them with the new NextDesign shell. The preview session is replaced with the validated platform NextID session. NextRole route permissions and backend authorization remain in effect. NextDeveloper, NextContribution and NextLedger native frontend sources also move under NextDesign, retaining their working API integrations and consuming common theme tokens.

One verified OCI image supplies eight frontend deployments: NextLife, NextRole, NextLog, NextSupport, NextVoice, NextDeveloper, NextContribution and NextLedger. Other Angular application pages are included in the portal image. GitHub Actions tests/publishes the central image; the optional trusted deployment runner applies an immutable image digest using NextConfig's UI-only release/rollback script.

Source implementation is prepared. Activation requires the first published image, a configured Docker-capable deployment runner and live checks. Do not report the automation as active until a deployment run and runtime version checks have succeeded. External open-source product themes need separate adapters.


### 2026-12-03 — Complete application design pass

Browser audit of 18 portal/module pages found the new Angular shell active, with old inner surfaces in NextLog/NextRole/NextSupport and legacy standalone shells in NextDeveloper, NextContribution and NextLedger. NextHuman remains a placeholder; this design work does not implement its planned business features. NextCode uses Forgejo.

The follow-up introduces a shared application surface layer, readable neutral page headers, consistent cards/inputs/tabs/tables and responsive layouts. The three standalone applications adopt the common shell through a DOM adapter preserving all existing form/element IDs and application handlers; shared theme preferences use validated values. A Forgejo adapter changes presentation through its custom header without replacing repository views. The generic prototype banner is off by default; application-specific pilot and governance notices remain.

The local update command now builds once and updates all active frontend consumers, including the independently deployed ledger UI, followed by a NextCode theme-only update. Runtime deployment and live post-deployment checks remain pending while the editing session cannot access Docker.

## Project → Process workspace in NextDesign

Open the authorized NextDesign workspace by choosing **Project** first and then a **Process** already associated with that project. Only in-scope processes appear; use durable institution/project/process IDs, not labels. A NextDeveloper role workspace may open this view with the corresponding process selected; role selection there is distinct from process selection here and neither implies starting a stage.

The selected process opens one workspace with (1) current stage/status, owner, blockers and next actionable step, (2) authorized analyses, designs, prototypes, decisions, feedback and previous versions with source links and clear approval labels, and (3) available actions. The user can add a comment, submit a draft design revision or request review without reselecting the project, subject to the existing action-specific permission and workflow gates. Use authoritative sources: NextProject for project/process records, NextDeveloper for development-stage state when applicable, NextRoadmap for analysis and NextDesign for design outputs. Source-owned changes use the appropriate scoped operation or a direct link when inline editing is not permitted; do not create a second competing record. A saved revision retains history; neither editing nor selecting moves the process forward or approves a draft. Contribution details remain a link to NextContribution, not an embedded panel.

Acceptance: select a project, see only its permitted processes, choose one, and see its actual status and linked work. Save an authorized draft and preserve the approved revision. Switching projects resets the process selection and old content; view-only users cannot update, a stale revision cannot overwrite, and unavailable or empty sources are shown distinctly.

## Designer handoff: from architecture to an implementable experience

After the Technical Architect handoff, the Designer opens the matching project and process. Start from the exact reviewed architecture and analysis revisions, user needs, existing design history, and technical and accessibility constraints. Define key user flows and screen states, including loading, empty, permission denied, errors and recovery. Reuse NextDesign components where appropriate and show alternatives or changes for review. Designer owns the UX/UI work; optional Design AI in NextAI may produce editable designs, draft alternatives or flag gaps but cannot approve.

Deliver a versioned design package: selected flows, mockups or prototype, interaction and accessibility requirements, and observable acceptance checks, with unresolved questions and source links. Route material changes to the responsible architect or analyst and preserve oversight. Hand the reviewed design revision and constraints to the Developer; incomplete decisions remain visible and selecting a process or saving a draft is not authorization to code.

## Design AI produces editable work in NextDesign

The human Designer can design directly in NextDesign, ask Design AI to create a new design draft there, or iterate together on the same scoped workspace. **Design AI** is authored and run in NextAI; it uses the approved NextDesign interface to read the selected project/process and component library and write editable drafts (screen layouts, user flows and interactive prototypes where supported). NextDesign is the system of record for design artifacts, not NextAI. Keep drafts as new attributable revisions and use existing design components, localization and accessibility rules. Do not overwrite approved work or publish; the human decides what to edit and submit for review. The role and workspace remain usable without AI.

## NextDesign owns designs; NextCode versions their files

NextDesign and Design AI use the authorized NextDesign repository in NextCode for version-controlled layouts, prototypes and related design files. NextDesign owns the workspace, lifecycle and approvals, and accesses versioned artifacts through scoped NextCode APIs. Design AI accesses files only through authorized tools. NextDesign does not call GitHub directly; NextCode handles the GitHub mirror and pending synchronization. This design applies to versioned artifacts rather than all live NextDesign records.

## Shared footer: Contributions for the current module

Use the same localized **Contributions** link in the shared footer for a module. It opens a NextContribution view already scoped to the current module. The NextProject detail may open the same view with the selected project as an additional filter. The view labels only approved institution and contributor attribution and links to accessible institutional summaries from NextReport. It must never fall back to the historical raw registry on service failure. [NextDesign draft #5](https://github.com/human-centered-computing/nextdesign/pull/5) proposes the UI and contracts, not an implemented disclosure or report service.

## 2026-12-04 — NextStorage file workspace

Build the Next Life Files view in Next Design over the NextStorage API. MVP: permitted file list, upload, preview and download, with per-file status such as uploading, quarantined, ready or failed. Validate access on the server for each action. Do not embed the SeaweedFS administrator console or disclose storage credentials. Keep aggregate capacity, backup/restore and service health in NextMonitor. This is design only.


## 2026-12-04 — Public NextLife landing UX review

**Source reviewed:** live https://nextlife.harran.edu.tr/ browser content and `nextdesign/platform/src/features/landing/*` at main revision `67965e95`.  
**Implementation PR:** [NextDesign #18](https://github.com/human-centered-computing/nextdesign/pull/18).  
**Status:** Implementation merged to NextDesign `main` in commit `ceeea7856e37834f826d9928fc2df8d31b77a492` (PR #18). PR tests, production build and Docker smoke checks passed; production rollout and live behavior remain unverified. This is not evidence of improved real-world outcomes.

### User problem and evidence

- The public home page combines vision, workspace narrative, impact process, a 28-module documentary catalog, detailed platform/service features, developer guidance and security policy on one long scrolling surface.
- First-time visitors lack a concise choose-your-path entry point, and the documentary catalog cannot be searched or grouped.
- The login CTA appears secondary to exploration even though authenticated applications are the common destination for returning users.
- Module documentation links point to a private framework repo; the existing access notice and design-stage disclaimers are essential, not optional.
- The source has Turkish, English and Arabic landing copy and a German-to-English fallback; Arabic must retain RTL support.

### Selected design and traceability

1. Prioritize NextID sign-in in the first-fold actions while preserving the discoverable, public explanatory path.
2. Insert three task-oriented entry cards linking to existing sections: feedback/participation, platform services and developer workspace. Do not invent public services or imply that a proposed module is deployed.
3. Keep all 28 canonical framework module links intact; add text search, five category filters, a result count and an explicit empty state. Filtering only affects presentation, not access permissions or module configuration.
4. Improve visual hierarchy, responsive cards, hover/focus states and reduced-motion behavior without changing backend APIs or authentication.
5. Localize new interface copy in TR/EN/AR. The pre-existing German fallback is a known future translation task, not completion of full German localization.

### Acceptance and risks

- Landing remains public; login continues to NextID /home, and authenticated users go directly to their application.
- Existing framework disclaimer, access note, human-approval caveat, contributor attribution and all 28 documentation URLs remain visible and functionally unchanged.
- Search for NextID returns one match; identity filter returns four; restoring all filters shows 28. The input is keyboard accessible; buttons expose pressed state.
- Test responsive widths (375, 768, 1280 px), EN/TR/AR including Arabic RTL, keyboard navigation and contrast; check no horizontal overflow.
- Run NextDesign CI: `npm test`, native tests, production Angular build, Docker image and smoke test. Perform live deployment check before claiming production completion.
- Remaining questions: whether module categories should be driven from authoritative NextRoadmap metadata instead of the temporary frontend grouping; whether the complete German landing page should be translated; user-research evidence for task-entry wording and conversion.
- Maintain human review and independently measure task completion, clarity and accessibility before claiming actual human benefit.
