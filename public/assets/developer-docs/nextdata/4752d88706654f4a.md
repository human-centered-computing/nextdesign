# NextData — current state and future analysis

- Plan ID: NDATA-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P2 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextData) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextData) · [postgres/postgres](https://github.com/postgres/postgres)

## What and why
Structured data, metadata and governance. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Personal workspace reference; no separate Core found. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** PostgreSQL, OpenAPI, NextIntegration and NextSearch adapters; no generic platform selected.
- **HCC-specific work:** Data catalog, data provenance/ownership, consent, access classification, schema migrations.
- **Dependencies:** NextIntegration, NextRole, NextAudit. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Cross-tenant access denied and lineage retrievable; track data quality and manual reconciliation. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-12-04 — shared data foundation for NextLife and authorized external systems

**Founder direction:** NextData is the shared data and analytics access foundation for NextLife and authorized external systems. NextResult uses it to obtain evidence; NextReport can use authorized descriptive data or reviewed findings. This is a logical access and governance boundary, **not** a requirement to copy every raw record to one database or grant every module access to all datasets.

### Ownership and access patterns

| Part | Proposed responsibility |
| --- | --- |
| Source modules and external systems | Keep authoritative transactions, raw feedback/answers and correction duties. Publish only approved, versioned data contracts or permitted exports. |
| NextData catalog and access | Register dataset purpose, source and owner, institution, schema and version, field units and definitions, freshness, coverage, sensitivity, permitted uses, access policy, retention and lineage. Provide a scoped way to discover and obtain only permitted data. |
| NextData analytics storage, where justified | Start with governed source queries or minimal curated snapshots. Materialize aggregates or bounded records only when repeatability, latency or volume warrants it. Preserve source/revision and correction/withdrawal links. Any warehouse or larger platform follows measured need and separate approval. |
| NextResult / NextReport | NextResult assesses evidence and human outcome; NextReport composes and delivers reports. Keep report creation distinct from publication. Apps do not bypass source restrictions through a generic API, export, cached snapshot or cross-source join. |

### First analytical use case: human benefit of existing software

| Data product | Source and intended meaning |
| --- | --- |
| Software-experience and technical-help feedback | NextSupport; distinguish experience of using software from experience receiving help. |
| Individual institutional issues and solution feedback | NextVoice; keep substantive experiences and versioned self-reports separate from support satisfaction. |
| Survey aggregates | NextVote; preserve eligible or invited cohort, response coverage, question revision and opinions as opinions. Do not join person-level answers or secret ballots to identifiable sources. |
| Delivery and measured use/outcomes | NextProject/NextTask and authorized institutional/system measurements; releases/tasks establish interventions only. Track success rate, task time, errors and accessibility or other relevant measures separately when available. |

**Proposed flow:** Register approved sources → select an explicit evaluation purpose and module/version/period → apply institution and field/row access limits → validate definitions, coverage and freshness → return minimized, versioned data products, provenance, and missing/withheld/stale flags → NextResult evaluates or NextReport creates an authorized descriptive report. Do not infer permissions from the catalog, use broad shared credentials, or silently fill missing values. Make user and service access auditable; propagate source revisions, withdrawals and approved retention/deletion to dependent data products and flag affected report versions for review.

**First-slice acceptance:** with synthetic data from the three feedback/survey modules, prove that metric definitions and sources remain distinct; that a report or assessment can reproduce the approved snapshot; that another tenant and an unauthorized analyst cannot query or infer protected data; that stale, missing and corrected inputs are visible; and that ordinary operational modules remain usable if analytics is unavailable. No external procurement, data transfer, database choice, privileged access or implementation is authorized. The independent NextData repository currently documents a scaffold; no shared data platform has been verified.

### Founder clarification: one data access gateway, scoped identity and NextLog audit

Treat NextData as the institution's shared data discovery and access point for NextLife modules and approved external sources. A dataset can be cataloged even when it remains in a source system and is only available to certain audiences. NextIntegration and approved connectors provide external connectivity; they do not grant access or become authoritative owners. Use live source retrieval, approved snapshots or curated aggregates according to the dataset contract rather than copy everything by default.

| Requester | Identity and authorization |
| --- | --- |
| Person | NextID establishes the person; NextRole defines allowed data actions. NextData enforces dataset, institution, operation, applicable purpose and row/field restrictions before execution and output. |
| Group member | Resolve membership from the authoritative NextID group (or an explicitly approved source) and apply the NextRole mappings in the same institution. A group is a way to grant policy, not an identity that performs reads. Revocation removes access under the defined recheck policy. |
| Software / API client | Give each software service its own authenticated workload identity and narrow API scopes, separate from a human login. Distinguish acting independently from acting on behalf of a person; delegated access must not exceed either applicable authority. External connector credentials do not become visible to callers. |

Keep access denied by default. Treat discovery, read, approved export, connector administration and permission changes as separate actions. Preserve source-side restrictions and enforce them on cached data, joins, filtering and derived exports too. A permission for one dataset is not permission to reidentify people by joining it with another. Warn about or block bulk exports and sensitive access as required by the approved policy; do not create a parallel permission authority in NextData.

**NextLog audit contract:** record attributable allowed and denied data-access actions, exports and policy/connector changes with time, institution, authenticated actor or workload, delegated actor where applicable, dataset/reference, operation, decision, policy version and correlation ID. Do not log record payloads, report responses, credential values or arbitrary raw queries containing personal data. Restrict log access, apply retention, and deliver events reliably with idempotent retries and alerting on gaps. Define outage behavior in advance; sensitive operations must not proceed if their mandatory audit event cannot be committed durably. [NextLog](../NextLog/ANALYSIS.md) stores events; NextAudit may verify evidence independently.

**Acceptance to design:** human, group and workload using one gateway each see only their authorized scope; removing membership or revoking a client blocks access according to policy; a permitted query and prohibited export are logged without disclosing records; connector outage and logging interruption do not grant access or silently lose required audit evidence. Analysis only; no new credential, grant, external integration or data access.

### Proposed NextData access matrix: discover, read, export, authorize

Use the following provisional tiers as a design tool, aligned to existing NextLife classification vocabulary before implementation. A label is not a permission: compute the effective rule from institution, dataset/source restrictions, operation, approved purpose, requester, row/field scope, duration and any required approval. Default deny; the stricter applicable rule prevails.

| Data tier (illustrative) | Who can see/query | Who can download/export | Who may approve a grant |
| --- | --- | --- | --- |
| **Publicly released**: approved anonymous public aggregate | Anyone may view the approved public artifact, without gaining access to underlying records. | Anyone may download only the version explicitly released for download; no raw-query endpoint becomes public. | Designated publication authority, with required privacy/quality review. |
| **Institutional**: internal non-public operational aggregate | Specified NextID people/groups or scoped applications with a need for the dataset. | Separate export grant with permitted fields, recipient/destination and size limits. Ordinary read does not imply export. | Designated dataset owner or explicitly delegated data approver, within policy. |
| **Restricted**: identifiable feedback or other protected record | Named people or tightly scoped groups/service accounts, only for approved purpose and needed rows/fields; prefer aggregate view. | Denied by default. Separate, accountable approval for a concrete purpose, destination, fields and expiry; use an approved channel. | Dataset owner plus independent privacy/security/competent review where the institutional policy requires it. No self-approval. |
| **Highly restricted / excluded from ordinary sharing**: secrets, raw secret ballots, separately governed records | No ordinary NextData access to credentials or raw secret ballots; permitted outcome aggregates only. Other specially governed records follow their competent authority and source restrictions, not a blanket admin exception. | No ordinary export. No approval through this matrix overrides a source prohibition. | Only the competent authority under a separately established policy where disclosure is permitted; no routine operational admin grant. |

**Separate actions:** catalog discovery, limited preview/query, aggregate access, row/field-level read, export/download or bulk extraction, grant/revoke, and connector administration. Protect catalog descriptions and counts when they reveal restricted data. A point-by-point API read must not be allowed to act as an unapproved bulk export; apply approved query/rate limits, caps and audit. Query purpose is bound to an approved grant or service contract, not accepted solely from a caller's text.

**Roles and lifecycle:** dataset owner approves eligible uses; data steward maintains schema, classification, quality and retention; independent reviewer handles controlled/high-risk approvals; access administrator applies an approved grant through NextRole but cannot grant themselves business access; NextData enforces server-side and NextLog records decision, grant/revocation, read and export events without raw contents. Record scope, grantee, operation, purpose, approver, effective date and expiry. Revalidate membership, revocation and applicable policy on execution and before a long-running export is released. Reports remain subject to their own NextReport release policy.

**First synthetic pilot:** NextResult's service identity reads only approved software-experience and survey aggregates. A quality analyst can read the same allowed aggregates but cannot export by default. A properly designated handler may view a permitted NextVoice case at its source, not bulk-export the case population. A data owner may approve an authorized export but cannot publish an internal dataset as public without the separate release review. Test default deny, row/field and tenant isolation, stale/revoked membership, no self-grant, misuse of list APIs as export and usable NextLog evidence. Analysis only: no real access, registration, export, approval rule or permission was created.

## Data-use ethics (Veri Kullanım Etiği)

**Founder direction:** Treat the ethics of using data as its own governance area in NextData, not a note under technical permissions. A valid grant is necessary but does not make a use appropriate. Technical security, personal-data protection and ethical suitability reinforce each other; none replaces the other.

### Questions before use

1. **Purpose and people:** What concrete question will this answer, who is affected, and what human benefit is expected? Is the use consistent with what people were told when the data was collected?
2. **Necessity and alternatives:** What is the minimum needed? Prefer an aggregate, masked or narrower view where it answers the question. Set recipients, duration, retention and deletion before use.
3. **Equity and risk:** Who may be misrepresented, excluded, profiled or harmed? Consider discriminatory use, loss of confidentiality, reidentification from joins and effects on vulnerable or underrepresented groups. Do not use a positive average to dismiss credible minority harm.
4. **Transparency and remedy:** Provide a clear explanation to appropriate audiences, enable questions, challenges and corrections through the source owner, and propagate approved corrections where relevant.

### Review and accountability

- Repeated low-risk uses may follow a pre-reviewed purpose and policy. A new purpose, protected data linkage, identifiable export, model training/AI processing or consequential profiling requires explicit, proportionate review before use. Do not silently turn software feedback into employee rankings or reuse it for training.
- Dataset owner and steward document purpose, evidence, safeguards and alternatives; an authorized human reviewer independent of the requesting workstream reviews higher-risk cases with privacy, security or ethics input as warranted. Record approve, approve with conditions, defer or deny, reasons, accountable owner, expiry and reassessment triggers. NextHuman can assist analysis and NextAudit can inspect the evidence; neither grants access or substitutes for the accountable human decision.
- NextData enforces approved limits; NextLog receives decision and access metadata without raw records. Suspend use when safeguards fail, authorization is withdrawn or new harm emerges; review downstream reports and derived data accordingly.
- Test with synthetic examples: a scoped aggregate quality review proceeds; a request to rank named employees using feedback is denied absent a separate justified and authorized process; a linkage that could identify a small group is reduced or withheld. No technical permission, legal determination, data access or implementation is granted by this analysis.
