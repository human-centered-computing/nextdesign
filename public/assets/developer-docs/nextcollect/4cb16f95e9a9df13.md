# NextCollect — scheduled data collection analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NCOLLECT-A01 — 2026-11-30.
- Status: Proposed, analysis only. The founder authorized the independent private NextCollect repository and described its periodic retrieval and recording purpose. No source connection, production polling, data access, development, procurement, or deployment is authorized by this record.
- Decision owner: HCC human maintainer; accountable source/data owner, implementation owner and independent reviewer to be designated.
- Evidence: [NextCollect product repository](https://github.com/human-centered-computing/nextcollect) · [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextCollect) · [NextIntegration](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextIntegration/README.md) · [NextData](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextData/README.md) · [NextForm](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextForm/README.md) · [NextStorage](https://github.com/human-centered-computing/nextlife-framework/blob/ff110f42fe1e7a9d88325210f2e0b2c01b01608f/NextStorage/README.md). Existing personal NextLife apps directory inspected on 2026-11-30; no exact NextCollect entry observed. This is not a complete historical source inventory.
- Attribution: founder-provided product direction; AI-assisted proposed analysis.

## Human need and boundaries

Reduce repetitive manual fetching and preserve reliable longitudinal records so authorized institutional staff and affected people can understand changes, evaluate outcomes and detect stale or missing data. Do not monitor people without a documented legitimate purpose and explicit source authority. Do not treat periodic collection as permission to expand access, create a duplicate authoritative store or collect every available field. NextForm is for human-submitted forms; NextCollect is scheduled machine-to-machine retrieval. NextData governs structured data and schemas; NextStorage handles file/object storage; NextIntegration owns shared connectors; NextCollect owns job definitions, scheduling/checkpoints, run history and provenance.

## Proposed architecture and alternatives

Compare manual or existing source export schedules, native scheduler with approved connectors, and reuse/adaptation of an existing open-source orchestration engine. No final technology or Core selection; NextOpenSource and NextArchitecture should compare current supported versions, precise licenses/editions, dependencies, security, maintenance, accessibility, infrastructure cost and no-build alternatives before an ADR. The proposed flow:

1. Institution-scoped authorized source + read-only credentials reference (NextConfig), allowed fields, purpose and responsible owner; approved period/timezone, retention, destination and schema.
2. Schedule a unique job/run; acquire execution isolation; use NextIntegration adapter for paginated or incremental fetch using a checkpoint; capture source/event and collection timestamps in UTC, run/source IDs and schema version.
3. Validate and normalize; quarantine invalid records under restricted access; persist allowed fields through NextData or artifacts in NextStorage, deduplicate retries by source-defined identity/version or agreed snapshot window. Advance checkpoint only after durable write.
4. Handle bounded retries with backoff, missed windows, partial failure and controlled replay/backfill. Record last successful collection, freshness, error class and counts without credentials or sensitive payloads in logs.
5. NextID/NextRole govern scoped people and workload authorization; use NextLog/NextMonitor for observability, NextNotify for sustained failure notices and NextAudit for independent evidence. Confirm retention, deletion, data stewardship, correction and source revocation; secure credentials outside the repository. NextReport/NextResult may consume authorized evidence, never raw unrestricted data.

## Test and review sequence (not implementation authorization)

- Inventory source types, access and data-handling permissions; identify affected groups and manual baseline. Confirm source owners and retention, dimensions of time, sampling strategy, schema, storage and failure semantics.
- Compare alternatives, pin approved components and interfaces, record risks and ADR after independent human review.
- Propose a minimal reversible offline pilot on synthetic fixtures; predeclare frequency/tolerance, freshness lag, completeness, failure recovery time, manual effort and resource budget. Evaluate data purpose/rights and quality before authorizing any real data.
- Only after explicit authorization, implement and test in the independent product repository; secure configuration stays in NextConfig.
- Independently verify outcomes and limitations, distinguishing expected benefit, observed results and verified human benefit. No release is implied.

## Acceptance criteria (proposed)

Demonstrate configured collection windows, correct timezone/UTC metadata and provenance, no duplicate writes upon retry/restart, no lost committed records, checkpoint recovery after network failures, visibility of missed/partial runs, invalid-data handling, bounded retries, tenant isolation, unauthorized job and source access rejection, secret-free logs, policy-compliant retention/deletion and authorized replay. Compare manual minutes per collection, data freshness/completeness and operational overhead with predeclared baseline and thresholds; assess who benefits and possible surveillance, privacy, workload and resource harms. Critical rights/security gaps block release. No verified runtime or measured benefit exists yet.
