# NextSecurity — independent test and security project analysis
- Plan ID: NSE-A01
- Status: private founding documentation workspace created; implementation remains proposed, 2026-11-27.
- Accountable owner: HCC human maintainer; [independent repository](https://github.com/human-centered-computing/nextsecurity); independent reviewer to be recorded for specific authorized work.
- Context: [NextDeveloper roles](https://github.com/human-centered-computing/nextdeveloper/blob/main/agents/README.md) and [HCC security policy](https://github.com/human-centered-computing/.github/blob/main/SECURITY.md).

## Purpose
Independent HCC workspace for testing, quality verification and security of every authorized project; both the Test Specialist and Security Specialist in NextDeveloper use this workspace, not separate NextTest. Retain an independent review/decision boundary with NextAudit and human approver; log/monitoring remain NextLog/NextMonitor.

## Proposed operating structure
Root README describes NextSecurity, general test/security standards, safe scope, authorization, evidence and human-benefit criteria. A project-specific folder contains its own test plan, threat model, controlled evidence index, findings/remediation and exact revision verification; use same folder on future reviews. No raw secrets, private exploit details, personal data or protected evidence in public or ordinary Git history. Use approved restricted evidence channel; test only authorized assets and synthetic/staging data. Product fixes stay in product repositories. NextSecurity records findings; NextAudit independently reviews evidence and conflicts; an accountable human authorizes decisions.

## Reuse candidates and future scope
- Functional/integration/regression/performance and accessibility test frameworks chosen per product/language; Maven/JUnit and Playwright candidates when appropriate.
- Supply-chain/static review: [Trivy](https://github.com/aquasecurity/trivy), [Syft](https://github.com/anchore/syft), [Grype](https://github.com/anchore/grype), [Gitleaks](https://github.com/gitleaks/gitleaks), [OWASP Dependency-Check](https://github.com/dependency-check/DependencyCheck).
- Authorized web application testing: [OWASP ZAP](https://github.com/zaproxy/zaproxy), limited to explicitly authorized isolated environments. Candidates only: verify exact versions/licensing, maintenance, scope, false positives and privacy.
- Native orchestration/evidence contracts, test selection, remediation, status and access segregation; no competing log/identity/audit authority.

## Acceptance and impact
Test positive and negative cases, actual security boundaries, failures, reproduction, remediation and exact-revision retest; record latency/resource/false positives and user accessibility. Measure reduced escaped defects, risk exposure and remediation time, user safety and reliability; unresolved severe risks block release, not offset by aggregate scores. No unauthorized scanning or deployment. Human approval and independent review required before implementation.

## 2026-12-02 — independent test specialist and operational feedback inputs

The founder confirmed the post-development independent testing stage and requested that the Test Specialist use both NextLog error/event records and feedback from NextSupport in addition to the approved analysis, architecture/design, acceptance criteria and exact code revision. [NextLog](https://github.com/human-centered-computing/nextlog) owns operational/error/incident records; [NextSupport](https://github.com/human-centered-computing/nextsupport) owns user support tickets. They have independent product repositories documenting local pilots; the automated data handoff to the test specialist is a proposed integration, not verified here.

For authorized scope, correlate relevant error, exception, incident, operational and support reports with the affected application/version, time and reproducible scenario. Convert validated defects and user-reported difficulties into prioritized independent regression, functional, performance, accessibility and negative test cases as applicable. De-duplicate related signals without losing source references; distinguish an unconfirmed report from a reproduced defect, severity from popularity, and absence of logs from proof of no defects. For a new product with no operational history, test the requirements and synthetic scenarios; do not invent real feedback. Retrieve only purpose-limited, redacted records; no personal data, secrets, raw protected logs/tickets or unauthorized institution data in Git or unapproved AI providers.

Store repeatable test methods, results, source/evidence references and exact tested revision in the application's existing NextSecurity workspace, with executable tests in the application repository. The Orchestrator returns failures to the Developer or responsible specialist with reproducible evidence; retest fixes and preserve that history. Independent acceptance remains separate from the developer's own tests. Proposed acceptance: synthetic error and support tickets yield traceable regression tests; duplicates, out-of-scope access, unsupported defect claims and stale revision results are rejected. No testing, live data retrieval or implementation is authorized by this analysis clarification.

## 2026-12-02 — Security Specialist stage

The founder confirmed the independent Security Specialist after the test stage. Evaluate the exact proposed release revision and relevant authorized test/operational evidence for vulnerabilities, authentication/authorization, data protection, threat model, dependencies and supply-chain risks. Record findings, severity, evidence, remediation/referral and exact-revision retest in the existing application folder in NextSecurity; code fixes stay in the product repository. Orchestrator returns failures to the responsible specialist. Unresolved blocking risks prevent progression; never equate a passing automated scan with full security. Nonblocking residual risks require explicit human review and recorded rationale. No unauthorized tests, live sensitive-data access, automatic release or implemented integration is implied.

## Independent test plan and result contract

1. **Plan from the reviewed scope.** Tie each acceptance check to the exact NextCode revision, analysis and design version. Prioritize changed user flows, expected failures, regression and role/institution boundaries. Where relevant use authorized NextSupport feedback and redacted NextLog evidence to select regressions; reproduce with synthetic data in isolated Docker or CI, not on live systems.
2. **Run and record.** Exercise the agreed functional, integration and representative end-to-end paths. Check relevant accessibility, localization/RTL or compatibility behavior, not just a successful build. Capture environment, image/revision, tested criteria, expected and observed results, and concise evidence. Distinguish `passed`, `failed`, `blocked` and `not run`; a missing check is not evidence of success.
3. **Return or hand off.** Record results in NextSecurity and link them to the work item and NextRoadmap. The Orchestrator returns defects with reproducible steps to the Developer; retest the corrected exact revision and applicable regressions. If the required checks pass, hand the tested revision and limitations to the Security Specialist. A pass does not merge, deploy or grant approval.

An optional Test-AI can propose cases and summarize permitted evidence, but the human Test Specialist decides and records the independent test conclusion. This is a role and process design, not evidence that these tests have run.

## Security Specialist: review the tested release candidate

Start with the exact tested NextCode commit and build artifact, the independent Test Specialist's result, the approved architecture, and the applicable NextRole and Next Ethics policy. Keep this check independent of implementation.

- **Review:** Verify the intended identity and access model, institutional isolation, handling of personal data and secrets, approved dependency versions and provenance, and baseline container/configuration settings. Evaluate code and configuration using authorized defensive checks and synthetic data in an isolated environment; never treat a passing automated scan as sufficient evidence.
- **Record:** In NextSecurity, record the exact source/artifact, reviewed controls, evidence references, scope and limitations. Classify findings as blocking, nonblocking or unverified according to approved policy. Keep sensitive details accessible only to the authorized remediation and review audiences; link the status to NextRoadmap without exposing those details.
- **Correct and hand off:** The Orchestrator returns blocking findings to the responsible role; a fix creates a new candidate revision and relevant verification is rerun. Nonblocking residual risk requires an explicit human decision where policy permits. Send the verified evidence and any approved limitations to NextAudit. Passing this review does not merge or authorize deployment.

An optional **Security-AI** agent in NextAI may organize evidence, identify review gaps and draft findings within its access scope. The human Security Specialist validates the findings and owns the assessment. The AI cannot accept risks or approve a release.
