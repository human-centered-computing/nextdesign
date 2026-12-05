# NextEthics — Ethics module analysis

- Plan ID: NETHICS-A01
- Status: Proposed; module direction requested by the founder. Analysis only.
- Canonical identifier: **NextEthics**. English product display name and matching menu label: **Next Ethics**.
- Maintenance and independent reviewer: to be designated before implementation.

## 1. Human need and goal

People need an accountable way to challenge potentially harmful uses of data, AI or institutional processes, and to see what safeguards were agreed. NextEthics would keep structured ethical assessments, obligations, dissent and follow-up in one place. Data Ethics is the first scope; future topics can include AI, inclusion and participation. An ethics record is not a blanket approval or a legal determination.

## 2. Current state and related work

[NextData's data-use ethics analysis](../NextData/ANALYSIS.md) already identifies the need for review. [NextAgora's NextEthics discussion proposal](https://github.com/human-centered-computing/nextagora/pull/1) opens **Data Ethics** as the first continuing discussion. Neither is evidence that this module is implemented. No independent runtime or authoritative assignment is established by this analysis.

## 3. Options

Compare a lightweight shared case workflow using existing NextFlow and NextApproval capabilities with a dedicated NextEthics case workspace. Reuse identity, permissions, approval, logs and reporting rather than building duplicates. Choose the implementation only after checking who needs access, how confidentiality is preserved, and whether a separate case lifecycle improves oversight.

## 4. Product boundaries

| Module | Responsibility |
| --- | --- |
| NextAgora | Debate, evidence, alternative viewpoints and unresolved questions; discussion is not a decision. |
| NextEthics | Proposed lifecycle of a scoped ethics case: referral, purpose, affected groups, benefit/harms, alternatives, safeguards, conflicts, independent review, findings, conditions, escalation and reassessment. |
| NextData and other source modules | Enforce approved limits in their own actions; keep protected records in the authoritative source and provide only justified references or data. |
| NextHuman / NextAI, NextAudit and NextCouncil | AI may assist analysis; NextAudit corroborates and inspects evidence; NextCouncil or another competent human body reviews escalated matters and retains decision authority where assigned. |
| NextApproval / NextLog / NextReport | Shared approval primitives and formal authorization records where required (invoked from the Next Ethics workspace for ethics cases); attributable activity logs; separately approved audience-specific reports, respectively. |

## 5. Proposed sequence

1. Define referral criteria, conflicts and recusal, independent review, objections/corrections, escalation and proposed reviewers with affected people and relevant qualified staff.
2. Walk through one synthetic dataset-reuse case from NextData: record potential benefit, assess less intrusive options and harms, and produce allow with safeguards, defer or deny as an advisory finding. Any formal decision remains with the designated authority.
3. Evaluate existing workflow reuse before any integration, permissions, implementation or deployment. Preserve documented dissent, minimization and traceable follow-up.

## 6. Acceptance and human benefit

A review can explain the decision, affected groups, safeguard owner and follow-up date without exposing raw personal records. Unauthorized views are blocked; a reviewer cannot adjudicate their own conflict; unresolved serious concerns do not disappear through averaging or automatic approval. Assess participant comprehension, correction and remediation rather than case-count volume. No worked acceptance result or proven benefit is claimed.

## 7. Review and decision

Open questions include the exact decision and appeal authorities, case categories, service boundaries and first authorized pilot. This record adds NextEthics to the NextLife analysis only. It creates no product repository, automation, permission, live menu, case or operational approval.

### Founder clarification: approvals in the Next Ethics workspace

The **Next Ethics** menu is where designated people review and act on personal-data sharing and other referrals requiring ethics review. For a sharing request, show the declared purpose, necessary fields and source, authorized recipient, duration, alternatives, risks and proposed safeguards. The designated authorized reviewer may approve with limits, request changes, defer or deny, with reasons and an audit trail. Reuse NextApproval decision primitives where needed without sending users to a separate approval workflow; competent institutional authority and any additional required approvals still apply. NextData, NextReport or the responsible source system enforces the exact approved scope before releasing data. Filing a case, opening its menu or approving a different purpose does not release any data. Analysis only; no live menu, grant or approval was created.

### Founder decision: approvals cannot be delegated

Every Next Ethics approval must be performed by the directly authorized, assigned human acting in their own capacity. The [NextApproval delegation workspace](../NextApproval/ANALYSIS.md) must exclude this application from approval delegation, regardless of case type or whether personal data is involved. If the assignee is unavailable, hold for them or use only an independently authorized direct reassignment if the institution's policy permits it. Record the actual decision-maker and never disclose protected evidence to a delegate. Analysis only.

### Default rule profiles for NextVote

Next Ethics is the controlled source from which NextVote loads the approved default rule set for each institution and event type. Define the profile's policy owner and authority, version, effective date, default values, mandatory fields, allowed override ranges, reasons, and any separately required review or approval. Include the applicable objection period/routing, response/privacy, eligibility, attachment and publication settings. Reference authoritative institutional requirements (for example formally adopted election or meeting rules); the workspace does not independently legislate or override them.

Organizers may adjust policy-declared editable fields in NextVote; mandatory protections stay locked. NextVote validates and freezes the resolved profile when opening the event. Preserve approval/change history and do not apply later defaults retroactively. Exceptions or profile amendments require the designated review; all Next Ethics approvals remain non-delegable. Before real use, test two different eligible rule profiles, a permitted change, a rejected override, a missing profile, and an already-open event unaffected by a new profile version. Analysis only; no rule profile or real policy was activated.

## Central rule governance for NextLife applications

**Founder decision:** Next Ethics is the central authority for the approved baseline and the flexibility of shared ethics rules across NextLife. Rules are versioned and have explicit scope. Applications enforce the approved rule; they do not change the central rule or determine their own override privileges.

| Flexibility | Enforcement |
| --- | --- |
| **Locked — no flexibility** | An applicable application must enforce the approved baseline as written. It cannot change, disable or bypass the rule in its UI, API, configuration or integrations. Changes require an authorized new central rule version. |
| **Editable in all applicable applications** | An authorized organizer may adjust only the listed fields/values within the centrally approved bounds. “All” means all applications to which the rule applies, not institutions or actions outside its scope. |
| **Editable in selected applications only** | Next Ethics retains an explicit allowlist of application IDs. An allowlisted application may adjust only the stated fields and bounds; every other applicable application enforces the baseline unchanged. |

Record rule ID, institution and applicability, description/default, authoritative policy reference, locked or editable fields, approved range/values, selected application IDs if applicable, responsible owner, direct approval record, effective date, version and review history. An override is a constrained application-local value, not a copy that becomes a rival source of policy. Compute the effective rule server-side, record central rule version and local override/reason, and expose the effective value and whether it is locked. Institutional requirements and stronger mandatory protections cannot be relaxed through other local defaults, overlapping profiles or permissive fallbacks. If required policy or applicability cannot be verified, do not allow the governed action.

For work already opened under a frozen rule, define a reviewed transition: new defaults do not silently rewrite historical actions or open events. An urgent protection change may require an explicit hold or authorized transition, not retroactive relabeling. Track rule and override changes through NextLog with scoped metadata and retain independent review through NextAudit. Example checks: tampering with a locked value is rejected via both UI and API; an allowed NextVote-only change succeeds in NextVote but fails for another module; a globally editable field cannot go beyond the approved range; rule changes remain attributable and reproducible. All Next Ethics approvals remain non-delegable. Analysis only; no rule, permissions or enforcement was activated.

### Conditional flexibility per rule

**Founder direction:** a rule can have **no condition** (one flexibility policy applies throughout its defined scope), or have an explicit **condition** whose outcome selects a flexibility policy. Configure the **condition met** and **condition not met** branches independently: either branch can be locked, editable by all applicable applications, or editable only by selected applications, with its own approved fields and bounds. A condition can make a rule more or less flexible only where the approved central policy permits it. The central baseline and mandatory protections still apply.

- Define applicability separately from flexibility. The former says where the rule applies; the latter says who can adjust which values. Use bounded, typed predicates from trusted context such as application, workflow, report audience or data classification; arbitrary code, unverified attribute claims and caller-controlled labels cannot establish an override. Record condition, evidence source, evaluation timing and which context values are frozen versus reevaluated.
- **Unresolved is not false.** If a condition cannot be evaluated, do not choose a potentially more permissive false branch. Keep the locked baseline or hold the governed action if the required protections cannot be verified; tell the organizer what is missing without exposing protected fields.
- For several applicable requirements, mandatory protections and the stricter applicable bounds prevail; incompatible rules block and go to the authorized reviewer rather than silently allowing an override. Review a context change that invalidates an existing override; record the selected branch, rule version, effective value, comparison with bounds and authorized actor in scoped NextLog metadata.
- Proposed checks: one unconditional policy; one condition with flexibility only if met; one with flexibility only if not met; both branches editable but for different app allowlists/ranges; missing evidence; UI/API attempts to override a locked branch; and a changed context that cannot retain an out-of-scope override. This is a design change, not an active rule.

### Evidence and rationale page for every rule version

**Founder direction:** Every Next Ethics rule, whether unconditional or conditional, has a dedicated **Evidence and Rationale** page attached to its exact version. The page answers “why did we choose this rule and this level of flexibility?” Support a readable, clickable HTML view and authorized PDF evidence or an approved PDF snapshot. Preserve the prior version and its evidence.

- **Policy rationale:** record the purpose, affected people, expected benefit, risks, considered alternatives and why the chosen baseline and flexibility are proportionate. Identify dated policy/technical/legal source references where actually established, evidence type and limitations, responsible owner, directly authorized reviewer and decision status. Distinguish justification and opinion from verified evidence; missing evidence is explicit.
- **Per condition and branch:** for rules with one or several conditions, document how each condition is verified and why the matched/not-matched outcomes have distinct allowed apps, fields or bounds. Link separate Next Ethics review cases where a condition or proposed exception warrants one, and preserve each decision. Define how multiple relevant branches resolve without hiding a stricter condition. An unconditional rule has one rationale, not a fabricated condition.
- **Application trace:** from an authorized application record, show the exact rule revision, the condition outcome or unresolved state, the allowed override or no override, and why it was accepted or blocked, with a safe reference back to the rule's evidence page. A real execution trace is not assumed merely because a rationale exists.
- **Artifacts and access:** render HTML from controlled structured content, not executable uploaded HTML. Store uploaded PDF and other evidence files as protected NextStorage object/version references. PDF export uses the same audience and masking rules as the approved view; public/limited viewers get a safe summary where authorized, not the underlying personal data or reviewer notes. Record checksums or version references where appropriate and preserve correction/supersession according to approved retention.
- **Approval and review:** where evidence is mandatory, absent or unreviewed rationale blocks approval or publication of that rule version; a document upload does not by itself verify a claim. NextLog records changes and access metadata; NextAudit can independently compare rationale, evidence and applied decision. Next Ethics approvals are never delegated. Analysis only; no HTML or PDF was published.

### Condition type catalog

Use typed, named conditions rather than executable expressions or free text. A rule may use no conditions, or combine one or more approved conditions using explicit **all / any** groups. Each condition has a stable identifier, operator/allowed values, authoritative source, verification time, outcome and linked rationale. Conditions define how flexibility applies; they never confer independent access or weaken mandatory safeguards.

| Type | Example input | Authoritative or approved source |
| --- | --- | --- |
| Application or action | NextVote; open survey, read, export, publish or approve | Authenticated application and target operation from the running module; not a caller-supplied label |
| Institution, unit or scope | Harran institution; defined unit or specific project | Verified institution and unit/project record from NextID/NextOrg/NextProject as applicable |
| Actor, group or capacity | Person, workload, member of an authorized group, directly assigned reviewer versus delegate | NextID identity and group membership; NextRole scope; authoritative delegation/assignment record |
| Data and intended use | Aggregate versus identified data; purpose for use, approved fields, audience, destination | NextData classification and approved grant; NextStorage object class or NextReport release record as relevant |
| Workflow, state and revision | Draft versus public, secret ballot versus consultation, approval pending or exact version reviewed | Authoritative source module and approved workflow/rule/decision versions |
| Time or quantitative limit | Within an authorized period, below approved export volume, window before an event closes | Trusted timestamp/calendar and approved measured value, not a client's clock or unsupported assertion |
| Evidence, approval or risk | Independent review complete, required document verified, elevated disclosure risk recorded | NextApproval, Next Ethics, NextAudit or approved source providing the exact evidence/review reference; classifier output alone is not a human approval |

Use only justified verified attributes, minimize their exposure and never equate unavailable evidence with a false predicate. Preserve met, not met and unresolved states for each condition and for the evaluated rule. If a necessary condition is unresolved, hold or apply the locked baseline as approved; do not choose a permissive path. Higher-risk branches can require a separate review case. Show a plain-language rationale and safe evidence summary to the authorized audience; explain generally where broader transparency is approved without publishing protected evidence. Maintain reproducible tests for multi-condition combinations, time boundaries, disputed sources, and inconsistent branches. Analysis only.

## Ethics rules for contribution visibility

Next Ethics is the authoritative policy for whether a contribution may be displayed, to whom, and which fields or attribution may be shown. Define public, institution-internal and project-restricted views with explicit required approvals, permitted fields, necessary masking, and conditions for displaying a contributor's identity. Apply central locked rules unchanged; any local flexibility is limited to the scope and bounds approved in Next Ethics. NextContribution enforces the current effective policy, verified authorization and any required approval for lists, details, search, exports and attachments. No applicable verified rule or approval means no disclosure. A ledger proof or an internal-access grant does not itself permit public attribution. Record the applicable policy version and publication decision without exposing private evidence; apply revoked visibility to future access.

### Contributor-managed visibility

For each contribution, the person can select and later change exactly three display preferences: **Public**, **Internal to the institution**, or **Hidden**. Internal means authorized staff or project viewers under effective policy, not all employees; project restriction is a policy scope, not a fourth personal option. Default to Hidden until an explicit preference is set. Effective visibility never exceeds both the contributor's choice and Next Ethics policy, including any required approval and separate permission to disclose identity. For multiple contributors, respect each person's choice for their attribution and do not publish shared content that would reveal a hidden contributor without a safe, authorized redaction.

The contributor may narrow or withdraw visibility at any time without new approval; apply it to subsequent access, listings, search, caches and controlled exports. Broadening visibility is subject to current policy and any required review. Hidden removes the contribution from ordinary displays; the institution retains protected operational and audit records where appropriate, and non-identifying ledger evidence is not rewritten. Changing access cannot recall copies already downloaded. Record preference changes in NextLog with minimal metadata.

### Cross-institution view and personal choice

A central person view does not broaden visibility. Enforce each contributor's current Public/Internal/Hidden choice together with the source institution's policy and explicit allowance for federation, especially identified or combined histories. Public selection is a voluntary instruction to share eligible contribution information publicly; silence or institution linkage does not imply public consent. Unlinking or narrowing a preference must stop future display in the controlled central view. No public identity matching by name, inferred memberships or leakage through counts.

## 2026-12-05 — NextShield institutional privacy integration

NextEthics owns the proposed versioned decision on whether a purpose, recipient, data class and residual identification risk permit any external processing. It does not perform masking and its runtime is not claimed to be deployed. NextAI must enforce the decision before egress; NextShield performs institution-local masking and restoration. See the [privacy contract and evidence gates](../NextShield/INSTITUTION-PRIVACY.md).

Record the purpose, affected people, data categories, minimized fields, approved recipient/model, retention/training evidence, residual contextual identification risk, exact policy revision, accountable owner, independent human reviewer and reassessment date. A successful detector, checkbox, provider subscription or technical round trip cannot substitute for an ethics decision. Raw narrative, dictionary and restoration keys do not belong in review metadata or external logs; protected evidence stays institution-local.

Required policy outcomes are ALLOW_MASKED, LOCAL_ONLY, DENY or HOLD_FOR_REVIEW (proposed typed contract, not a deployed endpoint). Missing/unresolved evidence holds the action; the stricter applicable rule prevails. Masking never downgrades CONFIDENTIAL/local-only or RESTRICTED/deny. Recheck changed payload, recipient, purpose, rule or user scope. Do not call reversible pseudonymization anonymous or claim that the institution no longer processes personal data after restoration.

Acceptance: an authorized synthetic masked request succeeds; an unauthorized destination, wrong institution, expired decision/session, altered reviewed payload, unavailable shield, unknown output token and forbidden cloud fallback are blocked. Independently inspect actual sent payloads for all API/CLI/Hybrid/tool paths and measure multilingual false negatives. Report the deployed pilot separately from unimplemented document/NER, dynamic-policy and production-review gates.

## Recommended default — NextAI-only AI access

All AI execution uses the NextAI provider/model/agent catalog and authorization service. NextShield does not introduce a separate provider registry, vendor-key input or direct browser-to-vendor call. The current copy/paste round trip is a manual inspection/test workflow; a future in-screen model picker must invoke the governed NextAI contract.

For every institution-external destination, masking is automatic and mandatory at the NextAI gateway, with no per-user disable switch. API, subscription CLI, agent/tool, retry and Hybrid routes use the same boundary. The operator may disable external routing entirely; they cannot treat an unavailable filter as permission to send raw content. Internal models may use policy-selected masking, with a safe default and explicit data-classification rules; no caller can relabel protected data to bypass a boundary. Human review is risk-based and additional to automatic masking, not a replacement. High-risk or unresolved content remains LOCAL_ONLY or HOLD_FOR_REVIEW. This is the recommended default requested for design discussion; sensitive production egress and the dynamic policy engine are not newly enabled by this note.

Local implementation evidence: [NextConfig integration record](https://github.com/human-centered-computing/nextconfig/blob/main/docs/NEXTSHIELD-INTEGRATION.md).

## 2026-12-05 — human Council decisions and ethics enforcement

The founder confirmed that the human committee is the authorized human Council in NextCouncil. NextCouncil owns adopted decisions and their reasoned revisions; NextEthics displays those decisions, maps them to scoped rules and checks application compliance, evidence, violations and remediation. It cannot invent, automatically approve or independently amend Council decisions. Technical baseline observations are not Council decisions. Source authenticity, institution/audience, human authority, effective dates and revocation must be verified before activation. Missing source/evidence means NOT_CONNECTED or UNKNOWN/HOLD.

[Detailed decision/control contract](https://github.com/human-centered-computing/nextethics/blob/main/docs/COUNCIL-DECISIONS.md). The current workspace is read-only and the authoritative Council decision connector is not yet implemented; no real decision or approval is fabricated. This clarification supersedes wording that could imply a separate autonomous NextEthics decision authority.
