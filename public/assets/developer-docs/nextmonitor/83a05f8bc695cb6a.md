# NextMonitor — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NMON-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P1 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextMonitor) · [Personal Core](https://github.com/muratdelen/NextMonitor-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextMonitor) · [Existing roadmap](README.md) · [prometheus/prometheus](https://github.com/prometheus/prometheus) · [grafana/alloy](https://github.com/grafana/alloy) · [grafana/grafana](https://github.com/grafana/grafana) · [grafana/loki](https://github.com/grafana/loki) · [open-telemetry/opentelemetry-collector](https://github.com/open-telemetry/opentelemetry-collector) · [louislam/uptime-kuma](https://github.com/louislam/uptime-kuma)

## What and why
Service health, observability and incident visibility. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core configures Prometheus, Grafana, Loki, Promtail, OpenTelemetry Collector and Uptime Kuma. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Keep reviewed components; replace EOL Promtail with Alloy or OpenTelemetry Collector. https://grafana.com/docs/alloy/latest/set-up/migrate/from-promtail/
- **HCC-specific work:** Service-specific SLOs, alerts, redaction, change monitoring and recovery reports.
- **Dependencies:** NextLog, NextIntegration. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
Simulated outage detected, logs/metrics traceable without sensitive data; measure detection/recovery time and alert burden. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

---

## 2026-11-29 supplement — consolidate monitoring and service reliability

**Status:** Proposed, documentation only; NMON-A01 and NMON-01 retained. AI-assisted consolidation for Murat Delen; founder approval pending. Implementation requires separate authorization and independent technical, security and rights review.

### Existing decisions and repository evidence

- June 9, 2026: monitoring was initially considered inside NextLife-Core's infrastructure, then a separate reusable open-source configuration package was accepted. Earlier reports describe a Core compose stack, Prometheus scrape configuration, Grafana datasources/dashboard, Loki/Promtail, OpenTelemetry, Uptime Kuma, shared NextLife Docker network and license notes. Alertmanager was proposed for alarms, not an established production deployment.
- September 11 ecosystem design explicitly separates NextLog event/error history and incident lifecycle from NextMonitor current health, response time, performance, resources, dependencies and automatic alerts. NextSupport/NextDeveloper may receive remediation work and NextView displays user-facing impact. October 27 module inventory added a NextMonitor workspace without source migration. Preserve those decisions and subsequent NextRoadmap standards.
- [NextMonitor-Core README](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/README.md) retrieved as blob `029167fae130a6b1fbe2b7d81b90710fdba3368d`: reusable configuration bundle, not a new monitoring engine; documents Actuator scraping and production TLS, secret, backup and notification gaps. [Compose](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/docker-compose.monitor.yml) blob `b9e7a79eeaf62f8ede7871a939c9880080520d58` declares the following observed tags, not approved current versions/digests:
  
  | Component | Observed version | Role |
  |---|---|---|
  | Prometheus | v2.55.1 | Metrics and rule evaluation |
  | Grafana OSS | 11.3.0 | Dashboards |
  | Loki | 3.2.1 | Operational log storage and queries |
  | Promtail | 3.2.1 | Existing log shipper, migration candidate |
  | OpenTelemetry Collector Contrib | 0.114.0 | OTLP intake and pipeline |
  | Uptime Kuma | 1.23.16 | External/internal service reachability |

- [Prometheus config](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/prometheus/prometheus.yml) blob `931ce5aa329fd432e805560fc0bc1dc25b3d192b`: 15-second scrape/evaluation, static gateway and historical Core service targets, Actuator endpoint. Inventory real service names/ports/endpoints and match current topology; documented targets do not prove successful scraping. Compose attaches to monitoring and shared external NextLife networks; name/isolation and exposure must be reviewed per installation.
- [OTel config](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/otel/otel-collector-config.yml) blob `da8a485fabcc168aa61b1ace75b2e163c046ade7`: OTLP gRPC/HTTP, batch processor, debug exporter for traces, metrics and logs. Persistent trace/metric/log export not established by that configuration. Alertmanager is absent from the observed compose; actual delivery, deduplication, escalation and recovery notifications require design/test. Existing development credential defaults and exposed observability endpoints must not be used unchanged. Do not publish or copy credentials.
- [License notices](https://github.com/muratdelen/NextMonitor-Core/blob/HEAD/LICENSE-NOTICES.md) blob `5ce2329e3980991488e9534a117cca505a790877` record third-party notices; exact selected versions, licenses, redistribution, SBOM and support must be independently reviewed. [Personal app](https://github.com/muratdelen/NextLife/tree/main/apps/NextMonitor) and [HCC framework](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextMonitor) are documentation references (README blobs `afeb1063ff5e54c960e4f11113efebd533326e01`, `d64d9dd7f46eb29b23ac1a341d0fc1b63b37b6f3`); no migrated app, release pipeline, published artifact, working production dashboards/alerts or current run established here.

### Functional boundary and target architecture

Monitor all authorized NextLife services, APIs, databases, queues, containers, storage, resource pressure, dependencies and external availability. Support central multi-institution monitoring with strict tenant isolation or institution-owned independent installation, same product/configuration contract. NextConfig maintains per-tenant non-secret settings and secret references; NextID establishes identity; NextRole enforces institution/environment/service-level read, alert-config and admin rights server-side. Use existing Core tools rather than recreate collectors or dashboards; define stable telemetry contracts and application-specific service catalog, SLOs and user-oriented dashboards. NextIntegration handles external adapter contracts; NextLog owns structured event/incident history and correlation; Loki holds selected operational diagnostics under approved retention, not a second authoritative incident/security record. NextSecurity assesses threats and controls; NextAudit verifies evidence; NextResult assesses actual human impact. NextMonitor triggers alerts, NextNotify/NextMessage deliver them, NextLog records correlated incidents, NextTask manages human remediation, NextProject handles persistent structural causes, and NextFlow may orchestrate approved steps without bypassing NextApproval.

- Define service inventory, owners, dependencies, expected availability windows, health/readiness/synthetic journey indicators, response-time percentiles, error rate, traffic, queue backlog, saturation (CPU/RAM/disk/network/database), certificate expiry, storage health, scrape freshness, recovery/backup signals. Distinguish healthy, degraded, unavailable, unknown/stale and planned maintenance; no-data is not healthy. Observe actual user journeys separately from liveness checks. Set SLI/SLO definitions, error budget and alert thresholds only with accountable owners and approved baseline.
- Telemetry can use secured Actuator/Prometheus pull and OTLP push with consistent service/tenant/environment identifiers and trace/request correlation. Avoid high-cardinality personal or session labels, raw bodies, credentials and personal data. Redact at source and collector, encrypt transport and stores, restricted queries/dashboard links/export, enforce tenant isolation in data sources rather than UI filtering; verify least privilege and revocation. Restricted admin ports, no public raw endpoints, managed secrets and per-producer identities. No user/employee surveillance or productivity scores.
- Alert workflow: detect, validate signal/freshness, group/deduplicate by institution/service/incident, route by severity and approved on-call policy, notify and record acknowledgement, escalate or create task/incident when required, resolve after actual healthy service/user-journey recovery, reopen on recurrence. Planned maintenance suppresses only approved alerts, with audit trail; test missing data, flapping, notification failure and response burden. Never autonomously restart/change production or bypass human approvals. No duplicate notifications; monitor the monitoring and alert-delivery path, use bounded queues, backoff and separate fallback channel where warranted.
- Retain reviewed Prometheus, Grafana OSS, Loki, OTel and Uptime Kuma components; resolve overlap in log and metric collection. Existing analysis identifies Promtail retirement: compare Grafana Alloy and OTel Collector migration, using [upstream migration guide](https://grafana.com/docs/alloy/latest/set-up/migrate/from-promtail/); verify maintenance, supported versions, parity, secure redaction, resource cost, rollback and loss/duplicate behavior before choice. Evaluate Alertmanager or existing institution alert platform, durable trace backend only if a bounded use case warrants it; no provider/version final selection. Backup and restore dashboards, configs and required telemetry; set retention by purpose, classification, storage/cost and recovery needs; design failure and export portability. Product UI and alerts use English default plus Turkish, German, Arabic; accessible dashboard status not color-only, readable charts and RTL.

### Sequence and acceptance

1. P0 prerequisite: inventory real Core source and service endpoints, testable data classification, supported versions/licensing/SBOM, threat model, tenant data-source isolation, ownership, image digest/reproducibility and development-vs-production security hardening; review deployment model before real-data pilot.
2. P1 (existing priority retained): synthetic outage, latency, dependency failure, high resource use, stale signals, telemetry pipeline failure and alert delivery tests. Verify dashboard/alerts distinguish unknown from healthy; authorized users only; no cross-tenant data or secrets; alerts deduplicated and correlated to NextLog/NextTask, no unintended automatic remediation.
3. Compare Promtail replacement/OTel durable pipeline and notification delivery options; test loss/gaps, recovery, retention and protected restore. Measure collector overhead and alerts; compare against simplest adequate reuse/no-build alternative. Record decision and rollback plan, independent reviewer and acceptance thresholds before implementation.
4. Pilot approved service/user journeys with transparent notices and accessibility review. Establish baseline and compare detection/acknowledgment/recovery time, actual user downtime, latency and failed user journeys, recurrence, support workload, false-positive/negative and missed alerts, alert fatigue, collector overhead/cost and availability of monitoring itself. NextResult verifies observed human benefit separately from technical uptime; record harms, uncertainty, resource cost and limitations. No claim of service restoration from alert closure alone. Unresolved security/privacy and evidence integrity failures fail acceptance.

No build, production configuration, provider selection, access change, deployment, actual tests or service-benefit measurements performed; prior decisions and inspected source records preserved. Accountable owner, independent reviewer and exact thresholds are pending.

## 2026-12-04 — monitored health versus authorized module availability

[NextLife](../NextLife-Framework/PORTAL-AND-NAVIGATION.md) now distinguishes explicitly authorized module availability from technical observations. Keep the dimensions separate: the scoped **Module Operator** changes operational availability under approved policy; **NextMonitor** observes health and dependency signals and may raise an alert. It does not publish, re-enable, stop or upgrade a module by itself.

| Operational state | Technical observation | Proposed handling |
| --- | --- | --- |
| Unpublished or disabled | Any | Not available for ordinary use; a responding service is not authorization to promote it. |
| Active by approved policy | Healthy, degraded, unavailable or unknown | Show a safe status to entitled users and notify the responsible team on actionable failures. Record stale/no data as unknown, not healthy or an automatic operator decision. |
| Planned maintenance | Any, including healthy | Keep ordinary use blocked according to policy. Show approved notice/time; monitor dependencies and essential security signals. Silence only specifically approved alert classes during the declared window. |
| Ready to reopen | Intended approved version, required dependencies and readiness checks verified | Notify the scoped operator and record evidence; authorized action ends maintenance. A returning health check or elapsed estimate alone never performs the reopening. |

Measure a basic health/readiness check and, where justified, a synthetic user journey without real personal data. For high-impact modules identify dependencies (e.g. NextVote's storage path only when uploads are enabled) so a downstream outage is not reported as healthy service. NextNotify delivers alerts, NextLog records correlated observations and operator changes, and NextTask tracks authorized remediation. Before rollout, test planned maintenance, failed dependency, stale monitoring, restoration without reopening, and scope across institutions. No monitoring/alert rule was enabled through this analysis.

## Preliminary analysis report

See the [NextMonitor preliminary analysis report](PRELIMINARY-ANALYSIS.md) for initial scope, role separation and validation priorities.

## 2026-12-04 — Configurable critical alert routing and delivery evidence

See the [design decision and proposed acceptance checks](../NextLife-Framework/ANALYSIS-GAPS.md#1-nextmonitor--nextnotify). This update does not authorize implementation or deployment.

## 2026-12-04 — NextStorage health and aggregate operation visibility

Add a storage view showing institution-scoped service health, capacity, upload/download success and latency, pending/failed operation counts, last verified backup and last restore test. Use safe correlated operational events and mark stale data unknown. Do not expose files, filenames, download links, raw object IDs or S3 credentials. NextStorage retains exact per-file status and file access. Critical systemic incidents use NextNotify immediately under the approved duty route. See the [NextStorage design](../NextStorage/ANALYSIS.md). No telemetry or integration was activated.
