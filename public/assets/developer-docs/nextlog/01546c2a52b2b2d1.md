# NextLog — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NLOG-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextLog) · [Personal Core](https://github.com/muratdelen/NextLog-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextLog) · [Existing roadmap](README.md) · [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) · [grafana/loki](https://github.com/grafana/loki)

## What and why
Operational and security event collection. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Existing private native Spring Boot/PostgreSQL Core pinned in framework; dev security defaults need review. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Reuse reviewed NextLog-Core; OpenTelemetry and Loki for operational telemetry, not authoritative decision records.
- **HCC-specific work:** Redaction, restricted append-only audit/event interfaces, incident workflow; distinguish operational logs from NextAudit verification.
- **Dependencies:** NextID, NextRole, NextMonitor, NextAudit. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Reject unauthenticated API use; test sensitive-data masking, replay and retention; measure diagnosis time. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

---

## 2026-11-29 supplement — consolidate existing NextLog work

**Status:** Proposed analysis only; retains NLOG-A01 and NLOG-01. AI-assisted source and prior-decision review for Murat Delen; founder review of this supplement is pending. Independent technical/rights review and implementation authorization remain separate.

### Prior decisions and observed evidence

- June 12, 2026: prior conversation defined NextLog as an independent private Core, Java 25/Spring Boot/Maven/PostgreSQL/Flyway, with a NextLife consumer. The user approved pulling a GHCR-distributed Core image rather than building locally. Earlier assistant reports described incident create/detail/resolve, read and action history, pagination/filtering, and a lazy-loading correction (reported commit `5f7f9b73fab6946995946e0c48395c3790e5e4`); that historical commit could not be retrieved in this review. NextID event-listener integration was then planned/in progress, not a verified deployment.
- September 11, 2026 project notes and the existing NextLife ecosystem document describe centralized login, action, error, security and system events; live dispatch to developers; read, inspect, fix, close and timestamp history. NextLog records events; NextMonitor monitors health, performance, resource use and dependencies; NextMessage carries developer notifications. November 26–27 decisions place all analysis in NextRoadmap and separate NextLog evidence from NextAudit independent verification and NextSecurity risk/control management.
- [Core catalog](https://github.com/human-centered-computing/nextlife-framework/blob/main/Core/README.md) pins personal private NextLog-Core to [f8b19a813c419a636af01ccd95b5c187473301f2](https://github.com/muratdelen/NextLog-Core/commit/f8b19a813c419a636af01ccd95b5c187473301f2). Its [README at the pin](https://github.com/muratdelen/NextLog-Core/blob/f8b19a813c419a636af01ccd95b5c187473301f2/README.md) was retrieved (blob `1c56a41a4dd96964b7d79a01393e9a3cab6bb061`, same as observed default-branch README). It documents Java 25, Spring Boot, JPA, PostgreSQL, Flyway, JWT resource server, OpenAPI, server-sent events (SSE) and Angular consumer. The observed [backend POM](https://github.com/muratdelen/NextLog-Core/blob/HEAD/backend/pom.xml) (blob `c9671f5cbd6a945336862d262815fab8f0a8fbc2`) declares Spring Boot 3.5.0 and 0.1.0-SNAPSHOT; exact compatible patched runtime and SBOM require review.
- [Personal app](https://github.com/muratdelen/NextLife/tree/main/apps/NextLog) README blob `fc3982aab8923e72b45b7c3a238d121c206b399f` describes central collection, indexing and querying. Observed [personal NextLife compose](https://github.com/muratdelen/NextLife/blob/HEAD/docker-compose.yml) blob `434afdbdd984d86674df27af168ca42b770f0be0` references local build context/image and NextID, NextRole and NextDocs audit endpoint integration. This differs from the earlier GHCR decision: restore a reproducible pinned image workflow after investigating the intended release path; do not imply that GHCR availability or a production listener is verified.
- [Framework NextLog](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextLog) README blob `5b7b329a61bf43035d0b472dcfd89895c4f4335e` is an application specification, not migrated implementation. Core README, compose and application configuration are repository evidence, not proof of runtime behavior. The development security configuration is permissive and must not be used in a production or external pilot; no credential values are reproduced here.

### Purpose, modules and existing functionality to preserve

Collect operation, identity, security, application and system events from all authorized modules; enable fast, accountable incident diagnosis and user-service restoration. Preserve and assess existing APIs, tables and UI rather than rewrite or duplicate the service:

| Existing documented area | Function to retain and test |
|---|---|
| audit_events | Login/logout, failed login, MFA, account, group/role, administration and security actions; normalized NextID events, action/status/source, actor and time. Operational audit trail only, not NextAudit's independent judgment. |
| application_logs | Structured application/service messages and levels TRACE/DEBUG/INFO/WARN/ERROR/CRITICAL. |
| developer_incidents | Exception/incident intake, live SSE stream, detail, acknowledgement and lifecycle: OPEN, READ, IN_PROGRESS, FIXED, RESOLVED, IGNORED, REOPENED. |
| incident_actions | Action history, who handled the incident and when, read/assignment/diagnosis/fix/resolution/reopening and reasons. Documented actions/read endpoints exist; assignment receipt and all transitions require verification. |
| Query and dashboard | Pagination, module, actor, IP (restricted), severity/status, time, request/correlation filters; summary, module breakdown, recent events, daily counts and error trend; security views of failed/recent login, admin actions, suspicious IP and MFA events. No individual productivity scoring. |
| API and live integration | Existing audit-event, application-log, developer-incident/list/detail/actions/read/start/resolve/reopen/ignore, dashboard/security endpoints, SSE via authorized NextLife UI; NextID event normalization and NextRole/NextDocs producers; inspect actual contracts and preserve compatible versions. |

**Target boundary:** NextID identifies human, group membership and workload; NextRole decides collection/read/export/incident-management permissions per institution and module on the server; NextConfig holds non-secret settings and secret references. NextLog stores and correlates events, not primary business documents or credentials. NextMonitor detects service problems and can generate a correlated incident; NextNotify/NextMessage notify the responsible people; NextTask assigns remediation when human work is needed, and NextProject addresses recurring structural deficiencies. NextSecurity handles threats and controls; NextAudit independently assesses evidence, access and integrity, without treating logged assertions as verified facts. NextDeveloper handles software delivery; NextContribution uses separate attributable evidence rather than measuring people by log volume. NextResult independently checks real user/service benefit. Support central multi-institution isolation and institution-owned instances using the same product; individual institutions control collection purpose, access, retention and approved sharing. No cross-institution search by default.

### Event contract, security, privacy and operational design

- Versioned structured event: stable event/idempotency ID, trusted institution and producer/module/environment, event class/severity/action/status, event time and receive time (UTC), request/trace/correlation IDs, resource reference and actor reference only where necessary, schema version and safe metadata. Validate source identity, size, schema, scope and time skew; reject spoofed tenant/actor references. Separate business transactions from telemetry; define retry/back-pressure, bounded buffer, duplicate detection, dead-letter handling, sequence gaps and visible loss/replay status. Avoid logging raw request/response bodies or unrestricted stack traces.
- Ingestion: distinct authenticated scoped workload identity per producer, rotation of secrets or service tokens, TLS, rate limits, event-type permissions, no broad shared write key as long-term design. Read/dashboard/SSE/export/admin require individually authenticated authorized identities, server-side tenant and query checks; recheck live stream authorization on permission changes. No anonymous access, no development credentials, no public DB port in production; restrict introspection/admin endpoints and test revocation. Store credentials in approved secret management, not NextConfig/Git.
- Data minimization and redaction at producer and ingest before persistence (and before any forward/export). Existing README describes masking credentials/tokens/cookies, identifiers and email; verify realistic structured/nested/encoded examples, false negatives, false positives and free text. Restrict sensitive login/IP/identity evidence to justified security cases, mask ordinary diagnostic views; do not collect communications content, keystrokes or continuous employee surveillance. Do not infer employee productivity, blame or wrongdoing from telemetry. Define retention per classification and purpose, bounded exports, approved legal hold/correction handling without inventing a blanket retention duration. Record access/export and administrative actions; prevent recursive audit storms.
- Separate event writing, sensitive reading, incident management, retention and independent verification roles. Preserve source, timestamps, correction/supersession and relevant evidence without rewriting original records; use append-only access controls plus integrity verification and protected backups for security-relevant records, not an unqualified claim of immutability. Encrypted storage/transport, tested restore, controlled export and portability, disposal including backup policy; no deletion by ordinary incident management.
- Incident workflow: detect/receive → deduplicate/classify → notify/acknowledge → assign responsible team/NextTask → diagnose → fix → validate recovery with affected service/users → resolve → reopen if recurring. Record times, state transitions, reasons, safe links to fix/change IDs, evidence, reoccurrence; ignore only with documented reason and authorized role. Escalation thresholds/SLA and after-hours handling require human approval. Keep technical fixes distinct from demonstrated recovery and human benefit.
- Retain native structured audit/incident workflows where justified. Evaluate OpenTelemetry Collector for interoperable intake and Loki for high-volume operational logs; compare against PostgreSQL-only/no-build reuse with synthetic volume, query latency/cost, export, recovery, privacy and maintenance tests. Keep authoritative security event/incident record boundaries; no final provider, version, license or migration selected. Canonical English with Turkish, German and Arabic product localization; accessible filters, status/severity not color-only, understandable notifications and RTL support.

### Prioritized roadmap and measurable human benefit

1. P0: inventory actual pinned source, release/CI and prior listener decisions; resolve historical GHCR-versus-local-build discrepancy, verify dependency support/license/SBOM and accountable owner, classify fields, document role/tenant matrix and threat model.
2. P0: before any real-data pilot, prove default-deny and producer identity, redaction, tenant isolation across queries, dashboard, SSE and exports, rate-limit/replay handling; no raw secrets or unauthorized data crossing boundaries; review retention, integrity, backup and recovery with NextSecurity/NextAudit.
3. P0: validate existing incident lifecycle, NextID event normalization and NextRole/NextDocs interfaces; prove stable correlation, duplicate detection and explicit loss reporting, authenticated live stream and fix/reopen history. Preserve prior contracts or approve migration; test resilience and bounded queues.
4. P1: integrate NextMonitor/notification and NextTask pathways, compare storage candidates, record image digest and reproducible build/release, independent recovery and localized accessibility tests. Start with synthetic fixtures; no implementation starts until separately authorized.

For service users, support staff, engineers and security staff, record a baseline and compare time to detect, time to acknowledge, time to diagnose and time to restore, recurrence rate, user downtime, repeated work and false-alert burden. Also measure dropped/duplicate events, redaction failures, unauthorized access, excessive collection, resource/storage cost and recovery result. Exact thresholds and observation windows require responsible human approval; record trade-offs, uncertainty, harms and limitations. NextResult evaluates time saved and restored service using evidence and affected-user input, not number of logs/closed tickets. Independent review must reject unresolved privacy/security or evidence-integrity failures. Current state is repository and historical decision review only; no build, deployment, image pull, source migration, permissions change, performance test or actual human benefit verified.

## 2026-12-04 — activity history: who did what, where and in which capacity

**Founder emphasis:** NextLog is where an authorized person can trace who did what across NextLife. Make **activity history** distinct from diagnostic error/telemetry views. The source module remains authoritative for business state, NextNotify sends notices, and NextAudit independently reviews whether evidence and procedures were sound. A NextLog event neither approves an action nor proves the source assertion is correct.

| Event category | Examples and review purpose |
| --- | --- |
| **Business and administrative actions** | NextApproval request opened, approved, rejected or returned; delegation assigned, started, revoked or expired; core state changes from authorized modules. Distinguish actual actor, business role and represented principal/capacity if delegated. |
| **Access and security actions** | NextID sign-in or failure; NextRole role/grant change; NextData protected read, denied access, export or policy change; Next Ethics decisions and blocked delegated attempts. Restricted details require a separate view permission. |
| **Operational diagnostics** | Integration failures, exceptions, job interruption/retry and system warnings. Correlate an error to an action where useful without showing protected evidence; NextMonitor owns health monitoring and alert thresholds. |

For a scoped event, capture institution, safe source/record or policy reference, action, timestamp, outcome, actor type and reference (person or workload), represented role/principal if applicable, and a correlation ID. For example, distinguish the person who assigned the delegation, the acting delegate, and the principal on whose behalf the permitted decision was recorded. Store allowed/denied and reason codes without raw payloads, credentials, private responses, or unnecessary identities. Group visibility by institution/dataset/module and investigator role, with separately authorized export. Do not turn activity history into general staff surveillance.

Proposed views: search/filter by module, time, event/action, permitted actor and outcome; show a scoped timeline linked back to the source with independent authorization. Record reliable event delivery and deduplication, flag reconciliation gaps, retain verifiable history instead of silently altering old entries and preserve correction references. Reuse current audit/application log capabilities where validated; this structured cross-module timeline is a proposed extension, not a claim that every module emits these events today.

**Proposed acceptance:** follow a synthetic NextVoice delegation from appointment to expiry; confirm a subsequent unauthorized attempt is denied and recorded; show NextApproval's decision record separately from NextLog's trace; prove log readers cannot see protected content or another institution's history; report missing/replayed events without duplicate entries. Analysis only; no live log export, access grant or implementation.

### NextLog as an evidence source

Provide an authorized evidence reference for a specific event and correlation chain: provenance and schema, event/receive times, authenticated producer, outcome, safe actor/role reference, applicable policy or object revision where available, and integrity/coverage indicators. Distinguish recorded, missing, delayed, duplicated or corrected evidence; a gap is not proof that an action never happened. Preserve the original event and link any correction. NextAudit receives only purpose-scoped references or a protected evidence extract where approved; no raw data, personal content or secret ballot is copied merely because it is requested for an audit. NextLog records what was reported; it does not decide compliance or certify its own integrity.
