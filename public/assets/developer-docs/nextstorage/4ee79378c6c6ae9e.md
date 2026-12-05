# NextStorage — current state and future analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Plan ID: NST-A01 (analysis supplement; does not supersede existing implementation milestones)
- Status: Proposed — analysis only, 2026-11-27
- Proposed priority: P0 (dependency-driven, subject to human review; no deadline)
- Decision owner: HCC human maintainer; accountable owner and independent reviewer to be recorded before implementation.
- Evidence: [Framework specification](https://github.com/human-centered-computing/nextlife-framework/tree/main/NextStorage) · [Personal Core](https://github.com/muratdelen/NextStorage-Core) · [Personal app workspace](https://github.com/muratdelen/NextLife/tree/main/apps/NextStorage) · [Existing roadmap](README.md) · [minio/minio](https://github.com/minio/minio) · [seaweedfs/seaweedfs](https://github.com/seaweedfs/seaweedfs) · [deuxfleurs-org/garage](https://github.com/deuxfleurs-org/garage)

## What and why
Protected object storage and delivery. Human benefit must be defined before implementation and independently checked afterward.

## Verified documentation / source baseline and gaps
Core republishes MinIO image; upstream main repository archived April 25, 2026. HCC workspace documentation is not a tested integrated service. Where a personal Core or app exists, compare its actual source revision and modifications before any migration; nothing is copied by this review.

## Reuse, alternatives and original development
- **Candidate(s), not final selection:** Compare SeaweedFS (Apache-2.0) and Garage (AGPLv3); retain MinIO only as reviewed migration baseline. https://github.com/minio/minio ; https://github.com/seaweedfs/seaweedfs ; https://github.com/deuxfleurs-org/garage
- **HCC-specific work:** S3 provider adapter, per-object authorization, encryption/retention and versioned export/restore; no blind image mirroring.
- **Dependencies:** NextID, NextRole, NextArchive. Maintain independent ownership, stable interfaces, and no duplicate systems of record.

## Future sequence (not authorized)
1. Inventory exact revisions, upstream history, license/edition/transitive dependencies, patches, current issues and maintenance, security, cost/resource requirements and product boundaries.
2. Compare the candidate(s) with native implementation or no-build reuse; review accessibility, privacy, localization, data portability and upgrade/rollback. Record a human-approved ADR with version pins, rejection criteria and ownership.
3. Define a small synthetic or permission-reviewed pilot, baseline, beneficiary group, exact acceptance thresholds and independent reviewer prior to development authorization. Execute only in the product repository after separate authorization.

## Acceptance and human benefit
S3 contract, presigned access, multipart, version/lifecycle, recoverability and migration equivalence; measure reliability and storage overhead. Record actual baseline, results, uncertainty, harms, resource cost and limitations; classify human benefit as expected, observed or independently verified. Reject unresolved rights/security issues; do not equate completed software with benefit.

## Result and next step
Initial source/document review and candidate assessment only; no source checkout/build/runtime/license opinion, migration, procurement or deployment is claimed. Maintain this file alongside the project roadmap and record later decisions, evidence and authorization separately.

## 2026-11-29 supplement — protected storage, access and durable recovery

**Scope:** Founder authorized NextStorage analysis after NextConfig (#29). Preserve NST-A01/NSTO-01 and existing implementation references. Documentation only; no data access, migration, provider selection, code, permissions, production or deployment authorization.

**Observed baseline:** [Framework NextStorage](https://github.com/human-centered-computing/nextlife-framework/blob/main/NextStorage/README.md) (blob `7c5b6f7030614fd1d57ae50b05e359f7c787b78d`), [NSTO-01](README.md) (blob `eb492f6996cc5588177875286ec3bb1d8a8838f2`), [personal app](https://github.com/muratdelen/NextLife/tree/main/apps/NextStorage) README (blob `f17dfd59ab07794f2cc3d9ffca7316516486d94a`) and [NextStorage-Core](https://github.com/muratdelen/NextStorage-Core/blob/main/README.md) (blob `042f5e4faaf5e49547981a55aa9060337e8c9e5a`). Personal Core exists (main) and documents republishing MinIO at `ghcr.io/muratdelen/nextstorage-core`; this is a distribution wrapper, not a distinct storage implementation. Its README example is not a secure production configuration; use reviewed secrets, network scope and durable storage. GitHub metadata confirms minio/minio archived, seaweedfs/seaweedfs and deuxfleurs-org/garage not archived on review date; this does not establish maintenance/security guarantees or compatibility. No independent HCC NextStorage product accessible by queried name, current published image digest, runtime, license compliance or production installation verified.

### Human need and module responsibility

Securely store and retrieve files, documents, generated artifacts and authorized evidence without loss, excessive duplication, inaccessible services or leaked data. NextStorage owns object bytes, physical storage references, object/version integrity, protected delivery and recovery; NextDocs owns document collaboration/metadata, NextArchive owns retention/disposition and legal-hold policies, NextSearch indexes only authorized records, NextData owns structured business data, and NextAudit/NextContribution reference authorized evidence via immutable version/checksum, not public contents. NextID supplies user/group/workload identity, NextRole defines scoped read/write/share permissions; NextApproval covers exceptional or consequential actions, NextConfig stores institution-specific provider/environment references, NextLog/NextMonitor/NextSecurity audit and test, NextResult evaluates actual benefit.

### Proposed storage and security contract

- Stable object ID, tenant, owning module/person or institution, classification, version, checksum and size, content-type and source reference; store physical locator privately. Separate authorized metadata, content and audit. Deny by default; explicit object/resource/action scope and short-lived delivery credentials; signed URLs scoped to operation and expiry, test sharing, revocation and leakage. Never expose administrative credentials to ordinary users or public clients.
- Support upload/download, multipart/resumability, versioning, authorized delete, restore, checksum validation, lifecycle enforcement and portability through a provider-neutral S3-compatible contract (verify actual provider features). Quarantine untrusted uploads and validate appropriate malware/content restrictions before serving. Avoid treating object names, prefixes or bucket layout alone as authorization.
- Encryption in transit and at rest with approved key custody/rotation/backup; protected metadata/logs, minimum retention and access. No passwords, raw private evidence or personal exports in Git, public image or public blockchain. NextArchive provides authorized retention, hold/release and disposition policy; storage enforces it and records conflicts. Deletion/version expiry must respect holds and documented backup retention; no promise of immediate irreversible erasure without validation.
- Support institution-owned deployment and shared hosted service only if tenant isolation, separate policies/credentials, quotas, recovery and independent security evidence are validated. NextConfig records storage endpoint/provider and secret references; NextRole scopes all requests by institution and resource. No cross-institution sharing by default.
- Define backup independence, versioned exports with manifest/checksums, restore verification, recovery point/time objectives and crisis operation before pilot. Replication alone is not backup. Test failure, corrupted object, unauthorized restore, compromised credential and provider migration with verification of content, metadata, holds and permissions.

### Technology decision and next work

Retain existing MinIO wrapper as a reviewed migration baseline; do not assume archived upstream offers future fixes or that a mirrored floating image is safe. Compare exact MinIO baseline to SeaweedFS and Garage, and simpler authorized local storage where appropriate, against required S3 operations, identity/policy enforcement, multipart, presigned URLs, version/retention/hold behavior, encryption/key control, data consistency, portability, performance, capacity, backup/restore, maintenance, security response and total operating cost. Review exact release, source provenance, licenses/dependency notices and redistribution requirements before selection; no technology decision or unsafe deployment authorized. Prefer provider-neutral NextStorage adapter to prevent lock-in. Plan verified migration/export, rollback and controlled dual-read/reconciliation as needed, not silent data copy.

### Proposed acceptance and human benefit (not executed)

- Synthetic users, groups and workloads cannot access unauthorized/private or other-institution objects; object and version checks, upload limits, signed URL expiry, least privilege, revoked credentials and protected logs tested.
- Multipart/interrupted upload, duplicate request, corrupt checksum, version conflict, lifecycle, valid hold/deletion, backup loss and restore, recovery and provider migration tests preserve integrity and policy. Compare equivalent contracts against pinned candidate versions before ADR.
- Measure upload/retrieval success and time, lost/corrupt/duplicate files, access errors, accessibility, downtime, actual recovery time, storage/administrative burden, cost and privacy/security harms versus baseline. Define service-specific targets, sample and follow-up before pilot; NextResult verifies real benefit. No running service, validated configuration or actual outcome claimed.

Founder retains final merge decision. Independent reviewer, implementation owner, exact provider/versions and measurable thresholds remain pending. AI-assisted analysis.

## 2026-12-04 — NextVote document, image and survey attachment service

**Founder direction:** NextVote stays an independent business module; all document, image, PDF and other approved attachment bytes are uploaded to NextStorage. NextVote owns the form, response and attachment relationship. NextStorage owns bytes, protected object/version, integrity, quarantine, download and recovery. Support two separate purposes: organizer-supplied reference material and participant-supplied response attachments, with different visibility and lifecycle policies.

- Use a bounded upload intent with institution, owning module, target resource and revision, purpose, authorized requester, policy-allowed types, count/size bound and expiry. Validate actual media type and length, checksum and approved content-control policy server-side; keep pending, quarantined and rejected objects unservable. No arbitrary executable content is enabled by a generic “file” field.
- Return a protected object/version reference, not a raw bucket address or credentials. Validate that the object belongs to that intent before binding it. For viewing/download check both storage authorization and current NextVote resource entitlement; short-lived delivery URLs are purpose-scoped and must not turn a protected response into public content. NextLog receives safe correlation/status metadata, not file contents.
- Handle retry and orphan cleanup, consent/correction and approved retention or hold, removal from survey through authorized lifecycle, and restore without widening permissions. A failed upload must not invalidate surveys that do not need a file. When attachments are required, maintain a truthful pending/blocked state and a defined closing-window policy. Secret ballot payloads are not a file-upload destination.
- Proposed synthetic tests: valid PDF/image, unsupported or mismatched types, oversized upload, quarantined item, cross-form and cross-institution references, expired access, revoked reviewer, storage outage and restore. Analysis only; no implementation or provider decision.

## 2026-12-04 — Founder decision: SeaweedFS as the sole target

Select SeaweedFS as the only object-storage engine for new NextStorage work. This replaces the earlier shortlisting recommendation, which remains above as historical context. [NextStorage-Core draft](https://github.com/human-centered-computing/nextopensource/pull/8) records the exact upstream pin for a non-production pilot. Use the Human-Centered Computing organization as the canonical source; no use or changes to personal repositories are in scope. MinIO, legacy configuration, existing files and production are explicitly out of scope. Validate NextVote PDF upload/download, cross-institution isolation, exact S3 operations and backup/restore with synthetic data before any production proposal. Selection does not authorize data migration, legacy cleanup, rollout or source distribution.

## 2026-12-04 — Next Monitor and user-facing file status

Major storage health and operations belong in NextMonitor: service availability, capacity and current trend, upload/download success and latency, counts of pending/failed operations, last verified backup and last restore-test result. Failed or stale telemetry is shown as unknown, not healthy. NextStorage owns per-file state (uploading, quarantined, ready, failed), object/version and access; show per-file status in the Next Design file workspace only to current authorized users. Emit institution-scoped, privacy-minimal telemetry, never names, file contents, credentials, download links or object identifiers. The SeaweedFS admin UI is a restricted operational console, not a user portal. Report an effective cross-user storage outage via NextNotify under the established critical routing rules, never on an individual failed upload alone. Proposed acceptance: fresh/stale signals, wrong-tenant denial, synthetic successful/failed uploads, deduplicated critical notification and a verified restore status. This is design only.
