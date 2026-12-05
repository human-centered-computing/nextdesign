# NextConfig — institutional configuration analysis

[English](ANALYSIS.md) · [Türkçe](ANALYSIS.tr.md)

- Status: private documentation workspace created; proposed development and review, 2026-11-27.
- Current scoped status (2026-12-01): authorized local deployment/configuration Verified for executed checks; production and independent review pending. See dated supplement.
- Evidence: [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main), [NextID](https://github.com/human-centered-computing/nextid).
- Owner/reviewer: to be assigned by the human maintainer. No live configuration or deployment is authorized by this record.

## Purpose and baseline
Maintain independently versioned configuration by institution domain and NextLife module. The founding Harran workspace contains NextLife, NextID and NextRole directories, each with bilingual documentation. Product source and shared images remain in independent public product repositories; no live settings, personal data, password, key or secret exports have been imported.

## Gaps and reuse candidates
- Establish a configuration schema, validated module/version references, institution-specific authorization, secret-reference rules, change approval, backup, rollback and environment separation.
- Reuse Git version history and schema validation; consider native Docker Compose overrides, JSON Schema and existing approved secret-management infrastructure before selecting new tools. Candidates require license, security and compatibility review.
- Coordinate NextID identity mappings with NextRole permission policy and NextLife platform defaults; do not duplicate role authority.
- Private GitHub visibility is not per-folder isolation. If independent institutional operators need restricted access, review separate repositories or a suitable access-controlled configuration store before adding them.
- External users must not have access to another institution's configuration. Credentials and personal exports remain outside Git and public images.

## Proposed sequence and acceptance
1. Review the existing reference configuration without copying secrets or personal exports.
2. Define a synthetic institute configuration, schema and deployment contract; reject invalid, unauthorized and cross-tenant settings.
3. Test a dry run, approval, deployment and rollback in a non-production environment; document exact revision and independent evidence in NextSecurity.
4. Measure configuration time, errors, recovery and access separation; human benefit only after actual evidence. Any real institutional setup requires separately authorized scope and institution owner.

## 2026-11-29 supplement — institutional configuration and dual deployment modes

**Scope:** Continue founder-authorized analysis after NextID/NextRole (#28). Preserve the private NextConfig repository and domain/module directory convention. This is a documentation proposal only; no live settings, credentials, access grants, product modifications, connection or deployment authorized.

**Verified baseline:** [human-centered-computing/nextconfig](https://github.com/human-centered-computing/nextconfig) is a private independent repository (main). [Root README](https://github.com/human-centered-computing/nextconfig/blob/main/README.md) (blob `5cdf18c27a569eff909b67d12d68c6288a53ddbe`) documents the founding `harran.edu.tr/` directory with [NextLife](https://github.com/human-centered-computing/nextconfig/blob/main/harran.edu.tr/NextLife/README.md) (`9921c68911b3519778639c003fcde9d64e45c16d`), [NextID](https://github.com/human-centered-computing/nextconfig/blob/main/harran.edu.tr/NextID/README.md) (`136c609b180a302b40a02ae268c750593762429e`) and [NextRole](https://github.com/human-centered-computing/nextconfig/blob/main/harran.edu.tr/NextRole/README.md) (`6a5ba0245cff90a563a137aa413d0267b7d48b60`). NextID has realm, roles-and-groups and deployment subdirectories according to that documentation. Existing descriptions explicitly say no live settings/accounts/activation. Only documentation and metadata were reviewed; no secret values or actual user exports examined.

### Human need and architecture

Deploy and maintain the same open-source product across institutions without code forks, duplicated administration or uncontrolled cross-institution data access. NextConfig owns versioned institution/environment-specific **desired configuration** and approved deployment references, not product source, container image, runtime credential storage, identity database or authority decisions. Institutions govern their own settings and may select applicable modules.

- Continue domain root / module child folders, adding modules when authorized. Proposed non-secret configuration manifest per institution/environment: stable institution ID, verified domain, selected modules and pinned versions/digests, language and accessibility defaults, public endpoints or protected endpoint references, dependency bindings, deployment mode, schema version and owner. Environment-specific overlays and validated defaults keep development/test/production distinct; do not assume a folder or DNS name itself proves authority.
- **Central NextID mode:** shared NextID installation, explicitly isolated realm/tenant per institution, distinct trusted issuer/realm and administrator scope; private configuration for the operator and each participating institution only where authorized. Version and test realm isolation, identity mappings and shared service dependencies.
- **Independent NextID mode:** each institution uses the same approved image, with its own issuer/domain, identity store, environment, operator and deployment configuration. Record mode and instance references; separate deployment approval. No separate product fork.
- NextID creates/manages users, groups and membership, separate service principals and approved federated identity mappings; NextRole defines and binds scoped roles to those identifiers, not creating a duplicate group directory. NextConfig stores reviewed configuration/policy references; not live assignments or credential records. Existing NextConfig README wording assigning group definitions to NextRole needs future alignment with #28; this PR records the discrepancy, not a product/configuration edit.
- NextFlow coordinates approved configuration rollout; NextApproval authorizes the exact version/environment/scope; NextID/NextRole enforce access; NextIntegration consumes authorized non-secret connector settings; NextSecurity tests isolation, configuration and recovery; NextLog/NextAudit preserve redacted history. NextResult evaluates human benefit.

### Configuration lifecycle and privacy

1. Define an accountable owner, purpose, schema/validation, required modules, compatibility and default inheritance. Model both deployment topologies using synthetic institution identifiers. Maintain module-specific record ownership and explicit environment overrides; reject unknown or unsafe fields rather than silently applying them.
2. Prepare and review versioned non-secret values, reference secret-store paths/IDs rather than values; no passwords, keys, tokens, database dumps, identifiable user/role assignments or production exports in Git or public image. Protect even internal configuration and logs. Private repository access is repository-level, not per-folder security: before giving independently governed institutional operators access, use separate access-controlled repositories or a configuration store where necessary. Do not grant access on the assumption that folders isolate institutions.
3. Validate schema, pinned component versions, references, realm/issuer/tenant isolation, role mapping consistency and secret-reference permissions; review diffs and dry run against isolated synthetic/test environment. Confirm current authorization and independent security evidence, approve exact revision, target and allowed operation.
4. Apply only separately authorized configuration with staged rollout, backup/restore, health check and auditable provenance. Detect drift without silently overwriting live changes, reconcile with owner, fail closed for unauthorized/unsafe mismatches, roll back to approved revision where safe. Separate desired from observed runtime configuration. No real institution deployment follows from this document.
5. Record approved revision, actual applied version, date, owner, verification outcome, exceptions, change/rollback history and follow-up. Retire outdated settings, revoke access and manage retention; no credentials in reports.

**Technology candidates:** Git change history, JSON Schema or equivalent typed validation, Docker Compose overrides and approved secret-management infrastructure; compare environment portability, exact versions/licenses, security and operations before adoption. No new technology selection here.

### Proposed acceptance and benefit (not executed)

- Two synthetic institution configs support centralized isolated and separate installations of the same image. Validate schema, module and image references, group/role mapping and correct environment; reject wrong tenant/issuer, cross-institution read/write and unauthorized change.
- No secret values or live user records in repo/image/history/logs; test secret-reference access, invalid configs, drift, dependency incompatibility, incomplete updates, backup/restore and safe rollback. Verify access isolation independently of directory layout.
- Measure time to prepare/apply a valid configuration, repetitive administrative effort, misconfiguration, service disruption, recovery time, accessibility and security/privacy failures versus baseline; specify targets and observation period before pilot. NextResult independently evaluates actual human benefit. No observed deployment, validation or human outcome claimed.

**Next work:** Define synthetic manifest/schema, environment and tenant boundary, secret-reference conventions, approval contract, validation/dry-run and rollback workflow; align product and private configuration documentation separately. Founder retains final analysis merge decision; institution owner and independent reviewer pending. AI-assisted analysis.

## 2026-12-01 authorized local institution configuration update

Later explicit human authorization covered local Docker configuration and GitHub publication. The [f29c7c7 configuration revision](https://github.com/human-centered-computing/nextconfig/tree/f29c7c7402e2f36340e05845ea8bb7309949877b) and [PR #6](https://github.com/human-centered-computing/nextconfig/pull/6) now contain pinned independent product sources, institution Docker layers/commands, the canonical module URL policy and Harran schema-2 institution/unit metadata. This dated scope supersedes the original “no live setup” baseline only for this authorized local installation; production and independently operated institutional access remain separate decisions.

Harran organizational seed data is stored under `harran.edu.tr/NextOrg/bootstrap`, with source URL hashes/provenance and explicit duplicate handling; it contains institution identity and public unit/program metadata, not staff/personal dossiers or credentials. NextOrg initializes persistent institutional records from it and keeps manual edits/deletion markers. The importer is explicit, not a live startup scrape. Existing institution runtime secrets, identity credentials and database volumes remain outside Git and are preserved. Folder structure still does not provide per-institution access isolation.

Every module entry has a canonical NextLife URL. Module `links` and operational `serviceLinks` are separated; validators reject entry/menu mismatches; the registry exposes only healthy enabled modules. Native identity issuer endpoints remain unchanged. [NLF-A03](../NextLife-Framework/MODULE-ROUTING.md) records policy, source pins and executed routing/SSO tests. [NORG-A01](../NextOrg/ANALYSIS.md) records organization semantics and permissions. [NV-A01](../NextVoice/ANALYSIS.md) distinguishes the deployed feedback pilot from the pending positive-feedback/unit-selection extension.

Validation is limited to the tested local configuration and synthetic workflows; broad cross-institution configuration-store isolation, production rollout approval, independent audit, complete drift/recovery/rollback and human-benefit measurement are not completed by these changes. HCC human maintainer retains review/merge authority; institutional operator and independent reviewer remain unassigned. AI-assisted update; no new main merge or public release claimed.

## 2026-12-01 all-module authorization catalog supplement

The requesting human explicitly authorized all agreed module/permission definitions and local NextRole activation. [NextConfig 1ed87f4](https://github.com/human-centered-computing/nextconfig/tree/1ed87f41848d52ac81c09d3d1d84ae57d71fc58c) adds the non-secret 45-module / 229-permission catalog, read-only service mount, source pins, canonical prepared entry links and an end-to-end synthetic check. Missing definitions are initialized without automatic user/group grants; existing assignment settings were compared unchanged. An independently authorized account-specific correction remains private identity state, never a Git mapping. [NROLE-A02 evidence](../NextRole/DELIVERY-EVIDENCE.md) distinguishes declared permissions, actual enforcement and remaining gates. The earlier 32-route deployment snapshot is historical; current prepared entries cover 44 modules plus portal home. No claim that all are active.

## 2026-12-02 — portable environment overlays

[NLF-A04](../NextLife-Framework/DOCKER-FIRST-INFRASTRUCTURE.md) requires shared product images with private institution/environment overlays for module/profile selection, pinned image/model references, resource caps, provider endpoint, authorized GPU/CPU modes, network/secret references and approved version. Preserve current desired-state and tenant isolation rules, canonical URLs and existing credentials/volumes. No live configuration changed.

## 2026-12-04 — institution-specific module onboarding

The user selects an institution in NextID; its verified identity context opens that institution's own NextLife portal and authorized module set. Register the institution's own portal address, approved identity binding, enabled module instances and fixed versions, runtime references, setup data and operating owner in NextConfig. Reuse approved product code/images across institutions, but do not present a pooled business module or expose another institution's data. This latest direction supersedes the earlier shared business-module option for this design; shared identity infrastructure is not itself a shared business module.

Before rollout, review dependencies, verify identity/module routing with synthetic users and obtain separate authorization. Verify that a user who chooses one institution cannot open the other institution's modules or data in that context. No new institution was onboarded by this record.

### Founder direction: reproducible Docker bootstrap package

For every institution and supported environment, an authorized operator receives a scoped, versioned **NextConfig setup package** sufficient to prepare and start the selected NextLife stack on a local machine or authorized server with the supported Docker/Compose runtime. Supply a prerequisite check, pinned source/image versions and retrieval references, Compose configuration, module dependencies and startup order, environment and runtime-secret references, and initial dataset/seed versions with checksums. Provide a guided Docker prerequisite installation path where needed; provisioning host software or applying server changes still requires an authorized operator and is not assumed to occur merely from receiving NextConfig.

- **Initial data belongs with setup:** approved reference catalogs, default templates/settings, institution configuration, base role definitions and required bootstrap records. Keep sample/test fixtures explicitly separate and opt-in outside real deployments. Existing product repositories are authoritative for source; NextConfig pins the exact approved artifacts rather than duplicating product source.
- **Not in the setup package:** passwords, private keys, tokens, live users, operational records, or unrestricted personal-data exports. Supply secrets at runtime; use a separate authorized backup/restore process when migrating an existing institution. Access to one setup package must not expose other institutions or confer access to their runtime. Private repository folders alone are not an access boundary.
- **Startup sequence:** choose the authorized institution profile and environment (local or server) → validate prerequisites, access and fixed versions → pull or build permitted artifacts → start dependencies and identity → initialize missing approved defaults idempotently → health/access checks and useful error output. Re-running bootstrap must not overwrite local business data, reset credentials, or duplicate seeds. Keep an observed startup/version record and rollback/backup guidance.
- **Acceptance:** a new operator with the scoped package and the documented prerequisites can start the same authorized profile on a clean local machine or server, validate identity/module startup and distinguish missing secret/artifact access from a failed bootstrap. A second run preserves operator changes and adds no duplicate seed rows. The [existing portable deployment guide](https://github.com/human-centered-computing/nextconfig/blob/main/docs/DEPLOYMENT.md) is a starting point, not proof that all clean installs or both environments passed.
