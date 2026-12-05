# NextDeveloper — implementation roadmap

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md)

**Status:** Planning only. All implementation below is deferred until separately authorized. English is canonical.

Implementation repository: [NextDeveloper](https://github.com/human-centered-computing/nextdeveloper). Approved design: [architecture](https://github.com/human-centered-computing/nextdeveloper/blob/main/docs/ARCHITECTURE.md), [task and role contract](https://github.com/human-centered-computing/nextdeveloper/blob/main/core/TASK-ROLE-CONTRACT.md), [security status](https://github.com/human-centered-computing/nextdeveloper/blob/main/security/CONTROL-STATUS.md).

## 2026-12-02 — project-driven factory

[ND-P02 analysis and delivery backlog](PROJECT-DRIVEN-FACTORY.md) defines NextProject intake, twelve ordered roles (Orchestrator first, Analyst first specialist), project-ID Markdown analysis, actual target-repository delivery, local Docker/NextLife acceptance and NextLog/NextSupport maintenance. Current source evidence and unimplemented adapters are explicit. [Per-project analysis template](PROJECT-ANALYSIS.template.md).


## Founder priority decision — 2026-12-01

**NextDeveloper first.** The human states the need in natural language; the factory analyzes, plans, assigns, executes, tests, independently reviews and corrects within scope. Implement ND-01 first, then the minimum end-to-end workflow with ND-02/03/04/05. NextHuman, NextContribution and NextResult follow after the working factory gate; their independent contracts are planned now, not runtime prerequisites. See [ND-P01 factory-first plan](FACTORY-FIRST-PLAN.md). Prior milestones and separate implementation authorization remain intact.

## ND-00 — Verified baseline and gaps

**Why:** Keep actual progress distinct from proposed functionality.

- Verified documentation: HCC governance [PR #1](https://github.com/human-centered-computing/.github/pull/1) and NextLife architecture [PR #2](https://github.com/human-centered-computing/nextlife-framework/pull/2) were human-approved and merged.
- NextDeveloper's foundation, portable advisory guard, Local Git templates, and human–AI task and contribution design were merged as [#1](https://github.com/human-centered-computing/nextdeveloper/pull/1), [#2](https://github.com/human-centered-computing/nextdeveloper/pull/2), [#3](https://github.com/human-centered-computing/nextdeveloper/pull/3), and [#4](https://github.com/human-centered-computing/nextdeveloper/pull/4). The advisory guard completed successfully on the last reviewed main revision ([run](https://github.com/human-centered-computing/nextdeveloper/actions/runs/45766025811)).
- No operational Java factory, authenticated task service, agent integration, validated offline recovery or blockchain network yet.
- The private free-plan GitHub repository lacked enforced branch rules when inspected. Advisory checks cannot substitute for a trusted approval gate. No paid plan or public visibility change is authorized.

**Next:** Update the implementation repository's milestone references after this planning foundation is separately approved; do not copy the full roadmap into each repository.

## ND-01 — Java task and role pilot (first implementation)

**Detailed plan:** [ND-01 — Java task and role pilot](ND-01-java-task-role-pilot.md). Status: Phase A1 + A2 + A3-mock local Docker pilot implemented in [NextDeveloper PR #10](https://github.com/human-centered-computing/nextdeveloper/pull/10) (`59e33a749d83bf9451cccfb2c21742eb014eb679`); awaiting independent human review and merge decision (synthetic data and mock AI providers only; no live credentials or production deployment).

**What:** Build a small dependency-light Java domain prototype. Begin with stable synthetic task, project, actor, role, assignment, source revision, evidence and decision identifiers. Distinguish human, AI and hybrid actors/participants from roles. Use explicit states (proposed, scoped, assigned, in progress, submitted, independent review, human approved, delivered; changes requested, blocked, cancelled). A changed revision invalidates previous approval. Scope, expiry and project constrain grants.

**Why:** Prove the core workflow before adding Spring Boot, durable workflow orchestration, persistence or real AI providers. In-memory domain tests are not authentication or production authorization.

**Prerequisites:** Human approval of scope; record Java/toolchain and test commands; synthetic data only. No actual publication or live credentials. Keep Java and provider versions explicit.

**Acceptance:**
- Human-only, AI-only and hybrid assignments retain distinct attribution and use the same contract.
- Deny out-of-scope, expired or cross-project permissions; no self-review, self-approval or automatic release by AI.
- Reject failed/absent independent checks, missing required human review, and stale revision approval. Support controlled correction and blocking.
- Record exact revisions, actors, decisions and evidence; run reproducible positive and negative tests. Human review of results.
- Package code in NextDeveloper's own repository via a reviewed PR; no change to product repos.

## ND-02 — Persistent Java/Spring Boot workflow

**What / why:** After ND-01, implement versioned API and persistent task/events, authenticated principals, server-side authorization, transactional outbox, replay-safe processing, approval and escalation. Compare durable workflow options (Temporal is a candidate) in an architecture decision record before adoption.

**Acceptance:** Recover state after restart, reject replay/cross-project access, verify fresh revision approvals, preserve audit history and enforce human-only decisions. Test API/DB failure and recovery. No microservice extraction without evidence of need.

## ND-03 — Trusted security and independent review

**What / why:** Deny production credentials to agents, restrict scoped short-lived access, use isolated workers and independent trusted policy/check identity. Author cannot alter gates, grant access or publish. If required qualified independent human is unavailable, hold release. Keep the existing portable guard advisory until enforced controls are validated.

**Acceptance:** Demonstrate with negative tests that direct unauthorized write, self-approval, force-update, stale approval, missing/failed checks and privilege escalation cannot bypass the approved delivery path. Separate policy and candidate checkout; evaluate comprehensive secret/history, dependency, SBOM, licensing and vulnerability scanners. No paid plan or exposure for pilot.

## ND-04 — Provider-neutral AI execution

**What / why:** Common task/result, capability, privacy, time/cost budget and tool permission contracts; configurable adapters for Codex, other commercial and local models. Work with a mock first, then approved providers only. Reuse [NextAI plan](../NextAI/README.md); no provider dependency in core.

**Acceptance:** Two different adapters execute a synthetic task with identical domain contract; unsupported capability fails closed. Bounded retry, no restricted data or credential leakage; human can pause/reject. AI review is evidence, not final permission.

## ND-05 — Native software development

**What / why:** One small original Java service pilot from requirements to independently reviewed PR, with product-specific design and acceptance criteria. Products own independent repositories and release cycles.

**Acceptance:** Reproducible build, unit/integration/contract tests, accessibility, security, license and meaningful user workflow checks. Evidence tied to exact revision, human approval before publication, no runtime dependency on factory.

## ND-06 — Open-source adaptation

**What / why:** Evaluate candidate upstream provenance, license, maintenance and security. Preserve upstream; prefer versioned adapters, extensions, separate presentation and documented unavoidable patches.

**Acceptance:** Pin tested release, simulate an upstream upgrade in a disposable environment, run contracts/regressions/migrations and demonstrate custom behavior unaffected or explicitly resolve incompatible changes. Keep attribution and rollback plan. No blind auto-upgrade.

## ND-07 — Product-specific UX/UI and quality

**What / why:** Separate research and design from code. Define real users, accessibility, human-benefit goals, alternate concepts and approved visual identity. Do not imitate proprietary interfaces or impose one look on every product.

**Acceptance:** Human selects design based on use cases; test keyboard, screen-reader/accessibility, responsive layout, function, usability and product-specific criteria; record limitations. Explain AI contribution transparently, not conceal it.

## ND-08 — NextContribution, NextAudit and NextResult

**What / why:** Record human ideas, design, research, coding, testing, review, mentoring and other evidence separately from AI assistance and uploader identity. Send to [NextContribution](../NextContribution/README.md) for attribution verification, to [NextAudit](../NextAudit/README.md) for review evidence, and to [NextResult](../NextResult/README.md) for real human benefit. No parallel ledger; blockchain belongs to NextContribution.

**Acceptance:** Evidence deduplication, independent review, corrections/appeals, off-chain privacy, signed receipts and separate outcome measurement. Synthetic off-chain prototype before blockchain. A receipt cannot establish authorship, human benefit or release permission.

## ND-09 — Docker Local Git continuity (deferred)

**What / why:** Use [existing Local Git templates](https://github.com/human-centered-computing/nextdeveloper/tree/main/integrations/local/git): workstation Forgejo/SQLite; server Forgejo/PostgreSQL. Personal computers and servers independently operated; no shared unrestricted credentials. GitHub first; local work with reviewed contributions to correct HCC product repo.

**Acceptance:** Separate authorized Docker pilot; pinned images, isolated local-only initial setup, protected branches, independent author/reviewer permissions, verified backup/restore of Git/LFS plus authorized project metadata, offline build/test with cached dependencies, observed RPO/RTO and controlled conflict reconciliation when GitHub resumes. No actual deployment performed.

## ND-10 — Integrations, release and evolution

**What / why:** Integrate GitHub Projects/Issues/PRs/Actions first; use stable domain IDs independent of host. Extend NextProject, NextCode and NextAI via adapters as available; no forced migration. Preserve individual project versions and repository ownership.

**Acceptance:** Prove portable identity, tasks, evidence and code history, no duplicate attribution or uncontrolled overwrite. For public release, review privacy, licensing, secret and history scans, reproducible tests, security and documented limitations; authorized human decision and safe rollback. Document actual impact after release.

## Implementation order

ND-01 first after separate authorization; establish ND-03 prerequisites before live agents or repository publication. ND-02 and ND-04 build on validated domain contracts. ND-05/06 pilots and ND-07 quality checks precede wider use. ND-08 starts with evidence; blockchain remains deferred. ND-09 installation is a later independent approval. ND-10 advances only when integration readiness is proven. Keep plans English and update status only with evidence.
