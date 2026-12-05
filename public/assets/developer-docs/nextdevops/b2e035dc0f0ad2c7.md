# NextDevOps — specialist workspace analysis
- Plan ID: NEXTDEVOPS-A01
- Date: 2026-11-27
- Status: private founding documentation repository created and bilingual root README/work template recorded. Runtime implementation remains proposed.
- Independent repository: [NextDevOps](https://github.com/human-centered-computing/nextdevops); accountable human: HCC maintainer; independent reviewer per authorized task.
- Related: [NextDeveloper role-to-workspace mapping](../NextDeveloper/ROLE-WORKSPACES.md), [HCC engineering standards](https://github.com/human-centered-computing/.github/blob/main/ENGINEERING-STANDARDS.md).

## 1. Human need and goal
The independent build, release preparation and operational continuity workspace of NextLife, serving all HCC projects. Plan reproducible builds, delivery, environments, observability, backup/restore and local continuity without autonomous production access. The aim is improved human benefit, traceability and independent review of specialist work without turning a documentation workspace into a runtime dependency.

## 2. Current state and gap
Root standards, bilingual README and project record template exist. No task execution engine, automated integration, deployed agent, verified pilot or production permission. Per-project authorized work is not yet initiated.

## 3. Alternatives and reuse
Evaluate reuse of existing product records, GitHub Issues/PRs and plain Markdown templates first; compare dedicated tools or native integration only after documenting real need, maintenance, cost, exact version/license, privacy, interoperability and human benefit. No third-party component selected or approved. Reuse HCC governance, project IDs and NextRoadmap analysis rather than duplicating records.

## 4. Ownership and boundaries
NextRoadmap owns planning; NextDevOps owns operational work records; actual CI/CD and environment configuration stay in the relevant authorized repository/environment. No deployment, credentials or production access by default. Role: DevOps; authorized human/AI/hybrid actor; human approver human-only. Each project uses a stable directory in the dedicated workspace. Keep source and operational configuration in appropriate product repositories; respect restricted data and independent evidence review.

## 5. Proposed work and sequence
- Versioned build/runbooks, environment prerequisites, dependency pinning and artifact provenance.
- Release readiness, deployment and rollback plans, least-privilege access boundaries and authorization gates.
- Backup, restore, local/offline continuity and disaster recovery plans with actual test evidence and known limits.
- Coordinate with NextMonitor and NextLog, independent NextSecurity checks and NextAudit evidence review; record human release authorization.
Begin with a human-authorized pilot for an existing project, baseline and explicit non-goals; independent review before claims of readiness. No development or deployment authorization is implied.

## 6. Acceptance and human benefit
Verify exact revision, scope, evidence traceability, accessible bilingual navigation, correct project directory, measurable acceptance criteria and independent reviewer decision. Evaluate reduced rework, errors and risk alongside actual affected people's needs; record adverse effects and uncertainty. NextResult and NextAudit independently evaluate outcomes/evidence when integrated.

## 7. Review
Documentation was AI-assisted. The human maintainer authorized establishing the specialist workspace; task-specific implementation and operational permissions require separate review and authorization.

## 2026-12-02 — release preparation after independent audit

The founder confirmed the DevOps stage after the Auditor. Consume the independently reviewed exact product revision; prepare reproducible build/package/container artifacts, integration and deployment configuration, compatible environment requirements, monitoring, backup/restore, rollback and evidence of release readiness. Keep institution-specific runtime settings in NextConfig, product build/source in its repository and operational evidence/plan in the application's stable NextDevOps workspace. Artifact/configuration changes require relevant retesting and re-review. NextDevOps presents the exact release candidate and risks to the authorized human approval gate; no production change or release before explicit authorization. This records the intended stage, not an executed deployment.

## 2026-12-02 — Docker-first release standard

[NLF-A04](../NextLife-Framework/DOCKER-FIRST-INFRASTRUCTURE.md) specifies Linux containers, amd64 first and validated arm64/Windows compatibility, CPU-default plus reviewed GPU profiles, pinned versions/digests, health/readiness, resource limits, private networks, persistent volumes, environment overlays in NextConfig and tested backup/restore/rollback. Native inference is an optional host-specific endpoint, not a prerequisite. Server inventory and exact compatibility remain unverified. NextDevOps verifies portability of exact approved artifacts and records failure/limitations before the human gate; no installation or production change.

## DevOps: release preparation versus execution

Take the exact audited source revision and its approved evidence. Build or retrieve the reproducible Docker artifact through the authorized pipeline, verify that its digest is bound to the reviewed source, and pin the institution's NextConfig revision separately. Rehearse startup, health and critical user workflows in an isolated environment, including rollback and backup/restore where applicable. Document target institution/environment, migration, release window, post-release verification and operational owner. Do not copy credentials or real user data into the release package. NextCode supplies the exact version; NextMonitor observes health and NextLog retains accountable execution records.

Submit the candidate digest, configuration revision and target environment with evidence to the **Human Approver in NextApproval**. Changing the candidate or material configuration invalidates the previous approval. Before explicit valid approval, DevOps may prepare and rehearse but may not deploy to production, activate a module or treat a GitHub merge as permission. After approval, the Orchestrator can dispatch only the approved action and target. Verify health and acceptance after execution; if the approved rollback conditions are met, follow the reviewed rollback plan, preserve evidence and notify the responsible operator. Health and exposure remain distinct: the scoped Module Operator controls activation where required.

Optional DevOps-AI from NextAI may draft a checklist, compare configuration or summarize evidence. The human role owns the preparation and executes only authorized operations; AI cannot approve or release.
