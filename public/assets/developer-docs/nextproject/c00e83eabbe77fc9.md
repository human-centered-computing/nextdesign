# NextProject — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NP-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P1 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextProject) · [Existing roadmap](README.md) · [opf/openproject](https://github.com/opf/openproject)

## What and why
Authorized institutional transformation projects. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Design only; no separate implementation seen. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** OpenProject (GPL-3.0) backend candidate via NextTask adapter, GitHub Projects initial factory planning; avoid duplicate lifecycle ownership.
- **HCC-specific work:** Three feedback impacts, scoped change approval, benefit goals, milestones, dependencies, responsible human and remediation.
- **Dependencies:** NextVoice, NextTask, NextApproval, NextResult. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Trace feedback to response/task/project with reasons; separate completion from validated benefit; measure outcomes. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 analysis supplement — from validated need to sustained transformation

**Scope and decision:** Continue the founder-authorized analysis sequence after NextVoice (PR #19) and NextTask (PR #20). Preserve NP-01/NP-02 and earlier decisions. This is a proposed design for review, not permission to launch a project, spend resources, implement software or deploy. Founder retains final decision on this analysis; implementation authority remains institution-specific.

**Human need:** Repeated or structural problems should be resolved at their roots, rather than repeatedly consuming people's time and institutional resources. NextProject owns the transformation project lifecycle; a project is a means to human benefit, not a goal in itself.

**Observed baseline:** [Framework NextProject specification](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextProject/README.md) (blob `753d429bdb2c4d0df59646faba442bf758facf44`); [NV-A01](../NextVoice/ANALYSIS.md) (blob `35ada49acfe48dc12ea6ad3bdf5b0aa18f4a239f`); [NTASK-A01](../NextTask/ANALYSIS.md) (blob `5d691035a13e58b2cb38994b79f01fb7ee414740`); [NP-01/NP-02](README.md) (blob `7a791304aeb009043c7cc53c848065bfbc629873`). These are documented proposals. A separately owned HCC NextProject repository could not be accessed by the queried name; no running service, pilot outcomes or migrated source are established.

### Candidate formation and prioritization

- Sources: NextVoice structural/recurring case clusters (one credible serious structural case can qualify), NextTask recurrence or unresolved root causes, authorized institutional needs and approved NextRoadmap plans; NextVote consultation can inform options and priorities without overriding institutional authority or rights. NextAgora research proposals may be referenced, not treated as approved projects.
- Preserve original identifiers, individual responses and related tasks; validate the common cause and merge duplicate *candidates*, not protected personal records. Link an existing appropriate project rather than duplicating it; urgent operational mitigation may proceed through authorized NextTask in parallel.
- Compare alternatives, including doing nothing, simpler operational adjustment and reuse of existing solutions. Assess the problem with affected people; establish baseline, expected benefit and harm, durability, evidence quality, feasibility/resources, alternatives and distribution of impacts.
- Proposed priority dimensions: severity, urgency, rights/safety/accessibility, affected people (including minority needs), recurrence/duration, magnitude and durability of expected human benefit, feasibility, cost and capacity, dependencies and uncertainty. Serious rights/safety risks have escalation and mandatory safeguards; popularity, project size and aggregate scores cannot justify violations or unfair exclusion. Neither a universal numeric formula nor weights are approved. Document reasons for priority, selection, deferral, rejection and changed priorities; offer correction and challenge.

### Project lifecycle and decision gates

| Phase | Outputs and accountable decision |
|---|---|
| Candidate | Stable candidate ID; verified need and source links, affected groups, root-cause hypothesis; classify as operational action, transformation candidate, existing project link or reasoned no-project decision. |
| Analysis / alternatives | NextRoadmap maintains the analysis, options, risks, baseline and human-benefit criteria; assess technical/organizational/legal feasibility, accessibility, privacy, cost, resources and alternatives, including no-build where suitable. |
| Approval and planning | Authorized institutional owner approves purpose, scope/non-goals, project sponsor/manager, deliverables, milestones, budget and staffing assumptions, dependencies, timeline, risk and acceptance/outcome plan via NextApproval. Do not treat a documented candidate as permission to execute. |
| Execution and monitoring | NextProject owns approved scope, milestones, progress, resource use, risks and change decisions; NextTask owns assignments and task verification; NextFlow may coordinate authorized workflows. Material changes require approval before execution; record blockers and deviations. |
| Delivery verification | Verify deliverables and agreed acceptance evidence; document defects, outstanding work and handover/maintenance. NextAudit/NextSecurity may verify where appropriate; a delivered output is not a benefit verdict. |
| Human outcome evaluation | NextResult compares actual outcome evidence with baseline/targets, NextVoice follow-up and suitable NextVote evidence; consider recurrence, harms, opportunity cost, inclusion and uncertainty. Next Human AI may assist human-benefit oversight; accountable human review remains required. |
| Closure / learning | Authorized owner accepts delivery or records correction/pause/stop/reopening; retain separate outcome status (e.g. not yet assessed, insufficient evidence, improvement supported, mixed or harm). Record reason, maintenance responsibility, follow-up window and corrective actions; return authorized status/results to original feedback records. Delivery closure is not a claim of verified benefit. |

### Integration and minimum record

NextRoadmap owns analysis and approved-plan references; NextProject owns candidate/project records, authorized execution and change control; NextTask owns task work; NextVoice owns feedback and individual outcome input; NextResult owns evidence synthesis and human-benefit assessment. NextID/NextRole manage identities/permissions; NextApproval grants documented institutional authorization; NextMessage delivers status; NextLog preserves audit history; NextReport may report eligible results; NextContribution distinguishes verified effort and contribution from achieved benefit. NextDeveloper owns software-factory execution: initially GitHub Projects/Issues adapters for software activities may use stable links/portable metadata, never a duplicate institutional project register. Candidate OpenProject backend and native/provider-neutral alternatives require exact-version, license, security, accessibility, portability and cost review; no provider choice is final.

Minimum fields: candidate/project ID, institution, sources, accountable sponsor/manager and reviewers, human need, affected groups, baseline and evidence references, alternative analysis, priority/risk rationale, expected outcomes and adverse effects, approved scope, milestones, resources/budget/timeline, authorization reference, task links, state and changes, risks/blockers, delivery acceptance, separate outcome status, follow-up period, maintenance owner, decision and reasons. Retain authorized linkages and audit events, not raw protected feedback; least privilege, retention, access and safe summaries. Idempotent event/link contracts prevent duplicate projects/tasks; include approved, changed, blocked, delivered, outcome reviewed, closed and reopened events. Support English default and Turkish, German and Arabic selectable languages.

### Proposed verification and human-benefit criteria (not executed)

1. Several correlated feedbacks map to one candidate with individual histories preserved; unrelated candidates are not grouped. One serious structural case escalates without arbitrary recurrence threshold. Routine work is not promoted artificially.
2. An unapproved or unauthorized candidate cannot create funded execution; approval, scope, sponsor, resources, risks, baseline, deliverable and outcome plan are traceable. Material changes require recorded authority; declined projects retain reason and source feedback links.
3. Authorized tasks/milestones report progress and verification evidence without duplicate records; blockers, delayed work and amendments have accountable follow-up; access controls, retry and export/restore tests preserve history.
4. A delivered but ineffective project is recorded without false benefit claims; NextResult can support positive/mixed/adverse/insufficient outcomes, and trigger corrective review. The requester receives permitted progress and conclusion; validate accessibility and appeal.
5. Evaluate time from validated need to decision and implementation, recurrence reduction, access, affected people's time and cost burden, outcome distribution, adverse impacts, maintenance cost and durability. Define service-specific indicators, baselines, comparison methods, sample sizes, targets and observation windows before a pilot. Expected, observed and independently verified human benefit are separate states; project volume, spending and completion percentage are not benefit measures.

**Next work:** Specify role matrix, candidate/approval/closure transitions, project and event schemas, plan/budget change policy, source linkage and pilot tests with authorized stakeholders. Human-approved technology choice, institutional decision owners and independent reviewer remain pending. AI-assisted documentation; no implementation or verified real-world improvement is claimed.

## 2026-12-01 — NV-A02 feedback-to-project contract proposal

[NextVoice NV-A02](../NextVoice/LIFECYCLE-AND-BENEFIT.md) adds separate Center actions to create a transformation project candidate or attach feedback to an existing authorized project. NextProject remains the project/candidate system of record. Validate same institution, target visibility and linking authority; export necessary summaries/references rather than internal representative notes. Preserve many-to-many links with reasons, actor/source revisions and pending/confirmed states; authenticated idempotent contracts/outbox handle outages and correction. No candidate creation implies launch, approval or budget authority. Return permitted status to NextVoice, while individual closure remains separate. NextResult must not count one statement multiple times across linked projects. This is a proposed interface, not implemented integration or a project launch. Preserve NP-01/NP-02 and existing approval gates.

## 2026-12-01 — authorized local implementation

[Delivered pilot, source revisions and executed evidence](../NextVoice/LIFECYCLE-IMPLEMENTATION.md). Draft-project linkage, owner closure/usefulness and NextResult transfer are active locally. NextAI remains assistance/human review with model connection explicitly deferred by the user. Earlier analysis remains historical planning; the execution record identifies remaining stages.

## 2026-12-02 — project context as the input to NextDeveloper

The founder described the next stage of the feedback-driven workflow: related NextVoice feedback is linked to the NextProject candidate, and NextDeveloper uses the authorized project context during analysis. Project/candidate and source-link ownership stay in NextProject; original protected feedback stays in NextVoice, and the analysis stays in NextRoadmap. The [system-wide analysis](../NextLife-Framework/ANALYSIS.md) records the handoff and evidence boundary. The pilot [NextProject main revision c2d1bd0](https://github.com/human-centered-computing/nextproject/commit/c2d1bd042175e9dc1edcd9ecfbbeffbd1b3c9a80) is verified as merged, but local changes and the end-to-end handoff to the factory are not independently verified here. A draft candidate can inform analysis; it does not authorize execution, budget or development. Preserve the earlier project approval/closure gates.


## 2026-12-03 — existing project feedback and participation

[NV-A03](../NextVoice/INSTITUTIONAL-PARTICIPATION.md) clarifies that NextVoice is both a source for justified new transformation candidates and a channel for individual feedback about an existing project. Add proposed authorized project selection/deep link and optional milestone invitations before/during/after implementation; NextProject owns project visibility, scope, phase and authorized decisions, NextVoice owns original feedback and responses. Preserve existing source-verified linking pilot; new user-context intake/invitations need verification. Review suggestions and route warranted corrective tasks/change proposals; no silent scope changes, duplicate case stores, disclosure of private notes, or automatic case closure. NextResult measures outcomes independently. No implementation authorization.

## 2026-12-04 — Stage 1: decision at the NextVoice–NextProject handoff

**Scope:** Continue the NextLife analysis at the feedback-to-project boundary. The existing NextVoice intake, response and evaluation designs are unchanged. This supplement proposes acceptance criteria for human review; it does not authorize implementation or impose a new threshold.

**Founder clarification: two starting points, one project record.**

1. **Feedback first (NextVoice → NextProject).** Authorized staff can start project creation from NextVoice based on one credible structural issue or several related feedback records. If an appropriate project already exists, attach the original records to it rather than opening a duplicate. Otherwise create a draft project candidate in NextProject and attach the source records; formal approval remains separate.
2. **Project first (NextProject → NextVoice).** An authorized user can open a project directly in NextProject without any prerequisite feedback. The project can then collect feedback via NextVoice through its project reference, subject to the [proposed intake and eligibility rules](../NextVoice/INSTITUTIONAL-PARTICIPATION.md). Each submission links back to the existing project; it does not create a second project or automatically change the approved scope.

In both paths, **NextProject owns the project record, decision and scope**; **NextVoice owns original feedback, the individual response and closure**. Preserve the origin (feedback-first or project-first) and distinguish feedback that motivated a project from feedback received about a project.

| Decision | Proposed test for eligibility | What the person can be told |
| --- | --- | --- |
| No project | The issue is informational or can be resolved through a routine task; record the reason. | Explain the response or action; do not imply a project exists. |
| Link to existing project | An authorized reviewer confirms that its scope addresses the same underlying need, not only the same label or unit. If it does not fit the approved scope, record the mismatch for review rather than silently expanding it. | Show the relevant permitted project reference and next step without exposing private records. |
| Create a draft candidate | Evidence indicates a structural change may be needed and no appropriate project covers it. Correlate related feedback only after checking the common need. One serious, credible case can justify review; a raw count never authorizes opening a project for execution. | Show that the issue is under consideration. A draft is not a promise, approval, deadline or budget. |

**Minimum handoff:** retain the authorized source IDs and revisions; note the shared need, affected group, available baseline or evidence gap, immediate mitigation if applicable, reason for the route, expected benefit and responsible reviewer. Keep original feedback and internal notes in NextVoice. Review one candidate for several related cases without merging personal records. Route any immediate mitigation in parallel through the appropriate authorized service; review project approval independently.

**Pilot evidence and next acceptance:** [NV-A02 implementation](../NextVoice/LIFECYCLE-IMPLEMENTATION.md) records tests for draft creation, replay, an existing-project link and rejection of an unverified source. Do not reopen that implementation by default. Exercise the remaining cases with synthetic feedback: unrelated but similarly labeled cases stay separate; repeated submissions with a confirmed common cause use one candidate; a serious single case can be proposed; an invisible project cannot be linked; the person sees a permitted decision or progress update without automatic case closure. Mark progress backflow, role assignment and scope-change gating as unverified until exercised.

**Open for the next analysis step:** confirm who owns the candidate decision in the institution and which candidate/project status and reason codes should be shown to the feedback owner. No new decision-maker, visibility policy or automatic trigger is approved here.

## 2026-12-04 — Stage 2: NextProject supports software and non-software projects

**Founder direction:** NextProject must support the full lifecycle of non-software projects as well as software projects. Both project entry paths above apply irrespective of project type. Software delivery is an optional workstream, not a prerequisite for project creation, execution or closure.

**Common lifecycle:** NextProject owns the project record, purpose and scope, sponsor and accountable owner, milestones, dependencies, risks, resources, decisions, delivery evidence, handover and follow-up. NextTask tracks assigned work where used; NextApproval records formal institutional decisions where required. NextResult separately evaluates effects on people. The common lifecycle must remain usable without NextDeveloper, GitHub, a code repository or an AI provider.

**Specialize only when needed:** Software work may be routed to NextDeveloper with a scoped, authorized project reference. Service/process redesign, accessibility improvements, facilities, training or other non-software work uses discipline-appropriate evidence and acceptance criteria, not software release gates. A mixed project keeps one NextProject record; only its software workstream routes to NextDeveloper. Project approval and scope stay with the authorized institutional actors.

**Proposed acceptance cases:** (1) A campus accessibility project progresses from scope and approval through assigned work, inspection, handover and outcome follow-up without NextDeveloper or GitHub. (2) A software project links the authorized development work and its acceptance evidence while keeping its institutional decisions in NextProject. (3) A mixed project tracks both workstreams under one project without duplicating project records or making non-software work pass code gates. These are proposed tests, not delivered capability or implementation authorization.

### Build versus reuse — recommendation for review

Extend the existing native NextProject pilot for project identity, authorized decision-making, feedback references and outcome links. Evaluate [OpenProject Community](https://www.openproject.org/community-edition/) as an optional planning integration for scheduling, dependencies and work packages via its [documented API](https://www.openproject.org/docs/api/). Start without a fork. Assign exactly one owner per field: NextProject remains authoritative for institutional projects and decisions; any adopted planning tool may own explicitly delegated scheduling data, while NextTask retains ownership of its institutional assignments. Keep only necessary references across systems and avoid two-way replication of the same tasks or projects.

Compare a native baseline with one disposable Community pilot using a representative non-software project. Test actual NextID integration and institution/role boundaries, required API coverage, export/restore, and upgrade/maintenance effort. OpenProject documents [custom OpenID Connect setup in its UI as an Enterprise add-on](https://www.openproject.org/docs/installation-and-operations/misc/custom-openid-connect-providers/); do not assume native NextID SSO is included in Community. If Community cannot meet required controls or the adapter adds more complexity than it removes, keep native planning. OpenProject is a candidate, not a selected dependency or purchase.

**Shortlist recommendation:** OpenProject Community is the first pilot candidate: its self-hosted Docker edition and documented project/work-package API fit the intended connector, and its Gantt supports phases, milestones and dependencies. [ProjeQtOr](https://track.projeqtor.org/docs/user/html_en/PlanningView.html) is a fallback where resource, budget or risk planning outweighs integration simplicity; its [documented SAML2 support](https://track.projeqtor.org/docs/user/html_en/GlobalParameters.html) is an alternative to evaluate, not a verified NextID integration. [Plane](https://docs.plane.so/core-concepts/issues/layouts) remains a lighter work-item/timeline option, not the default for the institution-wide pilot. Keep OpenProject's documented [Keycloak/OIDC edition limit](https://www.openproject.org/docs/system-admin-guide/authentication/) explicit: do not replace NextID with local accounts for regular use or assume that API access reproduces every user-facing operation. Compare the adapter and a native continuation if the gate fails.

### Remaining analysis before tool selection

- **Common project record:** agree the minimum scope, deliverables, milestones and launch phases, owners/roles, resources, risks, evidence and handover. Identify what varies by project type. Separate delivery acceptance from later human-outcome assessment.
- **Budget ownership and change control:** distinguish the proposed estimate, approved baseline, approved changes and actual expenditure. Map materials, labor and other line items to work packages and funding sources. Propose that NextProject retain the approved project-budget record or authoritative reference and its decision history, NextApproval record formal decisions where required, and the institution's financial system remain authoritative for actual postings where one exists. Define authorized views, amendment reasons and audit trail. Do not infer accounting authority from a project tool.
- **Tool-fit gate:** OpenProject documents [planned unit/labor and actual cost tracking in its UI](https://www.openproject.org/docs/user-guide/budgets/). Its [public Budgets API](https://www.openproject.org/docs/api/endpoints/budgets/) documents viewing limited budget data; do not assume API-based line-item creation/editing or full cost retrieval. Record a capability matrix for the selected edition and exact version (native NextProject, OpenProject Community, ProjeQtOr fallback), covering budget line items, baseline versus actual, schedule, scoped permissions, export/restore and auditability. If a required field cannot be edited or retrieved through the allowed integration, keep it with its authoritative service and avoid duplicate manual entry. Illustrative acceptance scenario: a non-software project with separate materials and labor, an approved budget amendment, one launch milestone, and a restricted viewer. Analysis only: no install, purchase or implementation.

## 2026-12-04 — NextProject business role inventory (analysis only)

The following are **project responsibilities**, not permission codes, global job titles or automatic assignments. The inventory applies to software, non-software and mixed projects. Small projects may combine compatible responsibilities; regulated, high-impact or conflicted decisions need separated review. One person may hold different responsibilities on different projects.

| Phase | Proposed business role | Responsibility and boundary |
| --- | --- | --- |
| Origination | Requester / feedback contributor | Raises a need directly or in NextVoice. Can follow the permitted response; does not approve the project. |
| Origination | Candidate coordinator (e.g. authorized NextVoice Center or project intake) | Validates related evidence and proposes no project, existing link or a draft. Does not launch or commit funds. |
| Direction | Sponsor / accountable business owner | Owns the need, expected benefit and organizational backing. Escalates blocked decisions; formal spending authority is separate unless explicitly delegated. |
| Direction | Institutional decision-maker / committee | Decides whether to launch, materially amend, pause or close the project within its delegated authority. Records decisions through NextApproval where applicable. |
| Planning and delivery | Project manager | Plans scope, milestones, launch phases, dependencies and risks; coordinates execution and submits changes. Cannot self-approve controlled changes or certify their own delivery. |
| Planning and delivery | Workstream or work-package lead | Owns a portion of the plan, coordinates specialists and reports evidence and risks. Escalates scope or cost changes. |
| Planning and delivery | Team member / assigned contributor | Carries out assigned work and logs progress and evidence; an external contractor or partner has narrower, time-bound project/workstream access where needed. |
| Planning and delivery | Subject-matter expert / adviser | Reviews feasibility and domain standards, including accessibility, safety, privacy or engineering as relevant. Advice is not approval. |
| Planning and delivery | Resource or unit manager | Confirms availability of people, equipment or facilities and resolves allocation conflicts. Distinct from delivery coordination where needed. |
| Resources and control | Budget planner / financial reviewer | Prepares or reviews funding, materials, labor and other line items and planned-vs-actual variance. Financial approval and accounting postings remain with authorized institutional roles. |
| Resources and control | Budget approver | Approves budget baselines or changes within delegated thresholds; not implied by sponsor or project-manager status. |
| Resources and control | Procurement / contract liaison | Coordinates authorized purchasing, contract deliverables and supplier dependencies; procurement and payments remain in their authoritative process. |
| Delivery and handover | Acceptance reviewer / receiving unit | Checks deliverables against agreed quality and acceptance criteria, accepts or returns them with reasons. Separate from the deliverer when independent acceptance is required. |
| Delivery and handover | Operational / maintenance owner | Receives the handover, owns ongoing operation and plans post-launch support or remediation. |
| Outcomes and evidence | Beneficiary / affected stakeholder | Gives feedback before, during or after delivery through NextVoice or authorized consultation. Provides lived experience, not formal approval. |
| Outcomes and evidence | Outcome evaluator | Reviews evidence of actual benefit, harm and uncertainty with NextResult; distinguish this from accepting a deliverable. |
| Outcomes and evidence | Independent auditor / oversight reviewer | Verifies decisions and evidence within authorized scope; does not silently amend records or certify their own work. |
| Cross-cutting | Observer / reporting reader | Views only permitted project status or approved reports; no ability to edit, approve or see protected source details. |
| Cross-cutting | Project administrator / portfolio support, where needed | Supports templates, membership, schedules and cross-project reporting according to assigned duties. Technical administration is not blanket business authority. |

**Small pilot:** start with proposer/coordinator, sponsor, project manager, assigned contributor, authorized approver, acceptance reviewer and operations owner where a handover is needed. Add finance, procurement, resource coordination, beneficiary participation, outcome review and independent oversight according to the project risk and stage. The budget preparer must not self-approve a controlled change; a delivery participant must not be the sole independent acceptance or benefit reviewer for the same work. Keep actor, reason, revision and decision history.

**Present evidence vs. proposal:** the [current NextProject API](https://github.com/human-centered-computing/nextproject/blob/main/backend/src/main/java/org/hcc/nextproject/ProjectApi.java) checks institution scope and basic view/create/update permissions for existing records, links and export. That does not establish this business-role matrix or show which people currently hold project responsibility. Map business roles to project-scoped actions in NextRole with NextID identity after analysis, keeping NextProject authoritative for its business decisions. If OpenProject is used, delegate only planning actions and do not inherit its roles as institution-wide authority. No membership, authorization code, software or deployment changed.

## 2026-12-04 — linked NextVoice feedback and participant list in NextProject

**Founder requirement:** In a NextProject record, authorized users must be able to see the information and links for connected NextVoice feedback and a list of the people who submitted it. This applies whether the feedback motivated the project or was submitted about an existing project. A participant is not automatically a project-team member, voter or approver.

**Proposed project views:**
- **Linked feedback:** one row per linked feedback, with a stable NextVoice reference/deep link, permitted title or safe summary, link purpose (origin evidence vs. feedback on the project), project phase if available, feedback status and source revision. Store project-specific link metadata and a permitted summary only where needed. Do not copy raw narratives, protected attachments, contact details or internal notes into NextProject. Opening a link still requires NextVoice authorization.
- **Feedback participants:** authorized roles can see a deduplicated list for that project, grouped by stable verified person reference in the same institution, with permitted display name, link count and links to the corresponding records. Keep anonymous, confidential or otherwise nondisclosable identities undisclosed; include an aggregate only when safe. Do not infer identity from names, combine distinct people or expose the list to the general project audience. NextVoice supplies the authorized submission-to-person relationship; use verified NextID/NextPerson identifiers or an authorized directory interface as available, without depending on a not-yet-implemented NextPerson service.
- **Ownership and access:** NextVoice remains authoritative for feedback and its disclosure rules; NextProject owns the project linkage and project view. Separate ordinary project viewing from permission to view identities. Evaluate institution and project scope and source restrictions at read time; audit authorized identity access. Revocation, correction, unlinking or a source outage must not leak stale identities or fabricate a result. Keep the identity list outside general project exports, OpenProject synchronization and factory feeds unless separately authorized and minimized.

**Acceptance to design:** one person with multiple linked entries appears once with each authorized record; two people with the same name stay separate; mixed visible, confidential and anonymous entries do not leak identities; a viewer without the identity permission and a different institution cannot access the list; revocation removes affected access; source links remain usable with separate NextVoice authorization. This is an analysis requirement, not a live list, new permission grant or implementation.

### Feedback participants tab: first proposed slice

Open **NextProject → Project detail → Feedback participants** (TR: **Geri Bildirim Gönderenler**). Scope it to the current project, not an institution-wide people directory or a project-team roster. Populate it automatically from verified project links; do not provide a manual add-person or add-to-team action in this tab.

| Visible column | Meaning |
| --- | --- |
| Person | Authorized display name, not an email or telephone number. |
| Linked submissions | Count of that person's distinct submissions visible to this reader for this project. |
| Latest submission | Latest date among those visible submissions. |
| View submissions | Expand the row to see allowed summary, relationship and source link for those submissions. |

Default to newest visible submission first; add search by visible display name and optional filtering by relationship only after the same visibility rules are applied. Enforce project and institution scope on the server, then apply the source's disclosure rules to each submission **before** deduplication, counting, filtering or sorting. Group by an authorized stable person reference, not display name. One person with three visible submissions yields one row with a count of three; another person with the same name remains a separate row. If one of the first person's submissions is hidden, the displayed count is two, not three. Anonymous or identity-restricted submissions can remain visible in the separate feedback view where authorized, but never become named rows or contribute to a named count.

For the first slice, use one explicit project-level participant-identity permission plus source-data authorization; project role names do not by themselves grant it. Show separate empty, access-denied and temporarily unavailable states. Retain links as the source of membership; unlink or source-access revocation removes the affected row or count on next authorized read. No export, bulk messaging, contact list, or membership assignment in the first slice. **Decision still open:** the institution must decide who has a legitimate need for the named list; recommend starting with the authorized project manager and designated feedback coordinator rather than all project members. Analysis only; do not grant access or build the feature from this note.

## 2026-12-04 — validate the project direction with NextVote

**Founder direction:** After gathering individual NextVoice feedback and turning it into a project proposal, create a NextVote consultation linked to that NextProject record. Invite the eligible people who contributed the linked feedback and use their collective responses to check whether the project is heading in the right direction. This is a consultation, not a binding vote or a substitute for formal project approval.

1. **NextVoice → NextProject:** Authorized staff synthesize the feedback into a short, understandable statement of the problem, proposed direction and unresolved options. Keep source records and identities protected. Record the exact scope revision being presented.
2. **NextProject → NextVote:** The authorized project owner defines the audience and reviews the questions. Use the project-linked feedback cohort for invitations, deduplicated and filtered for eligibility and permitted contact; don't expose identities, contact details or a recipient list to other respondents. Do not reidentify anonymous contributors. The consultation may separately include underrepresented affected groups where authorized; distinguish those cohorts when evaluating coverage without exposing identities or small groups.
3. **NextVote → NextProject:** Ask whether the problem is framed correctly, which option best responds to it, and what is missing. Return only authorized aggregate results and a safe summary. Record the number invited and responding where safe, participation and representativeness limits, disagreements, and the accountable owner's reasoned decision: continue, revise, or request more input. No response is not agreement. A material revision follows the existing approval path; consult again when warranted. This direction check does not prove that the intervention later works; NextResult handles outcome evidence.

**Illustrative case:** *Developing policies for employment of women and young people in Şanlıurfa.* Individual feedback identifies barriers. After drafting the project scope, ask eligible contributors whether it reflects the barriers they raised and which supports should be prioritized (for example childcare, transport or vocational training); leave room for missing alternatives. These are example questions, not findings about Şanlıurfa. The results describe respondents' views, not all women and young people in the province.

**Acceptance to design:** one eligible contributor receives one invitation even if multiple submissions are linked; no unauthorized or anonymous person is identified through invitations; the survey is linked to the precise project version; nonresponse and disagreements are visible in aggregate; results can inform a human decision without changing project state automatically. Analysis only: no survey creation or send, live data access, authorization change or implementation.

## 2026-12-04 — multiple participation rounds, conditional access and reporting

**Founder direction:** A project can have multiple NextVoice feedback collections and multiple NextVote consultations. A collection may target prior contributors to that project, a defined group, people with an authorized attribute, or people satisfying a stated condition. NextVote must determine whether a person entering through a link may proceed. Consultation findings appear in NextReport under the applicable review and privacy rules. This clarifies the previous contribution-cohort example; it does not limit the audience to previous contributors.

| Module | Responsibility |
| --- | --- |
| **NextProject** | Links distinct collections and consultations to the same project, with title, purpose, project phase/revision, owner, time window, audience-policy reference and status. Keep each round traceable; a new round does not overwrite earlier eligibility, questions or results. |
| **NextVoice** | Owns each collection of individual feedback and its responses. A project can run separate discovery, design review and follow-up collections, each with an independently justified audience. Link submissions to the exact collection and project. Use the same eligibility principles below for restricted collections; accessing a restricted collection must not block an otherwise authorized general feedback path. See [NV-A03](../NextVoice/INSTITUTIONAL-PARTICIPATION.md). |
| **NextVote** | Owns surveys, eligibility checks, submission rules and aggregates. Invitation is a notification, not permission to participate; a shared link neither grants access nor reveals who was invited. Keep consultation separate from formal voting. See [NextVote analysis](../NextVote/ANALYSIS.md). |
| **NextReport** | Creates a versioned report from reviewed aggregates. Include which invitation scope was intended, coverage and response rate where safely measurable, limitations and dissent, and the resulting project decision. Keep internal and publishable views separate; suppress small cells and identifying free text, and require approval before publication. NextResult separately assesses actual benefit after implementation. See [reporting policy](../NextReport/ANONYMOUS-OUTCOME-PUBLICATION.md). |

### Proposed eligibility design

- The authorized owner selects an explicit audience rule: project contributors, an approved group, a verified attribute or another approved predicate. A bounded rule builder may combine supported conditions using **all / any**. For example, verified membership in an approved partner group **or** prior feedback on the same project. Avoid arbitrary queries and unrestricted sensitive profiling; define purpose, permitted sources, field visibility and retention. Do not silently treat self-declarations as verified facts.
- Show who the rule is intended to include in plain language and preview approximate coverage only where safe. Record the owner, justification, source, verification policy and exact rule/question versions. Decide explicitly whether participation uses a frozen eligible cohort or checks current qualifying facts, according to purpose and institutional policy. A material change after opening requires a new reviewed version or round; do not retrospectively relabel prior responses.
- On opening the link, authenticate via NextID when identity-based eligibility is required and check the exact institution, project, round, opening window and approved rule on the server. An eligible person proceeds to the form; an ineligible person receives a neutral explanation; an unresolved or unavailable check is not treated as either rejection or approval. Offer an appropriate review or retry path without revealing private attributes. Recheck the applicable rule at submission and prevent unauthorized or duplicate submissions according to the round's policy.
- In the Şanlıurfa employment-policy example, run a broad feedback collection about employment barriers and separate optional design feedback rounds for authorized groups. A NextVote direction survey may include prior contributors and an approved additional audience where justified, without reidentifying anonymous submissions. NextReport presents the results as the views of respondents, not the population of the province. These are illustrative configurations, not an outreach or data collection decision.

**Acceptance to design:** separate rounds and results remain distinct; a forwarded link cannot pass for an ineligible person; eligible, ineligible and unresolved cases behave differently; a changed rule cannot alter prior submissions silently; a person matching multiple conditions cannot submit duplicates unless the round explicitly permits multiple responses; no identities or small-group disclosures appear in published output. No forms, surveys, invitations, data access, rules or permissions were created by this analysis.

## 2026-12-04 — project orchestration and software workstream handoff

**Founder direction:** orchestration works at two levels, with one authoritative project record. **NextProject's Project Orchestrator** plans how the whole project proceeds, whether software, non-software or mixed. It proposes phases, dependencies, accountable owners, milestones, decision/approval gates, and sequencing. An authorized human approves or changes the project plan where required; proposed works do not start merely because they were sequenced.

A vetted software work package may be linked and handed to the **NextDeveloper Delivery Orchestrator**. Use a stable institution/project/work-package ID, versioned authorized scope, dependency/status, human owner, and restricted evidence references. NextDeveloper advances only its assigned software workflow and returns scoped status, blocked reasons, decision/evidence links and delivery outcome. It cannot modify the institutional plan, budget, approvals or scope on its own. NextProject remains authoritative for the parent lifecycle. Purely non-software projects must progress without NextDeveloper.

When parent scope materially changes, pause advancement against stale context and refresh the relevant approval; show blocked/awaiting states rather than duplicate tasks or create another project. [NextFlow](../NextFlow/ANALYSIS.md) may coordinate durable inter-module events under approved contracts, but does not own the project or decision. No engine choice, authority grant or implementation is implied.

## People by project role and link to contributions

A project role view shows authorized current and former assignees and a “View contributions” link, not contribution records. The link opens NextContribution with the selected person, project and role applied; NextContribution enforces access at the destination. See [the NextDeveloper roster and handoff](../NextDeveloper/ROLE-WORKSPACES.md#role-roster-and-links-to-nextcontribution).

## Project contributions link

On project detail, offer a **Project contributions** link to the matching NextContribution view. That view handles project records, current viewer permissions and authorized contributor/institution labels; NextProject owns the project and does not duplicate contributions. Support software, nonsoftware and mixed projects. Relevant published institutional summaries remain owned by NextReport.

## 2026-12-04 — Candidate ownership and budget amendments

See the [design decision and proposed acceptance checks](../NextLife-Framework/ANALYSIS-GAPS.md#2-nextproject--candidate-decision-and-budget-changes). This update does not authorize implementation or deployment.
